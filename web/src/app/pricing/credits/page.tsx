'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    Sparkles, Shield, ArrowRight, Loader2, Check, Zap, Sliders, CreditCard
} from 'lucide-react';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Buy AI Generation Credits | Zap Packs from $1.99 | DreamBees',
    description:
        'One-time credit packs starting at $1.99. 15 to 2,500 Zaps for AI image generation. Zaps never expire and carry over month to month. Best value with bulk packs.',
    alternates: { canonical: '/pricing/credits' },
};

type ZapPack = {
    id: string;
    name: string;
    zaps: number;
    price: string;
    priceId: string;
    description: string;
    popular: boolean;
    bestValue: boolean;
    color: string;
    unitPrice: string;
};

const zapPacks: ZapPack[] = [
    {
        id: 'taste',
        name: 'Taste Test',
        zaps: 15,
        price: '1.99',
        priceId: 'price_taste_test',
        description: 'Try a few premium runs for less than a coffee.',
        popular: false,
        bestValue: false,
        color: 'rgba(255, 255, 255, 0.05)',
        unitPrice: '$0.13/Zap',
    },
    {
        id: 'starter',
        name: 'Starter Pack',
        zaps: 50,
        price: '4.99',
        priceId: 'price_1TeOk2IA2zQnWbn5v0I8HQYB',
        description: 'Ideal for trying out specific styles.',
        popular: false,
        bestValue: false,
        color: 'rgba(255, 255, 255, 0.05)',
        unitPrice: '$0.10/Zap',
    },
    {
        id: 'booster',
        name: 'Pro Booster',
        zaps: 150,
        price: '9.99',
        priceId: 'price_1TeOk3IA2zQnWbn5u8JeE7Z0',
        description: 'Great for active visual design work.',
        popular: true,
        bestValue: false,
        color: 'rgba(139, 92, 246, 0.15)',
        unitPrice: '$0.067/Zap',
    },
    {
        id: 'vault',
        name: 'Studio Vault',
        zaps: 350,
        price: '19.99',
        priceId: 'price_1TeOk3IA2zQnWbn569bphdyX',
        description: 'Excellent value booster for your library.',
        popular: false,
        bestValue: false,
        color: 'rgba(245, 158, 11, 0.12)',
        unitPrice: '$0.057/Zap',
    },
    {
        id: 'infinite',
        name: 'Infinite Source',
        zaps: 1000,
        price: '49.99',
        priceId: 'price_1TeOk4IA2zQnWbn5FpxaymDB',
        description: 'Ultimate power for production workflows.',
        popular: false,
        bestValue: false,
        color: 'rgba(16, 185, 129, 0.12)',
        unitPrice: '$0.050/Zap',
    },
    {
        id: 'mystic',
        name: 'Mystic Bulk',
        zaps: 2500,
        price: '99.99',
        priceId: 'price_mystic_bulk',
        description: 'Best per-Zap rate. For studios and teams.',
        popular: false,
        bestValue: true,
        color: 'rgba(251, 191, 36, 0.16)',
        unitPrice: '$0.040/Zap',
    },
];

const FAQ = [
    {
        q: 'Do Zaps expire?',
        a: 'No. Zaps from credit packs never expire. They carry over as long as your account is active. Only the monthly allotment included with a paid subscription expires at the end of each billing cycle.',
    },
    {
        q: 'Can I buy Zaps as a gift?',
        a: 'Not yet. We are working on a gift-card flow. In the meantime, you can top up your own account and share access with team members via the Architect plan.',
    },
    {
        q: 'What is the difference between a Zap pack and a subscription?',
        a: 'Zap packs are one-time purchases that never expire — perfect for occasional or project-based work. Subscriptions (Alchemist/Architect) include a monthly allotment of Zaps plus daily free Fast/Standard runs and a discount on overage usage. Most active creators combine both.',
    },
    {
        q: 'Is there a refund policy?',
        a: 'Yes. We offer a 14-day no-questions-asked refund on any credit pack. Open a billing portal session from your account to request a refund.',
    },
    {
        q: 'Do you offer team or enterprise pricing?',
        a: 'Yes. Visit /pricing/enterprise to talk to our team about dedicated GPU clusters, custom model hosting, and seat-based pricing.',
    },
];

