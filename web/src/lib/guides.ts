import {
  articleSchema,
  collectionPageSchema,
  faqSchema,
  pageMetadata,
  SITE_URL,
  webPageSchema,
  type PageSeoConfig,
  type StructuredData,
} from '@/lib/seo';

export const GUIDE_LAST_UPDATED = '2026-06-17';
const ARTICLE_ISO = `${GUIDE_LAST_UPDATED}T00:00:00.000Z`;

export interface GuidePage {
  slug: string;
  title: string;
  h1: string;
  intro: string;
  badge: string;
}

export const GUIDE_PAGES: GuidePage[] = [
  {
    slug: 'best-ai-image-generator',
    title: 'Best AI Image Generator (2026)',
    h1: 'Best AI image generator (2026)',
    intro:
      'An honest roundup for creators, designers, and hobbyists. We compare free tiers, desktop apps, credit policies, and who each tool is actually best for.',
    badge: 'Top picks',
  },
  {
    slug: 'free-ai-image-generator',
    title: 'Free AI Image Generator (2026)',
    h1: 'Best free AI image generators (2026)',
    intro:
      'Which AI art tools are actually free — not just trialware? We compare daily limits, desktop apps, watermarks, and credit expiry across DreamBees, Leonardo, Firefly, and more.',
    badge: 'Free tier guide',
  },
  {
    slug: 'stable-diffusion-for-beginners',
    title: 'Stable Diffusion for Beginners (2026)',
    h1: 'Stable Diffusion for beginners — without the setup headache',
    intro:
      'Stable Diffusion powers most AI art tools — but raw installs, ComfyUI node graphs, and checkpoint hunting scare off beginners. This guide shows the simplest paths to your first image.',
    badge: 'Tutorial',
  },
  {
    slug: 'ai-art-commercial-use',
    title: 'AI Art Commercial Use (2026)',
    h1: 'AI art commercial use — what creators and teams need to know',
    intro:
      'Selling prints, client work, and in-app assets all count as commercial use. This guide explains how DreamBees, Midjourney, Leonardo, and Adobe Firefly handle commercial rights on free vs paid tiers.',
    badge: 'Commercial rights',
  },
  {
    slug: 'how-to-write-ai-art-prompts',
    title: 'How to Write AI Art Prompts (2026)',
    h1: 'How to write AI art prompts that actually work',
    intro:
      'Great images start with clear prompts — not magic words. This guide covers structure, style cues, and common mistakes for Stable Diffusion, Flux, and anime models on DreamBees.',
    badge: 'Prompt guide',
  },
];

export const BEST_AI_IMAGE_GENERATOR_FAQ = [
  {
    question: 'What is the best AI image generator in 2026?',
    answer:
      'The best choice depends on your workflow. Midjourney leads on community and aesthetics, Adobe Firefly on Creative Cloud integration, and DreamBees on local-first desktop generation with non-expiring credit packs.',
  },
  {
    question: 'Is there a free AI image generator with a desktop app?',
    answer:
      'Yes. DreamBees Lite is a free desktop app for macOS, Windows, and Linux with a free Dreamer tier (10 daily Zaps). Most web-only tools require a subscription for meaningful use.',
  },
  {
    question: 'Which AI art tool has credits that never expire?',
    answer:
      'DreamBees one-time Zap packs never expire. Midjourney, Leonardo AI, and Adobe Firefly use subscription-bound or monthly-reset credits.',
  },
  {
    question: 'What is the best Midjourney alternative?',
    answer:
      'DreamBees is a strong Midjourney alternative if you want a desktop studio, local history, and subscription pause. See our dedicated Midjourney alternative guide for a full comparison.',
  },
  {
    question: 'Is Canva AI enough for serious image generation?',
    answer:
      'Canva AI (Magic Media) suits template-based design. Creators who need curated SDXL and Flux models, a desktop studio, and non-expiring credits often prefer DreamBees — see our Canva AI alternative guide.',
  },
] as const;

