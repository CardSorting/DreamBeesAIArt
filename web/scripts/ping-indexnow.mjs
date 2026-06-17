#!/usr/bin/env node
/**
 * Ping IndexNow after deploy — notifies Bing/Yandex of updated marketing URLs.
 * Usage: npm run seo:indexnow (from repo root) or node web/scripts/ping-indexnow.mjs
 */
import { MARKETING_PATHS } from './marketing-routes.mjs';

const SITE_URL = 'https://dreambeesai.com';
const INDEXNOW_KEY = 'dreambeesai-indexnow-2026';
const URLS = MARKETING_PATHS.map((path) => `${SITE_URL}${path}`);

const body = {
  host: 'dreambeesai.com',
  key: INDEXNOW_KEY,
  keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
  urlList: URLS,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});

console.log(`IndexNow: HTTP ${res.status}`);
if (!res.ok) {
  const text = await res.text();
  console.error(text);
  process.exit(1);
}
console.log('Submitted', URLS.length, 'marketing URLs');
