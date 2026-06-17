import { schemaGraph, type StructuredData } from '@/lib/seo';

interface JsonLdProps {
  data: StructuredData | StructuredData[];
  /** Merge into a single @graph block (Google-recommended for multiple entities). */
  graph?: boolean;
}

/** Renders schema.org JSON-LD in static HTML for crawlers and rich results. */
export function JsonLd({ data, graph = false }: JsonLdProps) {
  const blocks = Array.isArray(data) ? data : [data];

  if (graph && blocks.length > 1) {
    const payload = schemaGraph(...blocks);
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
      />
    );
  }

  if (graph && blocks.length === 1) {
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blocks[0]) }}
      />
    );
  }

  return (
    <>
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}
