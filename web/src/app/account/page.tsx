'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Crown, Zap, Image as ImageIcon, Clock, ChevronRight, Loader2, ArrowRight, Plus, Sparkles,
    Download, LayoutGrid, Rocket, Gift, Wallet, Settings
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, getCountFromServer, getDocs, limit, orderBy } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import toast from 'react-hot-toast';

export default function AccountProfilePage() {
    const { user, userData } = useAuth();
    const [imageCount, setImageCount] = useState<number | null>(null);
    const [userImages, setUserImages] = useState<any[]>([]);
    const [imagesLoading, setImagesLoading] = useState(false);
    const [claimLoading, setClaimLoading] = useState(false);

    const tier = userData?.tier || 'free';
    const zaps = userData?.zaps ?? (tier === 'free' ? 10 : 'unlimited');
    const maxZaps = tier === 'free' ? 10 : tier === 'pro' ? 1000 : 'unlimited';

    const displayName = userData?.displayName || user?.displayName || user?.email?.split('@')[0] || '';
    const memberSince = userData?.createdAt?.toDate ? userData.createdAt.toDate().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'May 2026';

    const today = new Date();
    const todayStr = `${today.getUTCFullYear()}-${(today.getUTCMonth() + 1).toString().padStart(2, '0')}-${today.getUTCDate().toString().padStart(2, '0')}`;
    const animaCount = userData?.animaDate === todayStr ? (userData?.animaCount || 0) : 0;
    const animaLimit = tier === 'architect' ? 50 : tier === 'pro' ? 15 : 5;

    useEffect(() => {
        if (!user) return;
        setImagesLoading(true);
        (async () => {
            try {
                const q = query(collection(db, 'images'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'), limit(8));
                const snap = await getDocs(q);
                setUserImages(snap.docs.slice(0, 8).map(d => ({ id: d.id, ...d.data() })));
                const countQuery = query(collection(db, 'images'), where('userId', '==', user.uid));
                const countSnap = await getCountFromServer(countQuery);
                setImageCount(countSnap.data().count);
            } catch (err) {
                console.error('Failed to load images', err);
            } finally {
                setImagesLoading(false);
            }
        })();
    }, [user]);

    const handleClaimDailyZaps = async () => {
        setClaimLoading(true);
        try {
            const claim = httpsCallable(functions, 'api');
            const res: any = await claim({ action: 'claimDailyZaps' });
            if (res.data?.success) toast.success(res.data.message || 'Claimed 10 Zaps!');
            else throw new Error(res.data?.message || 'Failed');
        } catch (err: any) {
            toast.error(err.message || 'Failed to claim');
        } finally {
            setClaimLoading(false);
        }
    };

    const lowBalance = typeof zaps === 'number' && zaps < 15 && !userData?.autoReplenishEnabled;
    const alreadyClaimedToday = userData?.lastDailyClaimId === `${today.getUTCFullYear()}${(today.getUTCMonth() + 1).toString().padStart(2, '0')}${today.getUTCDate().toString().padStart(2, '0')}`;

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Hero Welcome */}
            <header className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
                <div className="flex items-center gap-6">
                    <div className="relative group">
                        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-400 via-purple-500 to-indigo-600 p-[2px] shadow-2xl shadow-purple-500/20 group-hover:scale-105 transition-transform duration-500">
                            <div className="w-full h-full rounded-[22px] bg-[#070708] flex items-center justify-center text-4xl font-black uppercase text-white overflow-hidden relative">
                                {displayName?.[0] || 'D'}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                            </div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-amber-500 text-black p-1.5 rounded-xl border-4 border-[#070708] shadow-lg">
                            <Zap size={14} fill="currentColor" />
                        </div>
                    </div>
                    <div>
                        <h1 className="text-3xl md:text-5xl font-black tracking-tighter mb-1 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                            Hey, {displayName}
                        </h1>
                        <p className="text-zinc-500 text-sm font-medium flex items-center gap-2">
                            <span>Member of the hive since {memberSince}</span>
                            <span className="w-1 h-1 rounded-full bg-zinc-800" />
                            <span className="text-amber-500 font-bold uppercase text-[10px] tracking-widest">{tier} Plan</span>
                        </p>
                    </div>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <Link
                        href="/downloads"
                        className="flex-1 md:flex-none py-3 px-6 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold text-sm transition-all border border-white/5 flex items-center justify-center gap-2"
                    >
                        <Download size={16} /> Workspace
                    </Link>
                    <Link
                        href="/account/settings"
                        className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-white transition-all border border-white/5 flex items-center justify-center"
                    >
                        <Settings size={20} />
                    </Link>
                </div>
            </header>

            {/* Quick Status Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatusCard
                    title="Available Credits"
                    value={zaps === 'unlimited' ? '∞' : zaps}
                    label="Zaps"
                    icon={Wallet}
                    color="amber"
                    href="/account/credits"
                />
                <StatusCard
                    title="Total Creations"
                    value={imageCount ?? '—'}
                    label="Assets"
                    icon={LayoutGrid}
                    color="purple"
                    href="/account/api"
                />
                <StatusCard
                    title="Daily Fair-Use"
                    value={`${animaCount}/${animaLimit}`}
                    label="Anima Runs"
                    icon={Rocket}
                    color="indigo"
                    href="/account/subscription"
                />
                <StatusCard
                    title="Active Plan"
                    value={tier === 'free' ? 'Dreamer' : tier === 'pro' ? 'Alchemist' : 'Architect'}
                    label="Premium Hive"
                    icon={Crown}
                    color="emerald"
                    href="/account/subscription"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Low balance banner */}
                    {lowBalance && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="p-6 rounded-[32px] border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-transparent flex flex-col md:flex-row items-center justify-between gap-6"
                        >
                            <div className="flex items-center gap-4 text-left">
                                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0 shadow-inner">
                                    <Zap size={24} fill="currentColor" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-black text-amber-400">Low Energy Warning</h4>
                                    <p className="text-zinc-400 text-sm leading-tight mt-0.5">
                                        You only have {typeof zaps === 'number' ? zaps.toFixed(1) : '0'} Zaps left. Top up to keep the hive humming.
                                    </p>
                                </div>
                            </div>
                            <Link
                                href="/account/credits"
                                className="w-full md:w-auto py-3 px-8 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-amber-500/20 transition-all hover:-translate-y-0.5"
                            >
                                Refill Energy
                            </Link>
                        </motion.div>
                    )}

                    {/* Studio Preview */}
                    <section className="p-8 rounded-[40px] border border-white/5 bg-white/[0.02] backdrop-blur-3xl overflow-hidden relative">
                        <div className="flex items-center justify-between mb-8 relative z-10">
                            <div>
                                <h3 className="text-xl font-black flex items-center gap-3">
                                    <ImageIcon size={22} className="text-purple-500" /> Recent Creations
                                </h3>
                                <p className="text-zinc-500 text-xs font-medium mt-1 uppercase tracking-widest">Workspace Gallery</p>
                            </div>
                            <Link href="/downloads" className="text-xs font-black text-zinc-400 hover:text-white flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl transition-all border border-white/5">
                                Open Studio <ArrowRight size={14} />
                            </Link>
                        </div>

                        {imagesLoading ? (
                            <div className="flex flex-col items-center justify-center py-20 gap-4">
                                <Loader2 size={32} className="animate-spin text-purple-500" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Retrieving artifacts...</span>
                            </div>
                        ) : userImages.length === 0 ? (
                            <div className="text-center py-20 bg-black/20 rounded-3xl border border-dashed border-white/10">
                                <ImageIcon size={48} className="mx-auto text-zinc-700 mb-4" />
                                <p className="text-zinc-500 text-sm font-medium mb-6">Your gallery is waiting for its first masterpiece.</p>
                                <Link href="/downloads" className="py-3 px-8 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-black uppercase tracking-[0.2em] inline-flex items-center gap-3 shadow-lg shadow-purple-500/20">
                                    Launch Desktop Client <Download size={16} />
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {userImages.map((img) => (
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        key={img.id}
                                        className="relative rounded-[20px] overflow-hidden aspect-square border border-white/5 group bg-black shadow-xl"
                                    >
                                        <img src={img.imageUrl} alt={img.prompt || 'AI art'} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                                        <div className="absolute inset-0 p-4 flex flex-col justify-end text-left translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                            <p className="text-[10px] text-white font-bold line-clamp-2 leading-tight">"{img.prompt}"</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

                <div className="space-y-6">
                    {/* Rewards Card */}
                    {tier === 'free' && (
                        <section className="p-8 rounded-[40px] border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-transparent relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-6 opacity-[0.05] group-hover:scale-110 transition-transform duration-1000">
                                <Gift size={120} />
                            </div>
                            <div className="relative z-10 flex flex-col h-full">
                                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-black flex items-center justify-center mb-6 shadow-xl shadow-amber-500/20">
                                    <Zap size={22} fill="currentColor" />
                                </div>
                                <h4 className="text-2xl font-black text-white mb-2 leading-tight">Daily Honey</h4>
                                <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                                    Claim your daily 10 Zaps reward to keep your creativity flowing.
                                </p>
                                <button
                                    onClick={handleClaimDailyZaps}
                                    disabled={claimLoading || alreadyClaimedToday}
                                    className="w-full py-4 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-600 text-black font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-xl shadow-amber-500/10 active:scale-95"
                                >
                                    {claimLoading ? (
                                        <Loader2 size={16} className="animate-spin" />
                                    ) : alreadyClaimedToday ? (
                                        'Refilled Today'
                                    ) : (
                                        <>Claim 10 Zaps <Plus size={16} /></>
                                    )}
                                </button>
                            </div>
                        </section>
                    )}

                    {/* Limits Visualization */}
                    <section className="p-8 rounded-[40px] border border-white/5 bg-white/[0.02] backdrop-blur-3xl">
                        <h3 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500 mb-8 flex items-center gap-2">
                            <Clock size={14} /> Fair-Use Limits
                        </h3>

                        <div className="space-y-8">
                            <div>
                                <div className="flex justify-between items-end mb-3">
                                    <div>
                                        <h4 className="text-xs font-black text-white">Interactive Anima</h4>
                                        <p className="text-[10px] text-zinc-500 font-bold">Daily Free Generations</p>
                                    </div>
                                    <span className="text-xs font-black text-amber-500">{animaCount} / {animaLimit}</span>
                                </div>
                                <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden p-[2px] border border-white/5">
                                    <div
                                        className="h-full bg-gradient-to-r from-amber-500 to-orange-600 rounded-full transition-all duration-1000 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
                                        style={{ width: `${Math.min(100, (animaCount / animaLimit) * 100)}%` }}
                                    />
                                </div>
                            </div>

                            <div className="p-5 rounded-3xl bg-white/5 border border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                                        <Sparkles size={18} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-xs font-black">Unlimited for Pro</h4>
                                        <p className="text-[9px] text-zinc-500 leading-tight">Remove limits and gain priority queue access.</p>
                                    </div>
                                    <Link href="/pricing/plans" className="p-2 text-zinc-400 hover:text-white transition-all">
                                        <ChevronRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Support & Community */}
                    <div className="p-6 rounded-[32px] border border-white/5 bg-white/[0.01] flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                                <ImageIcon size={18} className="text-zinc-500" />
                            </div>
                            <span className="text-xs font-black text-zinc-400">Need help?</span>
                        </div>
                        <Link href="mailto:support@dreambeesai.com" className="text-[10px] font-black uppercase tracking-widest text-zinc-300 hover:text-white underline underline-offset-4">
                            Contact Hive
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatusCard({ title, value, label, icon: Icon, color, href }: { title: string; value: string | number; label: string; icon: any; color: string; href: string }) {
    const colors: any = {
        amber: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
        purple: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
        indigo: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
        emerald: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    };

    return (
        <Link href={href} className="p-6 rounded-[32px] border border-white/5 bg-white/[0.03] hover:bg-white/[0.06] transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-[0.02] group-hover:scale-110 transition-transform duration-700">
                <Icon size={64} />
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-6 shadow-sm ${colors[color]}`}>
                <Icon size={20} />
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-1">{title}</div>
            <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-white tracking-tighter">{value}</span>
                <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">{label}</span>
            </div>
        </Link>
    );
}
