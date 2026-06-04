'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield, Sparkles, Loader2, ExternalLink, Pause, ArrowDownCircle, Heart, ChevronLeft, Check, Crown
} from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

type Step = 'intro' | 'reason' | 'offer' | 'done';
type Offer = 'discount-30' | 'switch-monthly' | 'pause' | 'bonus-zaps' | 'support' | 'discount-50';

const REASONS = [
    { id: 'expensive', label: 'It is too expensive / budget constraints', offer: 'discount-30' as Offer },
    { id: 'underused', label: 'I do not generate enough assets to justify the price', offer: 'pause' as Offer },
    { id: 'short-project', label: 'I needed it for a short-term project and finished it', offer: 'switch-monthly' as Offer },
    { id: 'competitor', label: 'I found a competitor product that fits better', offer: 'bonus-zaps' as Offer },
    { id: 'bugs', label: 'I am experiencing technical bugs or speed issues', offer: 'support' as Offer },
    { id: 'other', label: 'Other reason', offer: 'discount-50' as Offer },
];

const OFFER_COPY: Record<Offer, { title: string; desc: string; cta: string; tone: 'emerald' | 'amber' | 'purple' }> = {
    'discount-30': { title: '30% off for 3 months', desc: 'Stay on your current plan and we will apply a 30% discount to your next 3 billing cycles. No questions asked.', cta: 'Claim 30% off', tone: 'emerald' },
    'switch-monthly': { title: 'Switch to monthly billing', desc: 'Move from annual to monthly so you only pay for what you need. You can switch back anytime.', cta: 'Switch to monthly', tone: 'purple' },
    'pause': { title: 'Pause for 1-3 months', desc: 'Free. Keep your tier benefits, your data, and your Zaps balance. Resume anytime from this page.', cta: 'Pause subscription', tone: 'amber' },
    'bonus-zaps': { title: '+200 bonus Zaps', desc: 'Take 200 bonus Zaps and test a different model or workflow. Comes with a 1-on-1 onboarding call.', cta: 'Claim bonus + call', tone: 'purple' },
    'support': { title: 'Escalate to engineering', desc: 'Tell us the bug and we will personally triage. You will get a written response within 24h.', cta: 'Open priority ticket', tone: 'emerald' },
    'discount-50': { title: '50% off next month', desc: 'Try DreamBees for half the price next month. We will email you a 50%-off coupon right now.', cta: 'Claim 50% off', tone: 'emerald' },
};

