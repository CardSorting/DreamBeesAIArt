import Link from 'next/link';

/** Cross-hub internal links — G2/Capterra topical cluster pattern. */
export function SeoTopicCluster({ className = '' }: { className?: string }) {
  return (
    <nav
      aria-label="Related topic hubs"
      className={`flex flex-wrap justify-center gap-2 text-xs ${className}`}
    >
      {[
        { href: '/alternatives', label: 'Competitor alternatives' },
        { href: '/guides', label: 'Buying guides' },
        { href: '/use-cases', label: 'Creator use cases' },
        { href: '/pricing/compare', label: 'Comparison table' },
      ].map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 hover:text-white hover:border-amber-500/30 font-semibold transition-colors"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
