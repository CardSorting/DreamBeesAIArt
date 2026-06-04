'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Zap, Loader2, ArrowRight, ShoppingCart, RefreshCw, Settings, Info, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import toast from 'react-hot-toast';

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
        <div className="space-y-8 pb-20">
            <header>
                <h1 className="text-4xl font-black tracking-tight mb-2">Zap Dashboard</h1>
                <p className="text-zinc-400 text-sm font-medium">Manage your generation credits. Zaps never expire and roll over monthly.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Balance & Stats */}
                <div className="lg:col-span-2 space-y-6">
                    <section className="p-8 rounded-[40px] border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-transparent flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden group">
                        <div className="absolute -bottom-10 -right-10 opacity-[0.03] group-hover:scale-110 group-hover:rotate-12 transition-all duration-1000">
                            <Zap size={240} fill="white" />
                        </div>
                        <div className="flex items-center gap-6 relative z-10">
                            <div className="w-20 h-20 rounded-[32px] bg-amber-500 shadow-[0_0_40px_-5px_rgba(245,158,11,0.5)] flex items-center justify-center text-black shrink-0">
                                <Zap size={40} fill="black" />
                            </div>
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-amber-500/80 mb-1">Current Balance</div>
                                <div className="text-5xl font-black flex items-baseline gap-2">
                                    {userData?.zaps === 'unlimited' ? '∞' : (typeof userData?.zaps === 'number' ? userData.zaps.toFixed(0) : 0)}
                                    <span className="text-xl text-amber-500/50">Zaps</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-2 relative z-10">
                            <span className="px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-black uppercase tracking-widest border border-amber-500/20 text-center">
                                Ready to generate
                            </span>
                            <p className="text-[10px] text-zinc-500 text-center font-bold">Credits never expire</p>
                        </div>
                    </section>

                    {/* Auto-Replenish Card */}
                    <Card title="Auto-Replenish" icon={RefreshCw}>
                        <div className="space-y-6">
                            <div className="flex items-start justify-between gap-4">
                                <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
                                    Never run out of Zaps. When your balance falls below your threshold, we'll automatically top it up with your preferred pack.
                                </p>
                                <button
                                    onClick={() => setAutoEnabled(!autoEnabled)}
                                    className={`relative w-12 h-6 rounded-full transition-colors shrink-0 ${autoEnabled ? 'bg-purple-500' : 'bg-zinc-700'}`}
                                >
                                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${autoEnabled ? 'left-7' : 'left-1'}`} />
                                </button>
                            </div>

                            {autoEnabled && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="pt-6 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-6"
                                >
                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 block mb-2">When balance is below</label>
                                        <select
                                            value={autoThreshold}
                                            onChange={(e) => setAutoThreshold(Number(e.target.value))}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm font-bold text-white outline-none focus:border-purple-500/50 transition-all appearance-none cursor-pointer"
                                        >
                                            <option value={10}>10 Zaps</option>
                                            <option value={20}>20 Zaps</option>
                                            <option value={50}>50 Zaps</option>
                                            <option value={100}>100 Zaps</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 block mb-2">Top up with</label>
                                        <select
                                            value={autoPack}
                                            onChange={(e) => setAutoPack(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm font-bold text-white outline-none focus:border-purple-500/50 transition-all appearance-none cursor-pointer"
                                        >
                                            {PACKS.filter(p => p.id !== 'taste').map(p => (
                                                <option key={p.id} value={p.id}>{p.name} ({p.zaps} Zaps)</option>
                                            ))}
                                        </select>
                                    </div>
                                </motion.div>
                            )}

                            <div className="pt-4 flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-bold italic">
                                    <CreditCard size={12} /> Billed to your default payment method
                                </div>
                                <button
                                    onClick={saveAutoReplenish}
                                    disabled={savingAuto}
                                    className="px-6 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50"
                                >
                                    {savingAuto ? <Loader2 size={12} className="animate-spin" /> : 'Save Settings'}
                                </button>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Custom Amount Side-Card */}
                <div className="space-y-6">
                    <Card title="Custom Top-Up" icon={Sparkles} className="bg-gradient-to-br from-purple-500/5 to-transparent">
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between items-baseline mb-3">
                                    <span className="text-2xl font-black">{customZaps.toLocaleString()}</span>
                                    <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest">Zaps</span>
                                </div>
                                <input
                                    type="range"
                                    min={50}
                                    max={10000}
                                    step={50}
                                    value={customZaps}
                                    onChange={(e) => setCustomZaps(Number(e.target.value))}
                                    className="w-full h-1.5 rounded-full bg-zinc-800 appearance-none cursor-pointer accent-purple-500"
                                />
                                <div className="flex justify-between text-[9px] text-zinc-600 font-black mt-2 uppercase tracking-tighter">
                                    <span>50</span><span>2.5k</span><span>5k</span><span>7.5k</span><span>10k</span>
                                </div>
                            </div>

                            <div className="p-4 rounded-2xl bg-black/30 border border-white/5 flex items-center justify-between">
                                <div>
                                    <div className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mb-1">Price</div>
                                    <div className="text-2xl font-black">${((customZaps * 5) / 100).toFixed(2)}</div>
                                </div>
                                <button
                                    onClick={buyCustom}
                                    disabled={customLoading}
                                    className="p-3 rounded-xl bg-purple-500 hover:bg-purple-400 text-white shadow-lg shadow-purple-500/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                                >
                                    {customLoading ? <Loader2 size={16} className="animate-spin" /> : <ShoppingCart size={18} />}
                                </button>
                            </div>
                            <p className="text-[10px] text-zinc-600 font-medium italic text-center">
                                Custom packs are priced at a flat $0.05 per Zap.
                            </p>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Predefined Packs */}
            <section className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-white/5" />
                    <h2 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500">One-Time Zap Packs</h2>
                    <div className="h-px flex-1 bg-white/5" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {PACKS.map((pack) => (
                        <div
                            key={pack.id}
                            className={`group relative p-6 rounded-3xl border transition-all duration-300 ${pack.popular 
                                ? 'border-purple-500/60 ring-4 ring-purple-500/10 bg-white/[0.08] scale-[1.02] shadow-[0_0_40px_-10px_rgba(139,92,246,0.3)]' 
                                : pack.bestValue 
                                    ? 'border-amber-500/60 ring-4 ring-amber-500/10 bg-white/[0.08] scale-[1.02] shadow-[0_0_40px_-10px_rgba(245,158,11,0.2)]'
                                    : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                            } backdrop-blur-xl flex flex-col`}
                        >
                            {pack.popular && (
                                <span className="absolute -top-3 left-6 px-3 py-1 bg-purple-500 text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg">
                                    Recommended
                                </span>
                            )}
                            {pack.bestValue && (
                                <span className="absolute -top-3 left-6 px-3 py-1 bg-amber-500 text-black text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg">
                                    Best Value
                                </span>
                            )}
                            
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-black text-lg mb-1">{pack.name}</h3>
                                    <p className="text-zinc-500 text-xs font-medium leading-tight">{pack.description}</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-2xl font-black">${pack.price}</div>
                                    <div className="text-[10px] text-zinc-500 font-bold">{pack.unitPrice}</div>
                                </div>
                            </div>

                            <div className="mt-auto pt-6 flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                                        <Zap size={14} fill="currentColor" />
                                    </div>
                                    <span className="font-black text-sm">{pack.zaps.toLocaleString()} <span className="text-zinc-500 text-[10px] font-bold">ZAPS</span></span>
                                </div>
                                <button
                                    onClick={() => buy(pack)}
                                    disabled={loadingPack !== null}
                                    className={`px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest inline-flex items-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 ${pack.popular 
                                        ? 'bg-purple-500 hover:bg-purple-400 text-white shadow-lg shadow-purple-500/30' 
                                        : pack.bestValue 
                                            ? 'bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-500/30' 
                                            : 'bg-white/10 hover:bg-white/15 text-white'
                                    }`}
                                >
                                    {loadingPack === pack.id ? <Loader2 size={12} className="animate-spin" /> : <>Buy Pack <ArrowRight size={12} /></>}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Information / Footer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02] flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                        <Info size={20} className="text-zinc-500" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black mb-1">How do credits work?</h4>
                        <p className="text-zinc-500 text-xs leading-relaxed">
                            Different AI models cost different amounts of Zaps based on complexity. Standard runs are often free on paid plans, while Ultra and Premium runs consume Zaps.
                        </p>
                    </div>
                </div>
                <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02] flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                        <Settings size={20} className="text-zinc-500" />
                    </div>
                    <div>
                        <h4 className="text-sm font-black mb-1">Corporate Billing</h4>
                        <p className="text-zinc-500 text-xs leading-relaxed">
                            Need bulk credits for your team or agency? We offer custom invoicing and volume discounts. <Link href="/pricing/enterprise" className="text-amber-400 hover:underline">Contact Sales</Link>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
