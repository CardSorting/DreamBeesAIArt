'use client';

/**
 * [LAYER: INFRASTRUCTURE]
 * Mirrored from Lite app to provide generation features in Next.js web app.
 */
import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback, useRef, useMemo } from 'react';
import {
    GenerationStage,
    clearPendingGeneration,
    filterDisplayableHistory,
    loadPendingGeneration,
    type PendingGeneration,
    type GenerationHistoryEntry,
    loadLocalGenerations,
    localHistoryStorageKey,
    mergeGenerationHistory,
    matchesPendingRequest,
    messageForStage,
    monotonicProgress,
    parseCallableError,
    finalizeClaimedPendingJob,
    preloadImage,
    savePendingGeneration,
    scopeLocalHistoryForUser,
    smoothIdleProgress,
    toHistoryTimestamp,
    IN_LINE_MESSAGE,
    SLOW_START_MESSAGE,
    LONG_RUNNING_MESSAGE,
} from '@/lib/generationFlow';
import { normalizeAspectRatio } from '@/lib/aspectRatios';
import toast from '@/utils/lazyToast';
import { auth as firebaseAuth, db as firebaseDb, functions as firebaseFunctions } from '@/lib/firebase';
import type { User } from 'firebase/auth';
import { 
    onAuthStateChanged, 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signOut, 
    signInWithPopup, 
    GoogleAuthProvider,
    signInWithCredential,
} from 'firebase/auth';
import { 
    doc, 
    onSnapshot, 
    setDoc, 
    collection, 
    query, 
    orderBy, 
    limit, 
    getDocs, 
    where,
    disableNetwork,
    enableNetwork,
    serverTimestamp,
} from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { AIModel, getOptimizedImageUrl, sanitizeInput, idleSaveToLocalStorage } from '@/lib/lite-utils';

const BUILTIN_MODELS: AIModel[] = [
    {
        id: 'nova-furry-xl',
        name: 'Nova Furry XL',
        description: 'Optimized for furry art and anthropomorphic characters. Auto-tags quality prompts.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/nova-furry-xl.png',
        type: 'SDXL',
        order: 3,
        isActive: true
    },
    {
        id: 'scyrax-pastel',
        name: 'Scyrax Pastel',
        description: 'Soft, pastel color palettes and dreamy atmospheres.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/scyrax-pastel.png',
        type: 'SDXL',
        order: 6,
        isActive: true
    },
    {
        id: 'ani-detox',
        name: 'Ani Detox',
        description: 'Clean, crisp anime style with high detail.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/ani-detox.png',
        type: 'SDXL',
        order: 7,
        isActive: true
    },
    {
        id: 'wai-illustrious',
        name: 'Wai Illustrious',
        description: 'High-quality illustrations with enforced quality tags and custom High-Res Fix workflow.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/wai-illustrious.png',
        type: 'SDXL',
        order: 12,
        isActive: true
    },
    {
        id: 'rin-anime-blend',
        name: 'Rin Anime Blend',
        description: 'A smooth blend of popular anime models for high-quality results.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/rin-anime-blend.png',
        type: 'SDXL',
        order: 14,
        isActive: true
    },
    {
        id: 'rin-anime-popcute',
        name: 'Rin Anime Popcute',
        description: 'Bright, vibrant, and cute anime style with popping colors.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/rin-anime-popcute.png',
        type: 'SDXL',
        order: 15,
        isActive: true
    },
    {
        id: 'z-image-turbo-a100',
        name: 'Z-Image Turbo',
        description: 'Ultra-fast image generation model optimized for quick iteration on A100 GPUs.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/z-image-turbo-a100.png',
        type: 'Image',
        order: 17,
        isActive: true
    },
    {
        id: 'anima',
        name: 'Anima',
        description: 'Anime illustration model powered by circlestone-labs/Anima Base v1.0.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/anima.png',
        type: 'Image',
        order: 18,
        isActive: true
    },
    {
        id: 'hassaku',
        name: 'Hassaku',
        description: 'Hassaku illustration style with clean lines and classical anime rendering.',
        image: '/models/hassaku.png',
        type: 'Image',
        order: 19,
        isActive: true
    },
    {
        id: 'kiwimix',
        name: 'Kiwimix',
        description: 'Vibrant anime illustration blend with bright colors and cheerful aesthetics.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/kiwimix.png',
        type: 'Image',
        order: 20,
        isActive: true
    },
    {
        id: 'crystal-cuteness',
        name: 'Crystal Cuteness',
        description: 'Adorable and sparkling aesthetics for high-quality cute art.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/crystal-cuteness.png',
        type: 'SDXL',
        order: 21,
        isActive: true
    },
    {
        id: 'veretoon-v10',
        name: 'Veretoon V1.0',
        description: 'Vibrant toon-style illustrations with clean outlines.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/veretoon-v10.png',
        type: 'SDXL',
        order: 22,
        isActive: true
    },
    {
        id: 'nova-3d-cg-xl',
        name: 'Nova 3D CG XL',
        description: 'Premium SDXL model optimized for high-quality 3D and CGI art with extreme detail.',
        image: 'https://cdn.dreambeesai.com/file/printeregg/assets/models/nova-3d-cg-xl.png',
        type: 'Generator',
        order: 23,
        isActive: true
    },
    {
        id: 'flux-2-dev',
        name: 'Flux 2 Dev',
        description: 'Highly realistic and detailed images with state-of-the-art prompt adherence and multi-reference support.',
        image: '/models/flux-2-dev.png',
        type: 'Generator',
        order: 24,
        isActive: true
    },
    {
        id: 'flux-2-klein-9b',
        name: 'Flux 2 Klein 9B',
        description: 'Ultra-fast distilled image model unifies image generation and editing in a single model with state-of-the-art speed.',
        image: '/models/flux-2-klein-9b.png',
        type: 'Image',
        order: 25,
        isActive: true
    }
];

