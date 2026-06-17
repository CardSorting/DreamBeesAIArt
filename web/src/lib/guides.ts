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
  {
    slug: 'flux-vs-sdxl',
    title: 'Flux vs SDXL (2026) — Which AI Model Should You Use?',
    h1: 'Flux vs SDXL — which AI image model should you use?',
    intro:
      'Flux and SDXL are the two dominant open-weights families behind most AI art tools in 2026. This guide explains when to pick photoreal Flux, when SDXL wins, and how DreamBees makes both accessible without ComfyUI.',
    badge: 'Model comparison',
  },
  {
    slug: 'best-anime-ai-image-generator',
    title: 'Best Anime AI Image Generator (2026) — Honest Picks',
    h1: 'Best anime AI image generator (2026)',
    intro:
      'Anime AI art has dedicated tools — NovelAI, Midjourney aesthetics, Leonardo model variety — and general studios with curated checkpoints. This guide compares who each platform is actually best for in 2026.',
    badge: 'Anime picks',
  },
  {
    slug: 'best-photorealistic-ai-image-generator',
    title: 'Best Photorealistic AI Image Generator (2026) — Honest Picks',
    h1: 'Best photorealistic AI image generator (2026)',
    intro:
      'Photorealistic AI spans Flux realism, Adobe Firefly safety rails, Midjourney aesthetics, and free web tools like DeepAI. This guide compares who each platform is actually best for product shots, portraits, and cinematic scenes.',
    badge: 'Photoreal picks',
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
  {
    position: 8,
    name: 'Playground AI',
    bestFor: 'Quick web generations & community filters',
    url: 'https://playground.com',
    summary: 'Popular free web tool with community filter boards. No desktop client or local history.',
  },
  {
    position: 9,
    name: 'NightCafe',
    bestFor: 'Style presets & community gallery',
    url: 'https://creator.nightcafe.studio',
    summary: 'Beginner-friendly style presets and social discovery. Web-only with credit-based plans.',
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
    name: 'Playground AI Free',
    freeIncludes: 'Daily free generations on the web with community filters',
    catch: 'Web-only; no desktop app; credits and limits change by plan',
    url: 'https://playground.com',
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

export const BEST_ANIME_AI_IMAGE_GENERATOR_FAQ = [
  {
    question: 'What is the best anime AI image generator in 2026?',
    answer:
      'DreamBees leads for curated anime models with a free desktop studio. NovelAI excels at dedicated anime storytelling. Midjourney offers polished aesthetic defaults via Discord or web.',
  },
  {
    question: 'Is NovelAI still the best for anime AI art?',
    answer:
      'NovelAI remains strong for anime-specific storytelling and img2img pipelines. Creators who want a desktop studio, broader model library, and non-expiring credits often prefer DreamBees — see our NovelAI alternative guide.',
  },
  {
    question: 'Can I generate anime art locally?',
    answer:
      'Yes. DreamBees Lite runs anime checkpoints locally on macOS, Windows, and Linux with history saved on your machine.',
  },
  {
    question: 'Which anime AI generator has a free tier?',
    answer:
      'DreamBees Dreamer tier includes daily free generations and a free desktop app. NovelAI and Midjourney require paid subscriptions for meaningful use.',
  },
] as const;

const ANIME_PICKS = [
  {
    position: 1,
    name: 'DreamBees',
    bestFor: 'Curated anime models + desktop studio',
    url: SITE_URL,
    summary: 'Anima and character-focused checkpoints, free desktop app, local history, non-expiring credit packs.',
  },
  {
    position: 2,
    name: 'NovelAI',
    bestFor: 'Dedicated anime storytelling',
    url: 'https://novelai.net',
    summary: 'Deep anime tooling and community. Subscription-bound, web-only.',
  },
  {
    position: 3,
    name: 'Midjourney',
    bestFor: 'Polished anime aesthetics',
    url: 'https://midjourney.com',
    summary: 'Strong default anime styles. Discord/web workflows from $10/mo.',
  },
  {
    position: 4,
    name: 'Leonardo AI',
    bestFor: 'Anime model variety',
    url: 'https://leonardo.ai',
    summary: 'Large anime model library with per-model settings. Web-first.',
  },
  {
    position: 5,
    name: 'Self-hosted SDXL',
    bestFor: 'Unlimited custom anime checkpoints',
    url: `${SITE_URL}/alternatives/stable-diffusion`,
    summary: 'Unlimited local runs with community anime LoRAs. Steep setup curve.',
  },
] as const;

export const BEST_ANIME_AI_IMAGE_GENERATOR_SEO: PageSeoConfig = {
  title: 'Best Anime AI Image Generator (2026) — Honest Picks | DreamBees',
  description:
    'Best anime AI image generators in 2026: DreamBees, NovelAI, Midjourney, Leonardo AI, and SDXL. Compare models, desktop apps, free tiers, and who each tool is best for.',
  path: '/guides/best-anime-ai-image-generator',
  image: '/assets/hero_background_bee_1777509577091.png',
  keywords: [
    'best anime ai image generator',
    'anime ai art generator 2026',
    'novelai alternative anime',
    'best ai for anime art',
  ],
  articlePublishedTime: '2026-01-01T00:00:00.000Z',
  articleModifiedTime: ARTICLE_ISO,
  structuredData: [
    webPageSchema(
      '/guides/best-anime-ai-image-generator',
      'Best Anime AI Image Generator (2026)',
      'Honest anime AI art generator comparison for 2026.',
      '/assets/hero_background_bee_1777509577091.png',
      GUIDE_LAST_UPDATED,
      { speakable: true },
    ),
    guidesBreadcrumb('best-anime-ai-image-generator', 'Best Anime AI Image Generator'),
    faqSchema([...BEST_ANIME_AI_IMAGE_GENERATOR_FAQ]),
    articleSchema({
      headline: 'Best Anime AI Image Generator (2026)',
      description: 'Honest picks for anime illustration and character art.',
      path: '/guides/best-anime-ai-image-generator',
      dateModified: GUIDE_LAST_UPDATED,
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Best Anime AI Image Generators 2026',
      itemListElement: ANIME_PICKS.map((p) => ({
        '@type': 'ListItem',
        position: p.position,
        name: p.name,
        url: p.url,
        description: p.summary,
      })),
    },
  ],
};

export const BEST_PHOTOREALISTIC_AI_IMAGE_GENERATOR_FAQ = [
  {
    question: 'What is the best photorealistic AI image generator in 2026?',
    answer:
      'DreamBees leads for Flux realism with a free desktop studio. Adobe Firefly suits Creative Cloud teams. Midjourney offers polished aesthetic defaults. See our full picks below.',
  },
  {
    question: 'Is Flux better than Midjourney for photorealism?',
    answer:
      'Flux excels at fine detail and product shots. Midjourney often wins on cinematic composition out of the box. DreamBees hosts both Flux and SDXL — see our Flux vs SDXL guide.',
  },
  {
    question: 'Can I generate photorealistic images locally?',
    answer:
      'Yes. DreamBees Lite runs Flux and realism checkpoints on macOS, Windows, and Linux with history saved on your machine.',
  },
  {
    question: 'What is the best free photorealistic AI generator?',
    answer:
      'DeepAI offers quick free web generations with limits. DreamBees Dreamer tier includes daily free runs plus a free desktop app — see our DeepAI alternative for a full comparison.',
  },
] as const;

const PHOTOREAL_PICKS = [
  {
    position: 1,
    name: 'DreamBees',
    bestFor: 'Flux realism + desktop studio',
    url: SITE_URL,
    summary: 'Curated Flux and photoreal checkpoints, free desktop app, local history, non-expiring credit packs.',
  },
  {
    position: 2,
    name: 'Adobe Firefly',
    bestFor: 'Creative Cloud integration',
    url: 'https://firefly.adobe.com',
    summary: 'Commercial-safe training data and Photoshop integration. Subscription-bound credits.',
  },
  {
    position: 3,
    name: 'Midjourney',
    bestFor: 'Cinematic photoreal aesthetics',
    url: 'https://midjourney.com',
    summary: 'Strong default realism styles. Discord/web workflows from $10/mo.',
  },
  {
    position: 4,
    name: 'Leonardo AI',
    bestFor: 'Per-model photoreal control',
    url: 'https://leonardo.ai',
    summary: 'Large realism model library with fine-grained settings. Web-first.',
  },
  {
    position: 5,
    name: 'DeepAI',
    bestFor: 'Quick free web generations',
    url: 'https://deepai.org',
    summary: 'Simple free tier for fast experiments. Web-only, limited iteration tools.',
  },
] as const;

export const BEST_PHOTOREALISTIC_AI_IMAGE_GENERATOR_SEO: PageSeoConfig = {
  title: 'Best Photorealistic AI Image Generator (2026) — Honest Picks | DreamBees',
  description:
    'Best photorealistic AI image generators in 2026: DreamBees, Adobe Firefly, Midjourney, Leonardo AI, and DeepAI. Compare Flux realism, desktop apps, free tiers, and who each tool is best for.',
  path: '/guides/best-photorealistic-ai-image-generator',
  image: '/assets/hero_background_bee_1777509577091.png',
  keywords: [
    'best photorealistic ai image generator',
    'photorealistic ai art generator 2026',
    'flux ai photorealistic',
    'realistic ai image generator',
  ],
  articlePublishedTime: '2026-01-01T00:00:00.000Z',
  articleModifiedTime: ARTICLE_ISO,
  structuredData: [
    webPageSchema(
      '/guides/best-photorealistic-ai-image-generator',
      'Best Photorealistic AI Image Generator (2026)',
      'Honest photorealistic AI art generator comparison for 2026.',
      '/assets/hero_background_bee_1777509577091.png',
      GUIDE_LAST_UPDATED,
      { speakable: true },
    ),
    guidesBreadcrumb('best-photorealistic-ai-image-generator', 'Best Photorealistic AI Generator'),
    faqSchema([...BEST_PHOTOREALISTIC_AI_IMAGE_GENERATOR_FAQ]),
    articleSchema({
      headline: 'Best Photorealistic AI Image Generator (2026)',
      description: 'Honest picks for product shots, portraits, and cinematic realism.',
      path: '/guides/best-photorealistic-ai-image-generator',
      dateModified: GUIDE_LAST_UPDATED,
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Best Photorealistic AI Image Generators 2026',
      itemListElement: PHOTOREAL_PICKS.map((p) => ({
        '@type': 'ListItem',
        position: p.position,
        name: p.name,
        url: p.url,
        description: p.summary,
      })),
    },
  ],
};

export const FLUX_VS_SDXL_FAQ = [
  {
    question: 'What is the difference between Flux and SDXL?',
    answer:
      'Flux excels at photorealism, fine detail, and text-in-image. SDXL is versatile for illustration, anime, and stylized art with a huge ecosystem of community checkpoints.',
  },
  {
    question: 'Is Flux better than Stable Diffusion SDXL?',
    answer:
      'Neither is universally better. Choose Flux for photoreal product shots and typography. Choose SDXL for anime, illustration, and niche fine-tuned styles.',
  },
  {
    question: 'Can DreamBees run both Flux and SDXL?',
    answer:
      'Yes. DreamBees curates Flux and SDXL checkpoints in one studio — switch models without ComfyUI node graphs or manual installs.',
  },
  {
    question: 'Which model is faster on consumer hardware?',
    answer:
      'SDXL often runs faster on mid-range GPUs. Flux can be heavier locally — DreamBees optional cloud boost helps when your hardware is slow.',
  },
] as const;

const FLUX_VS_SDXL_ROWS = [
  { model: 'Flux', bestFor: 'Photorealism, product photos, text-in-image', speed: 'Moderate–heavy locally', styles: 'Realism, typography, detail' },
  { model: 'SDXL', bestFor: 'Illustration, anime, stylized art', speed: 'Faster on many GPUs', styles: 'Huge checkpoint ecosystem' },
  { model: 'DreamBees (both)', bestFor: 'Switch models in one studio', speed: 'Local + optional cloud', styles: 'Curated presets, no ComfyUI' },
] as const;

export const FLUX_VS_SDXL_SEO: PageSeoConfig = {
  title: 'Flux vs SDXL (2026) — Which AI Image Model to Use | DreamBees',
  description:
    'Flux vs SDXL explained for creators: photorealism vs illustration, speed, hardware needs, and when to use each on DreamBees without ComfyUI complexity.',
  path: '/guides/flux-vs-sdxl',
  image: '/assets/hero_background_bee_1777509577091.png',
  keywords: [
    'flux vs sdxl',
    'flux vs stable diffusion',
    'sdxl vs flux',
    'which ai image model to use',
    'flux ai vs sdxl',
  ],
  articlePublishedTime: '2026-01-01T00:00:00.000Z',
  articleModifiedTime: ARTICLE_ISO,
  structuredData: [
    webPageSchema(
      '/guides/flux-vs-sdxl',
      'Flux vs SDXL (2026)',
      'When to use Flux vs SDXL for AI image generation.',
      '/assets/hero_background_bee_1777509577091.png',
      GUIDE_LAST_UPDATED,
      { speakable: true },
    ),
    guidesBreadcrumb('flux-vs-sdxl', 'Flux vs SDXL'),
    faqSchema([...FLUX_VS_SDXL_FAQ]),
    articleSchema({
      headline: 'Flux vs SDXL (2026)',
      description: 'Model comparison for photorealism, illustration, and workflow fit.',
      path: '/guides/flux-vs-sdxl',
      dateModified: GUIDE_LAST_UPDATED,
      articleType: 'TechArticle',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Flux vs SDXL Comparison',
      itemListElement: FLUX_VS_SDXL_ROWS.map((row, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: row.model,
        description: `${row.bestFor} — ${row.styles}`,
      })),
    },
  ],
};

export const GUIDES_HUB_FAQ = [
  {
    question: 'What is the best AI image generator for beginners in 2026?',
    answer:
      'DreamBees and Adobe Firefly are beginner-friendly. DreamBees adds a free desktop app and local history. See our Stable Diffusion for beginners guide and best AI generators roundup.',
  },
  {
    question: 'Are free AI image generators really free?',
    answer:
      'Many tools offer trial credits or watermarked outputs. Our free tier guide compares what DreamBees, Leonardo AI, Playground AI, and Bing Image Creator actually include.',
  },
  {
    question: 'Can I use AI-generated art commercially?',
    answer:
      'Commercial rights vary by platform and tier. Paid DreamBees plans include commercial use — see our AI art commercial use guide for tier comparisons.',
  },
  {
    question: 'Should I use Flux or SDXL for AI art?',
    answer:
      'Flux excels at photorealism and text-in-image; SDXL wins for anime and illustration. See our Flux vs SDXL guide for a full model comparison.',
  },
  {
    question: 'What is the best anime AI image generator?',
    answer:
      'DreamBees, NovelAI, and Midjourney each excel at different anime workflows. See our best anime AI generator guide and NovelAI alternative page.',
  },
  {
    question: 'What is the best photorealistic AI image generator?',
    answer:
      'DreamBees, Adobe Firefly, and Midjourney each excel at different realism workflows. See our best photorealistic AI generator guide and Flux vs SDXL comparison.',
  },
] as const;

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
      'Expert guides for choosing AI image generators in 2026 — best picks, free tiers, commercial use, and prompt writing.',
      '/assets/zap_market_preview.png',
      GUIDE_LAST_UPDATED,
      { speakable: true },
    ),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
      ],
    },
    faqSchema([...GUIDES_HUB_FAQ]),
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

export { PICKS as BEST_AI_PICKS, ANIME_PICKS as BEST_ANIME_PICKS, PHOTOREAL_PICKS as BEST_PHOTOREAL_PICKS, FREE_TIER_PICKS, COMMERCIAL_TIER_ROWS, PROMPT_TIPS };

export function getGuidePage(slug: string): GuidePage | undefined {
  return GUIDE_PAGES.find((g) => g.slug === slug);
}

export function bestAiImageGeneratorMetadata() {
  return pageMetadata(BEST_AI_IMAGE_GENERATOR_SEO);
}

export function freeAiImageGeneratorMetadata() {
  return pageMetadata(FREE_AI_IMAGE_GENERATOR_SEO);
}

export function fluxVsSdxlMetadata() {
  return pageMetadata(FLUX_VS_SDXL_SEO);
}

export function bestAnimeAiImageGeneratorMetadata() {
  return pageMetadata(BEST_ANIME_AI_IMAGE_GENERATOR_SEO);
}

export function bestPhotorealisticAiImageGeneratorMetadata() {
  return pageMetadata(BEST_PHOTOREALISTIC_AI_IMAGE_GENERATOR_SEO);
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
