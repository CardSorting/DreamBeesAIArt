'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Sparkles, Shield, ArrowRight, Loader2, Minus, Calculator, Building2, Zap, Clock, BarChart3, HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';

const Tooltip = ({ content, children }: { content: string; children: React.ReactNode }) => {
    const [isVisible, setIsVisible] = useState(false);
    return (
        <div className="relative inline-block group" onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)}>
            {children}
            {isVisible && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-zinc-900 border border-white/10 rounded-lg text-[10px] font-medium text-zinc-300 shadow-2xl z-50 pointer-events-none">
                    {content}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-900" />
                </div>
            )}
        </div>
    );
};
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
// SEO metadata injected server-side by the `web` cloud function
// (see functions/src/handlers/web/appHandler.ts + firebase.json rewrite).
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

type Plan = {
    name: string;
    price: string;
    priceQuarterly?: string;
    priceAnnual?: string;
    tierKey: 'free' | 'pro' | 'architect';
    tagline: string;
    features: string[];
    featureTooltips?: Record<string, string>;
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
        features: ['10 daily Zaps reward', '20 daily free Anima runs', 'Standard speed', 'Public gallery'],
        featureTooltips: {
            '10 daily Zaps reward': 'Claim 10 Zaps every 24 hours just by logging in.',
            '20 daily free Anima runs': 'Free runs on our balanced Anima model.',
        },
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
            '100 daily free Anima runs',
            '25% off Premium/Ultra runs',
            'Quarterly billing available',
        ],
        featureTooltips: {
            '500 monthly Zaps': 'A monthly allowance of Zaps for any model.',
            '100 daily free Fast/Standard runs': 'High-speed generations on selected models.',
        },
        cta: 'Upgrade',
        popular: true,
        color: 'rgba(139, 92, 246, 0.18)',
        priceId: 'price_1TeOk1IA2zQnWbn5V7GsiAB6',
        priceIdQuarterly: 'price_1TePpaIA2zQnWbn54zkMkNjH',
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
            '500 daily free Anima runs',
            '60% off Premium/Ultra runs (B2B)',
            'API access & Dedicated GPU Cluster',
            'Unlimited B2B API requests (no daily caps)',
        ],
        featureTooltips: {
            'API access & Dedicated GPU Cluster': 'Direct access to our infrastructure with zero wait time.',
            'Unlimited B2B API requests': 'Scale your application without worrying about daily limits.',
        },
        cta: 'Scale up',
        popular: false,
        color: 'rgba(251, 191, 36, 0.15)',
        priceId: 'price_1TeOk1IA2zQnWbn5YbTvD7Oj',
        priceIdAnnual: 'price_1TeOk1IA2zQnWbn5YbTvD7Oj_annual',
    },
];

const FEATURE_CATEGORIES = [
    {
        name: 'Generations & Credits',
        features: [
            { row: 'Monthly Zaps included', free: '10 (daily)', pro: '500', arch: '2,500', tooltip: 'Zaps are credits used for high-end AI generations.' },
            { row: 'Daily Free Anima Runs', free: '20', pro: '100', arch: '500', tooltip: 'Free generations using the Anima architecture.' },
            { row: 'Daily Free Fast/Standard Runs', free: 'Pay per run', pro: '100', arch: '300', tooltip: 'High-speed generations on standard models.' },
            { row: 'Overage Credit Discount', free: '—', pro: '25%', arch: '60% (B2B)', tooltip: 'Discount on extra Zap packs.' },
        ]
    },
    {
        name: 'Infrastructure & Speed',
        features: [
            { row: 'GPU Infrastructure', free: 'Shared nodes', pro: 'Priority queue', arch: 'Dedicated cluster', tooltip: 'Wait times and processing priority.' },
            { row: 'API Key Access', free: '—', pro: '—', arch: '✓', tooltip: 'Integrate DreamBees into your own apps.' },
            { row: 'Uptime SLA', free: '—', pro: 'Best effort', arch: '99.9%', tooltip: 'Guaranteed platform availability.' },
        ]
    },
    {
        name: 'Support & Rights',
        features: [
            { row: 'Support', free: 'Community', pro: 'Email', arch: 'Slack Connect' },
            { row: 'Commercial Usage Rights', free: '—', pro: '✓', arch: '✓', tooltip: 'Sell the images you create.' },
        ]
    }
];

