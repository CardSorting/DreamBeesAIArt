'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, Zap, ArrowRight, ChevronLeft, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

const PACKS: Record<string, { name: string; zaps: number; price: string; priceId: string; description: string; unitPrice: string }> = {
    taste: { name: 'Taste Test', zaps: 15, price: '1.99', priceId: 'price_1TePpZIA2zQnWbn5YiEaXajs', description: 'Try premium runs for less than a coffee.', unitPrice: '$0.13/Zap' },
    starter: { name: 'Starter Pack', zaps: 50, price: '4.99', priceId: 'price_1TeOk2IA2zQnWbn5v0I8HQYB', description: 'Try specific styles.', unitPrice: '$0.10/Zap' },
    booster: { name: 'Pro Booster', zaps: 150, price: '9.99', priceId: 'price_1TeOk3IA2zQnWbn5u8JeE7Z0', description: 'Active visual design work.', unitPrice: '$0.067/Zap' },
    vault: { name: 'Studio Vault', zaps: 350, price: '19.99', priceId: 'price_1TeOk3IA2zQnWbn569bphdyX', description: 'Excellent value booster.', unitPrice: '$0.057/Zap' },
    infinite: { name: 'Infinite Source', zaps: 1000, price: '49.99', priceId: 'price_1TeOk4IA2zQnWbn5FpxaymDB', description: 'Production workflows.', unitPrice: '$0.050/Zap' },
    mystic: { name: 'Mystic Bulk', zaps: 2500, price: '99.99', priceId: 'price_1TePpZIA2zQnWbn51HGTpUj6', description: 'Best per-Zap rate.', unitPrice: '$0.040/Zap' },
};

export default function BuyPackClient() {
    const router = useRouter();
    const params = useParams();
    const packId = String(params?.packId || '');
    const pack = PACKS[packId];
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!pack) {
            router.replace('/account/credits');
        }
    }, [pack, router]);

    if (!pack) return null;

    const handleBuy = async () => {
        if (!user) {
            router.push(`/auth?next=/account/credits/buy/${packId}`);
            return;
        }
        setLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({
                action: 'createStripeCheckout',
                priceId: pack.priceId,
                successUrl: window.location.origin + '/account/credits?success=true',
                cancelUrl: window.location.origin + `/account/credits/buy/${packId}?canceled=true`,
                mode: 'payment',
            });
            if (res.data?.url) window.location.href = res.data.url;
            else throw new Error('Failed');
        } catch (err: any) {
            toast.error(err.message || 'Payment portal unavailable');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Link href="/account/credits" className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white font-bold uppercase tracking-widest mb-6">
                <ChevronLeft size={12} /> Back to credits
            </Link>
            <div className="p-8 rounded-[32px] border border-amber-500/30 bg-amber-500/5 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-black shrink-0">
                        <Zap size={22} fill="black" />
                    </div>
                    <div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-amber-400">Confirm purchase</div>
                        <h1 className="text-2xl font-black">{pack.name}</h1>
                    </div>
                </div>
                <p className="text-zinc-400 text-sm mb-6">{pack.description}</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                        <div className="text-[10px] font-black uppercase text-zinc-500">You get</div>
                        <div className="text-2xl font-black text-amber-400 mt-1">{pack.zaps.toLocaleString()} Zaps</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                        <div className="text-[10px] font-black uppercase text-zinc-500">You pay</div>
                        <div className="text-2xl font-black mt-1">${pack.price}</div>
                        <div className="text-[10px] text-zinc-400 mt-1">{pack.unitPrice}</div>
                    </div>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 space-y-1 mb-6">
                    <div className="flex items-center gap-2"><Shield size={12} /> 14-day no-questions refund</div>
                    <div className="flex items-center gap-2"><Shield size={12} /> Zaps never expire & carry over monthly</div>
                </div>
                <button
                    onClick={handleBuy}
                    disabled={loading}
                    className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black uppercase tracking-widest text-xs inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                    {loading ? <Loader2 size={14} className="animate-spin" /> : <>Pay ${pack.price} via Stripe <ArrowRight size={14} /></>}
                </button>
            </div>
        </div>
    );
}
