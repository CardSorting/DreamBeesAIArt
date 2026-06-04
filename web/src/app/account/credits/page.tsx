'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Zap, Loader2, ArrowRight, ShoppingCart } from 'lucide-react';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import toast from 'react-hot-toast';

type Pack = { id: string; name: string; zaps: number; price: string; priceId: string; popular?: boolean; bestValue?: boolean; description: string; unitPrice: string };

const PACKS: Pack[] = [
    { id: 'taste', name: 'Taste Test', zaps: 15, price: '1.99', priceId: 'price_1TePpZIA2zQnWbn5YiEaXajs', description: 'Try premium runs for less than a coffee.', unitPrice: '$0.13/Zap' },
    { id: 'starter', name: 'Starter', zaps: 50, price: '4.99', priceId: 'price_1TeOk2IA2zQnWbn5v0I8HQYB', description: 'Try specific styles.', unitPrice: '$0.10/Zap' },
    { id: 'booster', name: 'Pro Booster', zaps: 150, price: '9.99', priceId: 'price_1TeOk3IA2zQnWbn5u8JeE7Z0', popular: true, description: 'Active visual design work.', unitPrice: '$0.067/Zap' },
    { id: 'vault', name: 'Studio Vault', zaps: 350, price: '19.99', priceId: 'price_1TeOk3IA2zQnWbn569bphdyX', description: 'Excellent value booster.', unitPrice: '$0.057/Zap' },
    { id: 'infinite', name: 'Infinite Source', zaps: 1000, price: '49.99', priceId: 'price_1TeOk4IA2zQnWbn5FpxaymDB', description: 'Production workflows.', unitPrice: '$0.050/Zap' },
    { id: 'mystic', name: 'Mystic Bulk', zaps: 2500, price: '99.99', priceId: 'price_1TePpZIA2zQnWbn51HGTpUj6', bestValue: true, description: 'Best per-Zap rate. Studios.', unitPrice: '$0.040/Zap' },
];

export default function AccountCreditsPage() {
    const { userData } = useAuth();
    const [loadingPack, setLoadingPack] = useState<string | null>(null);
    const [customZaps, setCustomZaps] = useState(500);
    const [customLoading, setCustomLoading] = useState(false);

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

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Credits</h1>
                <p className="text-zinc-400 text-sm">Top up your Zaps balance. Zaps never expire.</p>
            </header>

            <section className="p-5 rounded-3xl border border-amber-500/30 bg-amber-500/5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-black shrink-0">
                    <Zap size={22} fill="black" />
                </div>
                <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-amber-400">Current balance</div>
                    <div className="text-2xl font-black">
                        {userData?.zaps === 'unlimited' ? '∞' : (typeof userData?.zaps === 'number' ? userData.zaps.toFixed(0) : 0)} Zaps
                    </div>
                </div>
            </section>

            <section>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {PACKS.map((pack) => (
                        <div
                            key={pack.id}
                            className={`relative p-4 rounded-2xl border ${pack.popular ? 'border-purple-500/40' : pack.bestValue ? 'border-amber-500/40' : 'border-white/10'} bg-white/[0.03] backdrop-blur-xl`}
                        >
                            {pack.popular && <span className="absolute -top-2 left-3 px-2 py-0.5 bg-purple-500 text-white text-[9px] font-black uppercase rounded-full">Popular</span>}
                            {pack.bestValue && <span className="absolute -top-2 left-3 px-2 py-0.5 bg-amber-500 text-black text-[9px] font-black uppercase rounded-full">Best Value</span>}
                            <div className="flex items-center justify-between mb-1">
                                <h3 className="font-black text-sm">{pack.name}</h3>
                                <span className="text-[10px] font-black text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full">{pack.zaps} Zaps</span>
                            </div>
                            <p className="text-zinc-500 text-[10px] mb-2">{pack.description}</p>
                            <div className="text-lg font-black">${pack.price} <span className="text-zinc-500 text-[10px] font-bold">/ {pack.unitPrice}</span></div>
                            <button
                                onClick={() => buy(pack)}
                                disabled={loadingPack === pack.id}
                                className={`mt-3 w-full py-2 rounded-xl font-black text-[10px] uppercase tracking-widest inline-flex items-center justify-center gap-1 disabled:opacity-50 ${pack.popular ? 'bg-purple-500 hover:bg-purple-400 text-white' : pack.bestValue ? 'bg-amber-500 hover:bg-amber-400 text-black' : 'bg-white/10 hover:bg-white/15 text-white'
                                    }`}
                            >
                                {loadingPack === pack.id ? <Loader2 size={12} className="animate-spin" /> : <>Buy <ArrowRight size={10} /></>}
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            <section className="p-5 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-sm font-black mb-3 flex items-center gap-2"><Sparkles size={14} className="text-purple-400" /> Custom amount</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                    <div>
                        <div className="flex justify-between text-[10px] font-black uppercase text-zinc-400 mb-1">
                            <span>Zaps</span>
                            <span className="text-purple-400">{customZaps.toLocaleString()}</span>
                        </div>
                        <input
                            type="range"
                            min={50}
                            max={10000}
                            step={50}
                            value={customZaps}
                            onChange={(e) => setCustomZaps(Number(e.target.value))}
                            className="w-full h-1.5 rounded-full bg-zinc-800 appearance-none cursor-pointer accent-purple-500"
                            aria-label="Custom Zap amount"
                        />
                        <div className="flex justify-between text-[9px] text-zinc-500 font-black mt-1">
                            <span>50</span><span>2,500</span><span>5,000</span><span>10,000</span>
                        </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-black/30 border border-white/5 flex items-center justify-between">
                        <div>
                            <div className="text-[10px] text-zinc-500 font-black uppercase">Total</div>
                            <div className="text-xl font-black">${((customZaps * 5) / 100).toFixed(2)}</div>
                            <div className="text-[10px] text-zinc-500">$0.05/Zap</div>
                        </div>
                        <button
                            onClick={buyCustom}
                            disabled={customLoading || loadingPack !== null}
                            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 font-black text-[10px] uppercase tracking-widest inline-flex items-center gap-2 disabled:opacity-50"
                        >
                            {customLoading ? <Loader2 size={12} className="animate-spin" /> : <><ShoppingCart size={12} /> Buy</>}
                        </button>
                    </div>
                </div>
            </section>

            <p className="text-zinc-500 text-xs text-center">
                Need help? <Link href="/pricing/compare" className="text-amber-400 hover:underline">Compare plans</Link> or <Link href="/pricing/enterprise" className="text-amber-400 hover:underline">contact enterprise sales</Link>.
            </p>
        </div>
    );
}