export const FREE_AI_IMAGE_GENERATOR_FAQ = [
  {
    question: 'What is the best completely free AI image generator?',
    answer:
      'DreamBees Dreamer tier offers 10 daily Zaps, 20 daily Anima runs, and gallery access with no credit card. Leonardo AI and Adobe Firefly offer limited free tiers with monthly caps.',
  },
  {
    question: 'Is there a free AI art generator without watermarks?',
    answer:
      'DreamBees does not watermark generated images on the free tier. Some competitors add watermarks or restrict resolution on free plans.',
  },
  {
    question: 'Can I use a free AI image generator offline?',
    answer:
      'DreamBees Lite desktop app supports local generation once models are downloaded. Most cloud-only tools require an internet connection for every image.',
  },
  {
    question: 'Do free AI credits expire?',
    answer:
      'DreamBees one-time Zap packs never expire. Subscription monthly credits reset each billing cycle on most platforms. See our free tier comparison below.',
  },
] as const;

export const STABLE_DIFFUSION_BEGINNERS_FAQ = [
  {
    question: 'What is Stable Diffusion in simple terms?',
    answer:
      'Stable Diffusion is an open-source AI model family that turns text prompts into images. Most AI art apps — including DreamBees — run SDXL, Flux, or compatible checkpoints built on similar technology.',
  },
  {
    question: 'Is Stable Diffusion hard for beginners?',
    answer:
      'Self-hosted Stable Diffusion and ComfyUI have a steep learning curve. Beginner-friendly studios like DreamBees wrap the same model power in a describe → style → generate flow with a free desktop app.',
  },
  {
    question: 'Do I need a powerful GPU for Stable Diffusion?',
    answer:
      'Local generation benefits from a discrete GPU (8 GB+ VRAM is comfortable). DreamBees also offers optional cloud boost when your hardware is slow or unavailable.',
  },
  {
    question: 'What is the easiest way to start with Stable Diffusion?',
    answer:
      'Install DreamBees Lite, sign in free, pick a curated model, and generate — no Python, node graphs, or manual checkpoint downloads required.',
  },
] as const;

export const AI_ART_COMMERCIAL_USE_FAQ = [
  {
    question: 'Can I use DreamBees AI art commercially?',
    answer:
      'Paid DreamBees tiers include commercial use rights for generated images. Review your plan terms for API, enterprise, and redistribution limits.',
  },
  {
    question: 'Is AI art from the free tier commercial use?',
    answer:
      'Free-tier commercial rights vary by platform. DreamBees Dreamer tier terms should be checked before selling prints or client deliverables — paid tiers are designed for commercial workflows.',
  },
  {
    question: 'Which AI art generator allows commercial use on the cheapest plan?',
    answer:
      'Adobe Firefly includes commercial use for Creative Cloud subscribers. DreamBees Alchemist ($29/mo) targets daily commercial creators with desktop workflow and non-expiring credit packs.',
  },
  {
    question: 'Do I own the copyright to AI-generated images?',
    answer:
      'Copyright for AI art is evolving by jurisdiction. Most platforms grant you a license to use outputs per their terms — not always full copyright assignment. Consult legal counsel for high-stakes work.',
  },
] as const;

const COMMERCIAL_TIER_ROWS = [
  { platform: 'DreamBees Alchemist', commercial: 'Yes (paid tier)', notes: 'Desktop + web, credit packs never expire' },
  { platform: 'Midjourney', commercial: 'Yes (paid plans)', notes: 'Terms vary by plan; check current ToS' },
  { platform: 'Leonardo AI', commercial: 'Yes (paid tiers)', notes: 'Free tier has restrictions' },
  { platform: 'Adobe Firefly', commercial: 'Yes (with CC)', notes: 'Best inside Creative Cloud workflows' },
] as const;

const SD_BEGINNER_HOWTO: StructuredData = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'Get started with Stable Diffusion art (beginner path)',
  description: 'Create your first AI image using Stable Diffusion-class models without complex setup.',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Pick a beginner-friendly studio', text: 'Choose DreamBees Lite desktop or the web app instead of raw ComfyUI or manual SD installs.' },
    { '@type': 'HowToStep', position: 2, name: 'Create a free account', text: 'Sign up at dreambeesai.com — Dreamer tier includes daily free generations.' },
    { '@type': 'HowToStep', position: 3, name: 'Choose a model', text: 'Start with a curated checkpoint like Anima for illustration or a Flux realism preset for photos.' },
    { '@type': 'HowToStep', position: 4, name: 'Write a clear prompt', text: 'Describe subject, style, lighting, and mood in plain language — avoid jargon.' },
    { '@type': 'HowToStep', position: 5, name: 'Generate and iterate', text: 'Save favorites locally on desktop. Use cloud boost only when you need faster GPUs.' },
  ],
};

