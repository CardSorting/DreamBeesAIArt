#!/usr/bin/env node
/**
 * CI guard — marketing-routes.mjs + sitemapHandler must match INDEXABLE_MARKETING_ROUTES in seo.ts
 * Usage: npm run seo:verify-routes
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { MARKETING_PATHS } from './marketing-routes.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(root, '../..');

function parseIndexableRoutes() {
  const seoTs = readFileSync(join(root, '../src/lib/seo.ts'), 'utf8');
  const match = seoTs.match(/export const INDEXABLE_MARKETING_ROUTES = \[([\s\S]*?)\] as const;/);
  if (!match) {
    console.error('Could not parse INDEXABLE_MARKETING_ROUTES from seo.ts');
    process.exit(1);
  }
  return [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
}

function parseSitemapMarketingPaths() {
  const sitemapTs = readFileSync(
    join(repoRoot, 'functions/src/handlers/web/sitemapHandler.ts'),
    'utf8',
  );
  const paths = [...sitemapTs.matchAll(/\{ path: '([^']*)'/g)].map((m) => (m[1] === '' ? '/' : m[1]));
  const marketingPrefixes = ['/downloads', '/pricing', '/alternatives', '/guides', '/use-cases'];
  return paths.filter(
    (p) => p === '/' || marketingPrefixes.some((prefix) => p === prefix || p.startsWith(`${prefix}/`)),
  );
}

const fromSeo = parseIndexableRoutes();
const fromMjs = [...MARKETING_PATHS];
const fromSitemap = parseSitemapMarketingPaths();

let failed = false;

const missingInMjs = fromSeo.filter((p) => !fromMjs.includes(p));
const extraInMjs = fromMjs.filter((p) => !fromSeo.includes(p));
if (missingInMjs.length || extraInMjs.length) {
  failed = true;
  console.error('Marketing routes out of sync with marketing-routes.mjs!');
  if (missingInMjs.length) console.error('Missing in marketing-routes.mjs:', missingInMjs);
  if (extraInMjs.length) console.error('Extra in marketing-routes.mjs:', extraInMjs);
}

const missingInSitemap = fromSeo.filter((p) => !fromSitemap.includes(p));
if (missingInSitemap.length) {
  failed = true;
  console.error('INDEXABLE_MARKETING_ROUTES missing from sitemapHandler staticPages:', missingInSitemap);
}

if (failed) process.exit(1);

console.log(`OK — ${fromSeo.length} marketing routes in sync (mjs + sitemap)`);
