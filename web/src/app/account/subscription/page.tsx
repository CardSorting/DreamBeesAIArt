'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    Crown, ExternalLink, Loader2, Check, Pause, ArrowDownCircle, Mail, PauseCircle, PlayCircle, ChevronRight,
    CreditCard, Info, AlertTriangle, Sparkles, BarChart3, Clock, ShieldCheck, Settings, ArrowRightCircle,
    Zap, Rocket, Heart
} from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

const Card = ({ children, title, icon: Icon, className = "", subtitle }: { children: React.ReactNode; title?: string; icon?: any; className?: string; subtitle?: string }) => (
    <div className={`p-8 rounded-[40px] border border-white/5 bg-white/[0.02] backdrop-blur-3xl overflow-hidden relative ${className}`}>
        {title && (
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-xl font-black flex items-center gap-3">
                        {Icon && <Icon size={22} className="text-zinc-500" />}
                        {title}
                    </h3>
                    {subtitle && <p className="text-zinc-500 text-xs font-medium mt-1 uppercase tracking-widest">{subtitle}</p>}
                </div>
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
    const zapsSpent = Math.max(0, maxZaps - zaps);
    const usagePercent = (zapsSpent / maxZaps) * 100;
    
    const pausedUntil = userData?.pausedUntil?.toDate ? userData.pausedUntil.toDate() : null;
    const isPaused = userData?.subscriptionStatus === 'paused' || (pausedUntil && pausedUntil > new Date());

    const planNames: Record<string, string> = { free: 'Dreamer', pro: 'Alchemist', architect: 'Architect' };
    const planColors: Record<string, string> = { free: 'bg-zinc-800', pro: 'bg-gradient-to-br from-purple-500 to-indigo-600', architect: 'bg-gradient-to-br from-amber-400 to-orange-500' };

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
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                        Plan & Usage
                    </h1>
                    <p className="text-zinc-500 text-sm font-medium">Manage your subscription, workspace limits, and billing details.</p>
                </div>
                {tier === 'free' && (
                    <Link
                        href="/pricing/plans"
                        className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 bg-[length:200%_auto] hover:bg-right transition-all duration-500 text-white font-black text-xs uppercase tracking-[0.2em] flex items-center gap-3 shadow-xl shadow-purple-500/20 hover:-translate-y-0.5"
                    >
                        <Crown size={16} /> Upgrade to Alchemist
                    </Link>
                )}
            </header>

            {/* Status Banner */}
            {isPaused && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-1 rounded-[36px] bg-gradient-to-r from-amber-500/40 via-orange-500/40 to-amber-500/40 shadow-2xl shadow-amber-500/10"
                >
                    <div className="bg-[#070708] rounded-[32px] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-[24px] bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
                                <PauseCircle size={32} />
                            </div>
                            <div>
                                <h4 className="text-xl font-black text-white">Access is Paused</h4>
                                <p className="text-zinc-500 text-sm mt-1">Your premium features will resume on <span className="text-amber-500 font-bold">{pausedUntil?.toLocaleDateString()}</span>.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleResume}
                            disabled={resumeLoading}
                            className="w-full md:w-auto py-4 px-8 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-[0.2em] inline-flex items-center justify-center gap-3 transition-all shadow-xl shadow-amber-500/20 active:scale-95"
                        >
                            {resumeLoading ? <Loader2 size={16} className="animate-spin" /> : <><PlayCircle size={18} /> Resume Now</>}
                        </button>
                    </div>
                </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Plan Details */}
                <div className="lg:col-span-2 space-y-8">
                    <Card title="Membership Status" icon={Crown} subtitle="Current Tier" className="group">
                        <div className="absolute -top-20 -right-20 p-20 opacity-[0.02] group-hover:scale-110 transition-transform duration-1000 rotate-12">
                            <Crown size={240} />
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 relative z-10">
                            <div className="flex items-center gap-6">
                                <div className={`w-20 h-20 rounded-[28px] flex items-center justify-center text-white shadow-2xl ${planColors[tier]}`}>
                                    <Crown size={36} />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-white tracking-tight">{planNames[tier]} Plan</h2>
                                    <p className="text-zinc-500 text-sm font-medium mt-1 uppercase tracking-widest">
                                        {tier === 'free' ? 'Standard Creator' : 'Professional Atelier'}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-center border ${tier === 'free' ? 'bg-white/5 text-zinc-500 border-white/10' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]'}`}>
                                    {userData?.subscriptionStatus === 'active' ? 'Active Subscription' : 'Free Forever'}
                                </span>
                                {tier !== 'free' && (
                                    <p className="text-[10px] text-zinc-600 text-center font-bold">Renewal: {new Date().toLocaleDateString()}</p>
                                )}
                            </div>
                        </div>

                        <div className="mt-10 pt-10 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <BenefitItem icon={ShieldCheck} label="Commercial Rights Included" />
                            <BenefitItem icon={ShieldCheck} label="Private Studio Access" />
                            <BenefitItem icon={ShieldCheck} label="Priority GPU Queue" />
                            <BenefitItem icon={ShieldCheck} label="High-Resolution Exports" />
                        </div>
                    </Card>

                    <Card title="Resource Usage" icon={BarChart3} subtitle="Cycle Metrics">
                        <div className="space-y-10">
                            <div>
                                <div className="flex justify-between items-end mb-4">
                                    <div>
                                        <h4 className="text-sm font-black text-white">Monthly Zap Allowance</h4>
                                        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-0.5">Premium Model Credits</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-2xl font-black text-white">{zapsSpent.toLocaleString()}</span>
                                        <span className="text-zinc-500 text-sm font-bold ml-1">/ {maxZaps.toLocaleString()}</span>
                                    </div>
                                </div>
                                <div className="h-3 w-full bg-zinc-900 rounded-full overflow-hidden p-[2px] border border-white/5">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${Math.min(100, usagePercent)}%` }}
                                        className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-500 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                                    />
                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <p className="text-[10px] text-zinc-600 font-medium italic flex items-center gap-1.5">
                                        <Clock size={12} /> Cycle resets every 30 days.
                                    </p>
                                    <Link href="/account/credits" className="text-[10px] font-black uppercase tracking-widest text-amber-500 hover:text-amber-400 transition-colors">
                                        Need more? Get Top-up <ArrowRight size={10} className="inline ml-1" />
                                    </Link>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                                <UsageStat label="Anima Fair-Use" value={limits.anima} type="Daily" color="amber" icon={Rocket} />
                                <UsageStat label="Fast Batch Runs" value={limits.fast} type="Daily" color="purple" icon={Sparkles} />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Sidebar Management */}
                <div className="space-y-8">
                    <Card title="Finance" icon={CreditCard} subtitle="Stripe Portal">
                        <p className="text-zinc-500 text-xs mb-8 leading-relaxed">
                            Update your credit card, download past invoices, and manage your billing address through our secure Stripe portal.
                        </p>
                        <button
                            onClick={handlePortal}
                            disabled={portalLoading}
                            className="w-full py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all border border-white/5 shadow-lg active:scale-95"
                        >
                            {portalLoading ? <Loader2 size={16} className="animate-spin" /> : <><ExternalLink size={16} /> Secure Portal</>}
                        </button>
                    </Card>

                    <Card title="Studio Management" icon={Settings} subtitle="Configuration">
                        <div className="space-y-3">
                            {tier !== 'free' ? (
                                <>
                                    <ManagementLink href="/account/subscription/pause" icon={Pause} label="Pause Subscription" color="amber" />
                                    <ManagementLink href="/account/subscription/downgrade" icon={ArrowDownCircle} label="Downgrade Tier" color="zinc" />
                                    <div className="pt-6 mt-6 border-t border-white/5">
                                        <ManagementLink href="/account/subscription/cancel" icon={AlertTriangle} label="Cancel Subscription" color="red" />
                                    </div>
                                </>
                            ) : (
                                <Link
                                    href="/pricing/plans"
                                    className="w-full py-5 px-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-indigo-500/5 border border-purple-500/20 text-purple-300 font-bold text-sm flex items-center justify-between group transition-all"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                                            <Sparkles size={18} />
                                        </div>
                                        <span>Unlock Pro Features</span>
                                    </div>
                                    <ChevronRight size={18} className="text-purple-500 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            )}
                        </div>
                    </Card>

                    {userData?.subscriptionStatus === 'inactive' && tier === 'free' && (
                        <motion.div
                            whileHover={{ y: -4 }}
                            className="p-8 rounded-[40px] border border-emerald-500/20 bg-emerald-500/[0.03] relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12 group-hover:scale-110 transition-transform">
                                <Sparkles size={100} />
                            </div>
                            <h4 className="text-xl font-black text-emerald-400 mb-2 flex items-center gap-3">
                                <Sparkles size={20} /> Welcome back?
                            </h4>
                            <p className="text-zinc-500 text-xs leading-relaxed mb-8">
                                Your studio data is preserved. Restore your subscription to resume professional creation.
                            </p>
                            <button
                                onClick={handleReactivate}
                                disabled={reactivating}
                                className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
                            >
                                {reactivating ? <Loader2 size={16} className="animate-spin" /> : <><PlayCircle size={18} /> Reactivate Now</>}
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Retention / Enterprise Footer */}
            <footer className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-10 rounded-[48px] bg-[#0c0c0e] border border-white/5 flex flex-col justify-between items-start group">
                    <div>
                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 transition-transform">
                            <Info size={24} className="text-zinc-400" />
                        </div>
                        <h4 className="text-2xl font-black mb-3 text-white">Need Plan Assistance?</h4>
                        <p className="text-zinc-500 text-sm leading-relaxed mb-10 max-w-sm">
                            Our hive engineers can help you find the perfect setup for your workflow or assist with any billing queries.
                        </p>
                    </div>
                    <Link href="mailto:support@dreambeesai.com" className="text-zinc-300 hover:text-white font-black text-xs uppercase tracking-widest flex items-center gap-3 group/link">
                        Talk to Support <ArrowRightCircle size={18} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="p-10 rounded-[48px] bg-gradient-to-br from-purple-500/10 via-indigo-500/5 to-transparent border border-purple-500/10 flex flex-col justify-between items-start group">
                    <div>
                        <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-8 border border-purple-500/20 group-hover:scale-110 transition-transform">
                            <Crown size={24} className="text-purple-400" />
                        </div>
                        <h4 className="text-2xl font-black mb-3 text-purple-100">DreamBees for Teams</h4>
                        <p className="text-zinc-500 text-sm leading-relaxed mb-10 max-w-sm">
                            Scale your studio with private GPU clusters, collaborative studio spaces, and dedicated model hosting.
                        </p>
                    </div>
                    <Link href="/pricing/enterprise" className="px-8 py-3.5 rounded-2xl bg-purple-500 hover:bg-purple-400 text-white font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-xl shadow-purple-500/20 active:scale-95">
                        Enterprise Solutions
                    </Link>
                </div>
            </footer>
        </div>
    );
}

function BenefitItem({ icon: Icon, label }: { icon: any, label: string }) {
    return (
        <div className="flex items-center gap-4 text-sm font-bold text-zinc-300">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20">
                <Icon size={16} className="text-emerald-500" />
            </div>
            {label}
        </div>
    );
}

function UsageStat({ label, value, type, color, icon: Icon }: { label: string, value: string | number, type: string, color: string, icon: any }) {
    const colors: any = {
        amber: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
        purple: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    };
    
    return (
        <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 flex items-center justify-between group">
            <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform ${colors[color]}`}>
                    <Icon size={20} />
                </div>
                <div>
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-0.5">{label}</span>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-white">{value}</span>
                        <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">{type}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ManagementLink({ href, icon: Icon, label, color }: { href: string, icon: any, label: string, color: string }) {
    const colors: any = {
        amber: 'text-amber-400 group-hover:text-amber-300',
        zinc: 'text-zinc-400 group-hover:text-zinc-300',
        red: 'text-red-400 group-hover:text-red-300 bg-red-500/5 border-red-500/10',
    };

    return (
        <Link
            href={href}
            className={`w-full py-4 px-5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] text-white font-bold text-xs flex items-center justify-between group transition-all border border-transparent ${color === 'red' ? 'bg-red-500/5 border-red-500/10' : ''}`}
        >
            <div className="flex items-center gap-4">
                <Icon size={18} className={colors[color]} />
                <span>{label}</span>
            </div>
            <ChevronRight size={18} className="text-zinc-700 group-hover:translate-x-1 transition-transform" />
        </Link>
    );
}