const PICKS = [
  {
    position: 1,
    name: 'DreamBees',
    bestFor: 'Local-first desktop studio + optional cloud',
    url: SITE_URL,
    summary: 'Free desktop app, non-expiring credit packs, subscription pause, public gallery on every tier.',
  },
  {
    position: 2,
    name: 'Midjourney',
    bestFor: 'Discord community & aesthetic defaults',
    url: 'https://midjourney.com',
    summary: 'Industry-leading community and polish. Web and Discord workflows from $10/mo.',
  },
  {
    position: 3,
    name: 'Leonardo AI',
    bestFor: 'Model variety & fine-grained control',
    url: 'https://leonardo.ai',
    summary: 'Large model library and per-model settings. Web-first from ~$12/mo.',
  },
  {
    position: 4,
    name: 'Adobe Firefly',
    bestFor: 'Creative Cloud integration',
    url: 'https://firefly.adobe.com',
    summary: 'Best inside Photoshop and Illustrator. Bundled with Creative Cloud plans.',
  },
  {
    position: 5,
    name: 'ComfyUI (self-hosted)',
    bestFor: 'Maximum pipeline control',
    url: 'https://github.com/comfyanonymous/ComfyUI',
    summary: 'Unlimited local runs for technical users. Steep learning curve.',
  },
  {
    position: 6,
    name: 'Ideogram',
    bestFor: 'Text-in-image & typography',
    url: 'https://ideogram.ai',
    summary: 'Strong text rendering in images. Web-first with daily free generations.',
  },
  {
    position: 7,
    name: 'Bing Image Creator',
    bestFor: 'Free Microsoft-account generation',
    url: 'https://www.bing.com/images/create',
    summary: 'Free DALL·E-class images inside Microsoft accounts. Web-only with resetting boosts.',
  },
] as const;

const FREE_TIER_PICKS = [
  {
    name: 'DreamBees Dreamer',
    freeIncludes: '10 daily Zaps, 20 Anima runs, public gallery, desktop app',
    catch: 'Premium models and cloud boost require credits or subscription',
    url: `${SITE_URL}/auth`,
  },
  {
    name: 'Leonardo AI Free',
    freeIncludes: '150 fast tokens daily (resets monthly)',
    catch: 'Web-only; tokens do not roll over',
    url: 'https://leonardo.ai',
  },
  {
    name: 'Adobe Firefly Free',
    freeIncludes: '25 generative credits/month with Adobe account',
    catch: 'Best inside Creative Cloud; limited standalone use',
    url: 'https://firefly.adobe.com',
  },
  {
    name: 'Bing Image Creator',
    freeIncludes: 'Free DALL·E-class generations with Microsoft account boosts',
    catch: 'Web-only; boosts reset; no desktop studio or local history',
    url: 'https://www.bing.com/images/create',
  },
  {
    name: 'Stable Diffusion (self-hosted)',
    freeIncludes: 'Unlimited local runs after setup',
    catch: 'Requires GPU, technical setup, and model management',
    url: `${SITE_URL}/alternatives/stable-diffusion`,
  },
] as const;

function guidesBreadcrumb(slug: string, name: string): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
      { '@type': 'ListItem', position: 3, name, item: `${SITE_URL}/guides/${slug}` },
    ],
  };
}

