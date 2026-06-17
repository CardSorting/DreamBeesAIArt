import { JsonLd } from '@/components/JsonLd';
import { resolveStructuredData, type PageSeoConfig } from '@/lib/seo';

/** DRY wrapper — resolves WebPage @id + @graph JSON-LD for any route layout. */
export function SeoJsonLd({ config }: { config: PageSeoConfig }) {
  const data = resolveStructuredData(config);
  if (!data.length) return null;
  return <JsonLd data={data} graph />;
}
