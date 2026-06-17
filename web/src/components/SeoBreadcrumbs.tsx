import Link from 'next/link';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SeoBreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

/** Visible breadcrumbs — mirrors BreadcrumbList JSON-LD for UX + SEO parity. */
export function SeoBreadcrumbs({ items, className = '' }: SeoBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={`text-xs text-zinc-500 font-bold uppercase tracking-widest ${className}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 list-none m-0 p-0">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="inline-flex items-center gap-2">
              {i > 0 && <span aria-hidden className="text-zinc-600">/</span>}
              {item.href && !isLast ? (
                <Link href={item.href} className="hover:text-amber-400 transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'text-zinc-300' : undefined} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
