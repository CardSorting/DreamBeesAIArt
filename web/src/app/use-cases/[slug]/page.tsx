import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoBreadcrumbs } from '@/components/SeoBreadcrumbs';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import { SeoLastUpdated } from '@/components/SeoLastUpdated';
import {
  USE_CASE_SLUGS,
  getUseCasePage,
  useCaseMetadata,
  useCaseSeoConfig,
} from '@/lib/use-cases';
import { CONTENT_LAST_REVIEWED } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return USE_CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = useCaseMetadata(slug);
  if (!meta) return {};
  return meta;
}

export default async function UseCasePage({ params }: Props) {
  const { slug } = await params;
  const page = getUseCasePage(slug);
  if (!page) notFound();

  const seo = useCaseSeoConfig(page);
  const shortTitle = page.h1.length > 52 ? `${page.h1.slice(0, 52)}…` : page.h1;

  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(139,92,246,0.08)] blur-[120px] pointer-events-none" />
      <SeoJsonLd config={seo} />
      <SiteHeader />
      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-3xl mx-auto w-full">
        <SeoBreadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Use cases', href: '/use-cases' },
            { label: shortTitle },
          ]}
          className="mb-6"
        />
        <header className="mb-10">
          <SeoLastUpdated dateTime={CONTENT_LAST_REVIEWED} className="border-violet-500/25 bg-violet-500/10 text-violet-200 mb-4" />
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4 leading-tight">{page.h1}</h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed seo-speakable">{page.intro}</p>
        </header>

        <section className="mb-10" aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-lg font-black mb-4">Why DreamBees for this workflow</h2>
          <ul className="space-y-2 text-sm text-zinc-300 m-0 pl-0 list-none">
            {page.bullets.map((b) => (
              <li key={b} className="p-3 rounded-xl border border-white/10 bg-white/[0.03]">• {b}</li>
            ))}
          </ul>
        </section>

        <section className="mb-10" aria-labelledby="uc-faq-heading">
          <h2 id="uc-faq-heading" className="text-xl font-black mb-4">FAQ</h2>
          <dl className="space-y-4 m-0">
            {page.faq.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0 seo-faq-answer">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="p-6 rounded-[32px] border border-violet-500/30 bg-violet-500/5 text-center">
          <h2 className="text-xl font-black mb-2">Start creating</h2>
          <p className="text-zinc-400 text-sm mb-5 max-w-md mx-auto">
            Free tier, desktop app, and models tuned for your style.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/auth" className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center gap-2">
              Start free <ArrowRight size={14} />
            </Link>
            {page.relatedPath && (
              <Link href={page.relatedPath} className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest">
                {page.relatedLabel ?? 'Learn more'}
              </Link>
            )}
          </div>
        </section>

        <SeoRelatedLinks />
      </main>
      <SiteFooter />
    </div>
  );
}
