import type { Metadata } from 'next';

/** Canonical production origin — keep in sync with functions/src/lib/seo.ts */
export const SITE_URL = 'https://dreambeesai.com';
export const SITE_NAME = 'DreamBees';
export const SITE_NAME_FULL = 'DreamBeesAI';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/hero_background_bee_1777509577091.png`;
export const TWITTER_HANDLE = '@dreambeesai';

/** IndexNow key — hosted at /{INDEXNOW_KEY}.txt for Bing/Yandex instant indexing. */
export const INDEXNOW_KEY = 'dreambeesai-indexnow-2026';
export const INDEXNOW_KEY_URL = `${SITE_URL}/${INDEXNOW_KEY}.txt`;

export type StructuredData = Record<string, unknown>;

/** Google-recommended: combine multiple entities in one @graph block. */
export function schemaGraph(...nodes: StructuredData[]): StructuredData {
  const graph = nodes.map((node) => {
    const { '@context': _ctx, ...rest } = node;
    return rest;
  });
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function faqSchema(
  items: { question: string; answer: string }[],
): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** Article schema for guides and competitive comparison pages (E-E-A-T + rich results). */
export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  dateModified: string;
  datePublished?: string;
  about?: StructuredData;
  articleType?: 'Article' | 'TechArticle';
}): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': opts.articleType ?? 'Article',
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished ?? '2026-01-01',
    dateModified: opts.dateModified,
    author: { '@type': 'Organization', name: SITE_NAME_FULL, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME_FULL,
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/dreambees_icon.png` },
    },
    mainEntityOfPage: { '@id': `${SITE_URL}${opts.path}#webpage` },
    ...(opts.about ? { about: opts.about } : {}),
  };
}

/** Hub/collection pages — mirrors G2, Capterra category listing pattern. */
export function collectionPageSchema(
  path: string,
  name: string,
  description: string,
  items: { name: string; url: string }[],
): StructuredData {
  const url = `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    name,
    description,
    url,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    hasPart: items.map((item) => ({
      '@type': 'WebPage',
      name: item.name,
      url: item.url,
    })),
  };
}

export function productOffer(
  name: string,
  price: string,
  url: string,
  description?: string,
): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    brand: { '@type': 'Brand', name: SITE_NAME },
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url,
    },
  };
}

/** WebPage entity with stable @id — links pages into the site graph (Google entity SEO pattern). */
export function webPageSchema(
  path: string,
  name: string,
  description: string,
  image?: string,
  dateModified?: string,
  opts?: { speakable?: boolean },
): StructuredData {
  const url = `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
    ...(dateModified ? { dateModified } : {}),
    ...(image
      ? { primaryImageOfPage: { '@type': 'ImageObject', url: ogImage(image) } }
      : {}),
    ...(opts?.speakable
      ? {
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.seo-speakable'],
          },
        }
      : {}),
  };
}

const ogImage = (image?: string) => image?.startsWith('http') ? image : `${SITE_URL}${image ?? '/assets/zap_market_preview.png'}`;

/** Routes indexed in sitemap + metadata — keep synced with sitemapHandler staticPages. */
export const INDEXABLE_MARKETING_ROUTES = [
  '/',
  '/downloads',
  '/pricing',
  '/pricing/plans',
  '/pricing/credits',
  '/pricing/compare',
  '/pricing/enterprise',
  '/pricing/calculator',
  '/alternatives',
  '/alternatives/midjourney',
  '/alternatives/leonardo-ai',
  '/alternatives/adobe-firefly',
  '/alternatives/stable-diffusion',
  '/alternatives/dall-e-3',
  '/alternatives/comfyui',
  '/alternatives/ideogram',
  '/alternatives/civitai',
  '/alternatives/bing-image-creator',
  '/alternatives/canva-ai',
  '/alternatives/playground-ai',
  '/alternatives/nightcafe',
  '/alternatives/starryai',
  '/alternatives/getimg-ai',
  '/alternatives/novelai',
  '/alternatives/fotor',
  '/alternatives/deepai',
  '/guides',
  '/guides/best-ai-image-generator',
  '/guides/free-ai-image-generator',
  '/guides/stable-diffusion-for-beginners',
  '/guides/ai-art-commercial-use',
  '/guides/how-to-write-ai-art-prompts',
  '/guides/flux-vs-sdxl',
  '/guides/best-anime-ai-image-generator',
  '/guides/best-photorealistic-ai-image-generator',
  '/use-cases',
  '/use-cases/anime-ai-art',
  '/use-cases/furry-ai-art',
  '/use-cases/private-local-ai-art',
  '/use-cases/photorealistic-ai-art',
  '/use-cases/ai-art-without-discord',
  '/use-cases/game-concept-art',
  '/use-cases/flux-ai-art',
  '/use-cases/api-ai-image-generation',
  '/use-cases/product-photography-ai',
  '/use-cases/social-media-ai-art',
  '/use-cases/logo-branding-ai',
  '/use-cases/book-cover-ai-art',
  '/use-cases/print-on-demand-ai-art',
  '/use-cases/interior-design-ai-art',
] as const;

