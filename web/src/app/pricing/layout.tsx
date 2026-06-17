import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PRICING_PAGES, pageMetadata } from '@/lib/seo';

/** Shared pricing cluster defaults; sub-routes override via their own layout.tsx. */
export const metadata: Metadata = pageMetadata(PRICING_PAGES['/pricing']);

export default function PricingLayout({ children }: { children: ReactNode }) {
  return children;
}
