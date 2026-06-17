'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Sparkles, Shield, ArrowRight, Loader2, Crown, Coins, Calculator, Building2 } from 'lucide-react';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
// SEO: metadata + JSON-LD from web/src/lib/seo.ts (see app/pricing/layout.tsx)
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { PRICING_HUB_FAQ, CONTENT_LAST_REVIEWED } from '@/lib/seo';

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
    features: ['10 daily Zaps reward', '20 daily free Anima runs', 'Standard speed', 'Public gallery'],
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
    features: ['500 monthly Zaps', '100 daily free Fast/Standard runs', '100 daily free Anima runs', 'Quarterly billing available'],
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
    features: ['2,500 monthly Zaps', '500 daily free Anima runs', 'API access & dedicated GPU', '99.9% uptime SLA'],
    cta: 'Scale up',
    popular: false,
    color: 'rgba(251, 191, 36, 0.15)',
    priceId: 'price_1TeOk1IA2zQnWbn5YbTvD7Oj',
    priceIdAnnual: 'price_1TeOk1IA2zQnWbn5YbTvD7Oj_annual',
  },
];

export default function PricingPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'quarterly' | 'annually'>('annually');
  const { user, userData, loading } = useAuth();
  const router = useRouter();

  const currentTier = userData?.tier || 'free';
  const firstName = user?.displayName?.split(' ')[0] || user?.email?.split('@')[0];

  React.useEffect(() => {
    const canceled = new URLSearchParams(window.location.search).get('canceled') === 'true';
    if (canceled) toast.error('Checkout canceled — your plan is unchanged.');
  }, []);

  const handleCheckout = async (plan: Plan) => {
    if (!user) {
      router.push('/auth?next=/pricing');
      return;
    }
    if (plan.price === '0') {
      router.push('/account');
      return;
    }
    if (plan.tierKey === currentTier) {
      router.push('/account/subscription');
      return;
    }
    setLoadingPlan(plan.name);
    try {
      const createStripeCheckout = httpsCallable(functions, 'api');
      const activePriceId = billingPeriod === 'annually' ? plan.priceIdAnnual : (billingPeriod === 'quarterly' ? plan.priceIdQuarterly : plan.priceId);
      const res: any = await createStripeCheckout({
        action: 'createStripeCheckout',
        priceId: activePriceId,
        successUrl: window.location.origin + '/account/subscription?success=true',
        cancelUrl: window.location.origin + '/pricing?canceled=true',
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

  const headline = firstName
    ? `${firstName}, pick what fits your workflow`
    : 'Plans built for how you create';

  const showPrice = (plan: Plan) => {
    if (plan.price === '0') return '0';
    if (billingPeriod === 'annually') return plan.priceAnnual ?? plan.price;
    if (billingPeriod === 'quarterly') return plan.priceQuarterly ?? plan.price;
    return plan.price;
  };

  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(139,92,246,0.10)] blur-[120px] pointer-events-none" />
      <SiteHeader />

      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-5xl mx-auto w-full">
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 text-purple-200 text-xs font-bold mb-4"
          >
            <Sparkles size={14} /> Simple pricing
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-3xl md:text-5xl font-black tracking-tight mb-3"
          >
            {headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-sm md:text-base max-w-md mx-auto leading-relaxed"
          >
            Start free. Upgrade for speed, daily Zaps, and a private gallery. Or grab a one-time pack and never lose it.
          </motion.p>

          <div className="flex items-center justify-center gap-2 mt-6 flex-wrap">
            <button
              type="button"
              onClick={() => setBillingPeriod('monthly')}
              className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${billingPeriod === 'monthly' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-white'}`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingPeriod('quarterly')}
              className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${billingPeriod === 'quarterly' ? 'bg-purple-500/50 text-white' : 'text-zinc-500 hover:text-white'}`}
            >
              Quarterly
              <span className="ml-2 text-[9px] font-black bg-purple-500/30 text-purple-200 px-1.5 py-0.5 rounded-full">Save 17%</span>
            </button>
            <button
              type="button"
              onClick={() => setBillingPeriod('annually')}
              className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${billingPeriod === 'annually' ? 'bg-purple-500 text-white' : 'text-zinc-500 hover:text-white'}`}
            >
              Annually
              <span className="ml-2 text-[9px] font-black bg-amber-500/30 text-amber-200 px-1.5 py-0.5 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Plan grid (compact landing) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-10">
          {plans.map((plan, index) => {
            const isCurrent = !user ? plan.tierKey === 'free' : plan.tierKey === currentTier;
            const cta = isCurrent ? 'Current plan' : (plan.price === '0' ? 'Start free' : (billingPeriod === 'annually' ? `Pay annually` : (billingPeriod === 'quarterly' ? 'Pay quarterly' : 'Pay monthly')));
            return (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + index * 0.06 }}
                className={`relative p-5 md:p-6 rounded-3xl border flex flex-col ${plan.popular ? 'border-purple-500/40 ring-1 ring-purple-500/30' : 'border-white/10'} bg-white/[0.04] backdrop-blur-xl`}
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
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-zinc-300 text-xs font-medium">
                      <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <Check size={10} className="text-amber-400" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => handleCheckout(plan)}
                  disabled={loadingPlan !== null || isCurrent}
                  className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer ${plan.popular ? 'bg-purple-500 hover:bg-purple-400 text-white' : 'bg-white/10 hover:bg-white/15 text-white'}`}
                >
                  {loadingPlan === plan.name ? <Loader2 size={14} className="animate-spin" /> : <>{cta} {!isCurrent && <ArrowRight size={14} />}</>}
                </button>
              </motion.article>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
          <Link href="/pricing/credits" className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-amber-500/30 transition-all group">
            <Coins size={22} className="text-amber-400 mb-2" />
            <h3 className="font-black text-sm mb-1">Buy Zaps</h3>
            <p className="text-zinc-500 text-[11px] mb-2">One-time credit packs from $1.99. Never expire.</p>
            <span className="text-amber-400 text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1">Browse packs <ArrowRight size={10} /></span>
          </Link>
          <Link href="/pricing/plans" className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-purple-500/30 transition-all group">
            <Crown size={22} className="text-purple-400 mb-2" />
            <h3 className="font-black text-sm mb-1">Compare plans</h3>
            <p className="text-zinc-500 text-[11px] mb-2">Full feature matrix & annual pricing.</p>
            <span className="text-purple-400 text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1">See plans <ArrowRight size={10} /></span>
          </Link>
          <Link href="/pricing/enterprise" className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-amber-500/30 transition-all group">
            <Building2 size={22} className="text-amber-400 mb-2" />
            <h3 className="font-black text-sm mb-1">Enterprise</h3>
            <p className="text-zinc-500 text-[11px] mb-2">Dedicated GPUs, custom SLAs, team pricing.</p>
            <span className="text-amber-400 text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1">Contact sales <ArrowRight size={10} /></span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
          <Link href="/pricing/compare" className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-violet-500/30 transition-all group">
            <Sparkles size={22} className="text-violet-400 mb-2" />
            <h3 className="font-black text-sm mb-1">Compare generators</h3>
            <p className="text-zinc-500 text-[11px] mb-2">DreamBees vs Midjourney, Leonardo, Firefly.</p>
            <span className="text-violet-400 text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1">See table <ArrowRight size={10} /></span>
          </Link>
          <Link href="/guides/best-ai-image-generator" className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-amber-500/30 transition-all group">
            <Calculator size={22} className="text-amber-400 mb-2" />
            <h3 className="font-black text-sm mb-1">Best AI generators (2026)</h3>
            <p className="text-zinc-500 text-[11px] mb-2">Honest roundup for every workflow.</p>
            <span className="text-amber-400 text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1">Read guide <ArrowRight size={10} /></span>
          </Link>
        </div>

        <section className="mb-10" aria-labelledby="pricing-faq-heading">
          <h2 id="pricing-faq-heading" className="text-xl font-black mb-2 text-center">Pricing FAQ</h2>
          <p className="text-center text-zinc-500 text-xs mb-6">
            Updated <time dateTime={CONTENT_LAST_REVIEWED}>June 2026</time> — credits, tiers, and subscription policies
          </p>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 m-0 max-w-3xl mx-auto">
            {PRICING_HUB_FAQ.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03] text-left">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0 seo-faq-answer">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <SeoRelatedLinks className="mb-10" />

        <p className="flex items-center justify-center gap-2 text-zinc-500 text-xs font-medium">
          <Shield size={14} className="text-amber-500/80 shrink-0" />
          Payments encrypted and processed by Stripe.
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
