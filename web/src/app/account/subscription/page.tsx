'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    Crown, ExternalLink, Loader2, Check, Pause, ArrowDownCircle, Mail, PauseCircle, PlayCircle, ChevronRight,
    CreditCard, Info, AlertTriangle, Sparkles, BarChart3, Clock, ShieldCheck, Settings, ArrowRightCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

const Card = ({ children, title, icon: Icon, className = "" }: { children: React.ReactNode; title?: string; icon?: any; className?: string }) => (
    <div className={`p-6 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl ${className}`}>
        {title && (
            <div className="flex items-center gap-2 mb-4">
                {Icon && <Icon size={18} className="text-zinc-500" />}
                <h3 className="text-sm font-black uppercase tracking-widest text-zinc-400">{title}</h3>
            </div>
        )}
        {children}
    </div>
);

export default function AccountSubscriptionPage() {
    const { userData } = useAuth();
    const router = useRouter();
    const [portalLoading, setPortalLoading] = useState(false);
    const [resumeLoading, setResumeLoading] = useState(false);
    const [reactivating, setReactivating] = useState(false);

    const tier = userData?.tier || 'free';
    const zaps = userData?.zaps ?? 0;
    
    // Dynamic limits based on tier
    const limits = {
        free: { zaps: 10, anima: 20, fast: '0' },
        pro: { zaps: 500, anima: 100, fast: '100' },
        architect: { zaps: 2500, anima: 500, fast: '300' }
    }[tier as 'free' | 'pro' | 'architect'] || { zaps: 10, anima: 20, fast: '0' };

    const maxZaps = limits.zaps;
    // Usage is "Zaps Spent" (max - current)
    const zapsSpent = Math.max(0, maxZaps - zaps);
    const usagePercent = (zapsSpent / maxZaps) * 100;
    
    const pausedUntil = userData?.pausedUntil?.toDate ? userData.pausedUntil.toDate() : null;
    const isPaused = userData?.subscriptionStatus === 'paused' || (pausedUntil && pausedUntil > new Date());

    const planNames: Record<string, string> = { free: 'Dreamer', pro: 'Alchemist', architect: 'Architect' };
    const planColors: Record<string, string> = { free: 'bg-zinc-700', pro: 'bg-purple-500', architect: 'bg-amber-500' };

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

    return (
        <div className="space-y-8 pb-20">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-black tracking-tight mb-2">Billing & Plan</h1>
                    <p className="text-zinc-400 text-sm">Manage your subscription, usage limits, and payment methods.</p>
                </div>
                {tier === 'free' && (
                    <Link
                        href="/pricing/plans"
                        className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-purple-500/20 hover:scale-[1.02] transition-all"
                    >
                        <Crown size={14} /> Upgrade to Alchemist
                    </Link>
                )}
            </header>

            {/* Status Banner */}
            {isPaused && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-1 rounded-3xl bg-gradient-to-r from-amber-500/50 to-orange-500/50"
                >
                    <div className="bg-[#0c0c0e] rounded-[22px] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                                <PauseCircle size={24} />
                            </div>
                            <div>
                                <h4 className="text-lg font-black">Subscription Paused</h4>
                                <p className="text-zinc-400 text-sm">Your access will resume on <span className="text-amber-400 font-bold">{pausedUntil?.toLocaleDateString()}</span>.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleResume}
                            disabled={resumeLoading}
                            className="w-full sm:w-auto py-3 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20"
                        >
                            {resumeLoading ? <Loader2 size={14} className="animate-spin" /> : <><PlayCircle size={16} /> Resume Access Now</>}
                        </button>
                    </div>
                </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Plan Details */}
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Current Plan" icon={Crown} className="relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform duration-700">
                            <Crown size={120} />
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
                            <div className="flex items-center gap-5">
                                <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center text-white shadow-2xl ${planColors[tier]}`}>
                                    <Crown size={32} />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black">{planNames[tier]} Plan</h2>
                                    <p className="text-zinc-500 text-sm font-medium">
                                        {tier === 'free' ? 'Basic generation tools' : 'Pro creator features active'}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-center ${tier === 'free' ? 'bg-white/10 text-zinc-400' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20'}`}>
                                    {userData?.subscriptionStatus === 'active' ? 'Active Subscription' : 'Free Tier'}
                                </span>
                                {tier !== 'free' && (
                                    <p className="text-[10px] text-zinc-500 text-center font-bold">Next renewal: {new Date().toLocaleDateString()}</p>
                                )}
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 text-sm font-medium text-zinc-300">
                                <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                                    <ShieldCheck size={14} className="text-emerald-500" />
                                </div>
                                Commercial usage rights
                            </div>
                            <div className="flex items-center gap-3 text-sm font-medium text-zinc-300">
                                <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                                    <ShieldCheck size={14} className="text-emerald-500" />
                                </div>
                                Private gallery access
                            </div>
                        </div>
                    </Card>

                    <Card title="Usage & Limits" icon={BarChart3}>
                        <div className="space-y-8">
                            <div>
                                <div className="flex justify-between items-end mb-3">
                                    <div>
                                        <h4 className="text-sm font-black mb-0.5">Monthly Zaps</h4>
                                        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-tight">Credits for high-end models</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xl font-black text-white">{zapsSpent.toLocaleString()}</span>
                                        <span className="text-zinc-500 text-xs font-bold ml-1">/ {maxZaps.toLocaleString()}</span>
                                    </div>
                                </div>
                                <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${Math.min(100, usagePercent)}%` }}
                                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                                    />
                                </div>
                                <p className="mt-2 text-[10px] text-zinc-500 font-medium italic flex items-center gap-1">
                                    <Clock size={10} /> Limits reset every 30 days based on your activation date.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-black text-zinc-400 uppercase tracking-widest">Anima Runs</span>
                                        <span className="text-xs font-black text-amber-400">Daily</span>
                                    </div>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-2xl font-black">{limits.anima}</span>
                                        <span className="text-zinc-500 text-[10px] font-bold uppercase">per day</span>
                                    </div>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-black text-zinc-400 uppercase tracking-widest">Fast Runs</span>
                                        <span className="text-xs font-black text-purple-400">Daily</span>
                                    </div>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-2xl font-black">{limits.fast}</span>
                                        <span className="text-zinc-500 text-[10px] font-bold uppercase">per day</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Sidebar Management */}
                <div className="space-y-6">
                    <Card title="Billing Portal" icon={CreditCard}>
                        <p className="text-zinc-500 text-xs mb-5 leading-relaxed">
                            Update your payment method, download past invoices, and manage your Stripe customer profile.
                        </p>
                        <button
                            onClick={handlePortal}
                            disabled={portalLoading}
                            className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all border border-white/5"
                        >
                            {portalLoading ? <Loader2 size={14} className="animate-spin" /> : <><ExternalLink size={14} /> Open Stripe Portal</>}
                        </button>
                    </Card>

                    <Card title="Management" icon={Settings}>
                        <div className="space-y-2">
                            {tier !== 'free' ? (
                                <>
                                    <Link
                                        href="/account/subscription/pause"
                                        className="w-full py-3 px-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] text-white font-bold text-xs flex items-center justify-between group transition-all"
                                    >
                                        <div className="flex items-center gap-3">
                                            <Pause size={14} className="text-amber-400" />
                                            <span>Pause Subscription</span>
                                        </div>
                                        <ChevronRight size={14} className="text-zinc-600 group-hover:translate-x-0.5 transition-transform" />
                                    </Link>
                                    <Link
                                        href="/account/subscription/downgrade"
                                        className="w-full py-3 px-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] text-white font-bold text-xs flex items-center justify-between group transition-all"
                                    >
                                        <div className="flex items-center gap-3">
                                            <ArrowDownCircle size={14} className="text-zinc-400" />
                                            <span>Switch to Lower Tier</span>
                                        </div>
                                        <ChevronRight size={14} className="text-zinc-600 group-hover:translate-x-0.5 transition-transform" />
                                    </Link>
                                    <div className="pt-4 mt-4 border-t border-white/5">
                                        <Link
                                            href="/account/subscription/cancel"
                                            className="w-full py-3 px-4 rounded-xl bg-red-500/5 hover:bg-red-500/10 text-red-400 font-bold text-xs flex items-center justify-between group transition-all border border-red-500/10"
                                        >
                                            <div className="flex items-center gap-3">
                                                <AlertTriangle size={14} />
                                                <span>Cancel Subscription</span>
                                            </div>
                                            <ChevronRight size={14} className="text-red-900/50 group-hover:translate-x-0.5 transition-transform" />
                                        </Link>
                                    </div>
                                </>
                            ) : (
                                <Link
                                    href="/pricing/plans"
                                    className="w-full py-4 px-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 font-bold text-xs flex items-center justify-between group transition-all"
                                >
                                    <div className="flex items-center gap-3">
                                        <Sparkles size={14} />
                                        <span>View Upgrade Options</span>
                                    </div>
                                    <ChevronRight size={14} className="text-purple-500 group-hover:translate-x-0.5 transition-transform" />
                                </Link>
                            )}
                        </div>
                    </Card>

                    {userData?.subscriptionStatus === 'inactive' && tier === 'free' && (
                        <Card className="border-emerald-500/20 bg-emerald-500/[0.03]">
                            <h4 className="text-sm font-black text-emerald-400 mb-1 flex items-center gap-2">
                                <Sparkles size={14} /> Welcome back!
                            </h4>
                            <p className="text-zinc-500 text-[10px] leading-relaxed mb-4">
                                Your account data is safe. Reactivate now to restore your professional generation limits.
                            </p>
                            <button
                                onClick={handleReactivate}
                                disabled={reactivating}
                                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
                            >
                                {reactivating ? <Loader2 size={12} className="animate-spin" /> : <><PlayCircle size={14} /> Reactivate Now</>}
                            </button>
                        </Card>
                    )}
                </div>
            </div>

            {/* Retention / Enterprise Footer */}
            <footer className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 rounded-[32px] bg-gradient-to-br from-zinc-900 to-black border border-white/5 flex flex-col justify-between items-start">
                    <div>
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                            <Info size={20} className="text-zinc-400" />
                        </div>
                        <h4 className="text-lg font-black mb-2">Need help with your plan?</h4>
                        <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                            Our team can help you find the right setup for your creative workflow or assist with billing questions.
                        </p>
                    </div>
                    <Link href="mailto:support@dreambeesai.com" className="text-zinc-300 hover:text-white font-bold text-xs flex items-center gap-2 group underline-offset-4 hover:underline">
                        Talk to Support <ArrowRightCircle size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                </div>

                <div className="p-8 rounded-[32px] bg-gradient-to-br from-purple-500/10 to-indigo-500/5 border border-purple-500/10 flex flex-col justify-between items-start">
                    <div>
                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                            <Crown size={20} className="text-purple-400" />
                        </div>
                        <h4 className="text-lg font-black mb-2 text-purple-200">DreamBees for Teams</h4>
                        <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                            Scale your agency with dedicated GPU clusters, private model hosting, and multi-seat management.
                        </p>
                    </div>
                    <Link href="/pricing/enterprise" className="px-5 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-black text-[10px] uppercase tracking-widest transition-all">
                        Learn about Enterprise
                    </Link>
                </div>
            </footer>
        </div>
    );
}
