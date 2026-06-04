'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Sparkles, Shield, ArrowRight, Loader2, Minus, Calculator, Building2, Zap, Clock, BarChart3 } from 'lucide-react';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'AI Art Subscription Plans | Alchemist & Architect Tiers | DreamBees',
    description:
        'Pick the right AI image generation plan. Alchemist ($29/mo) for daily creators, Architect ($99/mo) for production scale and API access. Annual billing saves 20%.',
    alternates: { canonical: '/pricing/plans' },
};

type Plan = {
    name: string;
    price: string;
    priceQuarterly?: string;
    priceAnnual?: string;
    tierKey: 'free' | 'pro' | 'architect';
    tagline: string;
    features: string[];
    cta: string;
    popular: boolean;
    color: string;
    priceId?: string;
    priceIdQuarterly?: string;
    priceIdAnnual?: string;
};

const plans: Plan[] = [
    {
        name: 'Dreamer',
        price: '0',
        tierKey: 'free',
        tagline: 'Explore at your pace',
        features: ['10 daily Zaps reward', '5 daily free Anima runs', 'Standard speed', 'Public gallery'],
        cta: 'Start free',
        popular: false,
        color: 'rgba(255, 255, 255, 0.08)',
    },
    {
        name: 'Alchemist',
        price: '29',
        priceQuarterly: '75',
        priceAnnual: '23',
        tierKey: 'pro',
        tagline: 'For daily creators',
        features: [
            '500 monthly Zaps',
            '100 daily free Fast/Standard runs',
            '15 daily free Anima runs',
            '25% off Premium/Ultra runs',
            'Quarterly billing available',
        ],
        cta: 'Upgrade',
        popular: true,
        color: 'rgba(139, 92, 246, 0.18)',
        priceId: 'price_1TeOk1IA2zQnWbn5V7GsiAB6',
        priceIdQuarterly: 'price_alchemist_quarterly',
        priceIdAnnual: 'price_1TeOk1IA2zQnWbn5V7GsiAB6_annual',
    },
    {
        name: 'Architect',
        price: '99',
        priceAnnual: '79',
        tierKey: 'architect',
        tagline: 'Teams and scale',
        features: [
            '2,500 monthly Zaps',
            '300 daily free Fast/Standard runs',
            '50 daily free Anima runs',
            '60% off Premium/Ultra runs (B2B)',
            'API access & Dedicated GPU Cluster',
            'Unlimited B2B API requests (no daily caps)',
        ],
        cta: 'Scale up',
        popular: false,
        color: 'rgba(251, 191, 36, 0.15)',
        priceId: 'price_1TeOk1IA2zQnWbn5YbTvD7Oj',
        priceIdAnnual: 'price_1TeOk1IA2zQnWbn5YbTvD7Oj_annual',
    },
];

const FEATURE_MATRIX = [
    { row: 'Monthly Zaps included', free: '10 (daily)', pro: '500', arch: '2,500' },
    { row: 'Daily Free Anima Runs', free: '5', pro: '15', arch: '50' },
    { row: 'Daily Free Fast/Standard Runs', free: 'Pay per run', pro: '100', arch: '300' },
    { row: 'Overage Credit Discount', free: '—', pro: '25%', arch: '60% (B2B)' },
    { row: 'GPU Infrastructure', free: 'Shared nodes', pro: 'Priority queue', arch: 'Dedicated cluster' },
    { row: 'API Key Access', free: '—', pro: '—', arch: '✓' },
    { row: 'Uptime SLA', free: '—', pro: 'Best effort', arch: '99.9%' },
    { row: 'Support', free: 'Community', pro: 'Email', arch: 'Slack Connect' },
    { row: 'Commercial Usage Rights', free: '—', pro: '✓', arch: '✓' },
];

