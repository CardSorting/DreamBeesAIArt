import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoBreadcrumbs } from '@/components/SeoBreadcrumbs';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import { SeoLastUpdated } from '@/components/SeoLastUpdated';
import {
  FLUX_VS_SDXL_FAQ,
  FLUX_VS_SDXL_SEO,
  GUIDE_LAST_UPDATED,
  fluxVsSdxlMetadata,
} from '@/lib/guides';

export const metadata: Metadata = fluxVsSdxlMetadata();

const COMPARISON = [
  {
    model: 'Flux',
    bestFor: 'Photorealism, product photos, text-in-image',
    speed: 'Moderate–heavy on local GPUs',
    pick: 'Product photography, portraits, marketing mockups',
  },
  {
    model: 'SDXL',
    bestFor: 'Illustration, anime, stylized art',
    speed: 'Often faster on mid-range hardware',
    pick: 'Anime, game art, fantasy illustration, niche styles',
  },
  {
    model: 'DreamBees (both)',
    bestFor: 'One studio, curated presets',
    speed: 'Local desktop + optional cloud boost',
    pick: 'Creators who switch between realism and illustration daily',
  },
];

export default function FluxVsSdxlGuide() {
  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(59,130,246,0.08)] blur-[120px] pointer-events-none" />
      <SeoJsonLd config={FLUX_VS_SDXL_SEO} />
      <SiteHeader />
      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-3xl mx-auto w-full">
        <SeoBreadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Guides', href: '/guides' },
            { label: 'Flux vs SDXL' },
          ]}
          className="mb-6"
        />
        <header className="mb-10">
          <SeoLastUpdated dateTime={GUIDE_LAST_UPDATED} className="border-blue-500/25 bg-blue-500/10 text-blue-200 mb-4" />
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4 leading-tight">
            Flux vs SDXL — which model should you use?
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed seo-speakable">
            Flux and SDXL power most AI art tools in 2026. Flux leads on photoreal detail and typography; SDXL dominates
            illustration, anime, and the open checkpoint ecosystem. Here is how to choose — and how DreamBees runs both without ComfyUI.
          </p>
        </header>

        <section className="mb-10" aria-labelledby="comparison-heading">
          <h2 id="comparison-heading" className="text-xl font-black mb-4 flex items-center gap-2">
            <Layers size={18} className="text-blue-400" /> Quick comparison
          </h2>
          <ul className="space-y-4 list-none m-0 p-0">
            {COMPARISON.map((row) => (
              <li key={row.model} className="p-5 rounded-2xl border border-white/10 bg-white/[0.03]">
                <h3 className="font-black text-base text-blue-300 mb-2">{row.model}</h3>
                <p className="text-xs text-zinc-400 m-0 mb-1"><strong className="text-zinc-300">Best for:</strong> {row.bestFor}</p>
                <p className="text-xs text-zinc-400 m-0 mb-1"><strong className="text-zinc-300">Speed:</strong> {row.speed}</p>
                <p className="text-xs text-zinc-500 m-0"><strong className="text-zinc-400">Pick when:</strong> {row.pick}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10 p-5 rounded-2xl border border-white/10 bg-white/[0.03]" aria-labelledby="workflow-heading">
          <h2 id="workflow-heading" className="text-lg font-black mb-3">Workflow recommendations</h2>
          <ul className="text-xs text-zinc-400 space-y-3 m-0 pl-0 list-none">
            <li>
              <strong className="text-zinc-200">Photoreal &amp; product shots</strong> — start with Flux. See our{' '}
              <Link href="/use-cases/flux-ai-art" className="text-amber-400 hover:text-amber-300 font-semibold">Flux AI art use case</Link>.
            </li>
            <li>
              <strong className="text-zinc-200">Anime &amp; illustration</strong> — SDXL checkpoints like Anima shine. See{' '}
              <Link href="/use-cases/anime-ai-art" className="text-amber-400 hover:text-amber-300 font-semibold">anime AI art</Link>.
            </li>
            <li>
              <strong className="text-zinc-200">Beginners</strong> — skip manual installs. Our{' '}
              <Link href="/guides/stable-diffusion-for-beginners" className="text-amber-400 hover:text-amber-300 font-semibold">SD beginners guide</Link>{' '}
              covers the simplest path.
            </li>
          </ul>
        </section>

        <section className="mb-10" aria-labelledby="flux-faq-heading">
          <h2 id="flux-faq-heading" className="text-xl font-black mb-4">FAQ</h2>
          <dl className="space-y-4 m-0">
            {FLUX_VS_SDXL_FAQ.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0 seo-faq-answer">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="p-6 rounded-[32px] border border-blue-500/30 bg-blue-500/5 text-center">
          <h2 className="text-xl font-black mb-2">Try Flux and SDXL on DreamBees</h2>
          <p className="text-zinc-400 text-sm mb-5 max-w-md mx-auto">
            Curated models in one studio — free desktop app, optional cloud boost.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/auth" className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center gap-2">
              Start free <ArrowRight size={14} />
            </Link>
            <Link href="/use-cases/flux-ai-art" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest">
              Flux use case
            </Link>
          </div>
        </section>

        <SeoRelatedLinks />
      </main>
      <SiteFooter />
    </div>
  );
}