export const BEST_AI_IMAGE_GENERATOR_SEO: PageSeoConfig = {
  title: 'Best AI Image Generator (2026) — Honest Picks for Every Workflow',
  description:
    'Our 2026 guide to the best AI image generators: DreamBees, Midjourney, Leonardo AI, Adobe Firefly, and ComfyUI. Compare free tiers, desktop apps, credit policies, and who each tool is best for.',
  path: '/guides/best-ai-image-generator',
  image: '/assets/zap_market_preview.png',
  keywords: [
    'best ai image generator 2026',
    'best ai art generator',
    'top ai image generators',
    'ai image generator comparison',
  ],
  articlePublishedTime: '2026-01-01T00:00:00.000Z',
  articleModifiedTime: ARTICLE_ISO,
  structuredData: [
    webPageSchema(
      '/guides/best-ai-image-generator',
      'Best AI Image Generator (2026)',
      'Honest 2026 guide comparing the best AI image generators for every creator workflow.',
      '/assets/zap_market_preview.png',
    ),
    guidesBreadcrumb('best-ai-image-generator', 'Best AI Image Generator'),
    faqSchema([...BEST_AI_IMAGE_GENERATOR_FAQ]),
    articleSchema({
      headline: 'Best AI Image Generator (2026)',
      description: 'Honest picks for every creator workflow.',
      path: '/guides/best-ai-image-generator',
      dateModified: GUIDE_LAST_UPDATED,
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Best AI Image Generators 2026',
      itemListElement: PICKS.map((p) => ({
        '@type': 'ListItem',
        position: p.position,
        name: p.name,
        url: p.url,
        description: p.summary,
      })),
    },
  ],
};

export const FREE_AI_IMAGE_GENERATOR_SEO: PageSeoConfig = {
  title: 'Free AI Image Generator (2026) — Best Free Tiers Compared',
  description:
    'Compare free AI image generators in 2026: DreamBees, Leonardo AI, Adobe Firefly, and self-hosted Stable Diffusion. Daily limits, watermarks, desktop apps, and credit expiry explained.',
  path: '/guides/free-ai-image-generator',
  image: '/assets/zap_market_preview.png',
  keywords: [
    'free ai image generator',
    'free ai art generator',
    'ai image generator no watermark free',
    'free ai art generator no sign up',
  ],
  articlePublishedTime: '2026-01-01T00:00:00.000Z',
  articleModifiedTime: ARTICLE_ISO,
  structuredData: [
    webPageSchema(
      '/guides/free-ai-image-generator',
      'Free AI Image Generator (2026)',
      'Compare the best free AI image generators — daily limits, watermarks, and desktop apps.',
      '/assets/zap_market_preview.png',
    ),
    guidesBreadcrumb('free-ai-image-generator', 'Free AI Image Generator'),
    faqSchema([...FREE_AI_IMAGE_GENERATOR_FAQ]),
    articleSchema({
      headline: 'Best Free AI Image Generators (2026)',
      description: 'Honest comparison of free tiers across leading AI art tools.',
      path: '/guides/free-ai-image-generator',
      dateModified: GUIDE_LAST_UPDATED,
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Free AI Image Generator Tiers 2026',
      itemListElement: FREE_TIER_PICKS.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: p.url,
        description: p.freeIncludes,
      })),
    },
  ],
};

export const STABLE_DIFFUSION_FOR_BEGINNERS_SEO: PageSeoConfig = {
  title: 'Stable Diffusion for Beginners (2026) | Easy Setup Guide | DreamBees',
  description:
    'Learn Stable Diffusion without ComfyUI complexity. Beginner guide to your first AI image — curated models, free desktop app, and optional cloud GPUs on DreamBees.',
  path: '/guides/stable-diffusion-for-beginners',
  image: '/assets/hero_background_bee_1777509577091.png',
  keywords: [
    'stable diffusion for beginners',
    'stable diffusion beginner guide',
    'how to use stable diffusion',
    'stable diffusion easy setup',
  ],
  articlePublishedTime: '2026-01-01T00:00:00.000Z',
  articleModifiedTime: ARTICLE_ISO,
  structuredData: [
    webPageSchema(
      '/guides/stable-diffusion-for-beginners',
      'Stable Diffusion for Beginners (2026)',
      'Beginner guide to Stable Diffusion-class AI art without complex setup.',
      '/assets/hero_background_bee_1777509577091.png',
    ),
    guidesBreadcrumb('stable-diffusion-for-beginners', 'Stable Diffusion for Beginners'),
    faqSchema([...STABLE_DIFFUSION_BEGINNERS_FAQ]),
    articleSchema({
      headline: 'Stable Diffusion for Beginners (2026)',
      description: 'The easiest paths to your first Stable Diffusion image.',
      path: '/guides/stable-diffusion-for-beginners',
      dateModified: GUIDE_LAST_UPDATED,
      articleType: 'TechArticle',
    }),
    SD_BEGINNER_HOWTO,
  ],
};