const GENERATION_MODEL_TYPES = new Set(['sdxl', 'generator', 'image']);
const MODEL_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const CLOUD_HISTORY_CACHE_TTL_MS = 2 * 60 * 1000;

type ActiveGeneration = {
    requestId: string;
    prompt: string;
    aspectRatio?: string;
};

const isClientGenerationModel = (model: AIModel) => {
    const type = typeof model.type === 'string' ? model.type.toLowerCase() : 'sdxl';
    return model.isActive !== false && GENERATION_MODEL_TYPES.has(type);
};

const loadGenerationSession = () => import('@/lib/generationSession');
const loadGenerationRecovery = () => import('@/lib/generationRecovery');

interface LiteContextType {
    currentUser: User | null;
    availableModels: AIModel[];
    modelsError: string | null;
    selectedModel: AIModel | null;
    setSelectedModel: (model: AIModel) => void;
    history: any[];
    localHistory: any[];
    displayHistory: any[];
    loading: boolean;
    generating: boolean;
    generationStage: GenerationStage;
    generationProgress: number;
    generationPreviewUrl: string | null;
    activeGeneration: ActiveGeneration | null;
    pendingGeneration: PendingGeneration | null;
    generateStartTime: number | undefined;
    generate: (prompt: string, params?: any) => Promise<boolean>;
    dismissStuckPending: () => void;
    login: (email: string, pass: string) => Promise<void>;
    signup: (email: string, pass: string, birthday: string) => Promise<void>;
    logout: () => Promise<void>;
    loginWithGoogle: () => Promise<void>;
    isOffline: boolean;
    userTier: 'free' | 'pro' | 'architect';
    zaps: number | 'unlimited';
    addToast: (message: string, type?: 'success' | 'error' | 'loading', id?: string) => string;
    sidebarCollapsed: boolean;
    toggleSidebar: () => void;
    loadMoreHistory: () => void;
}

const LiteContext = createContext<LiteContextType | undefined>(undefined);

export const useLite = () => {
    const context = useContext(LiteContext);
    if (!context) throw new Error('useLite must be used within LiteProvider');
    return context;
};

