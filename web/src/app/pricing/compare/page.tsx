'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Minus, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { COMPARE_FAQ_ITEMS, CONTENT_LAST_REVIEWED } from '@/lib/seo';

const ROWS = [
    { label: 'Monthly price (cheapest paid plan)', db: '$29', mj: '$10', leo: '$12', adobe: '$5' },
    { label: 'Free tier available', db: '✓ (10 daily Zaps)', mj: '— (25 generations lifetime)', leo: '✓ (150 tokens/day)', adobe: '✓ (25 generations/mo)' },
    { label: 'Zaps/credits never expire', db: '✓ (on credit packs)', mj: '—', leo: '—', adobe: '—' },
    { label: 'Commercial use on free tier', db: '—', mj: '—', leo: '—', adobe: '—' },
    { label: 'Public gallery / community feed', db: '✓', mj: '✓', leo: '✓', adobe: '—' },
    { label: 'API access', db: '✓ (Architect $99)', mj: '✓ ($600/yr Pro plan)', leo: '✓ ($60/mo)', adobe: '✓ (Enterprise)' },
    { label: 'Dedicated GPU cluster', db: '✓ (Architect)', mj: '—', leo: '—', adobe: '—' },
    { label: 'Local desktop client', db: '✓ (free)', mj: '—', leo: '—', adobe: '—' },
    { label: 'Custom model hosting', db: '✓ (Enterprise)', mj: '—', leo: '✓ (expensive)', adobe: '—' },
    { label: 'Cancel anytime, keep your data', db: '✓', mj: '✓', leo: '✓', adobe: '✓' },
    { label: 'Self-host option', db: '✓ (open source models)', mj: '—', leo: '—', adobe: '—' },
    { label: 'Up-time SLA', db: '99.9% (Architect)', mj: 'Best effort', leo: 'Best effort', adobe: '99.9%' },
    { label: 'Pause subscription', db: '✓ (1-3 months)', mj: '—', leo: '—', adobe: '—' },
    { label: 'Downgrade without re-signup', db: '✓', mj: '✓', leo: '✓', adobe: '—' },
    { label: 'Refunds on credit purchases', db: '✓ (14-day)', mj: '—', leo: '—', adobe: '—' },
];