export default function PricingPlansPage() {
    const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
    const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'quarterly' | 'annually'>('annually');
    const [discountCode, setDiscountCode] = useState('');
    const [discountApplied, setDiscountApplied] = useState(false);
    const { user } = useAuth();
    const router = useRouter();

    const handleCheckout = async (plan: Plan) => {
        if (!user) {
            router.push('/auth?next=/pricing/plans');
            return;
        }
        if (plan.price === '0') {
            router.push('/account');
            return;
        }
        setLoadingPlan(plan.name);
        try {
            const createStripeCheckout = httpsCallable(functions, 'api');
            const activePriceId =
                billingPeriod === 'annually'
                    ? plan.priceIdAnnual
                    : billingPeriod === 'quarterly'
                        ? plan.priceIdQuarterly
                        : plan.priceId;
            const res: any = await createStripeCheckout({
                action: 'createStripeCheckout',
                priceId: activePriceId,
                successUrl: window.location.origin + '/account/subscription?success=true',
                cancelUrl: window.location.origin + '/pricing/plans?canceled=true',
                mode: 'subscription',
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
            setLoadingPlan(null);
        }
    };

    const applyDiscount = () => {
        const code = discountCode.trim().toUpperCase();
        if (code === 'STUDENT30' || code === 'NONPROFIT30') {
            setDiscountApplied(true);
            toast.success('30% discount applied at checkout.');
        } else if (code) {
            toast.error('Invalid discount code.');
        }
    };

    const showPrice = (plan: Plan) => {
        if (plan.price === '0') return '0';
        if (billingPeriod === 'annually') return plan.priceAnnual ?? plan.price;
        if (billingPeriod === 'quarterly') return plan.priceQuarterly ?? plan.price;
        return plan.price;
    };

    return (
        <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
            <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(139,92,246,0.10)] blur-[120px] pointer-events-none" />
            <div className="fixed bottom-[-200px] right-[-180px] w-[400px] h-[400px] rounded-full bg-[rgba(251,191,36,0.08)] blur-[120px] pointer-events-none" />

            <SiteHeader />

            <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-5xl mx-auto w-full">
                <nav aria-label="breadcrumb" className="text-xs text-zinc-500 mb-6 font-bold uppercase tracking-widest">
                    <Link href="/pricing" className="hover:text-amber-400 transition-colors">Pricing</Link>
                    <span className="mx-2">/</span>
                    <span className="text-zinc-300">Plans</span>
                </nav>

                <div className="text-center mb-10">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 text-purple-200 text-xs font-bold mb-4"
                    >
                        <Sparkles size={14} /> Subscription Plans
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 }}
                        className="text-3xl md:text-5xl font-black tracking-tight mb-3"
                    >
                        Choose your creation tier
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-zinc-400 text-sm md:text-base max-w-md mx-auto leading-relaxed"
                    >
                        Monthly, quarterly, or annual. Cancel, pause, or downgrade anytime from your account.
                    </motion.p>

                    {/* Billing cycle toggle */}
                    <div className="flex items-center justify-center gap-2 mt-8 flex-wrap">
                        {(['monthly', 'quarterly', 'annually'] as const).map((p) => (
                            <button
                                key={p}
                                type="button"
                                onClick={() => setBillingPeriod(p)}
                                className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${billingPeriod === p
                                    ? 'bg-purple-500 text-white'
                                    : 'bg-white/5 text-zinc-400 hover:bg-white/10'
                                    }`}
                            >
                                {p}
                                {p === 'annually' && (
                                    <span className="ml-2 text-[9px] font-black bg-amber-500/30 text-amber-200 px-1.5 py-0.5 rounded-full">Save 20%</span>
                                )}
                                {p === 'quarterly' && (
                                    <span className="ml-2 text-[9px] font-black bg-purple-500/30 text-purple-200 px-1.5 py-0.5 rounded-full">Save 17%</span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Plan grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
                    {plans.map((plan, index) => {
                        const isCurrent = !user ? plan.tierKey === 'free' : false;
                        const cta =
                            plan.tierKey === 'free'
                                ? 'Start free'
                                : billingPeriod === 'annually'
                                    ? `Pay annually ($${Number(showPrice(plan)) * 12}/yr)`
                                    : billingPeriod === 'quarterly'
                                        ? `Pay quarterly ($${Number(showPrice(plan)) * 4}/qtr)`
                                        : 'Pay monthly';
                        return (
                            <motion.article
                                key={plan.name}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.12 + index * 0.06 }}
                                className={`relative p-5 md:p-6 rounded-3xl border flex flex-col ${plan.popular
                                    ? 'border-purple-500/40 ring-1 ring-purple-500/30'
                                    : 'border-white/10'
                                    } bg-white/[0.04] backdrop-blur-xl`}
                                style={{ background: `linear-gradient(160deg, ${plan.color}, transparent 70%)` }}
                            >
                                {plan.popular && (
                                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-purple-500 text-white text-[10px] font-black uppercase tracking-wider rounded-full">
                                        Recommended
                                    </span>
                                )}

                                <div className="mb-4">
                                    <h2 className="text-lg font-black">{plan.name}</h2>
                                    <p className="text-zinc-500 text-xs mt-0.5">{plan.tagline}</p>
                                </div>

                                <div className="mb-4">
                                    <span className="text-3xl font-black">${showPrice(plan)}</span>
                                    {plan.price !== '0' && <span className="text-zinc-500 text-xs font-bold ml-1">/mo</span>}
                                </div>

                                <ul className="flex-1 mb-5 space-y-2">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-2 text-zinc-300 text-xs font-medium">
                                            <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                                <Check size={10} className="text-amber-400" />
                                            </span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    type="button"
                                    onClick={() => handleCheckout(plan)}
                                    disabled={loadingPlan !== null}
                                    className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer ${plan.popular
                                        ? 'bg-purple-500 hover:bg-purple-400 text-white'
                                        : 'bg-white/10 hover:bg-white/15 text-white'
                                        }`}
                                >
                                    {loadingPlan === plan.name ? (
                                        <Loader2 size={14} className="animate-spin" />
                                    ) : (
                                        <>
                                            {cta}
                                            {!isCurrent && <ArrowRight size={14} />}
                                        </>
                                    )}
                                </button>
                            </motion.article>
                        );
                    })}
                </div>

                {/* Discount code */}
                <div className="mt-10 max-w-md mx-auto">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 pl-2 block mb-2">
                        Have a discount code?
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={discountCode}
                            onChange={(e) => setDiscountCode(e.target.value)}
                            placeholder="e.g. STUDENT30, NONPROFIT30"
                            className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-3 outline-none focus:border-purple-500/50 transition-all font-medium text-white text-sm"
                        />
                        <button
                            type="button"
                            onClick={applyDiscount}
                            className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 font-black text-xs uppercase tracking-widest text-white"
                        >
                            Apply
                        </button>
                    </div>
                    {discountApplied && (
                        <p className="text-emerald-400 text-xs mt-2 font-bold">30% off applied to your next checkout.</p>
                    )}
                </div>

                {/* Feature matrix */}
                <section className="mt-20 p-6 md:p-8 rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl text-left">
                    <h2 className="text-xl font-black mb-2 flex items-center gap-2">
                        <BarChart3 size={20} className="text-purple-400" /> Detailed Feature Comparison
                    </h2>
                    <p className="text-zinc-500 text-xs mb-6">All limits, speeds, and permissions across tiers.</p>
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-xs">
                            <thead>
                                <tr className="border-b border-white/10">
                                    <th className="py-3 text-left text-[10px] font-black uppercase tracking-widest text-zinc-400">Feature</th>
                                    <th className="py-3 text-center text-[10px] font-black uppercase tracking-widest text-zinc-400">Dreamer</th>
                                    <th className="py-3 text-center text-[10px] font-black uppercase tracking-widest text-purple-400">Alchemist</th>
                                    <th className="py-3 text-center text-[10px] font-black uppercase tracking-widest text-amber-400">Architect</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {FEATURE_MATRIX.map((row) => (
                                    <tr key={row.row}>
                                        <td className="py-3 font-bold text-zinc-200">{row.row}</td>
                                        <td className="py-3 text-center text-zinc-400 font-semibold">{row.free}</td>
                                        <td className="py-3 text-center text-zinc-200 font-bold">{row.pro}</td>
                                        <td className="py-3 text-center text-amber-300 font-extrabold">{row.arch}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Cross-sell to other pages */}
                <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link href="/pricing/credits" className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-amber-500/30 transition-all">
                        <Zap size={20} className="text-amber-400 mb-2" />
                        <h3 className="font-black text-sm mb-1">Buy Zaps</h3>
                        <p className="text-zinc-500 text-[11px]">One-time credit packs from $1.99. Never expire.</p>
                    </Link>
                    <Link href="/pricing/calculator" className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-purple-500/30 transition-all">
                        <Calculator size={20} className="text-purple-400 mb-2" />
                        <h3 className="font-black text-sm mb-1">Cost calculator</h3>
                        <p className="text-zinc-500 text-[11px]">Estimate monthly spend by generation volume.</p>
                    </Link>
                    <Link href="/pricing/enterprise" className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-amber-500/30 transition-all">
                        <Building2 size={20} className="text-amber-400 mb-2" />
                        <h3 className="font-black text-sm mb-1">Enterprise</h3>
                        <p className="text-zinc-500 text-[11px]">Dedicated GPUs, custom SLAs, team pricing.</p>
                    </Link>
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
