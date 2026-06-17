import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoBreadcrumbs } from '@/components/SeoBreadcrumbs';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import { SeoLastUpdated } from '@/components/SeoLastUpdated';
import {
  ALTERNATIVE_SLUGS,
  alternativeSeoConfig,
  getAlternativePage,
  alternativeMetadata,
  ALTERNATIVE_LAST_UPDATED,
} from '@/lib/alternatives';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ALTERNATIVE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = alternativeMetadata(slug);
  if (!meta) return {};
  return meta;
}

export default async function AlternativePage({ params }: Props) {
  const { slug } = await params;
  const page = getAlternativePage(slug);
  if (!page) notFound();

  const seo = alternativeSeoConfig(page);

  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(251,191,36,0.08)] blur-[120px] pointer-events-none" />
      <SeoJsonLd config={seo} />
      <SiteHeader />
      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-3xl mx-auto w-full">
        <SeoBreadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Alternatives', href: '/alternatives' },
            { label: page.competitorName },
          ]}
          className="mb-6"
        />
        <header className="mb-10">
          <SeoLastUpdated dateTime={ALTERNATIVE_LAST_UPDATED} className="border-amber-500/25 bg-amber-500/10 text-amber-200 mb-4" />
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4 leading-tight">{page.h1}</h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed seo-speakable">{page.intro}</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10" aria-labelledby="comparison-heading">
          <h2 id="comparison-heading" className="sr-only">Feature comparison</h2>
          <div className="p-6 rounded-2xl border border-emerald-500/25 bg-emerald-500/5">
            <h3 className="font-black text-base mb-3 flex items-center gap-2">
              <Check size={16} className="text-emerald-400" /> Why creators switch to DreamBees
            </h3>
            <ul className="text-xs text-zinc-300 space-y-2 m-0 pl-0 list-none">
              {page.wins.map((w) => (
                <li key={w}>• {w}</li>
              ))}
            </ul>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-500/25 bg-white/5">
            <h3 className="font-black text-base mb-3 flex items-center gap-2">
              <Minus size={16} className="text-zinc-400" /> Where {page.competitorName} still leads
            </h3>
            <ul className="text-xs text-zinc-300 space-y-2 m-0 pl-0 list-none">
              {page.tradeoffs.map((t) => (
                <li key={t}>• {t}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mb-10" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-xl font-black mb-4">Frequently asked questions</h2>
          <dl className="space-y-4 m-0">
            {page.faq.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0 seo-faq-answer">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="p-6 md:p-8 rounded-[32px] border border-amber-500/30 bg-amber-500/5 text-center">
          <h2 className="text-2xl font-black mb-2">Try DreamBees free</h2>
          <p className="text-zinc-400 text-sm mb-6 max-w-md mx-auto">
            10 daily Zaps, public gallery, no credit card. See how it compares to {page.competitorName} yourself.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/auth"
              className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center gap-2"
            >
              Start free <ArrowRight size={14} />
            </Link>
            <Link
              href="/pricing/compare"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest"
            >
              Full comparison
            </Link>
          </div>
        </section>

        <SeoRelatedLinks currentSlug={slug} />
      </main>
      <SiteFooter />
    </div>
  );
}
