import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { DOWNLOADS_SEO, pageMetadata } from '@/lib/seo';
import { SeoJsonLd } from '@/components/SeoJsonLd';

export const metadata: Metadata = pageMetadata(DOWNLOADS_SEO);

export default function DownloadsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SeoJsonLd config={DOWNLOADS_SEO} />
      {children}
    </>
  );
}