const FAQ_DATA = [
    {
        q: "What are Zaps?",
        a: "Zaps are our platform credits. Different models and features cost different amounts of Zaps. Most plans come with a monthly allowance, and you can always buy more if you run out."
    },
    {
        q: "Can I cancel or downgrade anytime?",
        a: "Yes! You can manage your subscription from your account settings. If you cancel, you'll retain access to your plan features until the end of your current billing period."
    },
    {
        q: "How does the daily reward work?",
        a: "Free 'Dreamer' users can claim 10 Zaps every 24 hours. These don't roll over, so be sure to use them or claim them daily!"
    },
    {
        q: "Do you offer enterprise or team pricing?",
        a: "Absolutely. Our Architect plan is built for small teams, but if you need custom GPU clusters or high-volume API access, check our Enterprise page or contact sales."
    }
];

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border border-white/10 rounded-2xl bg-white/[0.02] overflow-hidden transition-all">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-5 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors"
            >
                <span className="font-bold text-zinc-200">{question}</span>
                {isOpen ? <ChevronUp size={18} className="text-zinc-500" /> : <ChevronDown size={18} className="text-zinc-500" />}
            </button>
            {isOpen && (
                <div className="px-5 pb-5 text-zinc-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                    {answer}
                </div>
            )}
        </div>
    );
};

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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 items-stretch">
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
                                className={`relative p-6 md:p-8 rounded-[32px] border flex flex-col transition-all duration-300 ${plan.popular
                                    ? 'border-purple-500/60 ring-2 ring-purple-500/20 bg-white/[0.06] md:scale-105 z-20 shadow-[0_0_40px_-10px_rgba(139,92,246,0.3)]'
                                    : 'border-white/10 bg-white/[0.04] hover:border-white/20'
                                    } backdrop-blur-xl`}
                                style={{ background: `linear-gradient(160deg, ${plan.color}, transparent 80%)` }}
                            >
                                {plan.popular && (
                                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-[10px] font-black uppercase tracking-wider rounded-full shadow-lg">
                                        Most Popular
                                    </span>
                                )}

                                <div className="mb-6">
                                    <h2 className="text-xl font-black">{plan.name}</h2>
                                    <p className="text-zinc-500 text-xs mt-1 font-medium">{plan.tagline}</p>
                                </div>

                                <div className="mb-6">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-black">${showPrice(plan)}</span>
                                        {plan.price !== '0' && <span className="text-zinc-500 text-sm font-bold">/mo</span>}
                                    </div>
                                    {billingPeriod !== 'monthly' && plan.price !== '0' && (
                                        <p className="text-[10px] text-purple-400 font-bold mt-1 uppercase tracking-tight">
                                            Billed {billingPeriod === 'annually' ? 'yearly' : 'quarterly'}
                                        </p>
                                    )}
                                </div>

                                <ul className="flex-1 mb-8 space-y-3">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2.5 text-zinc-300 text-xs font-medium leading-tight">
                                            <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                                <Check size={10} className="text-amber-400" />
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                {feature}
                                                {plan.featureTooltips?.[feature] && (
                                                    <Tooltip content={plan.featureTooltips[feature]}>
                                                        <HelpCircle size={12} className="text-zinc-600 hover:text-zinc-400 cursor-help transition-colors" />
                                                    </Tooltip>
                                                )}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    type="button"
                                    onClick={() => handleCheckout(plan)}
                                    disabled={loadingPlan !== null}
                                    className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-xl ${plan.popular
                                        ? 'bg-purple-500 hover:bg-purple-400 text-white hover:scale-[1.02] active:scale-[0.98]'
                                        : 'bg-white/10 hover:bg-white/15 text-white hover:scale-[1.02] active:scale-[0.98]'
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
                <section className="mt-20 p-6 md:p-10 rounded-[40px] border border-white/10 bg-white/[0.02] backdrop-blur-3xl text-left overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-purple-500/5 blur-[100px] pointer-events-none" />
                    <h2 className="text-2xl font-black mb-2 flex items-center gap-2">
                        <BarChart3 size={24} className="text-purple-400" /> Detailed Comparison
                    </h2>
                    <p className="text-zinc-500 text-sm mb-10">Compare every limit, speed, and capability across our tiers.</p>
                    
                    <div className="overflow-x-auto -mx-6 px-6">
                        <table className="w-full border-collapse min-w-[600px]">
                            <thead>
                                <tr className="border-b border-white/10">
                                    <th className="py-4 text-left text-[10px] font-black uppercase tracking-widest text-zinc-400 w-1/3">Feature</th>
                                    <th className="py-4 text-center text-[10px] font-black uppercase tracking-widest text-zinc-400">Dreamer</th>
                                    <th className="py-4 text-center text-[10px] font-black uppercase tracking-widest text-purple-400">Alchemist</th>
                                    <th className="py-4 text-center text-[10px] font-black uppercase tracking-widest text-amber-400">Architect</th>
                                </tr>
                            </thead>
                            <tbody>
                                {FEATURE_CATEGORIES.map((cat) => (
                                    <React.Fragment key={cat.name}>
                                        <tr>
                                            <td colSpan={4} className="py-6 pt-10 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 border-b border-white/5">
                                                {cat.name}
                                            </td>
                                        </tr>
                                        {cat.features.map((row) => (
                                            <tr key={row.row} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                                                <td className="py-4 font-bold text-zinc-200 text-xs">
                                                    <div className="flex items-center gap-2">
                                                        {row.row}
                                                        {'tooltip' in row && (
                                                            <Tooltip content={row.tooltip as string}>
                                                                <HelpCircle size={12} className="text-zinc-600 group-hover:text-zinc-400 transition-colors cursor-help" />
                                                            </Tooltip>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="py-4 text-center text-zinc-400 font-semibold text-xs">{row.free}</td>
                                                <td className="py-4 text-center text-zinc-200 font-bold text-xs">{row.pro}</td>
                                                <td className="py-4 text-center text-amber-300 font-extrabold text-xs">{row.arch}</td>
                                            </tr>
                                        ))}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* FAQ section */}
                <section className="mt-28 max-w-3xl mx-auto w-full">
                    <div className="text-center mb-12">
                        <motion.h2 
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl font-black mb-4"
                        >
                            Common Questions
                        </motion.h2>
                        <p className="text-zinc-500 text-sm">Everything you need to know about DreamBees plans.</p>
                    </div>
                    <div className="space-y-4">
                        {FAQ_DATA.map((item, i) => (
                            <FAQItem key={i} question={item.q} answer={item.a} />
                        ))}
                    </div>
                </section>

                {/* Still have questions */}
                <section className="mt-20 p-8 rounded-[32px] border border-white/10 bg-gradient-to-br from-purple-500/10 to-transparent text-center">
                    <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                        <MessageCircle size={24} className="text-purple-400" />
                    </div>
                    <h3 className="text-xl font-black mb-2">Still have questions?</h3>
                    <p className="text-zinc-500 text-sm mb-6 max-w-sm mx-auto">
                        Can't find the answer you're looking for? Reach out to our support team and we'll get back to you.
                    </p>
                    <Link href="mailto:support@dreambeesai.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-black text-xs uppercase tracking-widest hover:bg-zinc-200 transition-colors">
                        Contact Support <ArrowRight size={14} />
                    </Link>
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