/** Full URLs for IndexNow / Search Console bulk submit — derived from INDEXABLE_MARKETING_ROUTES. */
export const INDEXABLE_MARKETING_URLS = INDEXABLE_MARKETING_ROUTES.map(
  (path) => `${SITE_URL}${path}`,
);

export const SITE_NAVIGATION_SCHEMA: StructuredData = {
  '@context': 'https://schema.org',
  '@type': 'SiteNavigationElement',
  name: 'Main navigation',
  hasPart: INDEXABLE_MARKETING_ROUTES.map((path) => ({
    '@type': 'WebPage',
    name: path === '/' ? 'Home' : path.replace(/^\//, '').replace(/\//g, ' › '),
    url: `${SITE_URL}${path}`,
  })),
};

export const HOME_FAQ_ITEMS = [
  {
    question: 'Is DreamBees beginner friendly?',
    answer:
      'Yes. DreamBees uses a simple flow: describe your idea, choose a style, generate, and save — without learning complex Stable Diffusion settings.',
  },
  {
    question: 'Do I have to install the desktop app?',
    answer:
      'No. Start in the web app, install the desktop app later, or use both with the same account.',
  },
  {
    question: 'Can DreamBees use cloud GPU power?',
    answer:
      'Yes. Cloud generation is an optional boost. Work locally by default and use cloud only when you choose.',
  },
  {
    question: 'What makes DreamBees different from Midjourney?',
    answer:
      'DreamBees offers a free desktop client, credit packs that never expire, local-first privacy, and subscription pause — see our Midjourney alternative guide and full comparison.',
  },
  {
    question: 'Is DreamBees better than Canva AI for image generation?',
    answer:
      'Canva excels at templates and brand kits inside a design suite. DreamBees targets dedicated AI art with curated SDXL and Flux models, a free desktop studio, and local prompt history.',
  },
  {
    question: 'What is the best AI art generator for anime?',
    answer:
      'DreamBees, NovelAI, and Midjourney each excel at different anime workflows. DreamBees offers curated anime models with a free desktop studio — see our best anime AI generator guide.',
  },
  {
    question: 'What is the best photorealistic AI image generator?',
    answer:
      'DreamBees, Adobe Firefly, and Midjourney each excel at different realism workflows. DreamBees offers curated Flux models with a free desktop studio — see our best photorealistic AI generator guide.',
  },
] as const;

export const DOWNLOADS_HUB_FAQ = [
  {
    question: 'Do I need technical setup to install DreamBees Lite?',
    answer:
      'No. DreamBees Lite installs like a normal desktop app on macOS, Windows, and Linux — no Python, ComfyUI, or terminal configuration required.',
  },
  {
    question: 'Can I use the web app and desktop together?',
    answer:
      'Yes. Start in the browser, install the desktop client later, or use both with the same DreamBees account and shared history.',
  },
  {
    question: 'What is Cloud-Boost acceleration?',
    answer:
      'Cloud-Boost is optional server-side GPU generation when you want faster outputs. Local-first generation runs on your machine by default.',
  },
  {
    question: 'Is DreamBees Lite free to download?',
    answer:
      'Yes. DreamBees Lite is free for macOS, Windows, and Linux. The Dreamer tier includes daily free generations with no credit card required.',
  },
] as const;

export const PRICING_HUB_FAQ = [
  {
    question: 'Do DreamBees credit packs expire?',
    answer:
      'One-time Zap credit packs never expire. Monthly subscription Zaps reset each billing cycle. This differs from many competitors where free boosts reset daily.',
  },
  {
    question: 'What is the difference between Alchemist and Architect?',
    answer:
      'Alchemist ($29/mo) targets daily creators with 500 monthly Zaps. Architect ($99/mo) adds API access, higher limits, and a 99.9% uptime SLA for production teams.',
  },
  {
    question: 'Can I pause my DreamBees subscription?',
    answer:
      'Yes. DreamBees supports subscription pause for 1–3 months without losing your tier benefits — a feature most AI art competitors do not offer.',
  },
] as const;

export const CONTENT_LAST_REVIEWED = '2026-06-17';

export const ENTERPRISE_FAQ_ITEMS = [
  {
    question: 'What GPU hardware is available for Enterprise?',
    answer:
      'Enterprise customers receive dedicated A100 and H100 GPU clusters, isolated from public traffic, scalable from 1 to 32 GPUs.',
  },
  {
    question: 'Does Enterprise include an uptime SLA?',
    answer:
      'Yes. Enterprise plans include a 99.9% uptime SLA backed by financial credits and 24/7 on-call engineering.',
  },
] as const;

export const COMPARE_FAQ_ITEMS = [
  {
    question: 'Is DreamBees cheaper than Midjourney?',
    answer:
      'DreamBees Alchemist is $29/mo vs Midjourney Basic at $10/mo, but DreamBees includes a free desktop app, non-expiring credit packs, and a public gallery on every tier.',
  },
  {
    question: 'Do DreamBees credits expire?',
    answer:
      'One-time Zap credit packs never expire. Monthly subscription Zaps reset each billing cycle.',
  },
  {
    question: 'Which AI art generator has a desktop app?',
    answer:
      'DreamBees offers a free native desktop client for macOS, Windows, and Linux with local model support.',
  },
  {
    question: 'Is DreamBees better than Bing Image Creator?',
    answer:
      'Bing Image Creator is free inside Microsoft accounts but web-only with resetting boosts. DreamBees adds a free desktop studio, curated SDXL and Flux models, and credit packs that never expire.',
  },
  {
    question: 'How does DreamBees compare to Canva AI?',
    answer:
      'Canva AI suits template-based design inside a brand kit workflow. DreamBees targets dedicated AI art with curated models, local history, and optional cloud GPUs — see our Canva AI alternative guide.',
  },
  {
    question: 'Is DreamBees better than Playground AI?',
    answer:
      'Playground AI is strong for quick web generations and community filters. DreamBees adds a free desktop studio, non-expiring credit packs, and local prompt history — see our Playground AI alternative guide.',
  },
  {
    question: 'How does DreamBees compare to NightCafe?',
    answer:
      'NightCafe excels at style presets and community galleries. DreamBees offers a desktop studio, non-expiring credits, and local history — see our NightCafe alternative guide.',
  },
  {
    question: 'Does DreamBees have an API for developers?',
    answer:
      'Yes. DreamBees Architect ($99/mo) includes a production REST API with 99.9% uptime SLA — see our image generation API use case and GetImg.ai alternative guide.',
  },
] as const;

export const PRICING_TIER_PRODUCTS: StructuredData[] = [
  productOffer('Dreamer (Free)', '0', `${SITE_URL}/pricing/plans`, 'Free tier with daily Zaps and public gallery.'),
  productOffer('Alchemist', '29.00', `${SITE_URL}/pricing/plans`, 'Daily creators — 500 monthly Zaps and priority runs.'),
  productOffer('Architect', '99.00', `${SITE_URL}/pricing/plans`, 'Teams and API scale with 99.9% uptime SLA.'),
];

export const DOWNLOADS_HOWTO: StructuredData = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'Install DreamBees Lite on your computer',
  description: 'Download and install the DreamBees Lite desktop app for local AI image generation.',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Download', text: 'Visit dreambeesai.com/downloads and choose macOS, Windows, or Linux.' },
    { '@type': 'HowToStep', position: 2, name: 'Install', text: 'Open the installer (.dmg, .exe, or AppImage) and follow the on-screen steps.' },
    { '@type': 'HowToStep', position: 3, name: 'Sign in', text: 'Launch DreamBees Lite and sign in with your DreamBees account or create one free.' },
    { '@type': 'HowToStep', position: 4, name: 'Generate', text: 'Write a prompt, pick a model, and generate — history stays on your machine.' },
  ],
};

