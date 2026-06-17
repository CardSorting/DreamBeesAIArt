import { faqSchema, pageMetadata, SITE_URL, webPageSchema, articleSchema, collectionPageSchema, type PageSeoConfig, type StructuredData } from '@/lib/seo';

const ARTICLE_DATE_MODIFIED = '2026-06-17';

export const ALTERNATIVE_LAST_UPDATED = ARTICLE_DATE_MODIFIED;

export const ALTERNATIVES_HUB_FAQ = [
  {
    question: 'What is the best Midjourney alternative in 2026?',
    answer:
      'DreamBees is a strong Midjourney alternative for creators who want a free desktop studio, non-expiring credit packs, and local prompt history. See our Midjourney alternative guide for a full feature comparison.',
  },
  {
    question: 'Which AI art generators have a free desktop app?',
    answer:
      'DreamBees Lite is a free native desktop app for macOS, Windows, and Linux. Most competitors — Midjourney, Leonardo AI, Playground AI, and Canva AI — are web-only.',
  },
  {
    question: 'Do DreamBees credits expire?',
    answer:
      'One-time Zap credit packs never expire. Monthly subscription Zaps reset each billing cycle — unlike many competitors where free boosts reset daily or monthly.',
  },
] as const;

export interface AlternativePage {
  slug: string;
  competitorName: string;
  competitorUrl: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  wins: string[];
  tradeoffs: string[];
  faq: { question: string; answer: string }[];
  keywords: string[];
}

function breadcrumb(slug: string, name: string): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Alternatives', item: `${SITE_URL}/alternatives` },
      { '@type': 'ListItem', position: 3, name: name, item: `${SITE_URL}/alternatives/${slug}` },
    ],
  };
}

