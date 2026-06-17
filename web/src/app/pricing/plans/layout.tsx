import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PRICING_PAGES, pageMetadata } from '@/lib/seo';
import { SeoJsonLd } from '@/components/SeoJsonLd';

const cfg = PRICING_PAGES['/pricing/plans'];
export const metadata: Metadata = pageMetadata(cfg);

export default function PlansLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SeoJsonLd config={cfg} />
      {children}
    </>
  );
}