export default function PricingComparePage() {
    return (
        <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
            <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(139,92,246,0.08)] blur-[120px] pointer-events-none" />
            <SiteHeader />
            <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-6xl mx-auto w-full">
                <nav aria-label="breadcrumb" className="text-xs text-zinc-500 mb-6 font-bold uppercase tracking-widest">
                    <Link href="/pricing" className="hover:text-amber-400 transition-colors">Pricing</Link>
                    <span className="mx-2">/</span>
                    <span className="text-zinc-300">Compare</span>
                </nav>
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 text-amber-200 text-xs font-bold mb-4"
                    >
                        <Sparkles size={14} /> Honest Comparison
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 }}
                        className="text-3xl md:text-5xl font-black tracking-tight mb-3"
                    >
                        DreamBees vs the rest
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed seo-speakable"
                    >
                        Last updated <time dateTime={CONTENT_LAST_REVIEWED}>June 2026</time>. Prices and features below are based on each vendor&apos;s public pricing page.
                        Where a feature is absent, we show &ldquo;—&rdquo;.
                    </motion.p>
                </div>

                <section className="p-4 md:p-6 rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-xs min-w-[640px]">
                            <thead>
                                <tr className="border-b border-white/10">
                                    <th className="py-3 text-left text-[10px] font-black uppercase tracking-widest text-zinc-400 w-1/3">Feature</th>
                                    <th className="py-3 text-center text-[10px] font-black uppercase tracking-widest text-amber-400">DreamBees</th>
                                    <th className="py-3 text-center text-[10px] font-black uppercase tracking-widest text-zinc-400">Midjourney</th>
                                    <th className="py-3 text-center text-[10px] font-black uppercase tracking-widest text-zinc-400">Leonardo</th>
                                    <th className="py-3 text-center text-[10px] font-black uppercase tracking-widest text-zinc-400">Adobe Firefly</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {ROWS.map((r) => (
                                    <tr key={r.label}>
                                        <td className="py-3 font-bold text-zinc-200 pr-3">{r.label}</td>
                                        <td className="py-3 text-center text-amber-300 font-extrabold">{r.db}</td>
                                        <td className="py-3 text-center text-zinc-400">{r.mj}</td>
                                        <td className="py-3 text-center text-zinc-400">{r.leo}</td>
                                        <td className="py-3 text-center text-zinc-400">{r.adobe}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 text-left">
                        <h3 className="font-black text-base mb-2 flex items-center gap-2"><Check size={16} className="text-emerald-400" /> Where DreamBees wins</h3>
                        <ul className="text-xs text-zinc-300 space-y-1.5">
                            <li>• Credit packs <strong>never expire</strong> (everyone else's do)</li>
                            <li>• <strong>Pause subscription</strong> for 1-3 months, free, without losing your tier</li>
                            <li>• Free <strong>desktop client</strong> with local model support</li>
                            <li>• <strong>14-day refund</strong> on all credit pack purchases</li>
                            <li>• Public gallery + community feed on every tier</li>
                            <li>• <strong>Discount codes</strong> for students, non-profits, and teams</li>
                        </ul>
                    </div>
                    <div className="p-6 rounded-2xl border border-zinc-500/25 bg-white/5 text-left">
                        <h3 className="font-black text-base mb-2 flex items-center gap-2"><Minus size={16} className="text-zinc-400" /> Where the others lead</h3>
                        <ul className="text-xs text-zinc-300 space-y-1.5">
                            <li>• Midjourney has a larger community & longer brand recognition</li>
                            <li>• Adobe Firefly ships tight Creative Cloud integration</li>
                            <li>• Leonardo offers more fine-grained per-model control</li>
                            <li>• We do not yet offer a 3D / video model (in development)</li>
                        </ul>
                    </div>
                </section>

                <section className="mt-10" aria-labelledby="compare-faq-heading">
                    <h2 id="compare-faq-heading" className="text-xl font-black mb-4 text-center">Comparison FAQ</h2>
                    <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 m-0">
                        {COMPARE_FAQ_ITEMS.map((item) => (
                            <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                                <dd className="text-xs text-zinc-400 leading-relaxed m-0 seo-faq-answer">{item.answer}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <p className="mt-8 text-center text-sm text-zinc-500">
                  Deep dives:{' '}
                  <Link href="/alternatives/midjourney" className="text-amber-400 hover:text-amber-300 font-semibold">Midjourney</Link>
                  {' · '}
                  <Link href="/alternatives/leonardo-ai" className="text-amber-400 hover:text-amber-300 font-semibold">Leonardo AI</Link>
                  {' · '}
                  <Link href="/alternatives/adobe-firefly" className="text-amber-400 hover:text-amber-300 font-semibold">Adobe Firefly</Link>
                  {' · '}
                  <Link href="/alternatives/dall-e-3" className="text-amber-400 hover:text-amber-300 font-semibold">DALL·E 3</Link>
                  {' · '}
                  <Link href="/alternatives/comfyui" className="text-amber-400 hover:text-amber-300 font-semibold">ComfyUI</Link>
                  {' · '}
                  <Link href="/alternatives/ideogram" className="text-amber-400 hover:text-amber-300 font-semibold">Ideogram</Link>
                  {' · '}
                  <Link href="/alternatives/civitai" className="text-amber-400 hover:text-amber-300 font-semibold">Civitai</Link>
                  {' · '}
                  <Link href="/alternatives/bing-image-creator" className="text-amber-400 hover:text-amber-300 font-semibold">Bing Image Creator</Link>
                  {' · '}
                  <Link href="/alternatives/canva-ai" className="text-amber-400 hover:text-amber-300 font-semibold">Canva AI</Link>
                  {' · '}
                  <Link href="/alternatives/playground-ai" className="text-amber-400 hover:text-amber-300 font-semibold">Playground AI</Link>
                  {' · '}
                  <Link href="/alternatives/nightcafe" className="text-amber-400 hover:text-amber-300 font-semibold">NightCafe</Link>
                  {' · '}
                  <Link href="/alternatives/starryai" className="text-amber-400 hover:text-amber-300 font-semibold">StarryAI</Link>
                  {' · '}
                  <Link href="/alternatives/getimg-ai" className="text-amber-400 hover:text-amber-300 font-semibold">GetImg.ai</Link>
                  {' · '}
                  <Link href="/alternatives/novelai" className="text-amber-400 hover:text-amber-300 font-semibold">NovelAI</Link>
                  {' · '}
                  <Link href="/alternatives/fotor" className="text-amber-400 hover:text-amber-300 font-semibold">Fotor</Link>
                  {' · '}
                  <Link href="/alternatives/deepai" className="text-amber-400 hover:text-amber-300 font-semibold">DeepAI</Link>
                  {' · '}
                  <Link href="/guides/stable-diffusion-for-beginners" className="text-amber-400 hover:text-amber-300 font-semibold">SD for beginners</Link>
                  {' · '}
                  <Link href="/guides/ai-art-commercial-use" className="text-amber-400 hover:text-amber-300 font-semibold">Commercial use</Link>
                  {' · '}
                  <Link href="/use-cases/flux-ai-art" className="text-amber-400 hover:text-amber-300 font-semibold">Flux AI</Link>
                  {' · '}
                  <Link href="/use-cases/api-ai-image-generation" className="text-amber-400 hover:text-amber-300 font-semibold">Image API</Link>
                  {' · '}
                  <Link href="/use-cases/social-media-ai-art" className="text-amber-400 hover:text-amber-300 font-semibold">Social media AI</Link>
                  {' · '}
                  <Link href="/use-cases/logo-branding-ai" className="text-amber-400 hover:text-amber-300 font-semibold">Logo &amp; branding</Link>
                  {' · '}
                  <Link href="/use-cases/book-cover-ai-art" className="text-amber-400 hover:text-amber-300 font-semibold">Book covers</Link>
                  {' · '}
                  <Link href="/use-cases/print-on-demand-ai-art" className="text-amber-400 hover:text-amber-300 font-semibold">Print-on-demand</Link>
                  {' · '}
                  <Link href="/use-cases/interior-design-ai-art" className="text-amber-400 hover:text-amber-300 font-semibold">Interior design</Link>
                  {' · '}
                  <Link href="/alternatives/stable-diffusion" className="text-amber-400 hover:text-amber-300 font-semibold">Stable Diffusion</Link>
                  {' · '}
                  <Link href="/guides/best-ai-image-generator" className="text-amber-400 hover:text-amber-300 font-semibold">Best AI (2026)</Link>
                  {' · '}
                  <Link href="/guides/flux-vs-sdxl" className="text-amber-400 hover:text-amber-300 font-semibold">Flux vs SDXL</Link>
                  {' · '}
                  <Link href="/guides/best-anime-ai-image-generator" className="text-amber-400 hover:text-amber-300 font-semibold">Best anime AI</Link>
                  {' · '}
                  <Link href="/guides/best-photorealistic-ai-image-generator" className="text-amber-400 hover:text-amber-300 font-semibold">Best photoreal AI</Link>
                  {' · '}
                  <Link href="/alternatives" className="text-amber-400 hover:text-amber-300 font-semibold">All alternatives</Link>
                </p>

                <SeoRelatedLinks />

                <section className="mt-10 p-6 md:p-8 rounded-[32px] border border-amber-500/30 bg-amber-500/5 text-center">
                    <h2 className="text-2xl font-black mb-2">Try DreamBees free</h2>
                    <p className="text-zinc-400 text-sm mb-6 max-w-md mx-auto">
                        10 daily Zaps, public gallery, no credit card. Move up to Alchemist when you're ready.
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center">
                        <Link href="/auth" className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center gap-2">
                            Start free <ArrowRight size={14} />
                        </Link>
                        <Link href="/pricing/plans" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest">
                            Compare plans
                        </Link>
                    </div>
                </section>

                <p className="mt-12 flex items-center justify-center gap-2 text-zinc-500 text-xs font-medium">
                    <Shield size={14} className="text-amber-500/80 shrink-0" />
                    All payments encrypted and processed by Stripe.
                </p>
            </main>
            <SiteFooter />
        </div>
    );
}
