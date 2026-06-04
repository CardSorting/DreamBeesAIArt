'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, Crown, Shield, Server, Users, ArrowRight, Check, Sparkles, Mail } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'DreamBees Enterprise | Dedicated GPU Clusters & Custom AI Art API',
    description:
        'Production-grade AI image generation for teams. Dedicated A100/H100 clusters, custom model fine-tuning, 99.9% uptime SLA, and priority support.',
    alternates: { canonical: '/pricing/enterprise' },
};

const FEATURES = [
    { icon: Server, title: 'Dedicated A100/H100 clusters', desc: 'Private GPU nodes, isolated from public traffic. Scale from 1 to 32 GPUs.' },
    { icon: Sparkles, title: 'Custom model fine-tuning', desc: 'Bring your own dataset. We fine-tune SDXL, Anima, and bespoke checkpoints.' },
    { icon: Shield, title: '99.9% uptime SLA', desc: 'Backed by financial credits. 24/7 on-call engineering.' },
    { icon: Users, title: 'Team seats & SSO', desc: 'SAML/OIDC, role-based access, seat-based pricing. Volume discounts from 3 seats.' },
    { icon: Building2, title: 'Custom integrations', desc: 'Slack, Discord, Zapier, Make, custom webhooks. Engineering time included.' },
    { icon: Crown, title: 'Priority Slack Connect', desc: 'Direct line to engineering. Average first-response under 15 minutes during business hours.' },
];

export default function PricingEnterprisePage() {
    const [seats, setSeats] = useState(5);
    const [email, setEmail] = useState('');
    const baseSeat = 199;
    const annual = seats * baseSeat * 12 * 0.8;
    const monthly = seats * baseSeat;

    return (
        <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
            <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(251,191,36,0.10)] blur-[120px] pointer-events-none" />
            <SiteHeader />

            <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-5xl mx-auto w-full">
                <nav aria-label="breadcrumb" className="text-xs text-zinc-500 mb-6 font-bold uppercase tracking-widest">
                    <Link href="/pricing" className="hover:text-amber-400 transition-colors">Pricing</Link>
                    <span className="mx-2">/</span>
                    <span className="text-zinc-300">Enterprise</span>
                </nav>

                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 text-amber-200 text-xs font-bold mb-4"
                    >
                        <Crown size={14} fill="currentColor" /> Enterprise
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 }}
                        className="text-3xl md:text-5xl font-black tracking-tight mb-3"
                    >
                        Production-grade AI art, at your scale
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
                    >
                        Dedicated GPU clusters, custom model hosting, 99.9% uptime SLA, and a direct line to our engineering team.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {FEATURES.map((f, i) => (
                        <motion.div
                            key={f.title}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + i * 0.05 }}
                            className="p-5 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl text-left"
                        >
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 mb-3">
                                <f.icon size={18} />
                            </div>
                            <h3 className="font-black text-sm mb-1">{f.title}</h3>
                            <p className="text-zinc-500 text-xs leading-relaxed">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Seat estimator */}
                <section className="mt-12 p-6 md:p-8 rounded-[32px] border border-amber-500/25 bg-amber-500/5 backdrop-blur-xl">
                    <h2 className="text-xl font-black mb-2 flex items-center gap-2">
                        <Users size={20} className="text-amber-400" /> Estimate your team cost
                    </h2>
                    <p className="text-zinc-400 text-sm mb-6">Per-seat pricing with volume discounts applied at 3+ seats. Annual saves 20%.</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-3">
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-400">
                                <span>Seats</span>
                                <span className="text-amber-400">{seats}</span>
                            </div>
                            <input
                                type="range"
                                min={1}
                                max={50}
                                step={1}
                                value={seats}
                                onChange={(e) => setSeats(Number(e.target.value))}
                                className="w-full h-1.5 rounded-full bg-zinc-800 appearance-none cursor-pointer accent-amber-500"
                                aria-label="Number of seats"
                            />
                            <div className="flex justify-between text-[9px] text-zinc-500 font-black">
                                <span>1</span><span>10</span><span>25</span><span>50</span>
                            </div>
                        </div>
                        <div className="p-5 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                            <div>
                                <div className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Monthly</div>
                                <div className="text-2xl font-black text-white">${monthly.toLocaleString()}</div>
                            </div>
                            <div className="pt-2 border-t border-white/5">
                                <div className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Annual <span className="text-amber-400">(save 20%)</span></div>
                                <div className="text-xl font-black text-amber-400">${annual.toLocaleString()}<span className="text-[10px] text-zinc-500 font-bold">/yr</span></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact form */}
                <section className="mt-12 p-6 md:p-8 rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl">
                    <h2 className="text-xl font-black mb-2">Talk to our enterprise team</h2>
                    <p className="text-zinc-400 text-sm mb-6">We respond within one business day. For urgent inquiries, mention &ldquo;URGENT&rdquo; in the subject.</p>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            const subject = encodeURIComponent('DreamBees Enterprise Inquiry');
                            const body = encodeURIComponent(`Hi DreamBees Team,\n\nI am interested in an enterprise solution for ${seats} seats.\n\nContact email: ${email || '[your email]'}\n\nBest regards,`);
                            window.location.href = `mailto:sales@dreambees.art?subject=${subject}&body=${body}`;
                        }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 pl-2">Work email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@company.com"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl p-3 outline-none focus:border-amber-500/50 transition-all font-medium text-white text-sm"
                            />
                        </div>
                        <button
                            type="submit"
                            className="md:col-span-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center justify-center gap-2"
                        >
                            <Mail size={14} /> Email enterprise team <ArrowRight size={14} />
                        </button>
                    </form>
                </section>

                <section className="mt-12 p-6 rounded-2xl border border-white/10 bg-white/[0.03] text-center">
                    <p className="text-zinc-400 text-sm mb-2">Looking for a smaller plan?</p>
                    <div className="flex flex-wrap gap-3 justify-center">
                        <Link href="/pricing/plans" className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-black uppercase tracking-widest">
                            Subscription plans
                        </Link>
                        <Link href="/pricing/credits" className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-black uppercase tracking-widest">
                            Credit packs
                        </Link>
                    </div>
                </section>
            </main>
            <SiteFooter />
        </div>
    );
}
