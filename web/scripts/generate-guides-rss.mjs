#!/usr/bin/env node
/**
 * Generate static guides RSS for content-hub freshness signals.
 * Keep GUIDE_RSS_ENTRIES synced with web/src/lib/guides.ts GUIDE_PAGES
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://dreambeesai.com';
const LAST_BUILD = '2026-06-17T00:00:00.000Z';

/** Sync with GUIDE_PAGES in guides.ts */
const GUIDE_RSS_ENTRIES = [
  {
    slug: 'best-ai-image-generator',
    title: 'Best AI Image Generator (2026)',
    description: 'Honest roundup comparing the best AI image generators for every creator workflow.',
  },
  {
    slug: 'free-ai-image-generator',
    title: 'Free AI Image Generator (2026)',
    description: 'Compare free AI image generator tiers — daily limits, watermarks, and desktop apps.',
  },
  {
    slug: 'stable-diffusion-for-beginners',
    title: 'Stable Diffusion for Beginners (2026)',
    description: 'Learn Stable Diffusion without ComfyUI complexity.',
  },
  {
    slug: 'ai-art-commercial-use',
    title: 'AI Art Commercial Use (2026)',
    description: 'Commercial rights and tier comparison for AI image generators.',
  },
  {
    slug: 'how-to-write-ai-art-prompts',
    title: 'How to Write AI Art Prompts (2026)',
    description: 'Practical prompt structure for Stable Diffusion, Flux, and anime models.',
  },
  {
    slug: 'flux-vs-sdxl',
    title: 'Flux vs SDXL (2026)',
    description: 'When to use Flux vs SDXL for photorealism, illustration, and workflow fit.',
  },
  {
    slug: 'best-anime-ai-image-generator',
    title: 'Best Anime AI Image Generator (2026)',
    description: 'Honest anime AI art generator comparison — DreamBees, NovelAI, Midjourney, and more.',
  },
  {
    slug: 'best-photorealistic-ai-image-generator',
    title: 'Best Photorealistic AI Image Generator (2026)',
    description: 'Honest photorealistic AI art generator comparison — DreamBees, Firefly, Midjourney, DeepAI, and more.',
  },
];

function escapeXml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const items = GUIDE_RSS_ENTRIES.map((g) => {
  const url = `${SITE_URL}/guides/${g.slug}`;
  return `    <item>
      <title>${escapeXml(g.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(g.description)}</description>
      <pubDate>${new Date(LAST_BUILD).toUTCString()}</pubDate>
    </item>`;
}).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>DreamBees AI Art Guides</title>
    <link>${SITE_URL}/guides</link>
    <description>Buying guides and tutorials for AI image generation — comparisons, prompts, and commercial use.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date(LAST_BUILD).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/guides/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

const root = dirname(fileURLToPath(import.meta.url));
const outDir = join(root, '../public/guides');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'rss.xml'), xml, 'utf8');
console.log(`Wrote guides RSS (${GUIDE_RSS_ENTRIES.length} items) → public/guides/rss.xml`);