export const AI_ART_COMMERCIAL_USE_SEO: PageSeoConfig = {
  title: 'AI Art Commercial Use (2026) — Rights, Tiers & Platform Comparison',
  description:
    'Can you sell AI art commercially? Compare commercial use policies for DreamBees, Midjourney, Leonardo AI, and Adobe Firefly — free vs paid tiers explained.',
  path: '/guides/ai-art-commercial-use',
  image: '/assets/zap_market_preview.png',
  keywords: [
    'ai art commercial use',
    'commercial ai image generator',
    'can i sell ai art',
    'ai generated art copyright commercial',
  ],
  articlePublishedTime: '2026-01-01T00:00:00.000Z',
  articleModifiedTime: ARTICLE_ISO,
  structuredData: [
    webPageSchema(
      '/guides/ai-art-commercial-use',
      'AI Art Commercial Use (2026)',
      'Commercial rights and tier comparison for AI image generators.',
      '/assets/zap_market_preview.png',
      GUIDE_LAST_UPDATED,
    ),
    guidesBreadcrumb('ai-art-commercial-use', 'AI Art Commercial Use'),
    faqSchema([...AI_ART_COMMERCIAL_USE_FAQ]),
    articleSchema({
      headline: 'AI Art Commercial Use (2026)',
      description: 'What creators and teams need to know about commercial AI art rights.',
      path: '/guides/ai-art-commercial-use',
      dateModified: GUIDE_LAST_UPDATED,
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'AI Art Commercial Use by Platform',
      itemListElement: COMMERCIAL_TIER_ROWS.map((row, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: row.platform,
        description: `${row.commercial} — ${row.notes}`,
      })),
    },
  ],
};

export const AI_ART_PROMPT_FAQ = [
  {
    question: 'What should I include in an AI art prompt?',
    answer:
      'Start with subject, setting, lighting, and style. Example: "a red fox in a snowy forest, soft morning light, watercolor illustration." Add camera or art-medium cues only when needed.',
  },
  {
    question: 'How long should AI art prompts be?',
    answer:
      'Most models work best with 1–3 clear sentences. Long keyword lists often confuse results. Iterate with small changes instead of stacking synonyms.',
  },
  {
    question: 'Do negative prompts matter on DreamBees?',
    answer:
      'DreamBees simplifies defaults for beginners. Advanced users can refine outputs by describing what to avoid in the main prompt or using model-specific presets.',
  },
  {
    question: 'How do I get consistent characters across images?',
    answer:
      'Reuse the same core description, seed when available, and a fixed style preset. DreamBees local history helps you copy winning prompts across sessions.',
  },
] as const;

const PROMPT_HOWTO: StructuredData = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'Write an effective AI art prompt',
  description: 'Structure prompts for better AI image results on DreamBees and Stable Diffusion-class models.',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Subject', text: 'Name the main subject clearly — who or what is in the image?' },
    { '@type': 'HowToStep', position: 2, name: 'Scene', text: 'Add setting, time of day, and mood (forest at dawn, neon city at night).' },
    { '@type': 'HowToStep', position: 3, name: 'Style', text: 'Pick a style preset or name a medium (anime, oil painting, product photo).' },
    { '@type': 'HowToStep', position: 4, name: 'Lighting', text: 'Specify lighting when it matters — soft diffused, rim light, studio flash.' },
    { '@type': 'HowToStep', position: 5, name: 'Iterate', text: 'Change one variable per generation and save winners in DreamBees Lite history.' },
  ],
};

const PROMPT_TIPS = [
  { title: 'Be specific, not verbose', body: '"Portrait of a woman with freckles, golden hour, 85mm photo" beats a paragraph of adjectives.' },
  { title: 'One style at a time', body: 'Mixing "anime" and "hyperreal product photo" in one prompt often muddies results.' },
  { title: 'Use model strengths', body: 'Anima for illustration, Flux for photorealism — match model to goal.' },
  { title: 'Save what works', body: 'DreamBees Lite keeps local history so you can reuse winning prompts.' },
] as const;

