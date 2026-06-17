import {
  articleSchema,
  collectionPageSchema,
  CONTENT_LAST_REVIEWED,
  faqSchema,
  pageMetadata,
  SITE_URL,
  webPageSchema,
  type PageSeoConfig,
  type StructuredData,
} from '@/lib/seo';

const API_ARTICLE_ISO = `${CONTENT_LAST_REVIEWED}T00:00:00.000Z`;

export interface UseCasePage {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  bullets: string[];
  faq: { question: string; answer: string }[];
  keywords: string[];
  relatedPath?: string;
  relatedLabel?: string;
}

function breadcrumb(slug: string, name: string): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Use Cases', item: `${SITE_URL}/use-cases` },
      { '@type': 'ListItem', position: 3, name, item: `${SITE_URL}/use-cases/${slug}` },
    ],
  };
}

export const USE_CASE_PAGES: UseCasePage[] = [
  {
    slug: 'anime-ai-art',
    title: 'Anime AI Art Generator | DreamBees — Styles, Models & Desktop Studio',
    description:
      'Generate anime AI art with curated models like Anima and WAI-Illustrious. Free desktop app, local history, and optional cloud GPUs. Start free on DreamBees.',
    h1: 'Anime AI art generator built for illustrators and fans',
    intro:
      'DreamBees ships curated anime and illustration checkpoints — without forcing you through ComfyUI workflows. Pick a style, write your scene, and generate locally or in the cloud.',
    bullets: [
      'Curated anime models: Anima, WAI-Illustrious, Rin blends, and more',
      'Simple describe → style → generate flow (no node graphs)',
      'Local desktop app keeps prompts and history on your machine',
      'Public gallery to share finished pieces',
      'Free Dreamer tier with daily generations',
      'Cloud boost when you need faster GPUs',
    ],
    faq: [
      {
        question: 'What is the best anime AI art generator?',
        answer:
          'DreamBees suits beginners with curated anime models; NovelAI targets subscription anime writers. See our best anime AI generator guide and NovelAI alternative for an honest comparison.',
      },
      {
        question: 'Can I generate anime art locally?',
        answer:
          'Yes. DreamBees Lite desktop runs compatible models on your GPU with full offline history.',
      },
      {
        question: 'Is anime AI art free on DreamBees?',
        answer:
          'The Dreamer tier includes free daily Zaps and Anima runs. Paid packs and subscriptions unlock higher limits.',
      },
    ],
    keywords: ['anime ai art generator', 'anime ai art', 'illustration ai generator', 'anima model'],
    relatedPath: '/guides/best-anime-ai-image-generator',
    relatedLabel: 'Best anime AI generator guide',
  },
  {
    slug: 'furry-ai-art',
    title: 'Furry AI Art Generator | DreamBees — Nova Furry XL & Niche Models',
    description:
      'Create furry AI art with Nova Furry XL and niche style models on DreamBees. Local-first desktop studio with community gallery and optional cloud power.',
    h1: 'Furry AI art with models tuned for character work',
    intro:
      'Character-focused creators need models that understand anatomy, expressions, and species traits. DreamBees hosts niche checkpoints like Nova Furry XL alongside a calm studio UI.',
    bullets: [
      'Nova Furry XL and other character-focused checkpoints',
      'Local-first privacy — prompts stay on your desktop',
      'Community discovery feed for inspiration',
      'Credit packs from $1.99 that never expire',
      'Pause-friendly subscriptions for hobbyist budgets',
      'Web + desktop with one account',
    ],
    faq: [
      {
        question: 'Does DreamBees support furry art styles?',
        answer:
          'Yes. Models like Nova Furry XL are available in the DreamBees model library for character and furry art workflows.',
      },
      {
        question: 'Is furry AI art generation private?',
        answer:
          'DreamBees Lite stores history locally by default. You choose when to publish to the public gallery.',
      },
      {
        question: 'How much does furry AI art generation cost?',
        answer:
          'Start free on the Dreamer tier. One-time Zap packs begin at $1.99; Alchemist is $29/mo for daily creators.',
      },
    ],
    keywords: ['furry ai art generator', 'furry ai art', 'nova furry xl', 'character ai art'],
    relatedPath: '/downloads',
    relatedLabel: 'Download desktop app',
  },
  {
    slug: 'private-local-ai-art',
    title: 'Private Local AI Art Generator | DreamBees — Offline-First Studio',
    description:
      'Generate AI art privately on your desktop. DreamBees Lite keeps prompts and images local with optional cloud boost — no forced uploads, no Discord required.',
    h1: 'Private, local AI art — your prompts stay on your machine',
    intro:
      'Cloud-only generators send every prompt to remote servers. DreamBees Lite flips the default: work locally, save history on disk, and use cloud GPUs only when you opt in.',
    bullets: [
      'Local-first DreamBees Lite for macOS, Windows, and Linux',
      'Prompts and generation history stored on your device',
      'Optional cloud boost — never required',
      'No Discord or chat app required',
      'Self-host-friendly model compatibility',
      'Free tier to evaluate before paying',
    ],
    faq: [
      {
        question: 'Is DreamBees private compared to Midjourney?',
        answer:
          'Yes. DreamBees Lite defaults to local storage. Midjourney runs entirely on remote servers via Discord or web.',
      },
      {
        question: 'Can I use DreamBees completely offline?',
        answer:
          'Local generation works offline once models are downloaded. Account sign-in and cloud boost require internet.',
      },
      {
        question: 'Who should choose local-first AI art?',
        answer:
          'Creators handling sensitive prompts, client work, or large personal libraries benefit from local history and control.',
      },
    ],
    keywords: [
      'private ai art generator',
      'local ai art generator',
      'offline ai image generator',
      'desktop ai art private',
    ],
    relatedPath: '/alternatives/midjourney',
    relatedLabel: 'Midjourney alternative',
  },
  {
    slug: 'photorealistic-ai-art',
    title: 'Photorealistic AI Art Generator | DreamBees — Flux & Realism Models',
    description:
      'Create photorealistic AI images with Flux, SDXL realism checkpoints, and curated presets. Local desktop studio with optional cloud GPUs on DreamBees.',
    h1: 'Photorealistic AI art without a steep learning curve',
    intro:
      'Product shots, portraits, and cinematic scenes need models tuned for realism — not cartoon defaults. DreamBees ships photorealistic checkpoints with a studio UI that skips node graphs.',
    bullets: [
      'Flux and SDXL realism models with curated presets',
      'Describe → style → generate — no ComfyUI required',
      'Local desktop history for client and commercial work',
      'High-res cloud boost when your GPU needs help',
      'Credit packs from $1.99 that never expire',
      'Public gallery to showcase finished work',
    ],
    faq: [
      {
        question: 'What is the best photorealistic AI image generator?',
        answer:
          'DreamBees suits beginners with curated Flux realism models; Adobe Firefly targets Creative Cloud teams. See our best photorealistic AI generator guide and Flux vs SDXL comparison.',
      },
      {
        question: 'Can I generate photorealistic images locally?',
        answer:
          'Yes. DreamBees Lite runs compatible realism checkpoints on your GPU with full offline history.',
      },
      {
        question: 'Is photorealistic AI art free on DreamBees?',
        answer:
          'The Dreamer tier includes free daily generations. Paid packs and subscriptions unlock higher limits and premium models.',
      },
    ],
    keywords: [
      'photorealistic ai art generator',
      'photorealistic ai images',
      'realistic ai image generator',
      'flux ai photorealistic',
    ],
    relatedPath: '/guides/best-photorealistic-ai-image-generator',
    relatedLabel: 'Best photoreal AI generator guide',
  },
  {
    slug: 'ai-art-without-discord',
    title: 'AI Art Without Discord | DreamBees — Browser & Desktop Studio',
    description:
      'Generate AI art without Discord. DreamBees runs in the browser and as a free desktop app — no chat server, no bot commands, no Midjourney workflow.',
    h1: 'AI art without Discord — a proper studio instead of chat commands',
    intro:
      'Discord-first generators bury creation inside chat threads. DreamBees gives you a focused studio: web app, native desktop client, and optional cloud boost — no Discord account required.',
    bullets: [
      'Browser studio and free desktop app — no Discord login',
      'Prompt history saved locally on DreamBees Lite',
      'Curated models without slash commands or bot queues',
      'Public gallery and discovery feed built in',
      'Free Dreamer tier with daily generations',
      'Credit packs from $1.99 that never expire',
    ],
    faq: [
      {
        question: 'Can I use AI art without Discord?',
        answer:
          'Yes. DreamBees runs entirely in the browser and as a desktop app. You never need a Discord account.',
      },
      {
        question: 'Is DreamBees a good alternative to Midjourney Discord?',
        answer:
          'Yes, if you want a dedicated studio UI, local history, and non-expiring credits instead of Discord-based workflows.',
      },
      {
        question: 'Does DreamBees work on mobile without Discord?',
        answer:
          'The web studio works in modern mobile browsers. For the best experience, use desktop or install DreamBees Lite.',
      },
    ],
    keywords: [
      'ai art without discord',
      'ai image generator no discord',
      'midjourney without discord',
      'discord free ai art',
    ],
    relatedPath: '/alternatives/midjourney',
    relatedLabel: 'Midjourney alternative',
  },
  {
    slug: 'game-concept-art',
    title: 'Game Concept Art AI Generator | DreamBees — Characters, Environments & Props',
    description:
      'Generate game concept art with DreamBees — characters, environments, and props. Local desktop workflow, curated style models, and optional cloud GPUs for iteration speed.',
    h1: 'Game concept art AI — iterate fast without pipeline friction',
    intro:
      'Indie and AA teams need rapid visual exploration before committing to production art. DreamBees gives concept artists a focused studio with local history, style presets, and cloud boost for deadline crunches.',
    bullets: [
      'Curated fantasy, sci-fi, and stylized models for concept exploration',
      'Local DreamBees Lite keeps client NDAs and pitches on your machine',
      'Batch-friendly cloud boost for milestone reviews',
      'Credit packs from $1.99 — never expire between sprints',
      'Export-ready outputs for art directors and engine pipelines',
      'Architect tier API for automated asset pipelines',
    ],
    faq: [
      {
        question: 'Can I use DreamBees for game concept art commercially?',
        answer:
          'DreamBees paid tiers include commercial use rights. Check your plan terms for enterprise and API workloads.',
      },
      {
        question: 'Is DreamBees good for indie game concept art?',
        answer:
          'Yes. The free tier and non-expiring credit packs suit indie budgets. Local desktop history helps iterate on character and environment designs.',
      },
      {
        question: 'How does DreamBees compare to Leonardo for game art?',
        answer:
          'Leonardo offers a large web model library. DreamBees adds a free desktop client, local-first privacy, and credit packs that never expire.',
      },
    ],
    keywords: [
      'game concept art ai',
      'ai concept art generator',
      'game art ai generator',
      'indie game concept art',
    ],
    relatedPath: '/use-cases/flux-ai-art',
    relatedLabel: 'Flux AI art guide',
  },
  {
    slug: 'flux-ai-art',
    title: 'Flux AI Image Generator | DreamBees — Photorealism & Typography',
    description:
      'Generate images with Flux AI models on DreamBees. Photorealistic scenes, sharp details, and text-in-image — local desktop studio with optional cloud GPUs.',
    h1: 'Flux AI art — photorealism and detail without ComfyUI',
    intro:
      'Black Forest Labs Flux set a new bar for photorealism and prompt adherence. DreamBees ships Flux-compatible checkpoints in a studio UI — no node graphs, no manual installs.',
    bullets: [
      'Flux and Flux-class realism presets in the model library',
      'Local DreamBees Lite for private client and commercial work',
      'Sharp detail for product shots, portraits, and environments',
      'Text-in-image alongside illustration and anime models',
      'Cloud boost for batch runs and deadline crunches',
      'Credit packs from $1.99 that never expire',
    ],
    faq: [
      {
        question: 'What is Flux AI image generation?',
        answer:
          'Flux is a family of AI image models known for photorealism and prompt accuracy. DreamBees offers Flux-class checkpoints through a simple studio instead of raw ComfyUI pipelines.',
      },
      {
        question: 'Is Flux available on DreamBees free tier?',
        answer:
          'The Dreamer tier includes daily generations. Premium Flux runs may use Zaps or subscription tiers depending on model tier.',
      },
      {
        question: 'Flux vs Stable Diffusion — which should I use?',
        answer:
          'Flux excels at photorealism and typography. SDXL and anime checkpoints remain better for stylized illustration. DreamBees hosts both — pick per project.',
      },
    ],
    keywords: ['flux ai image generator', 'flux ai art', 'black forest labs flux', 'flux photorealistic ai'],
    relatedPath: '/guides/best-photorealistic-ai-image-generator',
    relatedLabel: 'Best photoreal AI generator guide',
  },
  {
    slug: 'api-ai-image-generation',
    title: 'AI Image Generation API | DreamBees Architect — 99.9% SLA',
    description:
      'Production AI image API on DreamBees Architect ($99/mo). REST endpoints, 99.9% uptime SLA, dedicated GPU options, and credit packs that never expire.',
    h1: 'AI image generation API for production apps',
    intro:
      'Shipping AI art in your product needs predictable latency, clear pricing, and an SLA — not hobby-tier rate limits. DreamBees Architect unlocks API access with enterprise-grade uptime commitments.',
    bullets: [
      'REST API on Architect tier ($99/mo or $79/mo annual)',
      '99.9% uptime SLA with financial credits',
      '2,500 monthly Zaps + developer discount on premium runs',
      'Enterprise dedicated A100/H100 clusters for scale',
      'Custom model hosting and fine-tuning (Enterprise)',
      'One-time Zap packs for burst traffic — never expire',
    ],
    faq: [
      {
        question: 'Does DreamBees have an AI image generation API?',
        answer:
          'Yes. The Architect plan includes full API access with a 99.9% uptime SLA. Enterprise adds dedicated GPU clusters and custom SLAs.',
      },
      {
        question: 'How much does the DreamBees image API cost?',
        answer:
          'Architect is $99/mo ($79/mo billed annually). Burst capacity uses Zap packs from $1.99 that never expire. See pricing/enterprise for dedicated clusters.',
      },
      {
        question: 'How does DreamBees API compare to Midjourney API?',
        answer:
          'Midjourney API requires a $600/yr Pro plan minimum. DreamBees Architect includes API access at $99/mo with local desktop workflow and non-expiring credit packs.',
      },
    ],
    keywords: [
      'ai image generation api',
      'ai art api',
      'stable diffusion api',
      'image generation api sla',
    ],
    relatedPath: '/pricing/enterprise',
    relatedLabel: 'Enterprise GPU clusters',
  },
  {
    slug: 'product-photography-ai',
    title: 'AI Product Photography Generator | DreamBees — E-commerce & Mockups',
    description:
      'Generate AI product photos and mockups for e-commerce. Flux realism models, consistent lighting, and local desktop workflow on DreamBees.',
    h1: 'AI product photography for e-commerce and mockups',
    intro:
      'Sellers and marketers need clean product shots without a studio budget. DreamBees Flux and photoreal presets help you iterate backgrounds, lighting, and scenes — then export for Shopify, Amazon, or ad creative.',
    bullets: [
      'Flux and photoreal models tuned for product scenes',
      'Consistent style presets for catalog cohesion',
      'Local desktop history for client and brand work',
      'High-res cloud boost for batch catalog updates',
      'Commercial use on paid tiers — see our commercial guide',
      'Credit packs from $1.99 that never expire',
    ],
    faq: [
      {
        question: 'Can DreamBees generate product photos for e-commerce?',
        answer:
          'Yes. Photoreal and Flux models handle product scenes, backgrounds, and lifestyle mockups. Review commercial terms on your plan before selling.',
      },
      {
        question: 'Is AI product photography cheaper than a photo studio?',
        answer:
          'For iteration and variant testing, AI is often faster and cheaper. Final hero shots may still benefit from traditional photography for some brands.',
      },
      {
        question: 'What is the best AI tool for product mockups?',
        answer:
          'DreamBees suits sellers who want Flux realism with a desktop studio. For browser-only photo editors, see our Fotor alternative — or Adobe Firefly if you live inside Creative Cloud.',
      },
    ],
    keywords: [
      'ai product photography',
      'ai product photos generator',
      'ecommerce ai images',
      'product mockup ai',
    ],
    relatedPath: '/guides/ai-art-commercial-use',
    relatedLabel: 'Commercial use guide',
  },
  {
    slug: 'social-media-ai-art',
    title: 'AI Social Media Art Generator | DreamBees — Posts, Thumbnails & Stories',
    description:
      'Create AI art for Instagram, TikTok, YouTube thumbnails, and social posts. DreamBees offers aspect-ratio-friendly workflows, Flux realism, and a free desktop studio.',
    h1: 'AI art for social media — thumbnails, posts, and story assets',
    intro:
      'Social creators need fast iteration on thumbnails, story frames, and feed posts — not a Discord bot or complex node graphs. DreamBees ships curated styles with local history so you can reuse winning prompts across campaigns.',
    bullets: [
      'Flux and illustration models for thumbnails and feed art',
      'Fast web studio + free desktop for batch iteration',
      'Local history to reuse hooks and visual styles',
      'Credit packs from $1.99 — never expire between campaigns',
      'Public gallery to share finished work',
      'Commercial use on paid tiers — see our commercial guide',
    ],
    faq: [
      {
        question: 'Can I use DreamBees for YouTube thumbnails?',
        answer:
          'Yes. Photoreal and stylized models work well for thumbnails. Iterate locally and export at resolutions your platform accepts.',
      },
      {
        question: 'Is DreamBees good for Instagram AI art?',
        answer:
          'Yes. DreamBees suits feed posts, story assets, and aesthetic illustrations with curated anime and photoreal presets.',
      },
      {
        question: 'Can I use AI social media art commercially?',
        answer:
          'Paid DreamBees tiers include commercial use for client and brand work. Review our commercial use guide and plan terms.',
      },
    ],
    keywords: [
      'ai social media art',
      'ai instagram art generator',
      'youtube thumbnail ai generator',
      'social media ai images',
    ],
    relatedPath: '/guides/how-to-write-ai-art-prompts',
    relatedLabel: 'Prompt writing guide',
  },
  {
    slug: 'logo-branding-ai',
    title: 'AI Logo & Branding Generator | DreamBees — Concepts, Mood Boards & Assets',
    description:
      'Generate AI logo concepts, brand mood boards, and marketing visuals. DreamBees offers Flux realism, illustration models, and a free desktop studio for brand exploration.',
    h1: 'AI logo and branding — concept art for founders and designers',
    intro:
      'Brand exploration needs fast visual iteration — not fighting a design suite or Discord bot. DreamBees lets founders and designers generate logo directions, mood boards, and campaign art with curated models and local history.',
    bullets: [
      'Illustration and Flux models for logo directions and brand mood boards',
      'Free desktop app to iterate privately before sharing concepts',
      'Local history to compare prompt variations across brand explorations',
      'Commercial use on paid tiers for client and startup deliverables',
      'Credit packs from $1.99 — never expire between funding rounds',
      'Export assets for further refinement in Figma or Canva',
    ],
    faq: [
      {
        question: 'Can DreamBees generate a finished logo?',
        answer:
          'DreamBees excels at logo concepts and directions. Most teams refine winners in vector tools — DreamBees accelerates the exploration phase.',
      },
      {
        question: 'Is AI branding art commercially usable?',
        answer:
          'Paid DreamBees tiers include commercial use for brand and client work. Review our commercial use guide and plan terms before final deliverables.',
      },
      {
        question: 'What models work best for logo concepts?',
        answer:
          'Start with illustration presets for mark-style concepts, or Flux for photoreal brand photography and lifestyle mockups.',
      },
    ],
    keywords: [
      'ai logo generator',
      'ai branding generator',
      'ai brand mood board',
      'logo concept ai art',
    ],
    relatedPath: '/guides/ai-art-commercial-use',
    relatedLabel: 'Commercial use guide',
  },
  {
    slug: 'book-cover-ai-art',
    title: 'AI Book Cover Generator | DreamBees — Fiction, Nonfiction & KDP Art',
    description:
      'Create AI book cover art for KDP, self-publishing, and client projects. DreamBees offers illustration and Flux models with a free desktop studio and commercial tiers.',
    h1: 'AI book cover art — fiction, nonfiction, and self-publishing',
    intro:
      'Authors and publishers need compelling cover directions fast — not weeks of stock photo hunting. DreamBees lets you iterate cover concepts locally with curated illustration and photoreal models before handing off to a designer.',
    bullets: [
      'Illustration presets for fantasy, romance, thriller, and nonfiction covers',
      'Flux realism for photoreal and lifestyle cover directions',
      'Free desktop app to iterate privately before sharing drafts',
      'Local history to compare typography-friendly compositions',
      'Commercial use on paid tiers for KDP and client publishing',
      'Credit packs from $1.99 — never expire between launch cycles',
    ],
    faq: [
      {
        question: 'Can I use DreamBees for KDP book covers?',
        answer:
          'Paid DreamBees tiers include commercial use for publishing workflows. Review our commercial use guide and ensure final covers meet your distributor\'s content policies.',
      },
      {
        question: 'Does DreamBees add text to book covers?',
        answer:
          'DreamBees generates cover art and compositions. Most authors add title and author text in Canva, Photoshop, or a dedicated cover tool.',
      },
      {
        question: 'What models work best for book cover AI art?',
        answer:
          'Use illustration presets for genre fiction (fantasy, romance, sci-fi). Flux works well for photoreal nonfiction and lifestyle covers.',
      },
    ],
    keywords: [
      'ai book cover generator',
      'ai book cover art',
      'kdp book cover ai',
      'self publishing cover ai',
    ],
    relatedPath: '/use-cases/logo-branding-ai',
    relatedLabel: 'Logo & branding use case',
  },
  {
    slug: 'print-on-demand-ai-art',
    title: 'AI Print-on-Demand Art Generator | DreamBees — Etsy, Redbubble & Merch',
    description:
      'Create AI art for print-on-demand — Etsy, Redbubble, tees, and posters. DreamBees offers commercial tiers, Flux realism, and a free desktop studio for POD sellers.',
    h1: 'AI art for print-on-demand — merch, posters, and Etsy listings',
    intro:
      'Print-on-demand sellers need repeatable art styles, commercial rights, and fast iteration — not credits that vanish mid-launch. DreamBees lets POD creators generate listing art locally and scale with non-expiring credit packs.',
    bullets: [
      'Commercial use on paid tiers for Etsy, Redbubble, and merch listings',
      'Illustration and Flux models for posters, apparel, and sticker art',
      'Free desktop app to batch-iterate designs before upload',
      'Local history to reuse winning styles across product lines',
      'Credit packs from $1.99 — never expire between product launches',
      'High-resolution exports for print-ready workflows',
    ],
    faq: [
      {
        question: 'Can I sell DreamBees AI art on Etsy or Redbubble?',
        answer:
          'Paid DreamBees tiers include commercial use for POD and marketplace listings. Review our commercial use guide and your platform\'s AI content policies.',
      },
      {
        question: 'What resolution works for print-on-demand?',
        answer:
          'Export at the highest resolution your workflow supports. DreamBees Flux and SDXL models produce detail suitable for posters and apparel at standard POD sizes.',
      },
      {
        question: 'Is DreamBees good for POD sellers vs NightCafe?',
        answer:
          'DreamBees offers a desktop studio, non-expiring credits, and clearer commercial tiers — see our NightCafe alternative guide for a full comparison.',
      },
    ],
    keywords: [
      'print on demand ai art',
      'ai art for etsy',
      'redbubble ai art generator',
      'pod ai image generator',
    ],
    relatedPath: '/guides/ai-art-commercial-use',
    relatedLabel: 'Commercial use guide',
  },
  {
    slug: 'interior-design-ai-art',
    title: 'AI Interior Design Generator | DreamBees — Room Mockups & Staging',
    description:
      'Generate AI interior design mockups, room staging, and decor concepts. DreamBees Flux photorealism and a free desktop studio for designers and homeowners.',
    h1: 'AI interior design — room mockups, staging, and decor concepts',
    intro:
      'Interior designers and homeowners need fast room visualizations — not complex 3D software or stock photo hunts. DreamBees Flux realism and SDXL presets help you iterate layouts, materials, and mood locally before client presentations.',
    bullets: [
      'Flux photoreal models for room staging and material swaps',
      'Free desktop app to iterate mockups privately',
      'Local history to compare layout and palette variations',
      'Commercial use on paid tiers for client presentations',
      'Credit packs from $1.99 — never expire between projects',
      'Faster iteration than traditional rendering for concept phase',
    ],
    faq: [
      {
        question: 'Can DreamBees generate realistic room mockups?',
        answer:
          'Yes. Flux and photoreal SDXL presets work well for interior staging, furniture placement, and material visualization.',
      },
      {
        question: 'Is AI interior design art commercially usable?',
        answer:
          'Paid DreamBees tiers include commercial use for client presentations and marketing. Review our commercial use guide and project contracts.',
      },
      {
        question: 'How does DreamBees compare to dedicated interior AI tools?',
        answer:
          'DreamBees offers a general-purpose studio with photoreal models — ideal when you also need product shots, branding, and social assets in one workflow.',
      },
    ],
    keywords: [
      'ai interior design generator',
      'ai room staging',
      'ai home decor generator',
      'interior design mockup ai',
    ],
    relatedPath: '/use-cases/photorealistic-ai-art',
    relatedLabel: 'Photorealistic AI art',
  },
];

