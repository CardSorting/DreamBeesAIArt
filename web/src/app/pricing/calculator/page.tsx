'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calculator, Sparkles, Shield, ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'AI Generation Cost Calculator | Estimate Your Monthly Spend | DreamBees',
    description:
        'Calculate your monthly AI image generation costs. Compare pay-as-you-go, Alchemist subscription, and Architect plan pricing to find your best value.',
    alternates: { canonical: '/pricing/calculator' },
};

export default function PricingCalculatorPage() {
    const [volume, setVolume] = useState(20000);
    const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annually'>('annually');

    // Pricing model:
    //   Pay-as-you-go: $0.0066/run over 3000 free
    //   Alchemist: $29/mo + $0.00495/run over 8450
    //   Architect: $99/mo + $0.00264/run over 35500
    const FREE_PAYG = 3000;
    const FREE_PRO = 8450;
    const FREE_ARCH = 35500;

    const costPayg = Math.max(0, volume - FREE_PAYG) * 0.0066;
    const subAlchemistMonthly = billingPeriod === 'annually' ? 23 : 29;
    const costAlchemist = subAlchemistMonthly + Math.max(0, volume - FREE_PRO) * 0.00495;
    const subArchitectMonthly = billingPeriod === 'annually' ? 79 : 99;
    const costArchitect = subArchitectMonthly + Math.max(0, volume - FREE_ARCH) * 0.00264;

    const bestCost = Math.min(costPayg, costAlchemist, costArchitect);
    const savings = costPayg - bestCost;

    return (
        <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
            <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(139,92,246,0.08)] blur-[120px] pointer-events-none" />
            <SiteHeader />

            <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-5xl mx-auto w-full">
                <nav aria-label="breadcrumb" className="text-xs text-zinc-500 mb-6 font-bold uppercase tracking-widest">
                    <Link href="/pricing" className="hover:text-amber-400 transition-colors">Pricing</Link>
                    <span className="mx-2">/</span>
                    <span className="text-zinc-300">Calculator</span>
                </nav>

                <div className="text-center mb-10">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 text-purple-200 text-xs font-bold mb-4"
                    >
                        <Calculator size={14} /> Cost Estimator
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 }}
                        className="text-3xl md:text-5xl font-black tracking-tight mb-3"
                    >
                        What will you actually pay?
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
                    >
                        Estimate your monthly cost by generation volume. See at a glance whether the Architect plan
                        &mdash; with its 60% developer discount &mdash; pays for itself.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                    {/* Slider side */}
                    <section className="p-6 md:p-8 rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl space-y-6">
                        <div>
                            <h2 className="text-xl font-black mb-1">Generations / month</h2>
                            <p className="text-zinc-500 text-xs">Slide to your expected monthly volume.</p>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between text-xs font-black uppercase tracking-widest pl-1">
                                <span className="text-zinc-400">Volume</span>
                                <span className="text-purple-400">{volume.toLocaleString()} runs</span>
                            </div>
                            <input
                                type="range"
                                min={1000}
                                max={100000}
                                step={1000}
                                value={volume}
                                onChange={(e) => setVolume(Number(e.target.value))}
                                className="w-full h-1.5 rounded-full bg-zinc-800 appearance-none cursor-pointer accent-purple-500"
                                aria-label="Monthly volume"
                            />
                            <div className="flex justify-between text-[10px] text-zinc-500 font-black pl-1">
                                <span>1,000</span><span>25,000</span><span>50,000</span><span>100,000</span>
                            </div>
                        </div>

                        <div className="pt-3 border-t border-white/5">
                            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-3">Billing period</h3>
                            <div className="flex gap-2">
                                {(['monthly', 'annually'] as const).map((p) => (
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
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/25 text-left text-xs text-purple-200 leading-relaxed">
                            <strong>How this works:</strong> Dreamer (free) gets 3,000 included runs/month at the overage rate of $0.0066/run. Alchemist gives 8,450 included runs at $0.00495. Architect gives 35,500 included runs at $0.00264 (B2B rate).
                        </div>
                    </section>

                    {/* Cost comparison side */}
                    <section className="p-6 md:p-8 rounded-[32px] border border-white/10 bg-black/30 backdrop-blur-xl space-y-4">
                        <h2 className="text-xs font-black uppercase tracking-widest text-zinc-400 border-b border-white/5 pb-3">
                            Monthly cost comparison
                        </h2>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-400">Dreamer (Pay-as-you-go)</span>
                                <span className={`font-bold ${bestCost === costPayg ? 'text-amber-400 text-base' : 'text-zinc-300'}`}>
                                    ${costPayg.toFixed(2)}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-400">Alchemist</span>
                                <span className={`font-bold ${bestCost === costAlchemist ? 'text-amber-400 text-base' : 'text-purple-300'}`}>
                                    ${costAlchemist.toFixed(2)}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-sm pt-1 border-t border-white/5">
                                <span className="font-bold text-white">Architect (B2B)</span>
                                <div className="text-right">
                                    <span className={`font-black ${bestCost === costArchitect ? 'text-amber-400' : 'text-amber-400'} text-base`}>
                                        ${costArchitect.toFixed(2)}
                                    </span>
                                    <div className="text-[9px] text-zinc-500 font-bold">Includes plan price</div>
                                </div>
                            </div>
                        </div>

                        {savings > 0 && (
                            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-left space-y-1">
                                <div className="text-[10px] font-black uppercase tracking-wider text-amber-400">Estimated savings</div>
                                <div className="text-2xl font-black text-white">${savings.toFixed(2)}<span className="text-zinc-500 text-[10px] font-bold ml-1">/month</span></div>
                                <p className="text-[10px] text-zinc-400 leading-normal">
                                    {volume > 15000
                                        ? "🔥 High-volume operation detected. Architect tier strongly recommended."
                                        : "vs. pay-as-you-go at this volume."}
                                </p>
                            </div>
                        )}

                        <div className="flex flex-col gap-2 pt-2">
                            <Link
                                href="/pricing/plans"
                                className="w-full px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest text-center inline-flex items-center justify-center gap-2"
                            >
                                Pick a plan <ArrowRight size={14} />
                            </Link>
                            <Link
                                href="/pricing/compare"
                                className="w-full px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest text-center"
                            >
                                See vs. competitors
                            </Link>
                        </div>
                    </section>
                </div>

                <p className="mt-12 flex items-center justify-center gap-2 text-zinc-500 text-xs font-medium">
                    <Shield size={14} className="text-amber-500/80 shrink-0" />
                    Estimates are pre-tax. Final invoice includes applicable sales tax.
                </p>
            </main>
            <SiteFooter />
        </div>
    );
}
