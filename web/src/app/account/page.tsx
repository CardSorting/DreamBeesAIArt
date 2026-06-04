'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Crown, Zap, Image as ImageIcon, Clock, ChevronRight, Loader2, ArrowRight, Plus, Sparkles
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
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Welcome back, {displayName}</h1>
                <p className="text-zinc-400 text-sm">Here is your studio at a glance.</p>
            </header>

            {/* Low balance banner */}
            {lowBalance && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 rounded-2xl border border-amber-500/35 bg-amber-500/10 flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                    <div className="flex items-center gap-3 text-left">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                            <Zap size={18} fill="currentColor" />
                        </div>
                        <div>
                            <h4 className="text-sm font-black">Running low on Zaps</h4>
                            <p className="text-zinc-400 text-xs mt-0.5">
                                {typeof zaps === 'number' ? zaps.toFixed(1) : '0'} Zaps remaining. Top up to keep creating.
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto shrink-0">
                        <Link
                            href="/account/subscription"
                            className="flex-1 sm:flex-none py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest text-center"
                        >
                            Enable auto-replenish
                        </Link>
                        <Link
                            href="/account/credits"
                            className="flex-1 sm:flex-none py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest text-center"
                        >
                            Buy credits
                        </Link>
                    </div>
                </motion.div>
            )}

            {/* Identity + Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                    <h3 className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-4">Identity</h3>
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-purple-500 flex items-center justify-center text-2xl font-black uppercase">
                            {displayName?.[0] || 'D'}
                        </div>
                        <div>
                            <div className="text-lg font-black">{displayName}</div>
                            <div className="text-zinc-500 text-xs font-medium">{user?.email}</div>
                        </div>
                    </div>
                    <div className="mt-4 space-y-2 text-xs">
                        <div className="flex justify-between py-2 border-b border-white/5">
                            <span className="text-zinc-500 font-bold uppercase tracking-wider">Member since</span>
                            <span className="font-bold">{memberSince}</span>
                        </div>
                        <div className="flex justify-between py-2">
                            <span className="text-zinc-500 font-bold uppercase tracking-wider">Plan</span>
                            <span className="font-bold capitalize">
                                {tier === 'free' ? 'Dreamer' : tier === 'pro' ? 'Alchemist Pro' : 'Architect'}
                            </span>
                        </div>
                    </div>
                </section>

                <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col">
                    <h3 className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-4">Usage stats</h3>
                    <p className="text-zinc-400 text-xs leading-relaxed mb-4">
                        You are on the <strong>{tier === 'free' ? 'Dreamer' : tier === 'pro' ? 'Alchemist' : 'Architect'}</strong> plan. You have generated a total of <strong>{imageCount ?? '—'}</strong> assets.
                    </p>
                    <div className="grid grid-cols-2 gap-3 mt-auto">
                        <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-center">
                            <div className="text-[9px] font-black uppercase text-zinc-500 mb-1">Total</div>
                            <div className="text-xl font-black text-amber-500">{imageCount ?? '—'}</div>
                        </div>
                        <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-center">
                            <div className="text-[9px] font-black uppercase text-zinc-500 mb-1">Zaps</div>
                            <div className="text-xl font-black text-purple-500">{zaps === 'unlimited' ? '∞' : zaps}</div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Daily limits */}
            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                        <h3 className="text-sm font-black flex items-center gap-2">
                            <Clock size={16} className="text-amber-400" /> Daily fair-use allocations
                        </h3>
                        <p className="text-zinc-500 text-[10px] mt-0.5">Resets at 00:00 UTC. Current time: {new Date().toUTCString().slice(17, 22)} UTC.</p>
                    </div>
                    {tier !== 'architect' && (
                        <Link href="/account/subscription" className="text-[10px] font-black text-amber-400 hover:text-amber-300 flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full shrink-0">
                            Increase limits <ChevronRight size={10} />
                        </Link>
                    )}
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-left">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h4 className="text-xs font-black">Anima free generations</h4>
                            <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Free interactive runs</span>
                        </div>
                        <span className="text-[10px] font-black text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">
                            {animaCount} / {animaLimit} today
                        </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                        <div
                            className="h-full bg-amber-400 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(100, (animaCount / animaLimit) * 100)}%` }}
                        />
                    </div>
                </div>
            </section>

            {/* Daily reward */}
            {tier === 'free' && (
                <section className="p-6 rounded-3xl border border-amber-500/20 bg-amber-500/5 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3 text-left">
                        <div className="w-10 h-10 rounded-2xl bg-amber-500 flex items-center justify-center text-black shrink-0">
                            <Zap size={20} fill="black" />
                        </div>
                        <div>
                            <h4 className="text-sm font-black flex items-center gap-2">
                                Daily reward
                                <span className="text-[9px] font-black uppercase tracking-widest bg-amber-500 text-black px-2 py-0.5 rounded-full">+10 Zaps</span>
                            </h4>
                            <p className="text-zinc-400 text-xs mt-0.5">Claim 10 free daily Zaps. Never expire.</p>
                        </div>
                    </div>
                    <button
                        onClick={handleClaimDailyZaps}
                        disabled={claimLoading || alreadyClaimedToday}
                        className="w-full md:w-auto py-2.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0 flex items-center justify-center gap-2"
                    >
                        {claimLoading ? <Loader2 size={12} className="animate-spin" /> : alreadyClaimedToday ? 'Already claimed' : 'Claim daily Zaps'}
                    </button>
                </section>
            )}

            {/* Recent gallery */}
            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-sm font-black mb-4 flex items-center gap-2">
                    <ImageIcon size={16} className="text-purple-400" /> Recent creations
                </h3>
                {imagesLoading ? (
                    <div className="flex justify-center py-10">
                        <Loader2 size={28} className="animate-spin text-purple-500" />
                    </div>
                ) : userImages.length === 0 ? (
                    <div className="text-center py-10 text-zinc-500 text-xs font-medium">
                        <p className="mb-3">No creations yet. Launch the desktop workspace to start.</p>
                        <Link href="/downloads" className="py-2 px-4 rounded-xl bg-purple-600 text-white text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-2">
                            Get desktop client <ArrowRight size={12} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {userImages.map((img) => (
                            <div key={img.id} className="relative rounded-xl overflow-hidden aspect-square border border-white/10 group bg-black">
                                <img src={img.imageUrl} alt={img.prompt || 'AI art'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-end text-left">
                                    <p className="text-[9px] text-zinc-300 font-bold line-clamp-3">"{img.prompt}"</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