export default function PricingCreditsPage() {
    const [loadingPack, setLoadingPack] = useState<string | null>(null);
    const [customZaps, setCustomZaps] = useState<number>(500);
    const [customLoading, setCustomLoading] = useState(false);
    const { user } = useAuth();
    const router = useRouter();

    const customDollars = ((customZaps * 5) / 100).toFixed(2);
    const customUnit = (5 / 100).toFixed(3);

    const handleBuyPack = async (pack: ZapPack) => {
        if (!user) {
            router.push('/auth?next=/pricing/credits');
            return;
        }
        setLoadingPack(pack.id);
        try {
            const createStripeCheckout = httpsCallable(functions, 'api');
            const res: any = await createStripeCheckout({
                action: 'createStripeCheckout',
                priceId: pack.priceId,
                successUrl: window.location.origin + '/account/credits?success=true',
                cancelUrl: window.location.origin + '/pricing/credits?canceled=true',
                mode: 'payment',
            });
            if (res.data?.url) {
                window.location.href = res.data.url;
            } else {
                throw new Error('Failed to create checkout session');
            }
        } catch (err: any) {
            console.error(err);
            toast.error(err.message || 'Payment portal unavailable');
        } finally {
            setLoadingPack(null);
        }
    };

    const handleBuyCustom = async () => {
        if (!user) {
            router.push('/auth?next=/pricing/credits');
            return;
        }
        setCustomLoading(true);
        try {
            const createDynamicPack = httpsCallable(functions, 'api');
            const res: any = await createDynamicPack({
                action: 'createDynamicCreditPack',
                zaps: customZaps,
                successUrl: window.location.origin + '/account/credits?success=true',
                cancelUrl: window.location.origin + '/pricing/credits?canceled=true',
            });
            if (res.data?.url) {
                window.location.href = res.data.url;
            } else {
                throw new Error('Failed to create custom pack checkout');
            }
        } catch (err: any) {
            console.error(err);
            toast.error(err.message || 'Payment portal unavailable');
        } finally {
            setCustomLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
            <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(251,191,36,0.08)] blur-[120px] pointer-events-none" />
            <div className="fixed bottom-[-200px] right-[-180px] w-[400px] h-[400px] rounded-full bg-[rgba(139,92,246,0.10)] blur-[120px] pointer-events-none" />

            <SiteHeader />

            <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-5xl mx-auto w-full">
                <nav aria-label="breadcrumb" className="text-xs text-zinc-500 mb-6 font-bold uppercase tracking-widest">
                    <Link href="/pricing" className="hover:text-amber-400 transition-colors">Pricing</Link>
                    <span className="mx-2">/</span>
                    <span className="text-zinc-300">Credits</span>
                </nav>

                <div className="text-center mb-10">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 text-amber-200 text-xs font-bold mb-4"
                    >
                        <Zap size={14} fill="currentColor" /> Credit Packs
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 }}
                        className="text-3xl md:text-5xl font-black tracking-tight mb-3"
                    >
                        Buy Zaps. Never lose them.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed"
                    >
                        One-time credit packs for AI image generation. Zaps never expire, carry over month to month, and work on every model in the studio.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 }}
                        className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-300 text-xs font-bold"
                    >
                        <Shield size={12} /> 14-day no-questions refund on every pack
                    </motion.div>
                </div>

                {/* Pack grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {zapPacks.map((pack, index) => {
                        const disabled = loadingPack !== null || customLoading;
                        return (
                            <motion.article
                                key={pack.id}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.12 + index * 0.05 }}
                                className={`relative p-5 rounded-3xl border flex flex-col justify-between ${pack.popular
                                    ? 'border-purple-500/40 ring-1 ring-purple-500/30'
                                    : pack.bestValue
                                        ? 'border-amber-500/40 ring-1 ring-amber-500/30'
                                        : 'border-white/10'
                                    } bg-white/[0.03] backdrop-blur-xl hover:border-white/20 transition-all hover:scale-[1.015] duration-200`}
                                style={{ background: `linear-gradient(160deg, ${pack.color}, transparent 80%)` }}
                            >
                                {pack.popular && (
                                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-purple-500 text-white text-[10px] font-black uppercase tracking-wider rounded-full">
                                        Most Popular
                                    </span>
                                )}
                                {pack.bestValue && !pack.popular && (
                                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-amber-500 text-black text-[10px] font-black uppercase tracking-wider rounded-full">
                                        Best Value
                                    </span>
                                )}

                                <div>
                                    <div className="flex items-center justify-between mb-2 gap-2">
                                        <h3 className="text-base font-black leading-tight">{pack.name}</h3>
                                        <div className="flex items-center gap-1 text-amber-400 font-bold text-[10px] bg-amber-400/10 px-2.5 py-0.5 rounded-full shrink-0">
                                            <Sparkles size={10} fill="currentColor" /> {pack.zaps.toLocaleString()} Zaps
                                        </div>
                                    </div>
                                    <p className="text-zinc-500 text-[11px] leading-relaxed mb-4">{pack.description}</p>
                                </div>

                                <div className="mt-auto">
                                    <div className="mb-4">
                                        <span className="text-2xl font-black">${pack.price}</span>
                                        <span className="text-zinc-500 text-[10px] font-bold ml-1">one-time</span>
                                        <div className="text-[10px] text-zinc-500 font-bold mt-1">{pack.unitPrice}</div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleBuyPack(pack)}
                                        disabled={disabled}
                                        className={`w-full py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer ${pack.popular
                                            ? 'bg-purple-500 hover:bg-purple-400 text-white'
                                            : pack.bestValue
                                                ? 'bg-amber-500 hover:bg-amber-400 text-black'
                                                : 'bg-white/10 hover:bg-white/15 text-white'
                                            }`}
                                    >
                                        {loadingPack === pack.id ? (
                                            <Loader2 size={12} className="animate-spin" />
                                        ) : (
                                            <>
                                                Buy {pack.zaps.toLocaleString()} Zaps
                                                <ArrowRight size={12} />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* Custom amount slider */}
                <motion.section
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-12 p-6 md:p-8 rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-xl"
                >
                    <div className="flex flex-col lg:flex-row gap-8 items-center">
                        <div className="flex-1 text-left space-y-3">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/25 bg-purple-500/10 text-purple-200 text-[10px] font-black uppercase tracking-wider">
                                <Sliders size={10} /> Custom Amount
                            </div>
                            <h3 className="text-xl font-black">Build your own pack</h3>
                            <p className="text-zinc-400 text-xs leading-relaxed max-w-md">
                                Need a non-standard amount? Pick between <strong>50 and 10,000 Zaps</strong>. Locked at $0.05 per Zap — same rate as our Infinite Source pack.
                            </p>
                        </div>

                        <div className="w-full lg:w-[420px] p-5 rounded-2xl bg-black/40 border border-white/5 space-y-4">
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-400">
                                <span>Generations / pack</span>
                                <span className="text-purple-400">{customZaps.toLocaleString()} Zaps</span>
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
                            <div className="flex justify-between text-[9px] text-zinc-500 font-black">
                                <span>50</span>
                                <span>2,500</span>
                                <span>5,000</span>
                                <span>10,000</span>
                            </div>

                            <div className="flex items-end justify-between pt-3 border-t border-white/5">
                                <div>
                                    <div className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Total</div>
                                    <div className="text-2xl font-black text-white">${customDollars}</div>
                                    <div className="text-[10px] text-zinc-500 font-bold">{customUnit}/Zap</div>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleBuyCustom}
                                    disabled={customLoading || loadingPack !== null}
                                    className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer text-white"
                                >
                                    {customLoading ? (
                                        <Loader2 size={12} className="animate-spin" />
                                    ) : (
                                        <>
                                            <CreditCard size={12} /> Buy custom pack
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* FAQ */}
                <section className="mt-20">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl font-black tracking-tight">Credit pack FAQ</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {FAQ.map((item, i) => (
                            <div key={i} className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 text-left">
                                <h3 className="font-black text-sm text-white mb-2 flex items-start gap-2">
                                    <Check size={14} className="text-amber-400 mt-0.5 shrink-0" /> {item.q}
                                </h3>
                                <p className="text-zinc-400 text-xs leading-relaxed">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTAs */}
                <section className="mt-16 p-8 rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-xl text-center">
                    <h3 className="text-xl font-black mb-2">Need more than credits?</h3>
                    <p className="text-zinc-400 text-sm mb-6 max-w-md mx-auto">
                        Active creators usually save more with the Alchemist or Architect subscription. Compare plans or talk to our team about enterprise.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <Link
                            href="/pricing/plans"
                            className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 font-black text-xs uppercase tracking-widest text-white transition-all"
                        >
                            Compare subscription plans
                        </Link>
                        <Link
                            href="/pricing/enterprise"
                            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 font-black text-xs uppercase tracking-widest text-white transition-all"
                        >
                            Contact enterprise
                        </Link>
                    </div>
                </section>

                <p className="mt-12 flex items-center justify-center gap-2 text-zinc-500 text-xs font-medium">
                    <Shield size={14} className="text-amber-500/80 shrink-0" />
                    Payments encrypted and processed by Stripe.
                </p>
            </main>

            <SiteFooter />
        </div>
    );
}
