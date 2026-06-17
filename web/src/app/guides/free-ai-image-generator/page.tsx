import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Gift } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoBreadcrumbs } from '@/components/SeoBreadcrumbs';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import {
  FREE_AI_IMAGE_GENERATOR_FAQ,
  FREE_AI_IMAGE_GENERATOR_SEO,
  FREE_TIER_PICKS,
  GUIDE_LAST_UPDATED,
  freeAiImageGeneratorMetadata,
} from '@/lib/guides';

export const metadata: Metadata = freeAiImageGeneratorMetadata();

export default function FreeAiImageGeneratorGuide() {
  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(34,197,94,0.08)] blur-[120px] pointer-events-none" />
      <SeoJsonLd config={FREE_AI_IMAGE_GENERATOR_SEO} />
      <SiteHeader />
      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-3xl mx-auto w-full">
        <SeoBreadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Guides', href: '/guides' },
            { label: 'Free AI Image Generator' },
          ]}
          className="mb-6"
        />
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-200 text-xs font-bold mb-4">
            <Gift size={14} /> Updated <time dateTime={GUIDE_LAST_UPDATED}>June 2026</time>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4 leading-tight">
            Best free AI image generators (2026)
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            &ldquo;Free&rdquo; often means trial credits or watermarked outputs. This guide compares what you actually get
            on free tiers — daily limits, desktop apps, and whether credits expire.
          </p>
        </header>

        <section className="mb-10" aria-labelledby="free-picks-heading">
          <h2 id="free-picks-heading" className="text-xl font-black mb-4">Free tier comparison</h2>
          <ul className="space-y-4 list-none m-0 p-0">
            {FREE_TIER_PICKS.map((pick) => (
              <li key={pick.name} className="p-5 rounded-2xl border border-white/10 bg-white/[0.03]">
                <h3 className="font-black text-base mb-2">{pick.name}</h3>
                <p className="text-xs text-emerald-300/90 mb-1">
                  <strong className="text-emerald-200">Includes:</strong> {pick.freeIncludes}
                </p>
                <p className="text-xs text-zinc-500 m-0">
                  <strong className="text-zinc-400">Catch:</strong> {pick.catch}
                </p>
                {pick.name.startsWith('DreamBees') && (
                  <Link href="/auth" className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-amber-400 hover:text-amber-300">
                    Start free <ArrowRight size={12} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10 p-5 rounded-2xl border border-white/10 bg-white/[0.03]" aria-labelledby="free-tips-heading">
          <h2 id="free-tips-heading" className="text-lg font-black mb-3">How to get the most from free tiers</h2>
          <ul className="text-xs text-zinc-400 space-y-2 m-0 pl-0 list-none">
            <li>• <strong className="text-zinc-200">Install the desktop app</strong> — DreamBees Lite keeps history local and avoids browser tab limits</li>
            <li>• <strong className="text-zinc-200">Buy packs only when needed</strong> — one-time Zaps from $1.99 never expire</li>
            <li>• <strong className="text-zinc-200">Compare honestly</strong> — see our{' '}
              <Link href="/guides/best-ai-image-generator" className="text-amber-400 hover:text-amber-300 font-semibold">best AI generators guide</Link>
            </li>
          </ul>
        </section>

        <section className="mb-10" aria-labelledby="free-faq-heading">
          <h2 id="free-faq-heading" className="text-xl font-black mb-4">FAQ</h2>
          <dl className="space-y-4 m-0">
            {FREE_AI_IMAGE_GENERATOR_FAQ.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="p-6 rounded-[32px] border border-emerald-500/30 bg-emerald-500/5 text-center">
          <h2 className="text-xl font-black mb-2">Try DreamBees free</h2>
          <p className="text-zinc-400 text-sm mb-5 max-w-md mx-auto">
            No credit card. Free desktop app. Daily generations on the Dreamer tier.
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
