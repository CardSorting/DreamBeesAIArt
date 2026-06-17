import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, PenLine } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoBreadcrumbs } from '@/components/SeoBreadcrumbs';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import {
  AI_ART_PROMPT_FAQ,
  GUIDE_LAST_UPDATED,
  HOW_TO_WRITE_AI_ART_PROMPTS_SEO,
  PROMPT_TIPS,
  howToWriteAiArtPromptsMetadata,
} from '@/lib/guides';

export const metadata: Metadata = howToWriteAiArtPromptsMetadata();

export default function HowToWriteAiArtPromptsGuide() {
  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(236,72,153,0.06)] blur-[120px] pointer-events-none" />
      <SeoJsonLd config={HOW_TO_WRITE_AI_ART_PROMPTS_SEO} />
      <SiteHeader />
      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-3xl mx-auto w-full">
        <SeoBreadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Guides', href: '/guides' },
            { label: 'AI Art Prompts' },
          ]}
          className="mb-6"
        />
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-pink-500/25 bg-pink-500/10 text-pink-200 text-xs font-bold mb-4">
            <PenLine size={14} /> Updated <time dateTime={GUIDE_LAST_UPDATED}>June 2026</time>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4 leading-tight">
            How to write AI art prompts
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed seo-speakable">
            Clear structure beats prompt hacks. Use subject → scene → style → lighting, then iterate one change at a time.
          </p>
        </header>

        <section className="mb-10 p-5 rounded-2xl border border-white/10 bg-white/[0.03]" aria-labelledby="prompt-formula-heading">
          <h2 id="prompt-formula-heading" className="text-lg font-black mb-3">The 4-part formula</h2>
          <ol className="text-sm text-zinc-300 space-y-2 m-0 pl-4">
            <li><strong className="text-zinc-100">Subject</strong> — who or what is in the image?</li>
            <li><strong className="text-zinc-100">Scene</strong> — where and when?</li>
            <li><strong className="text-zinc-100">Style</strong> — anime, photo, watercolor, product shot?</li>
            <li><strong className="text-zinc-100">Lighting</strong> — golden hour, studio flash, neon rim light?</li>
          </ol>
          <p className="mt-4 text-xs text-zinc-500 italic">
            Example: &ldquo;A ceramic mug on a oak desk, morning window light, minimalist product photo, soft shadows.&rdquo;
          </p>
        </section>

        <section className="mb-10" aria-labelledby="prompt-tips-heading">
          <h2 id="prompt-tips-heading" className="text-xl font-black mb-4">Pro tips</h2>
          <ul className="space-y-3 list-none m-0 p-0">
            {PROMPT_TIPS.map((tip) => (
              <li key={tip.title} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <h3 className="font-bold text-sm text-zinc-100 mb-1">{tip.title}</h3>
                <p className="text-xs text-zinc-400 m-0">{tip.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10" aria-labelledby="prompt-faq-heading">
          <h2 id="prompt-faq-heading" className="text-xl font-black mb-4">FAQ</h2>
          <dl className="space-y-4 m-0">
            {AI_ART_PROMPT_FAQ.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0 seo-faq-answer">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="p-6 rounded-[32px] border border-pink-500/30 bg-pink-500/5 text-center">
          <h2 className="text-xl font-black mb-2">Practice in DreamBees</h2>
          <p className="text-zinc-400 text-sm mb-5 max-w-md mx-auto">
            Free tier, local history, and models for every style. New to SD? Read our{' '}
            <Link href="/guides/stable-diffusion-for-beginners" className="text-amber-400 hover:text-amber-300 font-semibold">beginner guide</Link>.
          </p>
          <Link href="/auth" className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center gap-2">
            Start free <ArrowRight size={14} />
          </Link>
        </section>

        <SeoRelatedLinks />
      </main>
      <SiteFooter />
    </div>
  );
}