export const USE_CASE_SLUGS = USE_CASE_PAGES.map((p) => p.slug);

export const USE_CASES_HUB_FAQ = [
  {
    question: 'What can I use DreamBees AI art for?',
    answer:
      'DreamBees supports anime illustration, photorealism, interior design mockups, game concept art, social media assets, book covers, print-on-demand merch, product photography, API-scale generation, and private local workflows.',
  },
  {
    question: 'Is DreamBees good for commercial client work?',
    answer:
      'Paid DreamBees tiers include commercial use for client and brand deliverables. See our commercial use guide for tier-specific rights.',
  },
  {
    question: 'Can I generate AI art locally without Discord?',
    answer:
      'Yes. DreamBees runs in the browser and as a free desktop app — no Discord or chat server required. See our AI art without Discord use case.',
  },
] as const;

/** High-intent use cases surfaced in internal linking clusters (G2/Capterra pattern). */
export const FEATURED_USE_CASE_SLUGS = [
  'print-on-demand-ai-art',
  'social-media-ai-art',
  'flux-ai-art',
  'api-ai-image-generation',
] as const;

export function getUseCasePage(slug: string): UseCasePage | undefined {
  return USE_CASE_PAGES.find((p) => p.slug === slug);
}

export function useCaseSeoConfig(page: UseCasePage): PageSeoConfig {
  const path = `/use-cases/${page.slug}`;
  const isApi = page.slug === 'api-ai-image-generation';
  const structuredData: StructuredData[] = [
    webPageSchema(path, page.title, page.description, '/assets/hero_background_bee_1777509577091.png', CONTENT_LAST_REVIEWED, { speakable: true }),
    breadcrumb(page.slug, page.h1.slice(0, 48)),
    faqSchema(page.faq),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.h1,
      description: page.description,
      provider: { '@type': 'Organization', name: 'DreamBeesAI', url: SITE_URL },
      areaServed: 'Worldwide',
      serviceType: 'AI image generation',
    },
  ];

  if (isApi) {
    structuredData.push(
      articleSchema({
        headline: page.h1,
        description: page.description,
        path,
        dateModified: CONTENT_LAST_REVIEWED,
        articleType: 'TechArticle',
        about: {
          '@type': 'SoftwareApplication',
          name: 'DreamBees API',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Web API',
          offers: { '@type': 'Offer', price: '99.00', priceCurrency: 'USD' },
        },
      }),
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'DreamBees Image Generation API',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        offers: { '@type': 'Offer', price: '99.00', priceCurrency: 'USD', url: `${SITE_URL}/pricing/plans` },
        description: 'REST API for production AI image generation with 99.9% uptime SLA on Architect tier.',
        provider: { '@id': `${SITE_URL}/#organization` },
      },
    );
  }

  return {
    title: page.title,
    description: page.description,
    path,
    image: '/assets/hero_background_bee_1777509577091.png',
    keywords: page.keywords,
    ...(isApi
      ? { articlePublishedTime: '2026-01-01T00:00:00.000Z', articleModifiedTime: API_ARTICLE_ISO }
      : {}),
    structuredData,
  };
}