export function LiteProvider({ children }: { children: ReactNode }) {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [availableModels, setAvailableModels] = useState<AIModel[]>(() => {
        if (typeof window !== 'undefined') {
            const cached = localStorage.getItem('lite_cached_models');
            if (cached) {
                try {
                    const parsed = JSON.parse(cached);
                    return Array.isArray(parsed) && parsed.length > 0 ? parsed : BUILTIN_MODELS;
                } catch { return BUILTIN_MODELS; }
            }
        }
        return BUILTIN_MODELS;
    });
    const [modelsError, setModelsError] = useState<string | null>(null);
    const [selectedModel, setSelectedModel] = useState<AIModel | null>(null);
    const [history, setHistory] = useState<any[]>([]);
    const [localHistory, setLocalHistory] = useState<any[]>([]);
    const [historyLimit, setHistoryLimit] = useState(50);
    const historyLimitRef = useRef(50);
    const localHistoryCacheRef = useRef<GenerationHistoryEntry[] | null>(null);

    const loadLocal = useCallback(async () => {
        try {
            if (localHistoryCacheRef.current) {
                setLocalHistory(localHistoryCacheRef.current.slice(0, historyLimitRef.current));
                return;
            }
            const gens = await loadLocalGenerations(500, currentUser?.uid);
            localHistoryCacheRef.current = gens;
            setLocalHistory(gens.slice(0, historyLimitRef.current));
        } catch (err) {
            console.warn('[Lite] Local history unavailable:', err);
        }
    }, [currentUser?.uid]);

    useEffect(() => {
        historyLimitRef.current = historyLimit;
    }, [historyLimit]);

    useEffect(() => {
        if (localHistoryCacheRef.current) {
            setLocalHistory(localHistoryCacheRef.current.slice(0, historyLimit));
        } else {
            loadLocal();
        }
    }, [historyLimit, loadLocal]);

    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [generationStage, setGenerationStage] = useState<GenerationStage>('idle');
    const [generationProgress, setGenerationProgress] = useState(0);
    const [generationPreviewUrl, setGenerationPreviewUrl] = useState<string | null>(null);
    const [activeGeneration, setActiveGeneration] = useState<ActiveGeneration | null>(null);
    const generationSessionRef = useRef<(() => void) | null>(null);
    const generatingRef = useRef(false);
    const prevUidRef = useRef<string | undefined>(undefined);
    const displayHistoryRef = useRef<any[]>([]);
    const completionClaimRef = useRef<string | null>(null);
    const resumeSessionIdRef = useRef<string | null>(null);
    const recoveringPendingRef = useRef(false);
    const lastVisibilityProbeAtRef = useRef(0);
    const VISIBILITY_PROBE_COOLDOWN_MS = 5000;
    const [isOffline, setIsOffline] = useState(typeof navigator !== 'undefined' ? !navigator.onLine : false);
    const [cooldownUntil, setCooldownUntil] = useState<number>(0);
    const [consecutiveFailures, setConsecutiveFailures] = useState(0);
    const [generateStartTime, setGenerateStartTime] = useState<number | undefined>(undefined);
    const [userTier, setUserTier] = useState<'free' | 'pro' | 'architect'>('free');
    const [zaps, setZaps] = useState<number | 'unlimited'>(10);
    const [pendingRevision, setPendingRevision] = useState(0);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('sidebar_collapsed') === 'true';
        }
        return false;
    });

    const toggleSidebar = useCallback(() => {
        setSidebarCollapsed((prev) => {
            const next = !prev;
            localStorage.setItem('sidebar_collapsed', String(next));
            return next;
        });
    }, []);

    const bumpPendingRevision = useCallback(() => {
        setPendingRevision((v) => v + 1);
    }, []);

    const clearPending = useCallback(() => {
        clearPendingGeneration();
        bumpPendingRevision();
    }, [bumpPendingRevision]);

    const savePending = useCallback((pending: PendingGeneration) => {
        savePendingGeneration(pending);
        bumpPendingRevision();
    }, [bumpPendingRevision]);

    const addToast = useCallback((message: string, type: 'success' | 'error' | 'loading' = 'success', existingId?: string) => {
        if (type === 'loading') return toast.loading(message, { id: existingId });
        if (type === 'error') return toast.error(message, { id: existingId });
        return toast.success(message, { id: existingId });
    }, []);

    useEffect(() => {
        if (typeof navigator !== 'undefined' && !navigator.onLine) {
            setIsOffline(true);
            disableNetwork(firebaseDb);
        }
    }, []);

    useEffect(() => {
        let userUnsub: (() => void) | null = null;

        const authUnsub = onAuthStateChanged(firebaseAuth, (user) => {
            userUnsub?.();
            userUnsub = null;
            setCurrentUser(user);

            if (!user) {
                setLoading(false);
                setUserTier('free');
                setZaps(10);
                return;
            }

            // Instantly restore user profile from cache
            const cachedProfileKey = `lite_user_profile_${user.uid}`;
            const cached = localStorage.getItem(cachedProfileKey);
            if (cached) {
                try {
                    const parsed = JSON.parse(cached);
                    setUserTier(parsed.tier || 'free');
                    setZaps(parsed.zaps ?? (parsed.tier === 'pro' || parsed.tier === 'architect' ? 'unlimited' : 10));
                    setLoading(false);
                } catch (e) {
                    console.warn('[Lite] Parse cached user profile failed:', e);
                }
            }

            userUnsub = onSnapshot(doc(firebaseDb, 'users', user.uid), (snap) => {
                if (snap.exists()) {
                    const data = snap.data();
                    const tier = data.tier || 'free';
                    const calculatedZaps = data.zaps ?? (tier === 'pro' || tier === 'architect' ? 'unlimited' : 10);
                    
                    setUserTier(tier);
                    if (!generatingRef.current) {
                        setZaps(calculatedZaps);
                    }
                    
                    idleSaveToLocalStorage(cachedProfileKey, JSON.stringify({ tier, zaps: calculatedZaps }));
                }
                setLoading(false);
            }, (err) => {
                console.warn('[Lite] User data fetch failed:', err);
                setLoading(false);
            });
        });

        return () => {
            authUnsub();
            userUnsub?.();
        };
    }, []);

    useEffect(() => {
        loadLocal();
    }, [currentUser?.uid, loadLocal]);

    useEffect(() => {
        if (!currentUser?.uid) return;
        const key = localHistoryStorageKey(currentUser.uid);
        const onStorage = (e: StorageEvent) => {
            if (e.key === key) {
                localHistoryCacheRef.current = null;
                loadLocal();
            }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, [currentUser?.uid, loadLocal]);

    const selectModel = useCallback((model: AIModel) => {
        localStorage.setItem('lite_selected_model', model.id);
        setSelectedModel(model);
    }, []);

    useEffect(() => {
        if (selectedModel || availableModels.length === 0) return;

        const savedId = localStorage.getItem('lite_selected_model');
        const savedModel = availableModels.find((model) => model.id === savedId);
        setSelectedModel(savedModel ?? availableModels[0]);
    }, [availableModels, selectedModel]);

    const resetGenerationUi = useCallback(() => {
        setGenerating(false);
        setGenerationStage('idle');
        setGenerationProgress(0);
        setGenerationPreviewUrl(null);
        setActiveGeneration(null);
        setGenerateStartTime(undefined);
    }, []);

    const dismissStuckPending = useCallback(() => {
        const pending = loadPendingGeneration(currentUser?.uid);
        if (pending?.requestId) toast.dismiss(pending.requestId);
        generationSessionRef.current?.();
        generationSessionRef.current = null;
        generatingRef.current = false;
        completionClaimRef.current = null;
        resumeSessionIdRef.current = null;
        clearPending();
        resetGenerationUi();
        toast.success('Cleared. You can start a new picture.');
    }, [clearPending, resetGenerationUi, currentUser?.uid]);

    useEffect(() => {
        const uid = currentUser?.uid;
        if (prevUidRef.current !== uid) {
            generationSessionRef.current?.();
            generatingRef.current = false;
            clearPending();
            resetGenerationUi();
            setLocalHistory([]);
            localHistoryCacheRef.current = null;
            completionClaimRef.current = null;
            resumeSessionIdRef.current = null;
        }
        prevUidRef.current = uid;
    }, [currentUser?.uid, resetGenerationUi, clearPending]);

    const displayHistory = useMemo(
        () => filterDisplayableHistory(
            mergeGenerationHistory(
                scopeLocalHistoryForUser(localHistory, currentUser?.uid),
                history
            )
        ),
        [localHistory, history, currentUser?.uid]
    );

    displayHistoryRef.current = displayHistory;

    const pendingGeneration = useMemo(
        () => loadPendingGeneration(currentUser?.uid) ?? null,
        [currentUser?.uid, pendingRevision]
    );

    const commitPendingToLocalState = useCallback(
        (entry: GenerationHistoryEntry, requestId: string, showSuccessToast = true) => {
            clearPending();
            if (resumeSessionIdRef.current === requestId) {
                resumeSessionIdRef.current = null;
            }
            if (localHistoryCacheRef.current) {
                localHistoryCacheRef.current = [
                    entry,
                    ...localHistoryCacheRef.current.filter((i) => i.id !== requestId)
                ].slice(0, 500);
            }
            setLocalHistory((prev) => [entry, ...prev.filter((i) => i.id !== requestId)]);
            if (showSuccessToast) {
                toast.success('Your picture is ready!', { id: requestId });
            }
        },
        [clearPending]
    );

    const recoverPendingIfReady = useCallback(
        async (uid: string): Promise<boolean> => {
            if (generatingRef.current) return false;
            if (recoveringPendingRef.current) return false;

            recoveringPendingRef.current = true;
            try {
                const { recoverPendingGeneration } = await loadGenerationRecovery();
                const result = await recoverPendingGeneration({
                    db: firebaseDb,
                    uid,
                    claimRef: completionClaimRef,
                    history: displayHistoryRef.current,
                    matchesRequest: matchesPendingRequest,
                });

                if (result.status === 'complete') {
                    commitPendingToLocalState(result.entry, result.pending.requestId);
                    return true;
                }
                if (result.status === 'failed') {
                    clearPending();
                    if (resumeSessionIdRef.current === result.pending.requestId) {
                        resumeSessionIdRef.current = null;
                    }
                    toast.error(result.message, { id: result.pending.requestId });
                    return true;
                }
                if (result.status === 'busy') return true;
                return false;
            } finally {
                recoveringPendingRef.current = false;
            }
        },
        [commitPendingToLocalState, clearPending]
    );

    useEffect(() => {
        const handleOnline = () => {
            setIsOffline(false);
            enableNetwork(firebaseDb);
            toast.success("Network restored");
            loadLocal();
            const uid = firebaseAuth.currentUser?.uid;
            if (uid) void recoverPendingIfReady(uid);
        };
        const handleOffline = () => { setIsOffline(true); disableNetwork(firebaseDb); toast.error("Offline Mode Active"); };
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, [loadLocal, recoverPendingIfReady]);

    useEffect(() => () => { generationSessionRef.current?.(); }, []);

    /** Re-attach to an in-flight job after navigation refresh */
    useEffect(() => {
        const uid = currentUser?.uid;
        if (!uid || generatingRef.current) return;

        const pending = loadPendingGeneration(uid);
        if (!pending) return;
        if (resumeSessionIdRef.current === pending.requestId) return;

        resumeSessionIdRef.current = pending.requestId;

        let cancelled = false;
        let settled = false;
        let detach: (() => void) | null = null;

        const teardownResumeSession = (keepPending = false) => {
            generatingRef.current = false;
            if (!keepPending) {
                clearPending();
                if (resumeSessionIdRef.current === pending.requestId) {
                    resumeSessionIdRef.current = null;
                }
            }
        };

        const succeedFromListener = async (imageUrl: string, firestoreImageId?: string) => {
            if (cancelled || settled) return;
            try {
                const entry = await finalizeClaimedPendingJob({
                    claimRef: completionClaimRef,
                    requestId: pending.requestId,
                    prompt: pending.prompt,
                    imageUrl,
                    userId: uid,
                    firestoreImageId,
                    params: pending.aspectRatio ? { aspectRatio: pending.aspectRatio } : undefined,
                });
                if (!entry) {
                    if (!cancelled) {
                        settled = true;
                        detach?.();
                        detach = null;
                        generationSessionRef.current = null;
                        teardownResumeSession();
                        resetGenerationUi();
                    }
                    return;
                }
                if (cancelled) return;
                settled = true;
                detach?.();
                detach = null;
                generationSessionRef.current = null;
                teardownResumeSession();
                resetGenerationUi();
                commitPendingToLocalState(entry, pending.requestId);
            } catch (err) {
                console.warn('[Lite] Could not save resumed picture locally:', err);
                if (!cancelled) {
                    toast.error(
                        'Picture finished, but could not save on this device. Check your account online.',
                        { id: pending.requestId }
                    );
                }
            }
        };

        (async () => {
            const recovered = await recoverPendingIfReady(uid);
            if (cancelled) return;
            if (recovered) {
                if (resumeSessionIdRef.current === pending.requestId) {
                    resumeSessionIdRef.current = null;
                }
                return;
            }

            generationSessionRef.current?.();
            generationSessionRef.current = null;

            generatingRef.current = true;
            setGenerating(true);
            setGenerationStage('processing');
            setGenerationProgress(40);
            setActiveGeneration({
                requestId: pending.requestId,
                prompt: pending.prompt,
                aspectRatio: pending.aspectRatio,
            });
            setGenerateStartTime(pending.startedAt);
            toast.loading('Checking on your picture…', { id: pending.requestId });

            const { attachGenerationSession } = await loadGenerationSession();
            detach = attachGenerationSession(firebaseDb, {
                requestId: pending.requestId,
                startedAt: pending.startedAt,
                initialProgressFloor: 40,
                expectedUserId: uid,
                onProgress: (patch) => {
                    setGenerationStage(patch.stage);
                    setGenerationProgress(patch.progress);
                    toast.loading(patch.message, { id: pending.requestId });
                    if (patch.previewUrl) setGenerationPreviewUrl(patch.previewUrl);
                },
                onSuccess: ({ imageUrl, firestoreImageId }) => {
                    succeedFromListener(imageUrl, firestoreImageId);
                },
                onFailed: (message) => {
                    if (settled) return;
                    settled = true;
                    detach?.();
                    detach = null;
                    generationSessionRef.current = null;
                    teardownResumeSession();
                    resetGenerationUi();
                    toast.error(message, { id: pending.requestId });
                },
                onHardTimeout: () => {
                    if (settled) return;
                    teardownResumeSession(true);
                    generationSessionRef.current = () => {
                        settled = true;
                        detach?.();
                        teardownResumeSession();
                    };
                    resetGenerationUi();
                    toast.error('This took too long. Check your profile — it may still finish.', { id: pending.requestId });
                },
                onConnectionError: () => {
                    if (settled) return;
                    toast.loading('Reconnecting…', { id: pending.requestId });
                },
            });

            generationSessionRef.current = () => {
                settled = true;
                detach?.();
                teardownResumeSession();
            };
        })();

        return () => {
            cancelled = true;
            detach?.();
            detach = null;
            generationSessionRef.current = null;
            generatingRef.current = false;
            if (resumeSessionIdRef.current === pending.requestId) {
                resumeSessionIdRef.current = null;
            }
        };
    }, [currentUser?.uid, resetGenerationUi, clearPending, commitPendingToLocalState, recoverPendingIfReady]);

    useEffect(() => {
        const uid = currentUser?.uid;
        if (!uid || generatingRef.current) return;

        const pending = loadPendingGeneration(uid);
        if (!pending) return;

        const hasMatch = displayHistory.some((item) =>
            matchesPendingRequest(item, pending.requestId) && item.imageUrl
        );
        if (!hasMatch) return;

        void recoverPendingIfReady(uid);
    }, [displayHistory, currentUser?.uid, recoverPendingIfReady, pendingRevision]);

    useEffect(() => {
        const uid = currentUser?.uid;
        if (!uid) return;

        const onVisible = () => {
            if (document.visibilityState !== 'visible') return;
            const now = Date.now();
            if (now - lastVisibilityProbeAtRef.current < VISIBILITY_PROBE_COOLDOWN_MS) return;
            lastVisibilityProbeAtRef.current = now;
            void recoverPendingIfReady(uid);
        };

        document.addEventListener('visibilitychange', onVisible);
        return () => document.removeEventListener('visibilitychange', onVisible);
    }, [currentUser?.uid, recoverPendingIfReady]);

    useEffect(() => {
        const handleStorage = (e: StorageEvent) => {
            if (e.key === 'lite_selected_model' && e.newValue && availableModels.length > 0) {
                const model = availableModels.find(m => m.id === e.newValue);
                if (model) setSelectedModel(model);
            }
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, [availableModels]);

    useEffect(() => {
        setModelsError(null);
        let cancelled = false;

        const pickDefaultModel = (models: AIModel[]) => {
            if (models.length === 0) return;
            const savedId = localStorage.getItem('lite_selected_model');
            const savedModel = models.find(m => m.id === savedId);

            setSelectedModel((current) => {
                const isValid = (m: AIModel | null) => m && models.some((x) => x.id === m.id);
                const activeCurrent = isValid(current) ? current : null;
                if (savedModel) {
                    return activeCurrent ?? savedModel;
                }
                return activeCurrent ?? models[0];
            });
        };

        const cachedAt = Number(localStorage.getItem('lite_cached_models_fetched_at') || '0');
        if (cachedAt && Date.now() - cachedAt < MODEL_CACHE_TTL_MS && availableModels.length > 0) {
            pickDefaultModel(availableModels);
            return () => { cancelled = true; };
        }

        const fetchModels = async () => {
            const modelsRef = collection(firebaseDb, 'models');
            const orderedQuery = query(modelsRef, orderBy('order', 'asc'), limit(30));

            try {
                const snap = await getDocs(orderedQuery);
                if (cancelled) return;
                const models = snap.docs
                    .map((d: any) => ({ id: d.id, ...d.data() } as AIModel))
                    .filter(isClientGenerationModel);
                if (models.length > 0) {
                    setAvailableModels(models);
                    idleSaveToLocalStorage('lite_cached_models', JSON.stringify(models));
                    idleSaveToLocalStorage('lite_cached_models_fetched_at', String(Date.now()));
                    setModelsError(null);
                    pickDefaultModel(models);
                    return;
                }
            } catch (err) {
                console.warn('[Lite] Models fetch failed:', err);
                setAvailableModels(BUILTIN_MODELS);
                setModelsError('Failed to load styles.');
                pickDefaultModel(BUILTIN_MODELS);
            }
        };

        void fetchModels();
        return () => { cancelled = true; };
    }, []);

    useEffect(() => {
        const uid = currentUser?.uid;
        if (!uid) { setHistory([]); return; }

        const cacheKey = `lite_cached_cloud_history_${uid}`;
        const cacheFetchedAtKey = `${cacheKey}_fetched_at`;
        const cached = localStorage.getItem(cacheKey);
        let restoredFromFreshCache = false;
        if (cached) {
            try {
                const parsed = JSON.parse(cached);
                setHistory(parsed);
                const cachedAt = Number(localStorage.getItem(cacheFetchedAtKey) || '0');
                restoredFromFreshCache =
                    Array.isArray(parsed) &&
                    parsed.length >= historyLimit &&
                    cachedAt > 0 &&
                    Date.now() - cachedAt < CLOUD_HISTORY_CACHE_TTL_MS;
            } catch (err) {
                console.warn('[Lite] Parse cached history failed:', err);
            }
        }
        if (restoredFromFreshCache) return;

        let cancelled = false;

        const fetchHistory = async () => {
            const imagesRef = collection(firebaseDb, 'images');
            const orderedQuery = query(
                imagesRef,
                where('userId', '==', uid),
                orderBy('createdAt', 'desc'),
                limit(historyLimit)
            );

            try {
                const snap = await getDocs(orderedQuery);
                if (cancelled) return;
                const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
                setHistory(items);
                idleSaveToLocalStorage(cacheKey, JSON.stringify(items));
                idleSaveToLocalStorage(cacheFetchedAtKey, String(Date.now()));
            } catch (err) {
                console.warn('[Lite] History fetch failed:', err);
            }
        };

        void fetchHistory();
        return () => { cancelled = true; };
    }, [currentUser?.uid, historyLimit]);

    const upsertUserProfile = async (
        uid: string,
        fields: Record<string, unknown>,
        initializeIfMissing?: Record<string, unknown>
    ) => {
        const userRef = doc(firebaseDb, 'users', uid);
        const mergedFields = initializeIfMissing
            ? { ...initializeIfMissing, ...fields }
            : fields;
        await setDoc(userRef, mergedFields, { merge: true });
    };

    const login = async (email: string, pass: string) => {
        await signInWithEmailAndPassword(firebaseAuth, email, pass);
    };
    
    const signup = async (email: string, pass: string, birthday: string) => {
        const res = await createUserWithEmailAndPassword(firebaseAuth, email, pass);
        if (res.user) {
            try {
                const apiCall = httpsCallable(firebaseFunctions, 'api');
                await apiCall({ action: 'initializeUser', birthday });
            } catch (err) {
                console.error('[Lite] User initialization failed:', err);
                await setDoc(doc(firebaseDb, 'users', res.user.uid), {
                    email,
                    birthday,
                    createdAt: serverTimestamp(),
                    tier: 'free',
                    zaps: 10
                }, { merge: true });
            }
        }
    };

    const logout = async () => {
        generationSessionRef.current?.();
        generatingRef.current = false;
        clearPending();
        resetGenerationUi();
        setHistory([]);
        setLocalHistory([]);
        completionClaimRef.current = null;
        resumeSessionIdRef.current = null;
        await signOut(firebaseAuth);
        toast.success("Safe travels.");
    };

    const loginWithGoogle = async () => {
        try {
            const provider = new GoogleAuthProvider();
            const res = await signInWithPopup(firebaseAuth, provider);
            if (res.user) {
                await upsertUserProfile(
                    res.user.uid,
                    {
                        email: res.user.email,
                        lastLogin: serverTimestamp(),
                    },
                    {
                        email: res.user.email,
                        createdAt: serverTimestamp(),
                        tier: 'free',
                        zaps: 10,
                    }
                );
                toast.success(`Welcome back, ${res.user.displayName?.split(' ')[0]}`);
            }
        } catch (err: any) {
            console.error('[Lite Auth Error]', err);
            toast.error(err.message || "The vision was interrupted.");
        }
    };

    const calculateEstimatedCost = (modelId: string, tier: string) => {
        if (modelId === 'anima') return 0;
        const isPremiumUser = tier === 'pro' || tier === 'architect';
        if (['wai-illustrious', 'nova-3d-cg-xl'].includes(modelId)) return 1.0;
        if (isPremiumUser) return 0;
        if (modelId === 'z-image-turbo-a100') return 0.5;
        return 0.25;
    };

    const generate = useCallback(async (prompt: string, params: any = {}): Promise<boolean> => {
        const cleanPrompt = sanitizeInput(prompt);
        if (!cleanPrompt || generatingRef.current || isOffline) return false;

        const uid = firebaseAuth.currentUser?.uid;
        if (!uid || !selectedModel) { toast.error("Identity unknown. Please sign in."); return false; }
        
        const { attachGenerationSession } = await loadGenerationSession();
        const existingPending = loadPendingGeneration(uid);
        if (existingPending) {
            toast.error('You still have a picture in progress.', { id: existingPending.requestId });
            return false;
        }
        
        if (zaps !== 'unlimited' && zaps <= 0) {
            toast.error("You have exhausted your Zaps. Upgrade to continue creating.", { id: 'no-zaps' });
            return false;
        }

        if (Date.now() < cooldownUntil) {
            const remaining = Math.ceil((cooldownUntil - Date.now()) / 1000);
            toast.error(`Service is cooling down. Wait ${remaining}s...`, { id: 'cooldown' });
            return false;
        }

        return new Promise<boolean>((resolve) => {
            let settled = false;
            const safeResolve = (value: boolean) => {
                if (settled) return;
                settled = true;
                resolve(value);
            };

            generatingRef.current = true;
            const requestAspectRatio = normalizeAspectRatio(params?.aspectRatio);
            const requestParams = { ...params, aspectRatio: requestAspectRatio };
            const estimatedCost = calculateEstimatedCost(selectedModel.id, userTier);
            const requestId = `gen_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
            const startedAt = Date.now();

            generationSessionRef.current?.();
            completionClaimRef.current = null;

            setGenerating(true);
            setGenerationStage('submitting');
            setGenerationProgress(10);
            setGenerationPreviewUrl(null);
            setActiveGeneration({ requestId, prompt: cleanPrompt, aspectRatio: requestAspectRatio });
            setGenerateStartTime(startedAt);
            savePending({
                requestId,
                prompt: cleanPrompt,
                startedAt,
                userId: uid,
                aspectRatio: requestAspectRatio,
            });
            toast.loading(messageForStage('submitting'), { id: requestId });

            if (typeof zaps === 'number' && estimatedCost > 0) {
                setZaps(prev => typeof prev === 'number' ? Math.max(0, prev - estimatedCost) : prev);
            }

            let jobUnsub: (() => void) | null = null;
            let idleTick: any = null;
            const softTimeoutIds: any[] = [];
            let apiAccepted = false;
            let sawQueueDoc = false;
            let progressFloor = 10;
            let lastToastMessage = messageForStage('submitting');

            const rollbackCredits = () => {
                if (estimatedCost > 0) setZaps(prev => typeof prev === 'number' ? prev + estimatedCost : prev);
            };

            const finishSession = (options?: { keepPending?: boolean; keepListener?: boolean }) => {
                softTimeoutIds.forEach(clearTimeout);
                if (idleTick) clearInterval(idleTick);
                if (!options?.keepListener && jobUnsub) {
                    jobUnsub();
                    jobUnsub = null;
                }
                generatingRef.current = false;
                if (!options?.keepPending) clearPending();
                if (generationSessionRef.current === finishSession && !options?.keepListener) {
                    generationSessionRef.current = null;
                }
            };

            const failGeneration = (message: string, rollback = !apiAccepted, keepPending = false) => {
                finishSession({ keepPending });
                if (rollback) rollbackCredits();
                resetGenerationUi();
                toast.error(message, { id: requestId });
                setConsecutiveFailures(prev => {
                    const next = prev + 1;
                    if (next >= 3) setCooldownUntil(Date.now() + 120000);
                    return next;
                });
                safeResolve(false);
            };

            const succeedGeneration = async (data: { imageUrl: string; firestoreImageId?: string }) => {
                setGenerationProgress(100);
                try {
                    const entry = await finalizeClaimedPendingJob({
                        claimRef: completionClaimRef,
                        requestId,
                        prompt: cleanPrompt,
                        imageUrl: data.imageUrl,
                        userId: uid,
                        modelId: selectedModel.id,
                        params: requestParams,
                        firestoreImageId: data.firestoreImageId,
                    });
                    finishSession();
                    resetGenerationUi();
                    if (entry) commitPendingToLocalState(entry, requestId);
                    setConsecutiveFailures(0);
                    safeResolve(true);
                } catch (err) {
                    console.warn('[Lite] Save failed:', err);
                    toast.error('Picture finished, but could not save locally.', { id: requestId });
                    safeResolve(false);
                }
            };

            generationSessionRef.current = finishSession;

            idleTick = setInterval(() => {
                if (sawQueueDoc) return;
                progressFloor = smoothIdleProgress(progressFloor);
                setGenerationProgress(progressFloor);
            }, 700);

            softTimeoutIds.push(
                setTimeout(() => {
                    if (sawQueueDoc) return;
                    if (apiAccepted) {
                        progressFloor = monotonicProgress(progressFloor, 32);
                        setGenerationProgress(progressFloor);
                        lastToastMessage = IN_LINE_MESSAGE;
                        toast.loading(IN_LINE_MESSAGE, { id: requestId });
                    } else {
                        lastToastMessage = SLOW_START_MESSAGE;
                        toast.loading(SLOW_START_MESSAGE, { id: requestId });
                    }
                }, 8000),
                setTimeout(() => {
                    toast.loading(LONG_RUNNING_MESSAGE, { id: requestId });
                }, 60000)
            );

            jobUnsub = attachGenerationSession(firebaseDb, {
                requestId,
                startedAt,
                initialProgressFloor: progressFloor,
                expectedUserId: uid,
                onProgress: (patch) => {
                    sawQueueDoc = true;
                    progressFloor = patch.progress;
                    setGenerationStage(patch.stage);
                    setGenerationProgress(patch.progress);
                    if (patch.message !== lastToastMessage) {
                        lastToastMessage = patch.message;
                        toast.loading(patch.message, { id: requestId });
                    }
                    if (patch.previewUrl) {
                        setGenerationPreviewUrl(patch.previewUrl);
                        if (!patch.previewUrl.startsWith('data:')) {
                            preloadImage(getOptimizedImageUrl(patch.previewUrl) || patch.previewUrl);
                        }
                    }
                },
                onSuccess: (payload) => succeedGeneration(payload),
                onFailed: (message) => failGeneration(message || "Something went wrong.", false),
                onHardTimeout: () => {
                    finishSession({ keepPending: true, keepListener: true });
                    resetGenerationUi();
                    toast.error('This took too long. It may still finish.', { id: requestId });
                    safeResolve(false);
                },
                onConnectionError: () => { toast.loading('Reconnecting…', { id: requestId }); },
            });

            const apiCall = httpsCallable(firebaseFunctions, 'api', { timeout: 120000 });
            apiCall({ 
                action: 'createGenerationRequest', 
                prompt: cleanPrompt, 
                modelId: selectedModel.id, 
                requestId, 
                ...requestParams 
            }).then(() => {
                apiAccepted = true;
                progressFloor = monotonicProgress(progressFloor, 28);
                setGenerationStage('queued');
                setGenerationProgress(progressFloor);
                if (lastToastMessage !== messageForStage('queued')) {
                    lastToastMessage = messageForStage('queued');
                    toast.loading(lastToastMessage, { id: requestId });
                }
            }).catch((err: any) => failGeneration(parseCallableError(err)));
        });
    }, [currentUser?.uid, selectedModel, isOffline, loadLocal, cooldownUntil, userTier, zaps, resetGenerationUi, clearPending, savePending, commitPendingToLocalState]);

    const loadMoreHistory = useCallback(() => {
        setHistoryLimit((prev) => Math.min(1000, prev + 50));
    }, []);

    return (
        <LiteContext.Provider value={{ 
            currentUser, availableModels, modelsError, selectedModel, setSelectedModel: selectModel, 
            history, localHistory, displayHistory, loading, generating, generationStage, generationProgress,
            generationPreviewUrl, activeGeneration, pendingGeneration,
            generateStartTime, generate, dismissStuckPending,
            login, signup, logout, loginWithGoogle, isOffline, userTier, zaps,
            addToast,
            sidebarCollapsed,
            toggleSidebar,
            loadMoreHistory
        }}>
            {children}
        </LiteContext.Provider>
    );
}