export default function CancelSubscriptionPage() {
    const { userData } = useAuth();
    const router = useRouter();
    const [step, setStep] = useState<Step>('intro');
    const [reason, setReason] = useState<string>('');
    const [offer, setOffer] = useState<Offer>('discount-30');
    const [claimLoading, setClaimLoading] = useState(false);
    const [portalLoading, setPortalLoading] = useState(false);
    const [claimedOffer, setClaimedOffer] = useState<{ label: string; bonusZaps: number } | null>(null);

    const tier = userData?.tier || 'free';
    const zaps = typeof userData?.zaps === 'number' ? userData.zaps : 0;

    // Fire a "cancel_started" event on mount (analytics)
    useEffect(() => {
        try {
            const fn = httpsCallable(functions, 'api');
            fn({ action: 'logChurnEvent', type: 'cancel_started' }).catch(() => { });
        } catch { }
    }, []);

    const goReason = () => {
        try {
            const fn = httpsCallable(functions, 'api');
            fn({ action: 'logChurnEvent', type: 'cancel_completed', metadata: { abandoned: false } }).catch(() => { });
        } catch { }
        setStep('reason');
    };

    const onSelectReason = (reasonId: string, offerId: Offer) => {
        setReason(reasonId);
        setOffer(offerId);
        try {
            const fn = httpsCallable(functions, 'api');
            fn({ action: 'logChurnEvent', type: 'cancel_reason_selected', reason: reasonId }).catch(() => { });
        } catch { }
        setStep('offer');
    };

    const claimOffer = async () => {
        setClaimLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'claimRetentionOffer', offer, reason });
            if (res.data?.success) {
                setClaimedOffer({ label: res.data.label, bonusZaps: res.data.bonusZaps });
                toast.success(res.data.label + ' applied!');
                setStep('done');
                // Refresh user data
                setTimeout(() => router.push('/account/subscription'), 1800);
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to claim');
        } finally {
            setClaimLoading(false);
        }
    };

    const goToCancel = async () => {
        setPortalLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'createStripePortalSession', returnUrl: window.location.origin + '/account/subscription' });
            if (res.data?.url) {
                window.location.href = res.data.url;
            } else {
                toast.error('Unable to open billing portal');
            }
        } catch (err: any) {
            toast.error('Open the Stripe portal from your subscription page instead.');
            router.push('/account/subscription');
        } finally {
            setPortalLoading(false);
        }
    };

    const copy = OFFER_COPY[offer];
    const toneClass = copy.tone === 'emerald' ? 'border-emerald-500/30 bg-emerald-500/5' : copy.tone === 'amber' ? 'border-amber-500/30 bg-amber-500/5' : 'border-purple-500/30 bg-purple-500/5';
    const iconClass = copy.tone === 'emerald' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : copy.tone === 'amber' ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' : 'text-purple-400 bg-purple-500/10 border-purple-500/20';

    return (
        <div className="max-w-2xl mx-auto">
            <Link href="/account/subscription" className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white font-bold uppercase tracking-widest mb-6">
                <ChevronLeft size={12} /> Back to subscription
            </Link>

            <AnimatePresence mode="wait">
                {step === 'intro' && (
                    <motion.div
                        key="intro"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        className="p-8 rounded-[32px] border border-red-500/20 bg-red-500/[0.02] backdrop-blur-xl text-center"
                    >
                        <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-500 mb-4 animate-pulse">
                            <Shield size={28} />
                        </div>
                        <h1 className="text-2xl font-black mb-2">Before you cancel...</h1>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                            By cancelling, your subscription benefits will be downgraded to the free tier at the end of your billing cycle. You will lose:
                        </p>
                        <ul className="text-left space-y-2 bg-white/5 border border-white/5 p-5 rounded-2xl text-xs text-zinc-300 font-medium mb-6">
                            <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">✕</span> Daily free allocations ({tier === 'architect' ? '300' : '100'} runs fast/standard daily)</li>
                            <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">✕</span> Monthly Zaps refresh ({tier === 'architect' ? '2,500' : '500'} Zaps)</li>
                            {tier === 'architect' && <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">✕</span> 60% developer flat-rate API discounts & active keys</li>}
                            <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">✕</span> Unused monthly credits will expire at renewal</li>
                            {typeof zaps === 'number' && zaps > 0 && (
                                <li className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">✕</span> <strong>{zaps.toFixed(0)} Zaps</strong> currently in your balance</li>
                            )}
                        </ul>
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => { try { const fn = httpsCallable(functions, 'api'); fn({ action: 'logChurnEvent', type: 'cancel_abandoned' }).catch(() => { }); } catch { }; router.push('/account/subscription'); }}
                                className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-amber-600 font-black uppercase tracking-widest text-xs hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer text-white"
                            >
                                Keep my membership
                            </button>
                            <button
                                onClick={goReason}
                                className="w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
                            >
                                Continue to cancel
                            </button>
                        </div>
                    </motion.div>
                )}

                {step === 'reason' && (
                    <motion.div
                        key="reason"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        className="p-8 rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl"
                    >
                        <h2 className="text-xl font-black text-center mb-1">Help us improve</h2>
                        <p className="text-zinc-400 text-xs text-center leading-relaxed mb-6">Your reason helps us build a better workspace.</p>
                        <div className="space-y-2">
                            {REASONS.map((r) => (
                                <button
                                    key={r.id}
                                    onClick={() => onSelectReason(r.id, r.offer)}
                                    className="w-full text-left p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/5 text-zinc-300 text-xs font-bold transition-all cursor-pointer"
                                >
                                    {r.label}
                                </button>
                            ))}
                        </div>
                        <button onClick={() => setStep('intro')} className="mt-6 w-full py-2 text-xs font-bold text-zinc-500 hover:text-white cursor-pointer">Back</button>
                    </motion.div>
                )}

                {step === 'offer' && (
                    <motion.div
                        key="offer"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        className={`p-8 rounded-[32px] border ${toneClass} backdrop-blur-xl text-center`}
                    >
                        <div className={`w-16 h-16 mx-auto rounded-full ${iconClass} border flex items-center justify-center mb-4 animate-bounce`}>
                            <Sparkles size={28} />
                        </div>
                        <h2 className="text-2xl font-black mb-2">{copy.title}</h2>
                        <p className="text-zinc-300 text-sm leading-relaxed mb-6">{copy.desc}</p>
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={claimOffer}
                                disabled={claimLoading}
                                className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer text-black ${copy.tone === 'emerald' ? 'bg-emerald-500 hover:bg-emerald-400' : copy.tone === 'amber' ? 'bg-amber-500 hover:bg-amber-400' : 'bg-purple-500 hover:bg-purple-400 text-white'
                                    }`}
                            >
                                {claimLoading ? <Loader2 size={14} className="animate-spin mx-auto" /> : copy.cta}
                            </button>
                            <div className="flex gap-2">
                                <button onClick={() => setStep('reason')} className="flex-1 py-2 text-xs font-bold text-zinc-500 hover:text-white cursor-pointer">Try another reason</button>
                                <button onClick={goToCancel} disabled={portalLoading} className="flex-1 py-2 text-xs font-bold text-zinc-500 hover:text-white cursor-pointer inline-flex items-center justify-center gap-1">
                                    {portalLoading ? <Loader2 size={10} className="animate-spin" /> : <ExternalLink size={10} />} Cancel in Stripe
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {step === 'done' && claimedOffer && (
                    <motion.div
                        key="done"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-8 rounded-[32px] border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-xl text-center"
                    >
                        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-4">
                            <Check size={28} />
                        </div>
                        <h2 className="text-2xl font-black mb-2">You are staying. Thank you.</h2>
                        <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                            We applied <strong>{claimedOffer.label}</strong> to your account.
                            {claimedOffer.bonusZaps > 0 && ` ${claimedOffer.bonusZaps} bonus Zaps have been added.`}
                        </p>
                        <p className="text-zinc-500 text-xs">Redirecting you back to subscription…</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
