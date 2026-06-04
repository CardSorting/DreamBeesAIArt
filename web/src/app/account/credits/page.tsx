'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Zap, Loader2, ArrowRight, ShoppingCart, RefreshCw, Settings, Info, CreditCard, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import toast from 'react-hot-toast';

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

type Pack = { id: string; name: string; zaps: number; price: string; priceId: string; popular?: boolean; bestValue?: boolean; description: string; unitPrice: string };

const PACKS: Pack[] = [
    { id: 'taste', name: 'Taste Test', zaps: 15, price: '1.99', priceId: 'price_1TePpZIA2zQnWbn5YiEaXajs', description: 'Try specific styles.', unitPrice: '$0.13/Zap' },
    { id: 'starter', name: 'Starter Pack', zaps: 50, price: '4.99', priceId: 'price_1TeOk2IA2zQnWbn5v0I8HQYB', description: 'Try specific styles.', unitPrice: '$0.10/Zap' },
    { id: 'booster', name: 'Pro Booster', zaps: 150, price: '9.99', priceId: 'price_1TeOk3IA2zQnWbn5u8JeE7Z0', popular: true, description: 'Active design work.', unitPrice: '$0.067/Zap' },
    { id: 'vault', name: 'Studio Vault', zaps: 350, price: '19.99', priceId: 'price_1TeOk3IA2zQnWbn569bphdyX', description: 'Excellent value.', unitPrice: '$0.057/Zap' },
    { id: 'infinite', name: 'Infinite Source', zaps: 1000, price: '49.99', priceId: 'price_1TeOk4IA2zQnWbn5FpxaymDB', description: 'Production work.', unitPrice: '$0.050/Zap' },
    { id: 'mystic', name: 'Mystic Bulk', zaps: 2500, price: '99.99', priceId: 'price_1TePpZIA2zQnWbn51HGTpUj6', bestValue: true, description: 'Best per-Zap rate.', unitPrice: '$0.040/Zap' },
];