/** Merge WebPage schema into any page config (entity graph completeness). */
export function resolveStructuredData(cfg: PageSeoConfig): StructuredData[] {
  const base = cfg.structuredData ?? [];
  if (cfg.noIndex) return base;
  const hasWebPage = base.some((node) => node['@type'] === 'WebPage');
  if (hasWebPage) return base;
  return [
    webPageSchema(cfg.path, cfg.title, cfg.description, cfg.image),
    ...base,
  ];
}

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  structuredData?: StructuredData[];
  noIndex?: boolean;
  /** ISO 8601 — enables Open Graph article type and freshness signals. */
  articlePublishedTime?: string;
  articleModifiedTime?: string;
}

/** Build Next.js Metadata from a page config (industry-standard openGraph + twitter + alternates). */
export function pageMetadata(cfg: PageSeoConfig): Metadata {
  const canonical = `${SITE_URL}${cfg.path}`;
  const image = ogImage(cfg.image);
  const isArticle = Boolean(cfg.articleModifiedTime || cfg.articlePublishedTime);
  const ogType = isArticle ? 'article' : 'website';

  return {
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    authors: [{ name: SITE_NAME_FULL }],
    creator: SITE_NAME_FULL,
    publisher: SITE_NAME_FULL,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical,
      languages: { 'en-US': canonical },
    },
    robots: cfg.noIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    openGraph: {
      type: ogType,
      locale: 'en_US',
      url: canonical,
      siteName: SITE_NAME_FULL,
      title: cfg.title,
      description: cfg.description,
      images: [{ url: image, width: 1200, height: 630, alt: cfg.title }],
      ...(cfg.articlePublishedTime ? { publishedTime: cfg.articlePublishedTime } : {}),
      ...(cfg.articleModifiedTime ? { modifiedTime: cfg.articleModifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title: cfg.title,
      description: cfg.description,
      images: [image],
    },
  };
}

export const ORGANIZATION_SCHEMA: StructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME_FULL,
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/dreambees_icon.png`,
  },
  sameAs: ['https://twitter.com/dreambeesai'],
  knowsAbout: [
    'AI image generation',
    'Stable Diffusion',
    'local-first AI art software',
    'AI art generator comparison',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    url: `${SITE_URL}/contact`,
    availableLanguage: 'English',
  },
};

export const WEBSITE_SCHEMA: StructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME_FULL,
  url: SITE_URL,
  publisher: { '@id': ORG_ID },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/discovery?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

function breadcrumb(...items: { name: string; path: string }[]): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const HOME_SEO: PageSeoConfig = {
  title: 'DreamBees | AI Image Studio — Local-First Desktop & Web',
  description:
    'Create AI images without the confusing setup. Professional local-first desktop studio with optional cloud power. Download free for macOS, Windows, and Linux.',
  path: '/',
  image: '/assets/hero_background_bee_1777509577091.png',
  keywords: [
    'AI image generator',
    'stable diffusion desktop',
    'local AI art',
    'flux ai',
    'dreambees',
    'AI art software',
  ],
  structuredData: [
    webPageSchema(
      '/',
      'DreamBees | AI Image Studio — Local-First Desktop & Web',
      'Create AI images without the confusing setup. Professional local-first desktop studio with optional cloud power. Download free for macOS, Windows, and Linux.',
      '/assets/hero_background_bee_1777509577091.png',
      CONTENT_LAST_REVIEWED,
      { speakable: true },
    ),
    faqSchema([...HOME_FAQ_ITEMS]),
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'DreamBees Lite',
      applicationCategory: 'DesignApplication',
      operatingSystem: 'macOS, Windows, Linux',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: 'Local-first AI image generation studio with optional cloud boost.',
      downloadUrl: `${SITE_URL}/downloads`,
      publisher: { '@id': ORG_ID },
    },
  ],
};

export const DOWNLOADS_SEO: PageSeoConfig = {
  title: 'Download DreamBees Lite | Free Desktop AI Art for macOS, Windows & Linux',
  description:
    'Download DreamBees Lite — unlimited local AI image generation on your desktop. Native apps for macOS, Windows, and Linux. Private, fast, and free to start.',
  path: '/downloads',
  image: '/assets/hero_background_bee_1777509577091.png',
  keywords: ['download dreambees', 'AI art desktop app', 'stable diffusion mac', 'stable diffusion windows'],
  structuredData: [
    webPageSchema(
      '/downloads',
      'Download DreamBees Lite | Free Desktop AI Art',
      'Download DreamBees Lite for macOS, Windows, and Linux — local-first AI image generation with optional cloud boost.',
      '/assets/hero_background_bee_1777509577091.png',
      CONTENT_LAST_REVIEWED,
      { speakable: true },
    ),
    breadcrumb({ name: 'Home', path: '/' }, { name: 'Downloads', path: '/downloads' }),
    faqSchema([...DOWNLOADS_HUB_FAQ]),
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'DreamBees Lite',
      applicationCategory: 'DesignApplication',
      operatingSystem: 'macOS, Windows, Linux',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      downloadUrl: `${SITE_URL}/downloads`,
      softwareVersion: '12',
      description: 'Desktop AI art studio with local-first generation and optional cloud power.',
    },
    DOWNLOADS_HOWTO,
  ],
};

export const PRICING_PAGES: Record<string, PageSeoConfig> = {
  '/pricing': {
    title: 'DreamBees Pricing | AI Art Plans, Credit Packs & Enterprise',
    description:
      'Flexible pricing for every creator. Choose the Alchemist plan for daily generation power, the Architect plan for API scale, or grab one-time credit packs. Zaps never expire.',
    path: '/pricing',
    image: '/assets/zap_market_preview.png',
    keywords: ['AI art pricing', 'stable diffusion subscription', 'AI image generator plans', 'dreambees pricing'],
    structuredData: [
      webPageSchema(
        '/pricing',
        'DreamBees Pricing | AI Art Plans, Credit Packs & Enterprise',
        'Flexible pricing for every creator — subscriptions, non-expiring credit packs, enterprise GPUs, and competitor comparison.',
        '/assets/zap_market_preview.png',
        CONTENT_LAST_REVIEWED,
        { speakable: true },
      ),
      faqSchema([...PRICING_HUB_FAQ]),
      ...PRICING_TIER_PRODUCTS,
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'DreamBees Pricing Options',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Subscription Plans', url: `${SITE_URL}/pricing/plans` },
          { '@type': 'ListItem', position: 2, name: 'Credit Packs', url: `${SITE_URL}/pricing/credits` },
          { '@type': 'ListItem', position: 3, name: 'Enterprise', url: `${SITE_URL}/pricing/enterprise` },
          { '@type': 'ListItem', position: 4, name: 'Cost Calculator', url: `${SITE_URL}/pricing/calculator` },
          { '@type': 'ListItem', position: 5, name: 'Competitor Comparison', url: `${SITE_URL}/pricing/compare` },
          { '@type': 'ListItem', position: 6, name: 'Alternatives Hub', url: `${SITE_URL}/alternatives` },
          { '@type': 'ListItem', position: 7, name: 'Best AI Generators Guide', url: `${SITE_URL}/guides/best-ai-image-generator` },
          { '@type': 'ListItem', position: 8, name: 'Best Photoreal AI Guide', url: `${SITE_URL}/guides/best-photorealistic-ai-image-generator` },
          { '@type': 'ListItem', position: 9, name: 'Free AI Generator Guide', url: `${SITE_URL}/guides/free-ai-image-generator` },
          { '@type': 'ListItem', position: 10, name: 'Commercial Use Guide', url: `${SITE_URL}/guides/ai-art-commercial-use` },
          { '@type': 'ListItem', position: 11, name: 'Use Cases Hub', url: `${SITE_URL}/use-cases` },
        ],
      },
      breadcrumb({ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }),
    ],
  },
  '/pricing/plans': {
    title: 'AI Art Subscription Plans | Alchemist & Architect Tiers | DreamBees',
    description:
      'Pick the right AI image generation plan. Alchemist ($29/mo) for daily creators, Architect ($99/mo) for production scale and API access. Annual billing saves 20%.',
    path: '/pricing/plans',
    image: '/assets/zap_market_preview.png',
    keywords: ['AI subscription plans', 'alchemist plan', 'architect plan', 'AI art monthly'],
    structuredData: [
      faqSchema([
        {
          question: 'What is included in the Alchemist plan?',
          answer:
            'The Alchemist plan ($29/month or $23/month billed annually) includes 500 monthly Zaps, 100 daily free Fast/Standard runs, 100 daily free Anima runs, and a 25% discount on Premium/Ultra runs.',
        },
        {
          question: 'What does the Architect plan offer?',
          answer:
            'The Architect plan ($99/month or $79/month billed annually) includes 2,500 monthly Zaps, 300 daily free Fast/Standard runs, 500 daily free Anima runs, a 60% developer discount, and full API access with a 99.9% uptime SLA.',
        },
        {
          question: 'Can I cancel anytime?',
          answer:
            'Yes. You can cancel, pause, or downgrade your subscription at any time from your account settings. Unused monthly Zaps expire at the end of your billing cycle.',
        },
      ]),
      ...PRICING_TIER_PRODUCTS,
      breadcrumb(
        { name: 'Home', path: '/' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Plans', path: '/pricing/plans' },
      ),
    ],
  },
  '/pricing/credits': {
    title: 'Buy AI Generation Credits | Zap Packs from $1.99 | DreamBees',
    description:
      'One-time credit packs starting at $1.99. 15 to 2,500 Zaps for AI image generation. Zaps never expire and carry over month to month. Best value with bulk packs.',
    path: '/pricing/credits',
    image: '/assets/zap_launchpad_preview.png',
    keywords: ['AI credits', 'zap packs', 'pay as you go AI art', 'AI generation credits'],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: 'DreamBees Credit Packs',
        description: 'One-time credit packs for AI image generation. Zaps never expire.',
        brand: { '@type': 'Brand', name: SITE_NAME },
        offers: [
          { '@type': 'Offer', name: 'Taste Test', price: '1.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
          { '@type': 'Offer', name: 'Starter Pack', price: '4.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
          { '@type': 'Offer', name: 'Pro Booster', price: '9.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
          { '@type': 'Offer', name: 'Studio Vault', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
          { '@type': 'Offer', name: 'Infinite Source', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
          { '@type': 'Offer', name: 'Mystic Bulk', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
        ],
      },
      breadcrumb(
        { name: 'Home', path: '/' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Credits', path: '/pricing/credits' },
      ),
    ],
  },
  '/pricing/compare': {
    title: 'AI Art Generator Comparison | DreamBees vs Midjourney vs Leonardo',
    description:
      'Side-by-side feature and pricing comparison of DreamBees, Midjourney, Leonardo AI, and Adobe Firefly for AI image generation. Honest, no-fluff comparison.',
    path: '/pricing/compare',
    image: '/assets/zap_market_preview.png',
    keywords: ['dreambees vs midjourney', 'AI art comparison', 'leonardo ai alternative', 'best AI image generator'],
    articlePublishedTime: '2026-01-01T00:00:00.000Z',
    articleModifiedTime: `${CONTENT_LAST_REVIEWED}T00:00:00.000Z`,
    structuredData: [
      webPageSchema(
        '/pricing/compare',
        'AI Art Generator Comparison | DreamBees vs Midjourney vs Leonardo',
        'Side-by-side feature and pricing comparison of DreamBees, Midjourney, Leonardo AI, and Adobe Firefly for AI image generation.',
        '/assets/zap_market_preview.png',
        CONTENT_LAST_REVIEWED,
        { speakable: true },
      ),
      breadcrumb(
        { name: 'Home', path: '/' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Compare', path: '/pricing/compare' },
      ),
      faqSchema([...COMPARE_FAQ_ITEMS]),
      articleSchema({
        headline: 'AI Art Generator Comparison',
        description: 'Side-by-side comparison of DreamBees, Midjourney, Leonardo AI, and Adobe Firefly.',
        path: '/pricing/compare',
        dateModified: CONTENT_LAST_REVIEWED,
      }),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'AI Art Generator Comparison',
        description: 'Feature and pricing comparison of leading AI image generators.',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'DreamBees', url: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Midjourney', url: 'https://midjourney.com' },
          { '@type': 'ListItem', position: 3, name: 'Leonardo AI', url: 'https://leonardo.ai' },
          { '@type': 'ListItem', position: 4, name: 'Adobe Firefly', url: 'https://firefly.adobe.com' },
          { '@type': 'ListItem', position: 5, name: 'Ideogram', url: 'https://ideogram.ai' },
          { '@type': 'ListItem', position: 6, name: 'Bing Image Creator', url: 'https://www.bing.com/images/create' },
          { '@type': 'ListItem', position: 7, name: 'Civitai', url: 'https://civitai.com' },
          { '@type': 'ListItem', position: 8, name: 'Canva AI', url: 'https://www.canva.com/ai-image-generator' },
          { '@type': 'ListItem', position: 9, name: 'Playground AI', url: 'https://playground.com' },
          { '@type': 'ListItem', position: 10, name: 'NightCafe', url: 'https://creator.nightcafe.studio' },
          { '@type': 'ListItem', position: 11, name: 'StarryAI', url: 'https://starryai.com' },
          { '@type': 'ListItem', position: 12, name: 'GetImg.ai', url: 'https://getimg.ai' },
          { '@type': 'ListItem', position: 13, name: 'NovelAI', url: 'https://novelai.net' },
          { '@type': 'ListItem', position: 14, name: 'Fotor', url: 'https://www.fotor.com' },
          { '@type': 'ListItem', position: 15, name: 'DeepAI', url: 'https://deepai.org' },
        ],
      },
    ],
  },
  '/pricing/enterprise': {
    title: 'DreamBees Enterprise | Dedicated GPU Clusters & Custom AI Art API',
    description:
      'Production-grade AI image generation for teams. Dedicated A100/H100 clusters, custom model fine-tuning, 99.9% uptime SLA, and priority support. Talk to our enterprise team.',
    path: '/pricing/enterprise',
    image: '/assets/zap_market_preview.png',
    keywords: ['enterprise AI art', 'dedicated GPU cluster', 'AI API SLA', 'team AI generation'],
    structuredData: [
      breadcrumb(
        { name: 'Home', path: '/' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Enterprise', path: '/pricing/enterprise' },
      ),
      faqSchema([...ENTERPRISE_FAQ_ITEMS]),
    ],
  },
  '/pricing/calculator': {
    title: 'AI Generation Cost Calculator | Estimate Your Monthly Spend | DreamBees',
    description:
      'Calculate your monthly AI image generation costs. Compare pay-as-you-go, Alchemist subscription, and Architect plan pricing to find your best value.',
    path: '/pricing/calculator',
    image: '/assets/zap_market_preview.png',
    keywords: ['AI cost calculator', 'AI generation pricing estimate', 'monthly AI art cost'],
    structuredData: [
      breadcrumb(
        { name: 'Home', path: '/' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Calculator', path: '/pricing/calculator' },
      ),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'DreamBees Cost Calculator',
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        url: `${SITE_URL}/pricing/calculator`,
        description: 'Estimate monthly AI image generation costs across DreamBees plans.',
      },
    ],
  },
};

/** Default site-wide metadata for root layout fallbacks. */
export const SITE_DEFAULTS: Metadata = pageMetadata({
  title: `${SITE_NAME} | AI Image Studio`,
  description:
    'Create AI images without the confusing setup. Professional local-first desktop studio with optional cloud power.',
  path: '/',
});
