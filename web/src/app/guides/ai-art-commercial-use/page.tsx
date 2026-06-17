import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Scale } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SeoBreadcrumbs } from '@/components/SeoBreadcrumbs';
import { SeoRelatedLinks } from '@/components/SeoRelatedLinks';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import {
  AI_ART_COMMERCIAL_USE_FAQ,
  AI_ART_COMMERCIAL_USE_SEO,
  COMMERCIAL_TIER_ROWS,
  GUIDE_LAST_UPDATED,
  aiArtCommercialUseMetadata,
} from '@/lib/guides';

export const metadata: Metadata = aiArtCommercialUseMetadata();

export default function AiArtCommercialUseGuide() {
  return (
    <div className="min-h-screen bg-[#070708] text-white font-[family-name:var(--font-outfit)] relative overflow-hidden flex flex-col">
      <div className="fixed top-[-200px] left-[50%] translate-x-[-50%] w-[600px] h-[400px] rounded-full bg-[rgba(251,191,36,0.06)] blur-[120px] pointer-events-none" />
      <SeoJsonLd config={AI_ART_COMMERCIAL_USE_SEO} />
      <SiteHeader />
      <main className="flex-1 relative z-10 pt-28 pb-12 px-5 max-w-3xl mx-auto w-full">
        <SeoBreadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Guides', href: '/guides' },
            { label: 'Commercial Use' },
          ]}
          className="mb-6"
        />
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 text-amber-200 text-xs font-bold mb-4">
            <Scale size={14} /> Updated <time dateTime={GUIDE_LAST_UPDATED}>June 2026</time>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4 leading-tight">
            AI art commercial use
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed seo-speakable">
            Client work, print-on-demand, game assets, and marketing creatives all trigger commercial-use questions.
            Here is how major platforms compare — and what to verify before you ship.
          </p>
        </header>

        <section className="mb-10" aria-labelledby="commercial-table-heading">
          <h2 id="commercial-table-heading" className="text-xl font-black mb-4">Platform comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-xs border-collapse min-w-[480px]">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="py-3 px-4 text-left font-black uppercase tracking-widest text-zinc-400">Platform</th>
                  <th className="py-3 px-4 text-left font-black uppercase tracking-widest text-zinc-400">Commercial</th>
                  <th className="py-3 px-4 text-left font-black uppercase tracking-widest text-zinc-400">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {COMMERCIAL_TIER_ROWS.map((row) => (
                  <tr key={row.platform}>
                    <td className="py-3 px-4 font-bold text-zinc-200">{row.platform}</td>
                    <td className="py-3 px-4 text-emerald-300">{row.commercial}</td>
                    <td className="py-3 px-4 text-zinc-400">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] text-zinc-500">
            Not legal advice. Verify current terms on each platform before commercial projects.
          </p>
        </section>

        <section className="mb-10 p-5 rounded-2xl border border-white/10 bg-white/[0.03]" aria-labelledby="commercial-tips-heading">
          <h2 id="commercial-tips-heading" className="text-lg font-black mb-3">Checklist before client work</h2>
          <ul className="text-xs text-zinc-400 space-y-2 m-0 pl-0 list-none">
            <li>• Confirm your <strong className="text-zinc-200">paid tier</strong> includes commercial rights</li>
            <li>• Keep <strong className="text-zinc-200">prompt history local</strong> for NDAs (DreamBees Lite)</li>
            <li>• For API products, use <Link href="/use-cases/api-ai-image-generation" className="text-amber-400 hover:text-amber-300 font-semibold">Architect API</Link> or <Link href="/pricing/enterprise" className="text-amber-400 hover:text-amber-300 font-semibold">Enterprise SLA</Link></li>
            <li>• Compare pricing in our <Link href="/pricing/compare" className="text-amber-400 hover:text-amber-300 font-semibold">full comparison table</Link></li>
          </ul>
        </section>

        <section className="mb-10" aria-labelledby="commercial-faq-heading">
          <h2 id="commercial-faq-heading" className="text-xl font-black mb-4">FAQ</h2>
          <dl className="space-y-4 m-0">
            {AI_ART_COMMERCIAL_USE_FAQ.map((item) => (
              <div key={item.question} className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <dt className="font-bold text-sm text-zinc-100 mb-2">{item.question}</dt>
                <dd className="text-xs text-zinc-400 leading-relaxed m-0 seo-faq-answer">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="p-6 rounded-[32px] border border-amber-500/30 bg-amber-500/5 text-center">
          <h2 className="text-xl font-black mb-2">Commercial-ready on Alchemist</h2>
          <p className="text-zinc-400 text-sm mb-5 max-w-md mx-auto">
            $29/mo for daily commercial workflows — desktop app, cloud boost, and credit packs that never expire.
          </p>
          <Link href="/pricing/plans" className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center gap-2">
            View plans <ArrowRight size={14} />
          </Link>
        </section>

        <SeoRelatedLinks />
      </main>
      <SiteFooter />
    </div>
  );
}
