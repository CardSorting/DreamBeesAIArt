'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    Crown, ExternalLink, Loader2, Check, Pause, ArrowDownCircle, Mail, PauseCircle, PlayCircle, ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

export default function AccountSubscriptionPage() {
    const { userData } = useAuth();
    const router = useRouter();
    const [portalLoading, setPortalLoading] = useState(false);
    const [pauseLoading, setPauseLoading] = useState(false);
    const [resumeLoading, setResumeLoading] = useState(false);
    const [reactivating, setReactivating] = useState(false);

    const tier = userData?.tier || 'free';
    const zaps = userData?.zaps ?? 0;
    const maxZaps = tier === 'free' ? 10 : tier === 'pro' ? 1000 : 'unlimited';
    const usagePercent = typeof zaps === 'number' && typeof maxZaps === 'number' ? ((maxZaps - zaps) / maxZaps) * 100 : 0;
    const pausedUntil = userData?.pausedUntil?.toDate ? userData.pausedUntil.toDate() : null;
    const isPaused = userData?.subscriptionStatus === 'paused' || (pausedUntil && pausedUntil > new Date());

    const handlePortal = async () => {
        if (!userData?.stripeCustomerId) {
            router.push('/pricing/plans');
            return;
        }
        setPortalLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'createStripePortalSession', returnUrl: window.location.href });
            if (res.data?.url) window.location.href = res.data.url;
        } catch (err: any) {
            toast.error('Unable to open billing portal');
        } finally {
            setPortalLoading(false);
        }
    };

    const handlePause = async (months: number) => {
        if (!confirm(`Pause your subscription for ${months} month${months > 1 ? 's' : ''}? You can resume anytime from this page.`)) return;
        setPauseLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'pauseSubscription', months });
            if (res.data?.success) {
                toast.success(`Paused until ${new Date(res.data.pausedUntil).toLocaleDateString()}`);
                router.refresh();
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to pause');
        } finally {
            setPauseLoading(false);
        }
    };

    const handleResume = async () => {
        setResumeLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'resumeSubscription' });
            if (res.data?.success) {
                toast.success('Subscription resumed');
                router.refresh();
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to resume');
        } finally {
            setResumeLoading(false);
        }
    };

    const handleReactivate = async () => {
        setReactivating(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'reactivateSubscription' });
            if (res.data?.success) {
                toast.success('Welcome back! Your subscription is active again.');
                router.refresh();
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to reactivate');
        } finally {
            setReactivating(false);
        }
    };

    const planNames: Record<string, string> = { free: 'Dreamer', pro: 'Alchemist', architect: 'Architect' };

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Subscription</h1>
                <p className="text-zinc-400 text-sm">Manage your plan, view usage, and update payment options.</p>
            </header>

            {/* Paused banner */}
            {isPaused && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 rounded-2xl border border-amber-500/30 bg-amber-500/10 flex flex-col sm:flex-row items-center justify-between gap-3"
                >
                    <div className="flex items-center gap-3 text-left">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                            <PauseCircle size={20} />
                        </div>
                        <div>
                            <h4 className="text-sm font-black">Subscription paused</h4>
                            <p className="text-zinc-400 text-xs mt-0.5">Resumes on {pausedUntil?.toLocaleDateString()}.</p>
                        </div>
                    </div>
                    <button
                        onClick={handleResume}
                        disabled={resumeLoading}
                        className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center justify-center gap-2"
                    >
                        {resumeLoading ? <Loader2 size={12} className="animate-spin" /> : <><PlayCircle size={14} /> Resume now</>}
                    </button>
                </motion.div>
            )}

            {/* Current plan + usage */}
            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-base font-black mb-4">Current plan</h3>
                <div className="flex items-center gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white ${tier === 'free' ? 'bg-zinc-700' : 'bg-purple-500'}`}>
                        <Crown size={24} />
                    </div>
                    <div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-purple-400">You are on</div>
                        <div className="text-2xl font-black">{planNames[tier] || 'Dreamer'}</div>
                    </div>
                </div>
                {tier !== 'free' && (
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs font-black">
                            <span>Zaps used this cycle</span>
                            <span className="text-purple-400">
                                {typeof zaps === 'number' && typeof maxZaps === 'number' ? `${(maxZaps - zaps).toFixed(0)} / ${maxZaps}` : '∞'}
                            </span>
                        </div>
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-purple-500 to-amber-500 transition-all duration-1000"
                                style={{ width: `${maxZaps === 'unlimited' ? 100 : Math.min(100, usagePercent)}%` }}
                            />
                        </div>
                        <p className="text-zinc-500 text-[10px] italic">Resets on your monthly billing cycle.</p>
                    </div>
                )}
            </section>

            {/* Quick actions */}
            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-base font-black mb-4">Quick actions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {tier === 'free' ? (
                        <Link
                            href="/pricing/plans"
                            className="p-4 rounded-2xl bg-gradient-to-r from-purple-600/30 to-amber-600/30 border border-purple-500/30 hover:border-purple-500/50 transition-all flex items-center gap-3"
                        >
                            <Crown size={20} className="text-amber-400" />
                            <div className="flex-1 text-left">
                                <div className="text-sm font-black">Upgrade plan</div>
                                <div className="text-[10px] text-zinc-400">Get monthly Zaps & faster speeds</div>
                            </div>
                            <ChevronRight size={16} className="text-zinc-500" />
                        </Link>
                    ) : (
                        <>
                            <Link
                                href="/account/subscription/downgrade"
                                className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center gap-3"
                            >
                                <ArrowDownCircle size={20} className="text-zinc-400" />
                                <div className="flex-1 text-left">
                                    <div className="text-sm font-black">Downgrade</div>
                                    <div className="text-[10px] text-zinc-400">Switch to a lower tier</div>
                                </div>
                                <ChevronRight size={16} className="text-zinc-500" />
                            </Link>
                            <Link
                                href="/account/subscription/pause"
                                className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center gap-3"
                            >
                                <Pause size={20} className="text-amber-400" />
                                <div className="flex-1 text-left">
                                    <div className="text-sm font-black">Pause 1-3 months</div>
                                    <div className="text-[10px] text-zinc-400">Free. Keep your tier & data.</div>
                                </div>
                                <ChevronRight size={16} className="text-zinc-500" />
                            </Link>
                        </>
                    )}
                    <Link
                        href="/account/billing/portal"
                        className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center gap-3"
                    >
                        <ExternalLink size={20} className="text-purple-400" />
                        <div className="flex-1 text-left">
                            <div className="text-sm font-black">Billing portal</div>
                            <div className="text-[10px] text-zinc-400">Invoices, payment method, history</div>
                        </div>
                        <ChevronRight size={16} className="text-zinc-500" />
                    </Link>
                    {tier !== 'free' && (
                        <button
                            onClick={handlePortal}
                            disabled={portalLoading}
                            className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center gap-3 cursor-pointer disabled:opacity-50"
                        >
                            {portalLoading ? <Loader2 size={20} className="animate-spin text-zinc-400" /> : <Check size={20} className="text-emerald-400" />}
                            <div className="flex-1 text-left">
                                <div className="text-sm font-black">Open Stripe portal</div>
                                <div className="text-[10px] text-zinc-400">Manage in Stripe</div>
                            </div>
                            <ExternalLink size={14} className="text-zinc-500" />
                        </button>
                    )}
                </div>
            </section>

            {/* Cancel section */}
            {tier !== 'free' && (
                <section className="p-6 rounded-3xl border border-red-500/20 bg-red-500/[0.03] backdrop-blur-xl">
                    <h3 className="text-base font-black mb-1">Thinking of leaving?</h3>
                    <p className="text-zinc-400 text-xs mb-4">Before you cancel, see what you'd lose — and grab a custom offer to stay.</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                        <Link
                            href="/account/subscription/cancel"
                            className="flex-1 py-3 rounded-2xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-300 font-black text-xs uppercase tracking-widest text-center"
                        >
                            Review retention offers
                        </Link>
                        <Link
                            href="/account/subscription/pause"
                            className="flex-1 py-3 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/25 text-amber-300 font-black text-xs uppercase tracking-widest text-center"
                        >
                            Pause instead
                        </Link>
                    </div>
                </section>
            )}

            {/* Coming back? */}
            {userData?.subscriptionStatus === 'inactive' && (
                <section className="p-6 rounded-3xl border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-xl">
                    <h3 className="text-base font-black mb-1">Welcome back!</h3>
                    <p className="text-zinc-400 text-xs mb-4">Pick up where you left off. Your data and Zaps balance are still here.</p>
                    <button
                        onClick={handleReactivate}
                        disabled={reactivating}
                        className="py-3 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center gap-2"
                    >
                        {reactivating ? <Loader2 size={12} className="animate-spin" /> : <><PlayCircle size={14} /> Reactivate subscription</>}
                    </button>
                </section>
            )}

            {/* Enterprise teaser */}
            <section className="p-6 rounded-3xl border border-amber-500/20 bg-amber-500/5 backdrop-blur-xl">
                <h3 className="text-base font-black flex items-center gap-2">
                    <Crown size={18} className="text-amber-400" /> Need dedicated GPU clusters?
                </h3>
                <p className="text-zinc-400 text-xs mt-1 mb-3">Teams and agencies can scale to dedicated A100/H100 nodes with custom SLAs.</p>
                <Link
                    href="/pricing/enterprise"
                    className="inline-flex items-center gap-2 py-2 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-[10px] uppercase tracking-widest"
                >
                    <Mail size={12} /> Contact sales
                </Link>
            </section>
        </div>
    );
}
