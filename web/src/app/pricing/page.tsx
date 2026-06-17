import { PRICING_PAGES } from '@/lib/seo';
import { SeoJsonLd } from '@/components/SeoJsonLd';
import PricingPageClient from './PricingPageClient';

export default function PricingPage() {
  const cfg = PRICING_PAGES['/pricing'];
  return (
    <>
      <SeoJsonLd config={cfg} />
      <PricingPageClient />
    </>
  );
}
