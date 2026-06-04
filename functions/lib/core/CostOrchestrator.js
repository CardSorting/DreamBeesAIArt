/**
 * Core Service: Cost Orchestrator
 * Orchestrates cost validation and calculation
 *
 * HARDENED: Zero-latency via flattened User document usage tracking.
 * ALIGNED: Uses ZAP_COSTS from lib/costs.ts exclusively.
 */
import { MODEL_CATEGORIES, MODEL_COSTS } from '../lib/modelConventions.js';
export class CostOrchestrator {
    /**
     * Calculate final generation cost based on model and user status
     */
    static calculateFinalCost(modelId, isPremiumUser, aspectRatio, userData, isApiKeyRequest = false) {
        const now = new Date();
        const todayStr = `${now.getUTCFullYear()}-${(now.getUTCMonth() + 1).toString().padStart(2, '0')}-${now.getUTCDate().toString().padStart(2, '0')}`;
        const userTier = userData?.tier || 'free';
        // 1. Handle Anima model (free but not unlimited)
        if (modelId === 'anima') {
            const animaDate = userData?.animaDate;
            const animaCount = userData?.animaCount || 0;
            const currentTodayCount = (animaDate === todayStr) ? animaCount : 0;
            let freeLimit = 5; // Default Free tier limit
            let overageCost = MODEL_COSTS.STANDARD; // 0.25 zaps
            if (userTier === 'architect') {
                freeLimit = 50;
                overageCost = 0.05;
            }
            else if (userTier === 'pro') {
                freeLimit = 15;
                overageCost = 0.1;
            }
            // B2B API Key requests always pay the flat developer rate with zero daily caps
            if (isApiKeyRequest) {
                return overageCost;
            }
            if (currentTodayCount < freeLimit) {
                return 0;
            }
            return overageCost;
        }
        // 2. ULTRA tier (ideogram-4-nf4) is running on H100
        if (MODEL_CATEGORIES.ULTRA.includes(modelId)) {
            if (userTier === 'architect')
                return 0.8; // 60% discount
            if (userTier === 'pro')
                return 1.5; // 25% discount
            return MODEL_COSTS.ULTRA; // 2.0 zaps
        }
        // 3. PREMIUM tier (wai-illustrious, nova-3d-cg-xl) runs on A100
        if (MODEL_CATEGORIES.PREMIUM.includes(modelId)) {
            if (userTier === 'architect')
                return 0.4; // 60% discount
            if (userTier === 'pro')
                return 0.75; // 25% discount
            return MODEL_COSTS.PREMIUM; // 1.0 zaps
        }
        // 4. FAST (z-image-turbo-a100) and STANDARD tiers
        if (isPremiumUser) {
            const fairUseLimit = userTier === 'architect' ? 300 : 100;
            const overageCost = userTier === 'architect' ? 0.05 : 0.1;
            // B2B API Key requests always pay the flat developer rate with zero daily caps
            if (isApiKeyRequest) {
                return overageCost;
            }
            // Enforce daily fair-use cap of standard/fast generations
            const stdFastDate = userData?.stdFastDate;
            const stdFastCount = userData?.stdFastCount || 0;
            const currentTodayCount = (stdFastDate === todayStr) ? stdFastCount : 0;
            if (currentTodayCount < fairUseLimit) {
                return 0; // Free under fair use daily cap
            }
            return overageCost;
        }
        if (MODEL_CATEGORIES.FAST.includes(modelId)) {
            return MODEL_COSTS.FAST;
        }
        return MODEL_COSTS.STANDARD;
    }
    /**
     * Validate if user has sufficient cost budget for generation
     */
    static async validateGenerationCost(initiatorUid, modelId, aspectRatio, isPremiumUser, database, cachedUserData, // Optional pre-loaded data
    isApiKeyRequest = false) {
        // 1. Doc lookup: Use cache or fetch first
        let userData = cachedUserData;
        if (!userData) {
            const userDoc = await database.collection('users').doc(initiatorUid).get();
            if (!userDoc.exists) {
                return { allowed: false, estimatedCost: 0.25, reason: 'User not found' };
            }
            userData = userDoc.data();
        }
        // 2. Calculate final cost using userData
        const finalCost = this.calculateFinalCost(modelId, isPremiumUser, aspectRatio, userData, isApiKeyRequest);
        const balance = userData.zaps || 0;
        // A. Check balance (Subscribers have 'unlimited' zaps which bypasses the comparison)
        if (balance !== 'unlimited' && balance < finalCost) {
            const balanceStr = typeof balance === 'number' ? balance.toFixed(2) : String(balance);
            return {
                allowed: false,
                estimatedCost: finalCost,
                reason: `Insufficient balance. Available: ${balanceStr}, Required: ${finalCost.toFixed(2)}`
            };
        }
        return { allowed: true, estimatedCost: finalCost };
    }
}
//# sourceMappingURL=CostOrchestrator.js.map