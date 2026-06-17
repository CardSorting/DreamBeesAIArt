import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoBreadcrumbs } from '@/components/SeoBreadcrumbs';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import { SeoTopicCluster } from '@/components/SeoTopicCluster';
import { SeoLastUpdated } from '@/components/SeoLastUpdated';
import { GUIDE_PAGES, GUIDES_HUB_FAQ, GUIDES_HUB_SEO, GUIDE_LAST_UPDATED, guidesHubMetadata } from '@/lib/guides';

export const metadata: Metadata = guidesHubMetadata();

export default function GuidesHubPage() {
  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(251,191,36,0.08)] blur-[120px] pointer-events-none" />
      <SeoJsonLd config={GUIDES_HUB_SEO} />
      <SiteHeader />
      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-4xl mx-auto w-full">
        <SeoBreadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Guides' }]} className="mb-6" />
        <div className="text-center mb-10">
          <SeoLastUpdated dateTime={GUIDE_LAST_UPDATED} className="border-amber-500/25 bg-amber-500/10 text-amber-200 mb-4" />
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-3">AI art guides</h1>
          <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed seo-speakable">
            Honest buying guides for AI image generators — not affiliate fluff. Compare free tiers, desktop apps, commercial rights, and who each tool is best for.
          </p>
        </div>
        <ul className="grid gap-4 list-none m-0 p-0">
          {GUIDE_PAGES.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="block p-5 md:p-6 rounded-2xl border border-white/10 bg-white/[0.04] hover:border-amber-500/30 hover:bg-white/[0.06] transition-colors group"
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-500/80 mb-2 block">
                  {guide.badge}
                </span>
                <h2 className="text-lg font-black mb-2 group-hover:text-amber-300 transition-colors">{guide.h1}</h2>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">{guide.intro.slice(0, 180)}…</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-amber-400">
                  Read guide <ArrowRight size={12} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <section className="mt-10 mb-6" aria-labelledby="guides-hub-faq-heading">
          <h2 id="guides-hub-faq-heading" className="text-xl font-black mb-4 text-center">Frequently asked questions</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 m-0">
            {GUIDES_HUB_FAQ.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0 seo-faq-answer">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="mt-10 flex flex-col items-center gap-6">
          <SeoTopicCluster />
          <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/alternatives"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest"
          >
            Competitor alternatives
          </Link>
          <Link
            href="/pricing/compare"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest"
          >
            Comparison table <ArrowRight size={14} />
          </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
