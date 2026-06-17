import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Sparkles, Trophy } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoBreadcrumbs } from '@/components/SeoBreadcrumbs';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import {
  BEST_AI_IMAGE_GENERATOR_FAQ,
  BEST_AI_IMAGE_GENERATOR_SEO,
  BEST_AI_PICKS,
  GUIDE_LAST_UPDATED,
  bestAiImageGeneratorMetadata,
} from '@/lib/guides';

export const metadata: Metadata = bestAiImageGeneratorMetadata();

export default function BestAiImageGeneratorGuide() {
  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(251,191,36,0.08)] blur-[120px] pointer-events-none" />
      <SeoJsonLd config={BEST_AI_IMAGE_GENERATOR_SEO} />
      <SiteHeader />
      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-3xl mx-auto w-full">
        <SeoBreadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Guides', href: '/guides' },
            { label: 'Best AI Image Generator' },
          ]}
          className="mb-6"
        />
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 text-amber-200 text-xs font-bold mb-4">
            <Trophy size={14} /> Updated <time dateTime={GUIDE_LAST_UPDATED}>June 2026</time>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4 leading-tight">
            Best AI image generator (2026)
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            An honest roundup for creators, designers, and hobbyists. We compare free tiers, desktop apps,
            credit policies, and who each tool is actually best for — not just marketing claims.
          </p>
        </header>

        <section className="mb-10" aria-labelledby="picks-heading">
          <h2 id="picks-heading" className="text-xl font-black mb-4">Our top picks</h2>
          <ol className="space-y-4 list-none m-0 p-0">
            {BEST_AI_PICKS.map((pick) => (
              <li
                key={pick.name}
                className="p-5 rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-black text-base">
                    <span className="text-amber-400 mr-2">#{pick.position}</span>
                    {pick.name}
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 shrink-0">
                    Best for: {pick.bestFor}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed m-0">{pick.summary}</p>
                {pick.name === 'DreamBees' && (
                  <Link href="/auth" className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-amber-400 hover:text-amber-300">
                    Try free <ArrowRight size={12} />
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-10 p-5 rounded-2xl border border-white/10 bg-white/[0.03]" aria-labelledby="methodology-heading">
          <h2 id="methodology-heading" className="text-lg font-black mb-3">How we evaluated</h2>
          <ul className="text-xs text-zinc-400 space-y-2 m-0 pl-0 list-none">
            <li>• <strong className="text-zinc-200">Free tier generosity</strong> — daily limits, credit expiry, gallery access</li>
            <li>• <strong className="text-zinc-200">Desktop &amp; local workflow</strong> — native apps, offline history, privacy</li>
            <li>• <strong className="text-zinc-200">Pricing transparency</strong> — subscriptions vs pay-as-you-go, refund policies</li>
            <li>• <strong className="text-zinc-200">Creator-friendly terms</strong> — pause, downgrade, commercial use clarity</li>
          </ul>
          <p className="mt-4 text-xs text-zinc-500">
            For head-to-head feature tables, see our{' '}
            <Link href="/pricing/compare" className="text-amber-400 hover:text-amber-300 font-semibold">full comparison</Link>
            {' '}or browse{' '}
            <Link href="/alternatives" className="text-amber-400 hover:text-amber-300 font-semibold">alternatives guides</Link>.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-xl font-black mb-4">FAQ</h2>
          <dl className="space-y-4 m-0">
            {BEST_AI_IMAGE_GENERATOR_FAQ.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="p-6 rounded-[32px] border border-amber-500/30 bg-amber-500/5 text-center">
          <h2 className="text-xl font-black mb-2 flex items-center justify-center gap-2">
            <Sparkles size={18} className="text-amber-400" /> Start with DreamBees
          </h2>
          <p className="text-zinc-400 text-sm mb-5 max-w-md mx-auto">
            Free tier, desktop app, and credit packs that never expire. See why we ranked it #1 for local-first creators.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/auth" className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center gap-2">
              Start free <ArrowRight size={14} />
            </Link>
            <Link href="/downloads" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest">
              Download desktop app
            </Link>
          </div>
        </section>

        <SeoRelatedLinks />
      </main>
      <SiteFooter />
    </div>
  );
}