export const ALTERNATIVE_PAGES: AlternativePage[] = [
  {
    slug: 'midjourney',
    competitorName: 'Midjourney',
    competitorUrl: 'https://midjourney.com',
    title: 'Best Midjourney Alternative (2026) | DreamBees — Desktop + Web AI Art',
    description:
      'Looking for a Midjourney alternative? DreamBees offers a free desktop app, credit packs that never expire, subscription pause, and a public gallery on every tier. Compare features and pricing.',
    h1: 'The best Midjourney alternative for creators who want control',
    intro:
      'Midjourney set the standard for Discord-based AI art — but many creators want a proper studio: local history, a free desktop client, and credits that do not vanish at month end. DreamBees is built for that workflow.',
    wins: [
      'Free native desktop app (macOS, Windows, Linux) — Midjourney has no local client',
      'One-time credit packs never expire; Midjourney credits are subscription-bound',
      'Pause subscription 1–3 months without losing your tier',
      '14-day refund on all credit pack purchases',
      'Local-first history — prompts stay on your machine',
      'Public gallery and community feed on every tier, including free',
    ],
    tradeoffs: [
      'Midjourney has a larger community and longer brand recognition',
      'Midjourney Basic starts at $10/mo vs DreamBees Alchemist at $29/mo',
      'DreamBees does not yet ship a dedicated video/3D model (in development)',
    ],
    faq: [
      {
        question: 'Is DreamBees a good Midjourney alternative?',
        answer:
          'Yes, if you want a desktop studio, non-expiring credit packs, and local-first privacy. DreamBees Alchemist ($29/mo) targets daily creators who outgrow Discord-only workflows.',
      },
      {
        question: 'Can I use DreamBees for free like Midjourney trials?',
        answer:
          'DreamBees Dreamer tier is free with 10 daily Zaps, 20 daily Anima runs, and public gallery access — no credit card required.',
      },
      {
        question: 'Does DreamBees work outside Discord?',
        answer:
          'Yes. DreamBees runs in the browser and as a native desktop app. No Discord account required.',
      },
    ],
    keywords: [
      'midjourney alternative',
      'midjourney alternative free',
      'best midjourney alternative 2026',
      'dreambees vs midjourney',
    ],
  },
  {
    slug: 'leonardo-ai',
    competitorName: 'Leonardo AI',
    competitorUrl: 'https://leonardo.ai',
    title: 'Leonardo AI Alternative | DreamBees — Simpler AI Art Studio',
    description:
      'Compare DreamBees vs Leonardo AI. Get a free desktop client, non-expiring Zap packs, subscription pause, and local-first generation without token-complexity.',
    h1: 'A Leonardo AI alternative built for focus, not token math',
    intro:
      'Leonardo AI excels at model variety and fine-grained control — but token budgets and web-only workflows frustrate artists who want a calm studio. DreamBees strips away the noise with a local-first desktop app and straightforward Zap pricing.',
    wins: [
      'Free desktop client with local model support — Leonardo is web-first',
      'Zap credit packs from $1.99 that never expire',
      'Subscription pause without re-signup friction',
      'Simpler UX: describe → choose style → generate → save',
      'Architect tier ($99/mo) includes API access and 99.9% uptime SLA',
      '14-day refund policy on credit purchases',
    ],
    tradeoffs: [
      'Leonardo offers more per-model fine-tuning knobs for power users',
      'Leonardo has a larger preset model library out of the box',
      'DreamBees targets creators who prefer fewer settings, not more',
    ],
    faq: [
      {
        question: 'How does DreamBees pricing compare to Leonardo AI?',
        answer:
          'Leonardo starts around $12/mo for paid tiers. DreamBees Alchemist is $29/mo but includes a free desktop app, non-expiring credit packs, and subscription pause — features Leonardo does not offer.',
      },
      {
        question: 'Can I run models locally like Leonardo?',
        answer:
          'Yes. DreamBees Lite desktop supports local Stable Diffusion and compatible checkpoints. Cloud boost is optional.',
      },
      {
        question: 'Is DreamBees better for beginners than Leonardo?',
        answer:
          'DreamBees is designed around a three-step flow (describe, choose, create) with fewer advanced knobs — ideal for beginners and daily creators.',
      },
    ],
    keywords: [
      'leonardo ai alternative',
      'leonardo ai alternative free',
      'dreambees vs leonardo',
      'leonardo ai competitor',
    ],
  },
  {
    slug: 'adobe-firefly',
    competitorName: 'Adobe Firefly',
    competitorUrl: 'https://firefly.adobe.com',
    title: 'Adobe Firefly Alternative | DreamBees — No Creative Cloud Required',
    description:
      'Need an Adobe Firefly alternative without Creative Cloud lock-in? DreamBees offers standalone AI art generation, a free desktop app, and credit packs that never expire.',
    h1: 'An Adobe Firefly alternative without the Creative Cloud tax',
    intro:
      'Adobe Firefly shines inside Photoshop and Illustrator — but standalone creators pay for an ecosystem they may not need. DreamBees is an independent AI art studio with optional cloud power and a free desktop client.',
    wins: [
      'No Creative Cloud subscription required',
      'Free desktop app for macOS, Windows, and Linux',
      'One-time credit packs (Zaps) never expire',
      'Local-first workflow — your prompts and history stay on your machine',
      'Open-source model compatibility and self-host path',
      'Public gallery on every tier',
    ],
    tradeoffs: [
      'Adobe Firefly has unmatched integration with Photoshop, Illustrator, and Express',
      'Firefly is backed by Adobe\'s commercially-safe training data claims',
      'DreamBees is better as a standalone studio, not a plugin replacement',
    ],
    faq: [
      {
        question: 'Is DreamBees a replacement for Firefly in Photoshop?',
        answer:
          'No. DreamBees is a standalone AI art studio. If you need in-app Photoshop generation, Firefly wins. If you want an independent creative workspace, DreamBees is the better fit.',
      },
      {
        question: 'Is DreamBees commercially safe for client work?',
        answer:
          'DreamBees provides generation tools; you are responsible for rights on outputs. Review our terms and use enterprise features for team governance.',
      },
      {
        question: 'How much does DreamBees cost vs Adobe Firefly?',
        answer:
          'Firefly starts around $5/mo inside Creative Cloud bundles. DreamBees has a free tier, pay-as-you-go packs from $1.99, and Alchemist at $29/mo with a desktop app included.',
      },
    ],
    keywords: [
      'adobe firefly alternative',
      'firefly alternative free',
      'dreambees vs firefly',
      'ai art without creative cloud',
    ],
  },
  {
    slug: 'stable-diffusion',
    competitorName: 'Stable Diffusion (self-hosted)',
    competitorUrl: 'https://stability.ai',
    title: 'Stable Diffusion Alternative | DreamBees — Managed + Local Hybrid',
    description:
      'Want Stable Diffusion power without managing ComfyUI pipelines? DreamBees Lite runs locally with optional cloud GPUs — the hybrid alternative to pure self-hosting.',
    h1: 'Stable Diffusion power without the setup headache',
    intro:
      'Self-hosted Stable Diffusion offers maximum control — and maximum maintenance. DreamBees Lite gives you local generation with a polished UI, while Architect and cloud boost handle heavy runs when your GPU is not enough.',
    wins: [
      'Local-first desktop app — no ComfyUI node graphs required',
      'Optional cloud GPU boost when local hardware is slow',
      'Curated model library with community showcase feeds',
      'Same account across web and desktop',
      'Credit packs and subscriptions for cloud — no server admin',
      'Free tier to experiment before committing',
    ],
    tradeoffs: [
      'Pure self-hosting offers unlimited local runs at zero marginal cost',
      'Advanced ComfyUI workflows are more flexible for pipeline hackers',
      'DreamBees trades infinite tweakability for speed-to-first-image',
    ],
    faq: [
      {
        question: 'Does DreamBees use Stable Diffusion models?',
        answer:
          'Yes. DreamBees supports SDXL, Anima, and compatible checkpoints locally and in the cloud.',
      },
      {
        question: 'Can I still self-host with DreamBees?',
        answer:
          'DreamBees Lite runs models locally on your machine. For full custom pipelines, ComfyUI remains an option — many creators use both.',
      },
      {
        question: 'Is DreamBees faster than local Stable Diffusion?',
        answer:
          'Locally, performance depends on your GPU. Cloud boost on Architect tier uses dedicated GPUs for production-speed generation.',
      },
    ],
    keywords: [
      'stable diffusion alternative',
      'easier than comfyui',
      'stable diffusion desktop app',
      'managed stable diffusion',
    ],
  },
  {
    slug: 'dall-e-3',
    competitorName: 'DALL·E 3',
    competitorUrl: 'https://openai.com/dall-e-3',
    title: 'DALL·E 3 Alternative | DreamBees — No ChatGPT Plus Required',
    description:
      'Looking for a DALL·E 3 alternative? DreamBees offers standalone AI art generation, a free desktop app, and credit packs from $1.99 — no ChatGPT subscription required.',
    h1: 'A DALL·E 3 alternative for artists outside the ChatGPT ecosystem',
    intro:
      'DALL·E 3 is powerful inside ChatGPT and OpenAI\'s API — but creators who want a dedicated art studio, local history, and transparent credit pricing often look elsewhere. DreamBees is built as a focused alternative.',
    wins: [
      'Standalone studio — no ChatGPT Plus subscription required',
      'Free desktop client with local generation and history',
      'Credit packs from $1.99 that never expire',
      'Curated model library (SDXL, Anima, niche styles)',
      'Public gallery and community discovery feed',
      'Optional cloud GPU boost on paid tiers',
    ],
    tradeoffs: [
      'DALL·E 3 excels at prompt adherence and ChatGPT conversational editing',
      'OpenAI\'s brand trust and API ecosystem are mature',
      'DreamBees does not offer conversational image editing via chat',
    ],
    faq: [
      {
        question: 'Is DreamBees cheaper than DALL·E 3?',
        answer:
          'ChatGPT Plus ($20/mo) includes DALL·E access. DreamBees has a free tier and pay-as-you-go packs from $1.99, plus a desktop app — better value if you want a dedicated art tool.',
      },
      {
        question: 'Can DreamBees match DALL·E 3 image quality?',
        answer:
          'Quality depends on model and prompt. DreamBees offers SDXL-class models and niche style checkpoints competitive with general-purpose generators.',
      },
      {
        question: 'Does DreamBees require an OpenAI account?',
        answer: 'No. DreamBees uses its own infrastructure and model library. Sign up with email or Google.',
      },
    ],
    keywords: [
      'dall e 3 alternative',
      'dalle alternative free',
      'chatgpt image generator alternative',
      'openai image alternative',
    ],
  },
  {
    slug: 'comfyui',
    competitorName: 'ComfyUI',
    competitorUrl: 'https://github.com/comfyanonymous/ComfyUI',
    title: 'ComfyUI Alternative | DreamBees — AI Art Without Node Graphs',
    description:
      'Want ComfyUI-level model power without node graph complexity? DreamBees Lite offers local generation with a polished UI and optional cloud GPUs.',
    h1: 'ComfyUI power without the node graph learning curve',
    intro:
      'ComfyUI is the gold standard for pipeline hackers — but most artists want to generate art, not debug node graphs. DreamBees Lite delivers local Stable Diffusion with a studio UI, while power users can still run ComfyUI alongside.',
    wins: [
      'Polished UI — no node graphs or workflow JSON',
      'Local generation with history on your machine',
      'Curated models without manual checkpoint hunting',
      'Optional cloud boost when local GPU is slow',
      'Same account on web and desktop',
      'Free tier to start; credits from $1.99',
    ],
    tradeoffs: [
      'ComfyUI offers unlimited customization via custom nodes and pipelines',
      'Advanced inpainting/controlnet workflows are more flexible in ComfyUI',
      'DreamBees trades infinite tweakability for faster time-to-first-image',
    ],
    faq: [
      {
        question: 'Can I use ComfyUI and DreamBees together?',
        answer:
          'Yes. Many creators use DreamBees for daily generation and ComfyUI for experimental pipelines. They complement each other.',
      },
      {
        question: 'Is DreamBees easier than ComfyUI?',
        answer:
          'Yes. DreamBees uses a describe → choose style → generate flow. ComfyUI requires building node graphs and managing dependencies.',
      },
      {
        question: 'Does DreamBees support the same models as ComfyUI?',
        answer:
          'DreamBees supports popular SDXL and compatible checkpoints. ComfyUI supports any custom node or model you install manually.',
      },
    ],
    keywords: [
      'comfyui alternative',
      'easier than comfyui',
      'comfyui for beginners',
      'stable diffusion ui alternative',
    ],
  },
  {
    slug: 'ideogram',
    competitorName: 'Ideogram',
    competitorUrl: 'https://ideogram.ai',
    title: 'Ideogram Alternative (2026) | DreamBees — Text-in-Image + Desktop Studio',
    description:
      'Looking for an Ideogram alternative? DreamBees offers reliable text-in-image generation, a free desktop app, local history, and credit packs that never expire.',
    h1: 'An Ideogram alternative with a full studio — not just text posters',
    intro:
      'Ideogram made a name for typography-heavy AI images — but many creators need a broader studio: local desktop history, anime and photoreal models, and credits that survive past month end. DreamBees covers text-in-image workflows plus everyday illustration.',
    wins: [
      'Free native desktop app — Ideogram is web-only',
      'Curated models beyond typography (anime, furry, photoreal, Flux)',
      'One-time credit packs never expire',
      'Local-first prompt history on DreamBees Lite',
      'Public gallery and discovery on every tier',
      'Subscription pause without losing your tier',
    ],
    tradeoffs: [
      'Ideogram specializes in poster-style typography and brand mockups',
      'Ideogram Magic Prompt can simplify short text prompts',
      'DreamBees trades single-purpose typography focus for a general-purpose studio',
    ],
    faq: [
      {
        question: 'Is DreamBees good for text in AI images?',
        answer:
          'Yes. DreamBees supports text-in-image generation across SDXL and Flux models. For poster-only workflows, Ideogram remains strong — DreamBees suits creators who also need characters, scenes, and local desktop history.',
      },
      {
        question: 'Does DreamBees have a free tier like Ideogram?',
        answer:
          'Yes. DreamBees Dreamer tier includes 10 daily Zaps and a free desktop app. Ideogram offers a limited free tier with monthly generation caps.',
      },
      {
        question: 'Can I use DreamBees for logo and brand mockups?',
        answer:
          'DreamBees handles logo concepts and mockups via photoreal and illustration models. For typography-first poster design, compare outputs on both platforms.',
      },
    ],
    keywords: [
      'ideogram alternative',
      'ideogram ai alternative',
      'text in image ai alternative',
      'ai poster generator alternative',
    ],
  },
  {
    slug: 'civitai',
    competitorName: 'Civitai',
    competitorUrl: 'https://civitai.com',
    title: 'Civitai Alternative (2026) | DreamBees — Curated Models + Studio UI',
    description:
      'Want Civitai model variety without hunting checkpoints and LoRAs? DreamBees offers curated Stable Diffusion models, a polished studio, and a free desktop app.',
    h1: 'A Civitai alternative for creators who want a studio — not a model marketplace',
    intro:
      'Civitai is the community hub for SD checkpoints — but discovery, safety filtering, and workflow setup still land on you. DreamBees bundles curated models with describe → generate UX and local desktop history.',
    wins: [
      'Curated model library — no endless checkpoint browsing',
      'Polished studio UI instead of download-then-wire-up workflows',
      'Free DreamBees Lite desktop with local prompt history',
      'Optional cloud GPUs when local hardware is slow',
      'Credit packs from $1.99 that never expire',
      'Public gallery and community feed built in',
    ],
    tradeoffs: [
      'Civitai has the largest community model catalog and early access to new checkpoints',
      'Advanced LoRA stacking and custom pipelines are more flexible on raw Civitai + ComfyUI',
      'DreamBees trades infinite catalog breadth for faster time-to-first-image',
    ],
    faq: [
      {
        question: 'Is DreamBees a Civitai alternative?',
        answer:
          'Yes, for creators who want curated models and a studio UI. Civitai remains better if you need every community checkpoint and custom LoRA pipeline.',
      },
      {
        question: 'Does DreamBees use Civitai models?',
        answer:
          'DreamBees hosts popular SDXL and compatible checkpoints curated for quality and safety — without requiring manual Civitai downloads.',
      },
      {
        question: 'Can I use DreamBees and Civitai together?',
        answer:
          'Yes. Many power users browse Civitai for experimental models and use DreamBees for daily generation with a simpler UI.',
      },
    ],
    keywords: [
      'civitai alternative',
      'civitai models alternative',
      'stable diffusion model hub alternative',
      'curated ai art models',
    ],
  },
  {
    slug: 'bing-image-creator',
    competitorName: 'Bing Image Creator',
    competitorUrl: 'https://www.bing.com/images/create',
    title: 'Bing Image Creator Alternative (2026) | DreamBees — Desktop Studio + Credits',
    description:
      'Looking for a Bing Image Creator (Microsoft Designer) alternative? DreamBees offers a free desktop app, curated models, non-expiring credits, and local-first history.',
    h1: 'A Bing Image Creator alternative with a full creative studio',
    intro:
      'Bing Image Creator (Microsoft Designer) is free and convenient inside Microsoft accounts — but credits reset, there is no desktop client, and advanced workflows live behind DALL·E integration. DreamBees gives creators a dedicated studio with local history.',
    wins: [
      'Free DreamBees Lite desktop — Bing is web-only',
      'Curated SDXL, Flux, and anime models beyond DALL·E',
      'One-time credit packs never expire',
      'Local-first prompt history on your machine',
      'Public gallery on every tier',
      'No Microsoft account required',
    ],
    tradeoffs: [
      'Bing Image Creator is free with Microsoft Rewards boosts for many users',
      'Tight integration with Microsoft 365 and Designer for Office users',
      'DreamBees trades Microsoft ecosystem lock-in for a standalone art studio',
    ],
    faq: [
      {
        question: 'Is DreamBees a good Bing Image Creator alternative?',
        answer:
          'Yes, if you want a desktop studio, models beyond DALL·E, and credits that do not reset on a Microsoft rewards schedule. Bing remains strong for quick free generations inside Microsoft accounts.',
      },
      {
        question: 'Does DreamBees require a Microsoft account?',
        answer: 'No. DreamBees uses email or Google sign-in. No Microsoft, Discord, or chat app required.',
      },
      {
        question: 'Can DreamBees match Bing Image Creator quality?',
        answer:
          'Quality depends on model and prompt. DreamBees Flux and SDXL checkpoints compete with DALL·E-class outputs for many use cases.',
      },
    ],
    keywords: [
      'bing image creator alternative',
      'microsoft designer alternative',
      'bing ai image generator alternative',
      'dall e bing alternative',
    ],
  },
  {
    slug: 'canva-ai',
    competitorName: 'Canva AI',
    competitorUrl: 'https://www.canva.com/ai-image-generator',
    title: 'Canva AI Alternative (2026) | DreamBees — Dedicated AI Art Studio + Desktop',
    description:
      'Looking for a Canva AI (Magic Media) alternative? DreamBees offers curated SDXL and Flux models, a free desktop app, non-expiring credits, and local-first prompt history beyond template design.',
    h1: 'A Canva AI alternative for serious image generation',
    intro:
      'Canva AI (Magic Media) fits designers who already live in templates, brand kits, and social layouts. Creators who want dedicated AI art — curated models, local history, and optional cloud GPUs — often outgrow Canva\'s built-in generator.',
    wins: [
      'Curated SDXL, Flux, and anime models beyond Canva Magic Media',
      'Free DreamBees Lite desktop with local prompt history',
      'One-time credit packs never expire',
      'Optional cloud GPU boost for faster iteration',
      'Public gallery on every tier',
      'Standalone studio — no Canva Pro subscription required',
    ],
    tradeoffs: [
      'Canva is an all-in-one design suite with templates, video, and brand kits',
      'Canva excels at quick social posts inside existing brand workflows',
      'DreamBees trades template convenience for deeper generative control',
    ],
    faq: [
      {
        question: 'Is DreamBees a good Canva AI alternative?',
        answer:
          'Yes, if you want dedicated AI image generation with curated models and a desktop studio. Canva remains stronger for template-based design and brand kit workflows.',
      },
      {
        question: 'Does DreamBees replace Canva for social media design?',
        answer:
          'DreamBees generates images and art assets. For full layout design with text and templates, many teams use both — DreamBees for generation and Canva for assembly.',
      },
      {
        question: 'Can DreamBees match Canva AI image quality?',
        answer:
          'Quality depends on model and prompt. DreamBees Flux and SDXL checkpoints compete with Canva Magic Media for many illustration and photoreal use cases.',
      },
    ],
    keywords: [
      'canva ai alternative',
      'canva magic media alternative',
      'canva ai image generator alternative',
      'dreambees vs canva ai',
    ],
  },
  {
    slug: 'playground-ai',
    competitorName: 'Playground AI',
    competitorUrl: 'https://playground.com',
    title: 'Playground AI Alternative (2026) | DreamBees — Desktop Studio + Non-Expiring Credits',
    description:
      'Looking for a Playground AI alternative? DreamBees offers a free desktop app, curated SDXL and Flux models, local prompt history, and credit packs that never expire.',
    h1: 'A Playground AI alternative with local-first creative control',
    intro:
      'Playground AI is popular for quick web generations and community filters — but credits reset, there is no native desktop client, and advanced workflows stay web-bound. DreamBees gives creators a studio with local history and optional cloud GPUs.',
    wins: [
      'Free DreamBees Lite desktop — Playground is web-only',
      'Curated SDXL, Flux, and anime models with simple presets',
      'One-time credit packs never expire',
      'Local-first prompt history on your machine',
      'Public gallery on every tier',
      'Optional cloud GPU boost when you need speed',
    ],
    tradeoffs: [
      'Playground AI has a large community filter library and social features',
      'Playground free tier includes daily generations for casual users',
      'DreamBees trades social discovery for a private studio workflow',
    ],
    faq: [
      {
        question: 'Is DreamBees a good Playground AI alternative?',
        answer:
          'Yes, if you want a desktop studio, non-expiring credit packs, and local prompt history. Playground remains strong for quick web generations and community-shared filters.',
      },
      {
        question: 'Does DreamBees have filters like Playground AI?',
        answer:
          'DreamBees uses curated model and style presets instead of community filter boards. You get consistent quality without browsing endless filter packs.',
      },
      {
        question: 'Can I use DreamBees for free like Playground?',
        answer:
          'Yes. DreamBees Dreamer tier includes 10 daily Zaps, 20 Anima runs, and a free desktop app — no credit card required.',
      },
    ],
    keywords: [
      'playground ai alternative',
      'playground ai image generator alternative',
      'playground.com alternative',
      'dreambees vs playground ai',
    ],
  },
  {
    slug: 'nightcafe',
    competitorName: 'NightCafe',
    competitorUrl: 'https://creator.nightcafe.studio',
    title: 'NightCafe Alternative (2026) | DreamBees — Desktop Studio + Non-Expiring Credits',
    description:
      'Looking for a NightCafe alternative? DreamBees offers a free desktop app, curated SDXL and Flux models, local prompt history, and credit packs that never expire.',
    h1: 'A NightCafe alternative with a private creative studio',
    intro:
      'NightCafe is known for style presets, community galleries, and daily credit allotments — but there is no desktop client, credits expire on many plans, and advanced workflows stay web-bound. DreamBees gives creators local history and optional cloud GPUs.',
    wins: [
      'Free DreamBees Lite desktop — NightCafe is web-only',
      'Curated SDXL, Flux, and anime models beyond NightCafe style presets',
      'One-time credit packs never expire',
      'Local-first prompt history on your machine',
      'Public gallery on every tier',
      'No daily credit anxiety — Dreamer tier includes consistent daily Zaps',
    ],
    tradeoffs: [
      'NightCafe has a large community gallery and social discovery features',
      'NightCafe style presets are beginner-friendly for quick aesthetic picks',
      'DreamBees trades social feed discovery for a private studio workflow',
    ],
    faq: [
      {
        question: 'Is DreamBees a good NightCafe alternative?',
        answer:
          'Yes, if you want a desktop studio, non-expiring credit packs, and local prompt history. NightCafe remains strong for community galleries and quick style-preset generations.',
      },
      {
        question: 'Does DreamBees have style presets like NightCafe?',
        answer:
          'DreamBees uses curated model and style presets tuned for consistent quality — similar ease without browsing community algorithm feeds.',
      },
      {
        question: 'Can I use DreamBees for free like NightCafe?',
        answer:
          'Yes. DreamBees Dreamer tier includes 10 daily Zaps, 20 Anima runs, and a free desktop app — no credit card required.',
      },
    ],
    keywords: [
      'nightcafe alternative',
      'nightcafe ai alternative',
      'nightcafe studio alternative',
      'dreambees vs nightcafe',
    ],
  },
  {
    slug: 'starryai',
    competitorName: 'StarryAI',
    competitorUrl: 'https://starryai.com',
    title: 'StarryAI Alternative (2026) | DreamBees — Desktop Studio + Curated Models',
    description:
      'Looking for a StarryAI alternative? DreamBees offers a free desktop app, curated SDXL and Flux models, local prompt history, and credit packs that never expire.',
    h1: 'A StarryAI alternative with deeper creative control',
    intro:
      'StarryAI is popular on mobile and web for quick style-based generations — but credits are plan-bound, there is no desktop studio, and advanced model choice is limited. DreamBees gives creators curated checkpoints and local-first workflows.',
    wins: [
      'Free DreamBees Lite desktop — StarryAI is mobile/web-first',
      'Curated SDXL, Flux, and anime models beyond StarryAI style packs',
      'One-time credit packs never expire',
      'Local-first prompt history on your machine',
      'Public gallery on every tier',
      'Web + desktop with the same account',
    ],
    tradeoffs: [
      'StarryAI has strong mobile apps and simple style-first UX',
      'StarryAI community features suit casual social sharing',
      'DreamBees targets creators who outgrow mobile-only workflows',
    ],
    faq: [
      {
        question: 'Is DreamBees a good StarryAI alternative?',
        answer:
          'Yes, if you want a desktop studio, curated models beyond style packs, and non-expiring credit packs. StarryAI remains convenient for quick mobile generations.',
      },
      {
        question: 'Does DreamBees work on mobile like StarryAI?',
        answer:
          'DreamBees runs in the browser on mobile and as a native desktop app on macOS, Windows, and Linux. Most power users prefer desktop for iteration and local history.',
      },
      {
        question: 'Can I use DreamBees for free like StarryAI?',
        answer:
          'Yes. DreamBees Dreamer tier includes 10 daily Zaps, 20 Anima runs, and a free desktop app — no credit card required.',
      },
    ],
    keywords: [
      'starryai alternative',
      'starry ai alternative',
      'starryai image generator alternative',
      'dreambees vs starryai',
    ],
  },
  {
    slug: 'getimg-ai',
    competitorName: 'GetImg.ai',
    competitorUrl: 'https://getimg.ai',
    title: 'GetImg.ai Alternative (2026) | DreamBees — Desktop Studio + Non-Expiring Credits',
    description:
      'Looking for a GetImg.ai alternative? DreamBees offers a free desktop app, curated SDXL and Flux models, local prompt history, and credit packs that never expire beyond API-only workflows.',
    h1: 'A GetImg.ai alternative with a full creative studio',
    intro:
      'GetImg.ai targets developers and power users with API access and web tools — but there is no native desktop client, and credit-based plans suit batch API calls more than daily creative iteration. DreamBees gives artists a studio with local history.',
    wins: [
      'Free DreamBees Lite desktop — GetImg is web/API-first',
      'Curated SDXL, Flux, and anime models in a polished UI',
      'One-time credit packs never expire',
      'Local-first prompt history on your machine',
      'Optional Architect API tier with 99.9% SLA',
      'Public gallery on every tier',
    ],
    tradeoffs: [
      'GetImg.ai excels at API integrations and bulk image pipelines',
      'GetImg offers many single-purpose AI tools in one platform',
      'DreamBees trades API-first flexibility for a creator-focused studio',
    ],
    faq: [
      {
        question: 'Is DreamBees a good GetImg.ai alternative?',
        answer:
          'Yes, if you want a desktop studio and curated models for daily creative work. GetImg remains strong for API-driven apps and developer integrations — see our API use case for DreamBees Architect.',
      },
      {
        question: 'Does DreamBees have an API like GetImg?',
        answer:
          'Yes. DreamBees Architect ($99/mo) includes production REST API access with a 99.9% uptime SLA. See our AI image generation API use case.',
      },
      {
        question: 'Can I use DreamBees for free like GetImg trials?',
        answer:
          'DreamBees Dreamer tier is free with 10 daily Zaps, 20 Anima runs, and a free desktop app — no credit card required.',
      },
    ],
    keywords: [
      'getimg ai alternative',
      'getimg.ai alternative',
      'getimg alternative',
      'dreambees vs getimg',
    ],
  },
  {
    slug: 'novelai',
    competitorName: 'NovelAI',
    competitorUrl: 'https://novelai.net',
    title: 'NovelAI Alternative (2026) | DreamBees — Anime Models + Desktop Studio',
    description:
      'Looking for a NovelAI alternative? DreamBees offers curated anime SDXL models, a free desktop app, local prompt history, and credit packs that never expire.',
    h1: 'A NovelAI alternative with a full anime creative studio',
    intro:
      'NovelAI is beloved for anime illustration and storytelling workflows — but it is subscription-bound, web-only, and focused on a single ecosystem. DreamBees gives anime creators curated checkpoints, a free desktop studio, and optional cloud GPUs.',
    wins: [
      'Free DreamBees Lite desktop — NovelAI is web-only',
      'Curated anime models including Anima and character-focused checkpoints',
      'One-time credit packs never expire',
      'Local-first prompt history on your machine',
      'Public gallery on every tier',
      'Broader model library beyond anime — Flux, photoreal, furry',
    ],
    tradeoffs: [
      'NovelAI has deep anime-specific tooling and a dedicated community',
      'NovelAI excels at serialized storytelling and img2img anime pipelines',
      'DreamBees trades NovelAI niche depth for a general-purpose studio',
    ],
    faq: [
      {
        question: 'Is DreamBees a good NovelAI alternative for anime art?',
        answer:
          'Yes, if you want curated anime models, a desktop studio, and non-expiring credits. NovelAI remains strong for dedicated anime storytelling workflows and its existing community.',
      },
      {
        question: 'Does DreamBees have anime-specific models?',
        answer:
          'Yes. DreamBees curates anime and illustration checkpoints like Anima, plus character-focused models. See our anime AI art use case and best anime generator guide.',
      },
      {
        question: 'Can I use DreamBees for free like NovelAI trials?',
        answer:
          'DreamBees Dreamer tier is free with 10 daily Zaps, 20 Anima runs, and a free desktop app — no credit card required.',
      },
    ],
    keywords: [
      'novelai alternative',
      'novel ai alternative',
      'novelai image generator alternative',
      'dreambees vs novelai',
    ],
  },
  {
    slug: 'fotor',
    competitorName: 'Fotor',
    competitorUrl: 'https://www.fotor.com',
    title: 'Fotor Alternative (2026) | DreamBees — AI Art Studio Beyond Photo Editing',
    description:
      'Looking for a Fotor alternative? DreamBees offers curated SDXL and Flux models, a free desktop app, local prompt history, and credit packs that never expire — beyond browser-based photo editors.',
    h1: 'A Fotor alternative built for AI art creation, not just photo touch-ups',
    intro:
      'Fotor bundles photo editing, collages, and AI image generation in a browser-first toolkit — but it is not a dedicated creative studio for iterative AI art. DreamBees gives artists curated models, a free desktop app, and local prompt history for serious generation workflows.',
    wins: [
      'Free DreamBees Lite desktop — Fotor is web-first',
      'Curated SDXL, Flux, and anime models tuned for art generation',
      'One-time credit packs never expire',
      'Local-first prompt history on your machine',
      'Public gallery on every tier',
      'Optional Architect API tier with 99.9% SLA',
    ],
    tradeoffs: [
      'Fotor excels at quick photo edits, collages, and social templates',
      'Fotor bundles many design utilities in one browser app',
      'DreamBees trades all-in-one photo editing for focused AI art generation',
    ],
    faq: [
      {
        question: 'Is DreamBees a good Fotor alternative for AI art?',
        answer:
          'Yes, if you want curated generation models and a desktop studio for daily creative work. Fotor remains strong for quick photo edits and template-based design — see our product photography use case for DreamBees workflows.',
      },
      {
        question: 'Does DreamBees replace Fotor photo editing tools?',
        answer:
          'DreamBees focuses on AI image generation, not traditional photo retouching. Many creators use DreamBees for generation and keep a photo editor for final touch-ups.',
      },
      {
        question: 'Can I use DreamBees for free like Fotor trials?',
        answer:
          'DreamBees Dreamer tier is free with 10 daily Zaps, 20 Anima runs, and a free desktop app — no credit card required.',
      },
    ],
    keywords: [
      'fotor alternative',
      'fotor ai alternative',
      'fotor ai image generator alternative',
      'dreambees vs fotor',
    ],
  },
  {
    slug: 'deepai',
    competitorName: 'DeepAI',
    competitorUrl: 'https://deepai.org',
    title: 'DeepAI Alternative (2026) | DreamBees — Desktop Studio + Curated Models',
    description:
      'Looking for a DeepAI alternative? DreamBees offers curated Flux and SDXL models, a free desktop app, local prompt history, and credit packs that never expire — beyond simple web generators.',
    h1: 'A DeepAI alternative with a full creative studio',
    intro:
      'DeepAI is popular for quick free web generations and API access — but it lacks a native desktop client, curated model library, and iterative creative workflow. DreamBees gives artists a studio with local history and optional cloud GPUs.',
    wins: [
      'Free DreamBees Lite desktop — DeepAI is web/API-first',
      'Curated SDXL, Flux, and anime models in a polished UI',
      'One-time credit packs never expire',
      'Local-first prompt history on your machine',
      'Public gallery on every tier',
      'Optional Architect API tier with 99.9% SLA',
    ],
    tradeoffs: [
      'DeepAI excels at fast free experiments and simple API calls',
      'DeepAI offers many single-purpose AI tools in one platform',
      'DreamBees trades API-first simplicity for a creator-focused studio',
    ],
    faq: [
      {
        question: 'Is DreamBees a good DeepAI alternative?',
        answer:
          'Yes, if you want curated models, a desktop studio, and non-expiring credits for daily creative work. DeepAI remains strong for quick free web tests and developer API integrations.',
      },
      {
        question: 'Does DreamBees have an API like DeepAI?',
        answer:
          'Yes. DreamBees Architect ($99/mo) includes production REST API access with a 99.9% uptime SLA. See our AI image generation API use case.',
      },
      {
        question: 'Can I use DreamBees for free like DeepAI?',
        answer:
          'DreamBees Dreamer tier is free with 10 daily Zaps, 20 Anima runs, and a free desktop app — no credit card required.',
      },
    ],
    keywords: [
      'deepai alternative',
      'deep ai alternative',
      'deepai image generator alternative',
      'dreambees vs deepai',
    ],
  },
];

