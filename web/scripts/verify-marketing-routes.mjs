#!/usr/bin/env node
/**
 * CI guard — marketing routes, sitemap, functions SEO, guides RSS, and content slugs must stay in sync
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

function parseSlugsFromExport(exportName) {
  const ts = readFileSync(join(root, `../src/lib/${exportName}.ts`), 'utf8');
  const block = ts.match(new RegExp(`export const ${exportName === 'alternatives' ? 'ALTERNATIVE_PAGES' : 'USE_CASE_PAGES'}[^=]*= \\[([\\s\\S]*?)\\];`));
  if (!block) {
    console.error(`Could not parse pages array from ${exportName}.ts`);
    process.exit(1);
  }
  const prefix = exportName === 'alternatives' ? '/alternatives' : '/use-cases';
  return [...block[1].matchAll(/slug: '([^']+)'/g)].map((m) => `${prefix}/${m[1]}`);
}

function parseGuideSlugs() {
  const guidesTs = readFileSync(join(root, '../src/lib/guides.ts'), 'utf8');
  const block = guidesTs.match(/export const GUIDE_PAGES: GuidePage\[\] = \[([\s\S]*?)\];/);
  if (!block) {
    console.error('Could not parse GUIDE_PAGES from guides.ts');
    process.exit(1);
  }
  return [...block[1].matchAll(/slug: '([^']+)'/g)].map((m) => `/guides/${m[1]}`);
}

function parseRssGuideSlugs() {
  const rssScript = readFileSync(join(root, 'generate-guides-rss.mjs'), 'utf8');
  return [...rssScript.matchAll(/slug: '([^']+)'/g)].map((m) => `/guides/${m[1]}`);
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

function parseFunctionsSeoPaths() {
  const functionsSeo = readFileSync(join(repoRoot, 'functions/src/lib/seo.ts'), 'utf8');
  return [...functionsSeo.matchAll(/'(\/(?:alternatives|guides|use-cases)[^']*)':/g)].map((m) => m[1]);
}

const fromSeo = parseIndexableRoutes();
const fromMjs = [...MARKETING_PATHS];
const fromSitemap = parseSitemapMarketingPaths();
const fromFunctions = parseFunctionsSeoPaths();
const guideRoutes = parseGuideSlugs();
const rssGuideRoutes = parseRssGuideSlugs();
const alternativeRoutes = parseSlugsFromExport('alternatives');
const useCaseRoutes = parseSlugsFromExport('use-cases');

const clusterRoutes = fromSeo.filter(
  (p) => p.startsWith('/alternatives') || p.startsWith('/guides') || p.startsWith('/use-cases'),
);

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

const missingInFunctions = clusterRoutes.filter((p) => !fromFunctions.includes(p));
if (missingInFunctions.length) {
  failed = true;
  console.error('Cluster routes missing from functions/src/lib/seo.ts:', missingInFunctions);
}

const expectedGuides = ['/guides', ...guideRoutes];
const missingGuidesInSeo = expectedGuides.filter((p) => !fromSeo.includes(p));
if (missingGuidesInSeo.length) {
  failed = true;
  console.error('GUIDE_PAGES out of sync with INDEXABLE_MARKETING_ROUTES:', missingGuidesInSeo);
}

const missingInRss = guideRoutes.filter((p) => !rssGuideRoutes.includes(p));
const extraInRss = rssGuideRoutes.filter((p) => !guideRoutes.includes(p));
if (missingInRss.length || extraInRss.length) {
  failed = true;
  console.error('GUIDE_PAGES out of sync with generate-guides-rss.mjs!');
  if (missingInRss.length) console.error('Missing in RSS:', missingInRss);
  if (extraInRss.length) console.error('Extra in RSS:', extraInRss);
}

const expectedAlternatives = ['/alternatives', ...alternativeRoutes];
const missingAltInSeo = expectedAlternatives.filter((p) => !fromSeo.includes(p));
if (missingAltInSeo.length) {
  failed = true;
  console.error('ALTERNATIVE_PAGES out of sync with INDEXABLE_MARKETING_ROUTES:', missingAltInSeo);
}

const expectedUseCases = ['/use-cases', ...useCaseRoutes];
const missingUcInSeo = expectedUseCases.filter((p) => !fromSeo.includes(p));
if (missingUcInSeo.length) {
  failed = true;
  console.error('USE_CASE_PAGES out of sync with INDEXABLE_MARKETING_ROUTES:', missingUcInSeo);
}

function parseLlmsTxtPaths() {
  const llms = readFileSync(join(root, '../public/llms.txt'), 'utf8');
  return [...llms.matchAll(/\]\(https:\/\/dreambeesai\.com([^)]+)\)/g)].map((m) => m[1]);
}

const fromLlms = parseLlmsTxtPaths();
const clusterDetailRoutes = [
  ...alternativeRoutes,
  ...guideRoutes,
  ...useCaseRoutes,
];
const missingInLlms = clusterDetailRoutes.filter((p) => !fromLlms.includes(p));
if (missingInLlms.length) {
  failed = true;
  console.error('Cluster detail routes missing from web/public/llms.txt:', missingInLlms);
}

if (failed) process.exit(1);

console.log(`OK — ${fromSeo.length} marketing routes in sync (mjs + sitemap + functions + guides RSS + content slugs)`);
