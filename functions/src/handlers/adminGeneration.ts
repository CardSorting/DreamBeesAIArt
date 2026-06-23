import { db, FieldValue, getFunctions } from "../firebaseInit.js";
import { authorizeAdminRequest } from "../lib/adminGate.js";
import { logger } from "../lib/utils.js";
import { PromptPreprocessor } from "../core/PromptPreprocessor.js";
import { SubstrateHealth } from "../lib/substrateHealth.js";
import {
    MODEL_IDS,
    MODEL_CATEGORIES,
    MODEL_GENERATION_PARAMS,
    getModelCost
} from "../lib/modelConventions.js";
import { DEFAULT_ASPECT_RATIO } from "../domain/models/ImageGenerationRequest.js";

export const ADMIN_SYSTEM_USER_ID = "_admin_generation";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 30;
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

const consumeRateLimit = (principal: string, ip: string): { allowed: boolean; retryAfterSeconds?: number } => {
    const now = Date.now();
    const key = `${principal}:${ip}`;
    const bucket = rateLimitBuckets.get(key);

    if (!bucket || bucket.resetAt <= now) {
        rateLimitBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
        return { allowed: true };
    }

    if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
        return { allowed: false, retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000) };
    }

    bucket.count += 1;
    return { allowed: true };
};

const normalizePath = (rawPath: string): string => {
    const path = rawPath.split("?")[0] || "/";
    return path
        .replace(/^\/adminGeneration/i, "")
        .replace(/^\/admin\/generation/i, "")
        .replace(/\/+$/, "") || "/";
};

const json = (res: any, status: number, body: Record<string, unknown>) => {
    res.status(status).json(body);
};

const requireAdmin = async (req: any, res: any): Promise<{ principal: string } | null> => {
    const auth = await authorizeAdminRequest(req, "ADMIN_GENERATION_KEY");
    if (!auth.authorized) {
        logger.warn("[AdminGeneration] Unauthorized access attempt", {
            principal: auth.principal,
            reason: auth.reason,
            ip: req.ip,
            path: req.path
        });
        json(res, 403, { success: false, error: "forbidden" });
        return null;
    }

    const rateLimit = consumeRateLimit(auth.principal, req.ip || "unknown");
    if (!rateLimit.allowed) {
        res.set("Retry-After", String(rateLimit.retryAfterSeconds || 60));
        json(res, 429, { success: false, error: "rate_limited" });
        return null;
    }

    return { principal: auth.principal };
};

const listModels = () => {
    const models = Object.values(MODEL_IDS).map((id) => {
        const params = (MODEL_GENERATION_PARAMS as Record<string, Record<string, unknown>>)[id] || {};
        let tier: string = "STANDARD";
        if (MODEL_CATEGORIES.PREMIUM.includes(id as never)) tier = "PREMIUM";
        else if (MODEL_CATEGORIES.FAST.includes(id as never)) tier = "FAST";
        else if (MODEL_CATEGORIES.ULTRA.includes(id as never)) tier = "ULTRA";

        return {
            id,
            tier,
            retailCostZaps: getModelCost(id),
            adminCostZaps: 0,
            defaultSteps: params.defaultSteps ?? (tier === "FAST" ? 8 : 30),
            defaultCfg: params.defaultCfg ?? (tier === "FAST" ? 7 : 7),
            defaultScheduler: params.defaultScheduler ?? "DPM++ 2M Karras",
            hiresFix: params.hiresFix ?? false
        };
    });

    return { success: true, models, count: models.length };
};

async function enqueueAdminGenerationTask(requestId: string, source: Record<string, unknown>): Promise<void> {
    const taskData = {
        taskType: "image",
        requestId,
        userId: ADMIN_SYSTEM_USER_ID,
        prompt: source.prompt,
        negative_prompt: source.negative_prompt || "",
        modelId: source.modelId || "wai-illustrious",
        steps: source.steps || 30,
        cfg: source.cfg || 7.0,
        aspectRatio: source.aspectRatio || DEFAULT_ASPECT_RATIO,
        scheduler: source.scheduler || "DPM++ 2M Karras"
    };

    const LOCATION = "us-central1";
    const queue = getFunctions().taskQueue(`locations/${LOCATION}/functions/urgentWorker`);
    await queue.enqueue(taskData);
}