export const ALTERNATIVE_SLUGS = ALTERNATIVE_PAGES.map((p) => p.slug);

export function getAlternativePage(slug: string): AlternativePage | undefined {
  return ALTERNATIVE_PAGES.find((p) => p.slug === slug);
}

export function alternativeSeoConfig(page: AlternativePage): PageSeoConfig {
  const path = `/alternatives/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    path,
    image: '/assets/zap_market_preview.png',
    keywords: page.keywords,
    articlePublishedTime: '2026-01-01T00:00:00.000Z',
    articleModifiedTime: `${ARTICLE_DATE_MODIFIED}T00:00:00.000Z`,
    structuredData: [
      webPageSchema(path, page.title, page.description, '/assets/zap_market_preview.png', ARTICLE_DATE_MODIFIED, { speakable: true }),
      breadcrumb(page.slug, page.competitorName),
      faqSchema(page.faq),
      articleSchema({
        headline: page.h1,
        description: page.description,
        path,
        dateModified: ARTICLE_DATE_MODIFIED,
        about: { '@type': 'SoftwareApplication', name: 'DreamBees', applicationCategory: 'DesignApplication' },
      }),
    ],
  };
}

export const ALTERNATIVES_HUB_SEO: PageSeoConfig = {
  title: 'AI Art Generator Alternatives (2026) | Compare DreamBees',
  description:
    'Explore DreamBees as an alternative to Midjourney, Leonardo AI, Adobe Firefly, Canva AI, Playground AI, NightCafe, StarryAI, GetImg.ai, NovelAI, Fotor, DeepAI, Bing Image Creator, and self-hosted Stable Diffusion. Honest comparisons with features, pricing, and FAQs.',
  path: '/alternatives',
  image: '/assets/zap_market_preview.png',
  keywords: [
    'ai art generator alternatives',
    'midjourney alternative',
    'leonardo ai alternative',
    'best ai image generator 2026',
  ],
  structuredData: [
    webPageSchema(
      '/alternatives',
      'AI Art Generator Alternatives (2026) | Compare DreamBees',
      'Explore DreamBees as an alternative to Midjourney, Leonardo AI, Adobe Firefly, Canva AI, Playground AI, and more. Honest comparisons with features, pricing, and FAQs.',
      '/assets/zap_market_preview.png',
      ARTICLE_DATE_MODIFIED,
      { speakable: true },
    ),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Alternatives', item: `${SITE_URL}/alternatives` },
      ],
    },
    faqSchema([...ALTERNATIVES_HUB_FAQ]),
    collectionPageSchema(
      '/alternatives',
      'AI Art Generator Alternatives',
      'Competitive comparison guides for AI image generation tools.',
      ALTERNATIVE_PAGES.map((p) => ({
        name: `${p.competitorName} Alternative`,
        url: `${SITE_URL}/alternatives/${p.slug}`,
      })),
    ),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'AI Art Generator Alternatives',
      itemListElement: ALTERNATIVE_PAGES.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${p.competitorName} Alternative`,
        url: `${SITE_URL}/alternatives/${p.slug}`,
      })),
    },
  ],
};

export function alternativeMetadata(slug: string) {
  const page = getAlternativePage(slug);
  if (!page) return null;
  return pageMetadata(alternativeSeoConfig(page));
}

export function alternativesHubMetadata() {
  return pageMetadata(ALTERNATIVES_HUB_SEO);
}