export function useCaseMetadata(slug: string) {
  const page = getUseCasePage(slug);
  if (!page) return null;
  return pageMetadata(useCaseSeoConfig(page));
}

export const USE_CASES_HUB_SEO: PageSeoConfig = {
  title: 'AI Art Use Cases | DreamBees — Anime, Realism, Privacy & More',
  description:
    'Explore DreamBees for anime art, Flux photorealism, interior design mockups, book covers, print-on-demand merch, social media assets, API-scale generation, private local workflows, and Discord-free AI art.',
  path: '/use-cases',
  image: '/assets/hero_background_bee_1777509577091.png',
  keywords: [
    'ai art use cases',
    'anime ai art generator',
    'flux ai image generator',
    'ai image generation api',
    'photorealistic ai art',
    'private ai art generator',
  ],
  structuredData: [
    webPageSchema(
      '/use-cases',
      'AI Art Use Cases | DreamBees — Anime, Realism, Privacy & More',
      'Explore DreamBees for anime art, Flux photorealism, book covers, social media, API generation, and private local workflows.',
      '/assets/hero_background_bee_1777509577091.png',
      CONTENT_LAST_REVIEWED,
      { speakable: true },
    ),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Use Cases', item: `${SITE_URL}/use-cases` },
      ],
    },
    faqSchema([...USE_CASES_HUB_FAQ]),
    collectionPageSchema(
      '/use-cases',
      'AI Art Use Cases',
      'Creator workflow guides for anime, realism, privacy, and game concept art.',
      USE_CASE_PAGES.map((p) => ({
        name: p.h1,
        url: `${SITE_URL}/use-cases/${p.slug}`,
      })),
    ),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'DreamBees AI Art Use Cases',
      itemListElement: USE_CASE_PAGES.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.h1,
        url: `${SITE_URL}/use-cases/${p.slug}`,
      })),
    },
  ],
};

export function useCasesHubMetadata() {
  return pageMetadata(USE_CASES_HUB_SEO);
}