export default function AccountCreditsPage() {
    const { userData } = useAuth();
    const [loadingPack, setLoadingPack] = useState<string | null>(null);
    const [customZaps, setCustomZaps] = useState(500);
    const [customLoading, setCustomLoading] = useState(false);

    // Auto-Replenish State
    const [autoEnabled, setAutoEnabled] = useState(userData?.autoReplenishEnabled || false);
    const [autoThreshold, setAutoThreshold] = useState(userData?.autoReplenishThreshold || 20);
    const [autoPack, setAutoPack] = useState(userData?.autoReplenishPack || 'booster');
    const [savingAuto, setSavingAuto] = useState(false);

    const buy = async (pack: Pack) => {
        setLoadingPack(pack.id);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({
                action: 'createStripeCheckout',
                priceId: pack.priceId,
                successUrl: window.location.origin + '/account/credits?success=true',
                cancelUrl: window.location.origin + '/account/credits?canceled=true',
                mode: 'payment',
            });
            if (res.data?.url) window.location.href = res.data.url;
        } catch (err: any) {
            toast.error(err.message || 'Payment portal unavailable');
        } finally {
            setLoadingPack(null);
        }
    };

    const buyCustom = async () => {
        setCustomLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({
                action: 'createDynamicCreditPack',
                zaps: customZaps,
                successUrl: window.location.origin + '/account/credits?success=true',
                cancelUrl: window.location.origin + '/account/credits?canceled=true',
            });
            if (res.data?.url) window.location.href = res.data.url;
        } catch (err: any) {
            toast.error(err.message || 'Payment portal unavailable');
        } finally {
            setCustomLoading(false);
        }
    };

    const saveAutoReplenish = async () => {
        setSavingAuto(true);
        try {
            const fn = httpsCallable(functions, 'api');
            await fn({
                action: 'updateAutoReplenishSettings',
                enabled: autoEnabled,
                threshold: autoThreshold,
                pack: autoPack,
            });
            toast.success('Auto-replenish settings saved');
        } catch (err: any) {
            toast.error(err.message || 'Failed to update auto-replenish');
        } finally {
            setSavingAuto(false);
        }
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <header>
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                    Get More Zaps
                </h1>
                <p className="text-zinc-500 text-sm font-medium">Refill your energy to keep creating. Zaps never expire and roll over monthly.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Balance & Stats */}
                <div className="lg:col-span-2 space-y-8">
                    <section className="p-10 rounded-[48px] border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent flex flex-col sm:flex-row items-center justify-between gap-8 relative overflow-hidden group">
                        <div className="absolute -bottom-20 -right-20 opacity-[0.03] group-hover:scale-110 group-hover:rotate-12 transition-all duration-1000 rotate-12">
                            <Zap size={300} fill="white" />
                        </div>
                        <div className="flex items-center gap-8 relative z-10">
                            <div className="w-24 h-24 rounded-[32px] bg-amber-500 shadow-[0_0_50px_-10px_rgba(245,158,11,0.5)] flex items-center justify-center text-black shrink-0 group-hover:scale-105 transition-transform">
                                <Zap size={48} fill="black" />
                            </div>
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500/80 mb-2">Current Energy Balance</div>
                                <div className="text-6xl font-black text-white flex items-baseline gap-3 tracking-tighter">
                                    {userData?.zaps === 'unlimited' ? '∞' : (typeof userData?.zaps === 'number' ? userData.zaps.toFixed(0) : 0)}
                                    <span className="text-2xl text-amber-500/50 uppercase tracking-widest font-bold">Zaps</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2 relative z-10">
                            <span className="px-5 py-2 rounded-full bg-amber-500/10 text-amber-500 text-[10px] font-black uppercase tracking-[0.2em] border border-amber-500/20 text-center backdrop-blur-xl">
                                Permanent Credit
                            </span>
                            <p className="text-[10px] text-zinc-600 text-center font-bold">No expiration date</p>
                        </div>
                    </section>

                    {/* Auto-Replenish Card */}
                    <Card title="Smart Refill" icon={RefreshCw} subtitle="Auto-Replenish">
                        <div className="space-y-8">
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 rounded-3xl bg-white/[0.03] border border-white/5">
                                <div className="max-w-md">
                                    <h4 className="text-white font-black text-sm mb-1">Stay Powered Up</h4>
                                    <p className="text-zinc-500 text-xs leading-relaxed">
                                        Automatically top up your balance when it falls below a certain threshold. Never pause your workflow.
                                    </p>
                                </div>
                                <button
                                    onClick={() => setAutoEnabled(!autoEnabled)}
                                    className={`relative w-14 h-7 rounded-full transition-all duration-300 shrink-0 ${autoEnabled ? 'bg-purple-600 shadow-[0_0_15px_rgba(147,51,234,0.4)]' : 'bg-zinc-800'}`}
                                >
                                    <div className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-all duration-300 ${autoEnabled ? 'left-8' : 'left-1'}`} />
                                </button>
                            </div>

                            {autoEnabled && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-8"
                                >
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 block ml-2">Trigger Threshold</label>
                                        <div className="relative">
                                            <select
                                                value={autoThreshold}
                                                onChange={(e) => setAutoThreshold(Number(e.target.value))}
                                                className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl px-5 py-4 text-sm font-black text-white outline-none focus:border-purple-500/50 transition-all appearance-none cursor-pointer"
                                            >
                                                <option value={10}>10 Zaps</option>
                                                <option value={20}>20 Zaps (Recommended)</option>
                                                <option value={50}>50 Zaps</option>
                                                <option value={100}>100 Zaps</option>
                                            </select>
                                            <ChevronRight className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-600 rotate-90" size={16} />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 block ml-2">Refill Pack</label>
                                        <div className="relative">
                                            <select
                                                value={autoPack}
                                                onChange={(e) => setAutoPack(e.target.value)}
                                                className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl px-5 py-4 text-sm font-black text-white outline-none focus:border-purple-500/50 transition-all appearance-none cursor-pointer"
                                            >
                                                {PACKS.filter(p => p.id !== 'taste').map(p => (
                                                    <option key={p.id} value={p.id}>{p.name} ({p.zaps} Zaps)</option>
                                                ))}
                                            </select>
                                            <ChevronRight className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-600 rotate-90" size={16} />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
                                <div className="flex items-center gap-3 text-[10px] text-zinc-600 font-black uppercase tracking-widest italic">
                                    <CreditCard size={14} className="text-zinc-700" /> Billed to default card via Stripe
                                </div>
                                <button
                                    onClick={saveAutoReplenish}
                                    disabled={savingAuto}
                                    className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-black text-xs uppercase tracking-[0.2em] transition-all border border-white/5 shadow-lg active:scale-95 disabled:opacity-50"
                                >
                                    {savingAuto ? <Loader2 size={16} className="animate-spin" /> : 'Update Settings'}
                                </button>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Custom Amount Side-Card */}
                <div className="space-y-8">
                    <Card title="Tailored Pack" icon={Sparkles} subtitle="Custom Energy" className="bg-gradient-to-br from-purple-500/10 via-transparent to-transparent">
                        <div className="space-y-10">
                            <div>
                                <div className="flex justify-between items-baseline mb-4">
                                    <span className="text-4xl font-black text-white tracking-tighter">{customZaps.toLocaleString()}</span>
                                    <span className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em]">Zaps</span>
                                </div>
                                <input
                                    type="range"
                                    min={50}
                                    max={10000}
                                    step={50}
                                    value={customZaps}
                                    onChange={(e) => setCustomZaps(Number(e.target.value))}
                                    className="w-full h-2 rounded-full bg-zinc-900 appearance-none cursor-pointer accent-purple-500"
                                />
                                <div className="flex justify-between text-[10px] text-zinc-700 font-black mt-3 uppercase tracking-tighter">
                                    <span>50</span><span>2.5k</span><span>5k</span><span>7.5k</span><span>10k</span>
                                </div>
                            </div>

                            <div className="p-6 rounded-[32px] bg-black/40 border border-white/5 flex items-center justify-between">
                                <div>
                                    <div className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.2em] mb-1">Investment</div>
                                    <div className="text-3xl font-black text-white tracking-tighter">${((customZaps * 5) / 100).toFixed(2)}</div>
                                </div>
                                <button
                                    onClick={buyCustom}
                                    disabled={customLoading}
                                    className="p-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white shadow-2xl shadow-purple-500/40 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                                >
                                    {customLoading ? <Loader2 size={20} className="animate-spin" /> : <ShoppingCart size={22} />}
                                </button>
                            </div>
                            <p className="text-[10px] text-zinc-600 font-medium italic text-center px-4 leading-relaxed">
                                Custom energy packs are priced at a fixed rate of <span className="text-zinc-400 font-bold">$0.05</span> per Zap.
                            </p>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Predefined Packs */}
            <section className="space-y-8 pt-6">
                <div className="flex items-center gap-6">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/5" />
                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Handcrafted Zap Packs</h2>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/5" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PACKS.map((pack) => (
                        <div
                            key={pack.id}
                            className={`group relative p-8 rounded-[40px] border transition-all duration-500 ${pack.popular 
                                ? 'border-purple-500/40 bg-white/[0.04] scale-[1.02] shadow-[0_0_60px_-15px_rgba(139,92,246,0.3)]' 
                                : pack.bestValue 
                                    ? 'border-amber-500/40 bg-white/[0.04] scale-[1.02] shadow-[0_0_60px_-15px_rgba(245,158,11,0.2)]'
                                    : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10'
                            } backdrop-blur-3xl flex flex-col`}
                        >
                            {pack.popular && (
                                <span className="absolute -top-4 left-10 px-4 py-1.5 bg-purple-500 text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-full shadow-2xl">
                                    Recommended Pack
                                </span>
                            )}
                            {pack.bestValue && (
                                <span className="absolute -top-4 left-10 px-4 py-1.5 bg-amber-500 text-black text-[9px] font-black uppercase tracking-[0.2em] rounded-full shadow-2xl">
                                    Best Value Pack
                                </span>
                            )}
                            
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="font-black text-2xl text-white tracking-tight mb-1">{pack.name}</h3>
                                    <p className="text-zinc-500 text-xs font-medium uppercase tracking-widest">{pack.description}</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-black text-white tracking-tighter">${pack.price}</div>
                                    <div className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">{pack.unitPrice}</div>
                                </div>
                            </div>

                            <div className="mt-auto pt-10 flex items-center justify-between gap-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-[18px] bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/10 shadow-inner group-hover:scale-110 transition-transform">
                                        <Zap size={20} fill="currentColor" />
                                    </div>
                                    <div>
                                        <span className="font-black text-xl text-white tracking-tight">{pack.zaps.toLocaleString()}</span>
                                        <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest block ml-0.5">ZAPS</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => buy(pack)}
                                    disabled={loadingPack !== null}
                                    className={`px-8 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] inline-flex items-center gap-3 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 ${pack.popular 
                                        ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-2xl shadow-purple-600/20' 
                                        : pack.bestValue 
                                            ? 'bg-amber-500 hover:bg-amber-400 text-black shadow-2xl shadow-amber-500/20' 
                                            : 'bg-white/5 hover:bg-white/10 text-white border border-white/5'
                                    }`}
                                >
                                    {loadingPack === pack.id ? <Loader2 size={16} className="animate-spin" /> : <>Acquire <ArrowRight size={14} /></>}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Information / Footer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 pt-8 border-t border-white/5">
                <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5 shadow-inner">
                        <Info size={22} className="text-zinc-600" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white mb-2">Zap Consumption</h4>
                        <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
                            Ultra-quality models and complex batch runs consume Zaps. Standard generations are always free for active Alchemist and Architect members.
                        </p>
                    </div>
                </div>
                <div className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5 shadow-inner">
                        <RefreshCw size={22} className="text-zinc-600" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-white">Monthly Rollover</h4>
                        <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
                            Unused Zaps from your monthly plan or credit packs never expire. They accumulate in your hive vault as long as your account is active.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
