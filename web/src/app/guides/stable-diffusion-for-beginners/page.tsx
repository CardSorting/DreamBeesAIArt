import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoBreadcrumbs } from '@/components/SeoBreadcrumbs';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import {
  GUIDE_LAST_UPDATED,
  STABLE_DIFFUSION_BEGINNERS_FAQ,
  STABLE_DIFFUSION_FOR_BEGINNERS_SEO,
  stableDiffusionBeginnersMetadata,
} from '@/lib/guides';

export const metadata: Metadata = stableDiffusionBeginnersMetadata();

const STEPS = [
  { title: 'Pick a beginner-friendly studio', body: 'Skip raw Python installs and node graphs. DreamBees Lite or the web app wraps Stable Diffusion–class models in a simple UI.' },
  { title: 'Create a free account', body: 'Sign up at dreambeesai.com. The Dreamer tier includes daily free generations — no credit card required.' },
  { title: 'Choose a curated model', body: 'Start with Anima for illustration, Flux for realism, or Nova Furry XL for characters — no manual checkpoint hunting.' },
  { title: 'Write a clear prompt', body: 'Describe subject, style, lighting, and mood in plain language. Short, specific prompts beat keyword stuffing.' },
  { title: 'Generate and iterate', body: 'Save favorites on your desktop. Use optional cloud boost when you need faster GPUs or higher limits.' },
];

export default function StableDiffusionBeginnersGuide() {
  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(99,102,241,0.08)] blur-[120px] pointer-events-none" />
      <SeoJsonLd config={STABLE_DIFFUSION_FOR_BEGINNERS_SEO} />
      <SiteHeader />
      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-3xl mx-auto w-full">
        <SeoBreadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Guides', href: '/guides' },
            { label: 'Stable Diffusion for Beginners' },
          ]}
          className="mb-6"
        />
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 text-indigo-200 text-xs font-bold mb-4">
            <BookOpen size={14} /> Updated <time dateTime={GUIDE_LAST_UPDATED}>June 2026</time>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4 leading-tight">
            Stable Diffusion for beginners
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed seo-speakable">
            Stable Diffusion powers most AI art tools — but raw installs and ComfyUI node graphs scare off beginners.
            Here is the fastest path to your first image without becoming a pipeline engineer.
          </p>
        </header>

        <section className="mb-10" aria-labelledby="sd-steps-heading">
          <h2 id="sd-steps-heading" className="text-xl font-black mb-4">5-step beginner path</h2>
          <ol className="space-y-4 list-none m-0 p-0">
            {STEPS.map((step, i) => (
              <li key={step.title} className="p-5 rounded-2xl border border-white/10 bg-white/[0.03]">
                <span className="text-indigo-400 font-black text-sm mr-2">0{i + 1}</span>
                <h3 className="font-black text-base inline">{step.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mt-2 m-0">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-10 p-5 rounded-2xl border border-white/10 bg-white/[0.03]" aria-labelledby="sd-paths-heading">
          <h2 id="sd-paths-heading" className="text-lg font-black mb-3">Three ways people run Stable Diffusion</h2>
          <ul className="text-xs text-zinc-400 space-y-3 m-0 pl-0 list-none">
            <li>
              <strong className="text-zinc-200">Self-hosted (ComfyUI / Automatic1111)</strong> — maximum control, steep learning curve.
              See our <Link href="/alternatives/comfyui" className="text-amber-400 hover:text-amber-300 font-semibold">ComfyUI alternative guide</Link>.
            </li>
            <li>
              <strong className="text-zinc-200">Cloud-only generators</strong> — fast to start, no local history. Compare in our{' '}
              <Link href="/alternatives/stable-diffusion" className="text-amber-400 hover:text-amber-300 font-semibold">Stable Diffusion alternative guide</Link>.
            </li>
            <li>
              <strong className="text-zinc-200">DreamBees (recommended for beginners)</strong> — local desktop + web studio, curated models, optional cloud boost.
            </li>
          </ul>
        </section>

        <section className="mb-10" aria-labelledby="sd-faq-heading">
          <h2 id="sd-faq-heading" className="text-xl font-black mb-4">FAQ</h2>
          <dl className="space-y-4 m-0">
            {STABLE_DIFFUSION_BEGINNERS_FAQ.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0 seo-faq-answer">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="p-6 rounded-[32px] border border-indigo-500/30 bg-indigo-500/5 text-center">
          <h2 className="text-xl font-black mb-2">Start with DreamBees Lite</h2>
          <p className="text-zinc-400 text-sm mb-5 max-w-md mx-auto">
            Free desktop app for macOS, Windows, and Linux. Stable Diffusion–class models without the setup headache.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/downloads" className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center gap-2">
              Download free <ArrowRight size={14} />
            </Link>
            <Link href="/auth" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest">
              Open web studio
            </Link>
          </div>
        </section>

        <SeoRelatedLinks />
      </main>
      <SiteFooter />
    </div>
  );
}
