import type { Metadata } from 'next';
import { HOME_SEO, pageMetadata } from '@/lib/seo';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import HomePageClient from './HomePageClient';

export const metadata: Metadata = pageMetadata(HOME_SEO);

export default function HomePage() {
  return (
    <>
      <SeoJsonLd config={HOME_SEO} />
      <HomePageClient />
    </>
  );
}
