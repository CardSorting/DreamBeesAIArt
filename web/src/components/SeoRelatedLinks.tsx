'use client';

import Link from 'next/link';
import { ALTERNATIVE_PAGES } from '@/lib/alternatives';
import { FEATURED_USE_CASE_SLUGS, USE_CASE_PAGES } from '@/lib/use-cases';

interface SeoRelatedLinksProps {
  currentSlug?: string;
  className?: string;
}

/**
 * Internal linking cluster — competitive SEO pattern used by G2, Capterra, and SaaS comparison hubs.
 * Strengthens topical authority across alternatives + pricing pages.
 */
export function SeoRelatedLinks({ currentSlug, className = '' }: SeoRelatedLinksProps) {
  const others = ALTERNATIVE_PAGES.filter((p) => p.slug !== currentSlug);
  const featuredUseCases = FEATURED_USE_CASE_SLUGS.map((slug) =>
    USE_CASE_PAGES.find((p) => p.slug === slug),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <aside
      className={`mt-12 p-6 rounded-2xl border border-white/10 bg-white/[0.03] text-left ${className}`}
      aria-label="Related pages"
    >
      <h2 className="text-sm font-black uppercase tracking-widest text-amber-400 mb-4">Explore more</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
        <div>
          <h3 className="text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-2">Alternatives</h3>
          <ul className="space-y-1.5 m-0 p-0 list-none">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/alternatives/${p.slug}`} className="text-zinc-300 hover:text-white font-semibold">
                  {p.competitorName} alternative →
                </Link>
              </li>
            ))}
            <li>
              <Link href="/alternatives" className="text-zinc-400 hover:text-amber-300 font-semibold">
                All alternatives →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-2">Use cases</h3>
          <ul className="space-y-1.5 m-0 p-0 list-none text-zinc-300">
            {featuredUseCases.map((p) => (
              <li key={p.slug}>
                <Link href={`/use-cases/${p.slug}`} className="hover:text-white font-semibold">
                  {p.h1.slice(0, 42)}{p.h1.length > 42 ? '…' : ''} →
                </Link>
              </li>
            ))}
            <li>
              <Link href="/use-cases" className="text-zinc-400 hover:text-violet-300 font-semibold">
                All use cases →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-2">Pricing &amp; tools</h3>
          <ul className="space-y-1.5 m-0 p-0 list-none text-zinc-300">
            <li><Link href="/pricing/compare" className="hover:text-white font-semibold">Full comparison table →</Link></li>
            <li><Link href="/pricing/plans" className="hover:text-white font-semibold">Subscription plans →</Link></li>
            <li><Link href="/pricing/credits" className="hover:text-white font-semibold">Credit packs →</Link></li>
            <li><Link href="/pricing/calculator" className="hover:text-white font-semibold">Cost calculator →</Link></li>
            <li><Link href="/downloads" className="hover:text-white font-semibold">Free desktop download →</Link></li>
            <li><Link href="/guides/stable-diffusion-for-beginners" className="hover:text-white font-semibold">Stable Diffusion beginners →</Link></li>
            <li><Link href="/guides/ai-art-commercial-use" className="hover:text-white font-semibold">Commercial AI art rights →</Link></li>
            <li><Link href="/use-cases/flux-ai-art" className="hover:text-white font-semibold">Flux AI art →</Link></li>
            <li><Link href="/use-cases/api-ai-image-generation" className="hover:text-white font-semibold">Image generation API →</Link></li>
            <li><Link href="/guides/how-to-write-ai-art-prompts" className="hover:text-white font-semibold">AI prompt guide →</Link></li>
            <li><Link href="/alternatives/civitai" className="hover:text-white font-semibold">Civitai alternative →</Link></li>
            <li><Link href="/alternatives/bing-image-creator" className="hover:text-white font-semibold">Bing Image Creator alternative →</Link></li>
            <li><Link href="/alternatives/canva-ai" className="hover:text-white font-semibold">Canva AI alternative →</Link></li>
            <li><Link href="/alternatives/playground-ai" className="hover:text-white font-semibold">Playground AI alternative →</Link></li>
            <li><Link href="/alternatives/nightcafe" className="hover:text-white font-semibold">NightCafe alternative →</Link></li>
            <li><Link href="/alternatives/starryai" className="hover:text-white font-semibold">StarryAI alternative →</Link></li>
            <li><Link href="/alternatives/getimg-ai" className="hover:text-white font-semibold">GetImg.ai alternative →</Link></li>
            <li><Link href="/alternatives/novelai" className="hover:text-white font-semibold">NovelAI alternative →</Link></li>
            <li><Link href="/alternatives/fotor" className="hover:text-white font-semibold">Fotor alternative →</Link></li>
            <li><Link href="/alternatives/deepai" className="hover:text-white font-semibold">DeepAI alternative →</Link></li>
            <li><Link href="/use-cases/product-photography-ai" className="hover:text-white font-semibold">Product photography AI →</Link></li>
            <li><Link href="/use-cases/social-media-ai-art" className="hover:text-white font-semibold">Social media AI art →</Link></li>
            <li><Link href="/use-cases/logo-branding-ai" className="hover:text-white font-semibold">Logo &amp; branding AI →</Link></li>
            <li><Link href="/use-cases/book-cover-ai-art" className="hover:text-white font-semibold">Book cover AI art →</Link></li>
            <li><Link href="/use-cases/print-on-demand-ai-art" className="hover:text-white font-semibold">Print-on-demand AI art →</Link></li>
            <li><Link href="/use-cases/interior-design-ai-art" className="hover:text-white font-semibold">Interior design AI →</Link></li>
            <li><Link href="/guides/flux-vs-sdxl" className="hover:text-white font-semibold">Flux vs SDXL guide →</Link></li>
            <li><Link href="/guides/best-anime-ai-image-generator" className="hover:text-white font-semibold">Best anime AI generator →</Link></li>
            <li><Link href="/guides/best-photorealistic-ai-image-generator" className="hover:text-white font-semibold">Best photoreal AI generator →</Link></li>
            <li><Link href="/guides" className="hover:text-white font-semibold">All guides →</Link></li>
            <li><Link href="/guides/free-ai-image-generator" className="hover:text-white font-semibold">Free AI generators →</Link></li>
            <li><Link href="/guides/best-ai-image-generator" className="hover:text-white font-semibold">Best AI generators (2026) →</Link></li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