const handleGenerate = async (req: any, res: any, principal: string) => {
    const body = req.body || {};
    const requestId = body.idempotencyKey
        ? `admin_${body.idempotencyKey}`
        : `admin_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;

    const firebaseContext = {
        ...body,
        auth: {
            uid: ADMIN_SYSTEM_USER_ID,
            token: { role: "admin" }
        }
    };

    let sanitizedRequest;
    try {
        const { sanitizedRequest: processed } = PromptPreprocessor.preprocess(firebaseContext, true);
        sanitizedRequest = processed;
    } catch (error) {
        const message = error instanceof Error ? error.message : "Invalid request";
        return json(res, 400, { success: false, error: "invalid_request", message });
    }

    const isHealthy = await SubstrateHealth.isHealthy(sanitizedRequest.modelId);
    if (!isHealthy) {
        return json(res, 503, {
            success: false,
            error: "provider_degraded",
            message: `Provider for ${sanitizedRequest.modelId} is currently degraded.`
        });
    }

    const safeParams = sanitizedRequest.getSafeParameters();
    let shouldEnqueue = true;

    await db.runTransaction(async (t) => {
        const queueRef = db.collection("generation_queue").doc(requestId);
        const existing = await t.get(queueRef);
        if (existing.exists) {
            const status = (existing.data() as { status?: string })?.status;
            if (status && ["queued", "processing", "completed"].includes(status)) {
                shouldEnqueue = false;
                return;
            }
        }

        t.set(queueRef, {
            userId: ADMIN_SYSTEM_USER_ID,
            prompt: sanitizedRequest.prompt,
            negative_prompt: sanitizedRequest.negativePrompt,
            modelId: sanitizedRequest.modelId,
            aspectRatio: safeParams.aspectRatio,
            steps: safeParams.steps,
            cfg: safeParams.cfg,
            seed: sanitizedRequest.seed,
            scheduler: sanitizedRequest.scheduler,
            status: "queued",
            stage: "queued",
            progress: 8,
            cost: 0,
            debited: false,
            isAdminBypass: true,
            isApiKeyRequest: false,
            adminPrincipal: principal,
            createdAt: FieldValue.serverTimestamp()
        });
    });

    if (shouldEnqueue) {
        try {
            await enqueueAdminGenerationTask(requestId, {
                prompt: sanitizedRequest.prompt,
                negative_prompt: sanitizedRequest.negativePrompt,
                modelId: sanitizedRequest.modelId,
                steps: safeParams.steps,
                cfg: safeParams.cfg,
                aspectRatio: safeParams.aspectRatio,
                scheduler: sanitizedRequest.scheduler
            });
            await db.collection("generation_queue").doc(requestId).update({
                enqueuedAt: FieldValue.serverTimestamp()
            });
        } catch (enqueueError) {
            logger.error("[AdminGeneration] Enqueue failed", enqueueError);
            await db.collection("generation_queue").doc(requestId).update({
                status: "failed",
                error: "Failed to enqueue generation task",
                failedAt: FieldValue.serverTimestamp()
            }).catch(() => { });
            return json(res, 500, { success: false, error: "enqueue_failed", requestId });
        }
    }

    logger.info("[AdminGeneration] Job submitted", {
        requestId,
        modelId: sanitizedRequest.modelId,
        principal
    });

    return json(res, 202, {
        success: true,
        requestId,
        modelId: sanitizedRequest.modelId,
        costZaps: 0,
        creditBypass: true,
        status: "queued",
        pollUrl: `/jobs/${requestId}`
    });
};

const handleJobStatus = async (req: any, res: any, jobId: string) => {
    if (!jobId) {
        return json(res, 400, { success: false, error: "missing_job_id" });
    }

    const doc = await db.collection("generation_queue").doc(jobId).get();
    if (!doc.exists) {
        return json(res, 404, { success: false, error: "not_found" });
    }

    const data = doc.data() as Record<string, any>;
    if (!data.isAdminBypass) {
        return json(res, 403, { success: false, error: "forbidden" });
    }

    return json(res, 200, {
        success: true,
        id: doc.id,
        status: data.status,
        stage: data.stage,
        progress: data.progress,
        modelId: data.modelId,
        imageUrl: data.imageUrl || null,
        thumbnailUrl: data.thumbnailUrl || null,
        lqip: data.lqip || null,
        error: data.error || null,
        costZaps: 0,
        creditBypass: true,
        createdAt: data.createdAt?.toDate?.()?.toISOString?.() || data.createdAt,
        completedAt: data.completedAt?.toDate?.()?.toISOString?.() || data.completedAt
    });
};

export const handleAdminGeneration = async (req: any, res: any) => {
    res.set("Cache-Control", "no-store, max-age=0");
    res.set("X-Content-Type-Options", "nosniff");

    if (req.method === "OPTIONS") {
        res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        res.set("Access-Control-Allow-Headers", "Content-Type, X-Admin-Generation-Key, Authorization");
        return res.status(204).end();
    }

    const path = normalizePath(req.path || "/");
    const auth = await requireAdmin(req, res);
    if (!auth) return;

    if (req.method === "GET" && (path === "/" || path === "/models")) {
        return json(res, 200, listModels());
    }

    const jobMatch = path.match(/^\/jobs\/([^/]+)$/);
    if (req.method === "GET" && jobMatch) {
        return handleJobStatus(req, res, decodeURIComponent(jobMatch[1]));
    }

    if (req.method === "POST" && (path === "/generate" || path === "/")) {
        return handleGenerate(req, res, auth.principal);
    }

    res.set("Allow", "GET, POST, OPTIONS");
    return json(res, 404, { success: false, error: "not_found", path });
};
