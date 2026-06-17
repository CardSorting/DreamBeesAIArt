import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoBreadcrumbs } from '@/components/SeoBreadcrumbs';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import { SeoLastUpdated } from '@/components/SeoLastUpdated';
import {
  BEST_PHOTOREALISTIC_AI_IMAGE_GENERATOR_FAQ,
  BEST_PHOTOREALISTIC_AI_IMAGE_GENERATOR_SEO,
  BEST_PHOTOREAL_PICKS,
  GUIDE_LAST_UPDATED,
  bestPhotorealisticAiImageGeneratorMetadata,
} from '@/lib/guides';

export const metadata: Metadata = bestPhotorealisticAiImageGeneratorMetadata();

export default function BestPhotorealisticAiImageGeneratorGuide() {
  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(59,130,246,0.08)] blur-[120px] pointer-events-none" />
      <SeoJsonLd config={BEST_PHOTOREALISTIC_AI_IMAGE_GENERATOR_SEO} />
      <SiteHeader />
      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-3xl mx-auto w-full">
        <SeoBreadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Guides', href: '/guides' },
            { label: 'Best Photorealistic AI Generator' },
          ]}
          className="mb-6"
        />
        <header className="mb-10">
          <SeoLastUpdated dateTime={GUIDE_LAST_UPDATED} className="border-blue-500/25 bg-blue-500/10 text-blue-200 mb-4" />
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4 leading-tight">
            Best photorealistic AI image generator (2026)
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed seo-speakable">
            Photorealistic AI spans Flux realism, Adobe Firefly safety rails, Midjourney aesthetics, and free web tools.
            Here is who each platform is actually best for product shots, portraits, and cinematic scenes.
          </p>
        </header>

        <section className="mb-10" aria-labelledby="photoreal-picks-heading">
          <h2 id="photoreal-picks-heading" className="text-xl font-black mb-4">Our top photoreal picks</h2>
          <ol className="space-y-4 list-none m-0 p-0">
            {BEST_PHOTOREAL_PICKS.map((pick) => (
              <li key={pick.name} className="p-5 rounded-2xl border border-white/10 bg-white/[0.03]">
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-black text-base">
                    <span className="text-blue-400 mr-2">#{pick.position}</span>
                    {pick.name}
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 shrink-0">
                    Best for: {pick.bestFor}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed m-0">{pick.summary}</p>
                {pick.name === 'DreamBees' && (
                  <Link href="/use-cases/photorealistic-ai-art" className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-amber-400 hover:text-amber-300">
                    Photoreal use case <ArrowRight size={12} />
                  </Link>
                )}
                {pick.name === 'Adobe Firefly' && (
                  <Link href="/alternatives/adobe-firefly" className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-amber-400 hover:text-amber-300">
                    Firefly alternative guide <ArrowRight size={12} />
                  </Link>
                )}
                {pick.name === 'DeepAI' && (
                  <Link href="/alternatives/deepai" className="inline-flex items-center gap-1 mt-3 text-xs font-bold text-amber-400 hover:text-amber-300">
                    DeepAI alternative guide <ArrowRight size={12} />
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-10 p-5 rounded-2xl border border-white/10 bg-white/[0.03]" aria-labelledby="photoreal-tips-heading">
          <h2 id="photoreal-tips-heading" className="text-lg font-black mb-3">Choosing a photoreal workflow</h2>
          <ul className="text-xs text-zinc-400 space-y-2 m-0 pl-0 list-none">
            <li>• <strong className="text-zinc-200">Product &amp; e-commerce</strong> — Flux on DreamBees; see our <Link href="/use-cases/product-photography-ai" className="text-amber-400 hover:text-amber-300 font-semibold">product photography use case</Link></li>
            <li>• <strong className="text-zinc-200">Model choice</strong> — see our <Link href="/guides/flux-vs-sdxl" className="text-amber-400 hover:text-amber-300 font-semibold">Flux vs SDXL guide</Link> for checkpoint basics</li>
            <li>• <strong className="text-zinc-200">Commercial rights</strong> — review our <Link href="/guides/ai-art-commercial-use" className="text-amber-400 hover:text-amber-300 font-semibold">commercial use guide</Link> before client work</li>
          </ul>
        </section>

        <section className="mb-10" aria-labelledby="photoreal-faq-heading">
          <h2 id="photoreal-faq-heading" className="text-xl font-black mb-4">FAQ</h2>
          <dl className="space-y-4 m-0">
            {BEST_PHOTOREALISTIC_AI_IMAGE_GENERATOR_FAQ.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0 seo-faq-answer">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="p-6 rounded-[32px] border border-blue-500/30 bg-blue-500/5 text-center">
          <h2 className="text-xl font-black mb-2">Try DreamBees for photoreal art</h2>
          <p className="text-zinc-400 text-sm mb-5 max-w-md mx-auto">
            Curated Flux models, free desktop app, daily free generations.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/auth" className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center gap-2">
              Start free <ArrowRight size={14} />
            </Link>
            <Link href="/use-cases/photorealistic-ai-art" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest">
              Photoreal use case
            </Link>
          </div>
        </section>

        <SeoRelatedLinks />
      </main>
      <SiteFooter />
    </div>
  );
}