export const HOW_TO_WRITE_AI_ART_PROMPTS_SEO: PageSeoConfig = {
  title: 'How to Write AI Art Prompts (2026) | DreamBees Prompt Guide',
  description:
    'Learn how to write AI art prompts that work: subject, style, lighting, and iteration tips for Stable Diffusion, Flux, and anime models on DreamBees.',
  path: '/guides/how-to-write-ai-art-prompts',
  image: '/assets/zap_market_preview.png',
  keywords: [
    'how to write ai art prompts',
    'ai art prompt guide',
    'stable diffusion prompt tips',
    'flux prompt guide',
  ],
  articlePublishedTime: '2026-01-01T00:00:00.000Z',
  articleModifiedTime: ARTICLE_ISO,
  structuredData: [
    webPageSchema(
      '/guides/how-to-write-ai-art-prompts',
      'How to Write AI Art Prompts (2026)',
      'Practical prompt structure for better AI images.',
      '/assets/zap_market_preview.png',
      GUIDE_LAST_UPDATED,
    ),
    guidesBreadcrumb('how-to-write-ai-art-prompts', 'How to Write AI Art Prompts'),
    faqSchema([...AI_ART_PROMPT_FAQ]),
    articleSchema({
      headline: 'How to Write AI Art Prompts (2026)',
      description: 'Structure prompts for Stable Diffusion, Flux, and anime workflows.',
      path: '/guides/how-to-write-ai-art-prompts',
      dateModified: GUIDE_LAST_UPDATED,
      articleType: 'TechArticle',
    }),
    PROMPT_HOWTO,
  ],
};

export const GUIDES_HUB_SEO: PageSeoConfig = {
  title: 'AI Art Guides (2026) | DreamBees — Comparisons & Free Tier Picks',
  description:
    'Expert guides for choosing AI image generators: best overall picks, free tier comparisons, and links to competitor alternatives and use-case workflows.',
  path: '/guides',
  image: '/assets/zap_market_preview.png',
  keywords: ['ai art guides', 'ai image generator guide', 'best ai image generator', 'free ai image generator'],
  structuredData: [
    webPageSchema(
      '/guides',
      'AI Art Guides (2026) | DreamBees',
      'Expert guides for choosing AI image generators in 2026.',
      '/assets/zap_market_preview.png',
    ),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
      ],
    },
    collectionPageSchema(
      '/guides',
      'AI Art Guides',
      'Comparison and buying guides for AI image generation tools.',
      GUIDE_PAGES.map((g) => ({
        name: g.title,
        url: `${SITE_URL}/guides/${g.slug}`,
      })),
    ),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'DreamBees AI Art Guides',
      itemListElement: GUIDE_PAGES.map((g, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: g.title,
        url: `${SITE_URL}/guides/${g.slug}`,
      })),
    },
  ],
};

export { PICKS as BEST_AI_PICKS, FREE_TIER_PICKS, COMMERCIAL_TIER_ROWS, PROMPT_TIPS };

export function getGuidePage(slug: string): GuidePage | undefined {
  return GUIDE_PAGES.find((g) => g.slug === slug);
}

export function bestAiImageGeneratorMetadata() {
  return pageMetadata(BEST_AI_IMAGE_GENERATOR_SEO);
}

export function freeAiImageGeneratorMetadata() {
  return pageMetadata(FREE_AI_IMAGE_GENERATOR_SEO);
}

export function guidesHubMetadata() {
  return pageMetadata(GUIDES_HUB_SEO);
}

export function stableDiffusionBeginnersMetadata() {
  return pageMetadata(STABLE_DIFFUSION_FOR_BEGINNERS_SEO);
}

export function aiArtCommercialUseMetadata() {
  return pageMetadata(AI_ART_COMMERCIAL_USE_SEO);
}

export function howToWriteAiArtPromptsMetadata() {
  return pageMetadata(HOW_TO_WRITE_AI_ART_PROMPTS_SEO);
}
