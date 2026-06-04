import { db } from "../../firebaseInit.js";
import { logger } from "../../lib/utils.js";

const APP_PAGE_CACHE_MS = 60 * 60 * 1000;
const pageCache = new Map<string, { html: string; statusCode: number; expiresAt: number }>();

interface PricingPageConfig {
    title: string;
    desc: string;
    image: string;
    skeletonH1: string;
    skeletonP: string;
    structuredData?: any[];
}

const PRICING_PAGE_SEO: Record<string, PricingPageConfig> = {
    '/pricing': {
        title: 'DreamBees Pricing | AI Art Plans, Credit Packs & Enterprise',
        desc: 'Flexible pricing for every creator. Choose the Alchemist plan for daily generation power, the Architect plan for API scale, or grab one-time credit packs. Zaps never expire.',
        image: '/assets/zap_market_preview.png',
        skeletonH1: 'DreamBees Pricing — Plans, Credits & Enterprise',
        skeletonP: 'Compare plans, credit packs, and enterprise options for AI art generation on DreamBees.',
        structuredData: [
            {
                '@context': 'https://schema.org',
                '@type': 'Product',
                'name': 'DreamBees Alchemist Plan',
                'description': 'Unlimited AI image generation with dedicated high-speed GPUs.',
                'brand': { '@type': 'Brand', 'name': 'DreamBees' },
                'offers': {
                    '@type': 'Offer',
                    'price': '29.00',
                    'priceCurrency': 'USD',
                    'priceValidUntil': '2027-12-31',
                    'availability': 'https://schema.org/InStock',
                    'url': 'https://dreambeesai.com/pricing/plans'
                }
            },
            {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                'itemListElement': [
                    { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://dreambeesai.com' },
                    { '@type': 'ListItem', 'position': 2, 'name': 'Pricing', 'item': 'https://dreambeesai.com/pricing' }
                ]
            }
        ]
    },
    '/pricing/plans': {
        title: 'AI Art Subscription Plans | Alchemist & Architect Tiers | DreamBees',
        desc: 'Pick the right AI image generation plan. Alchemist ($29/mo) for daily creators, Architect ($99/mo) for production scale and API access. Annual billing saves 20%.',
        image: '/assets/zap_market_preview.png',
        skeletonH1: 'DreamBees Plans — Alchemist & Architect',
        skeletonP: 'Subscription plans for AI image generation. Compare features and pricing across all tiers.',
        structuredData: [
            {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                'mainEntity': [
                    {
                        '@type': 'Question',
                        'name': 'What is included in the Alchemist plan?',
                        'acceptedAnswer': {
                            '@type': 'Answer',
                            'text': 'The Alchemist plan ($29/month or $23/month billed annually) includes 500 monthly Zaps, 100 daily free Fast/Standard runs, 100 daily free Anima runs, and a 25% discount on Premium/Ultra runs.'
                        }
                    },
                    {
                        '@type': 'Question',
                        'name': 'What does the Architect plan offer?',
                        'acceptedAnswer': {
                            '@type': 'Answer',
                            'text': 'The Architect plan ($99/month or $79/month billed annually) includes 2,500 monthly Zaps, 300 daily free Fast/Standard runs, 500 daily free Anima runs, a 60% developer discount, and full API access with a 99.9% uptime SLA.'
                        }
                    },
                    {
                        '@type': 'Question',
                        'name': 'Can I cancel anytime?',
                        'acceptedAnswer': {
                            '@type': 'Answer',
                            'text': 'Yes. You can cancel, pause, or downgrade your subscription at any time from your account settings. Unused monthly Zaps expire at the end of your billing cycle.'
                        }
                    }
                ]
            }
        ]
    },
    '/pricing/credits': {
        title: 'Buy AI Generation Credits | Zap Packs from $1.99 | DreamBees',
        desc: 'One-time credit packs starting at $1.99. 15 to 2,500 Zaps for AI image generation. Zaps never expire and carry over month to month. Best value with bulk packs.',
        image: '/assets/zap_launchpad_preview.png',
        skeletonH1: 'Buy Zaps — Credit Packs for AI Generation',
        skeletonP: 'Top up your creative power with one-time credit packs. Choose from 7 tiers to fit any workflow.',
        structuredData: [
            {
                '@context': 'https://schema.org',
                '@type': 'Product',
                'name': 'DreamBees Credit Packs',
                'description': 'One-time credit packs for AI image generation. Zaps never expire.',
                'brand': { '@type': 'Brand', 'name': 'DreamBees' },
                'offers': [
                    { '@type': 'Offer', 'name': 'Taste Test', 'price': '1.99', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
                    { '@type': 'Offer', 'name': 'Starter Pack', 'price': '4.99', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
                    { '@type': 'Offer', 'name': 'Pro Booster', 'price': '9.99', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
                    { '@type': 'Offer', 'name': 'Studio Vault', 'price': '19.99', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
                    { '@type': 'Offer', 'name': 'Infinite Source', 'price': '49.99', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
                    { '@type': 'Offer', 'name': 'Mystic Bulk', 'price': '99.99', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' }
                ]
            }
        ]
    },
    '/pricing/compare': {
        title: 'AI Art Generator Comparison | DreamBees vs Midjourney vs Leonardo',
        desc: 'Side-by-side feature and pricing comparison of DreamBees, Midjourney, Leonardo AI, and Adobe Firefly for AI image generation. Honest, no-fluff comparison.',
        image: '/assets/zap_market_preview.png',
        skeletonH1: 'AI Art Generator Comparison',
        skeletonP: 'Compare DreamBees to leading AI image generators on price, features, and creator-friendly terms.'
    },
    '/pricing/enterprise': {
        title: 'DreamBees Enterprise | Dedicated GPU Clusters & Custom AI Art API',
        desc: 'Production-grade AI image generation for teams. Dedicated A100/H100 clusters, custom model fine-tuning, 99.9% uptime SLA, and priority support. Talk to our enterprise team.',
        image: '/assets/zap_market_preview.png',
        skeletonH1: 'DreamBees Enterprise Solutions',
        skeletonP: 'Dedicated GPU infrastructure, custom model hosting, and SLA-backed support for production AI art workflows.'
    },
    '/pricing/calculator': {
        title: 'AI Generation Cost Calculator | Estimate Your Monthly Spend | DreamBees',
        desc: 'Calculate your monthly AI image generation costs. Compare pay-as-you-go, Alchemist subscription, and Architect plan pricing to find your best value.',
        image: '/assets/zap_market_preview.png',
        skeletonH1: 'AI Generation Cost Calculator',
        skeletonP: 'Estimate monthly AI art generation costs across all DreamBees plans.'
    }
};

export const handleApp = async (req: any, res: any) => {
    const path: string = req.path;
    const cached = pageCache.get(path);
    if (cached && cached.expiresAt > Date.now()) {
        res.set('Cache-Control', 'public, max-age=3600, s-maxage=3600');
        res.status(cached.statusCode).send(cached.html);
        return;
    }

    const baseUrl = 'https://dreambeesai.com';
    let title = "DreamBees Lite | Unlimited Desktop AI Art Generation";
    let desc = "Experience the power of Stable Diffusion on your desktop. Unlimited generations, blazing fast speeds, and complete creative control. Download DreamBees Lite for macOS and Windows today.";
    let image = `${baseUrl}/assets/hero_background_bee_1777509577091.png`;
    const structuredData: any[] = [];
    let statusCode = 200;
    const canonicalUrl = `${baseUrl}${path}`;

    // Skeleton Content
    let skeletonH1 = "DreamBees Lite: Professional Desktop AI Art";
    let skeletonP = "Unlimited AI image generation for artists and creators. Download the native app for macOS and Windows.";

    try {
        // 1. DISCOVERY / IMAGES
        if (path.startsWith('/discovery/')) {
            const rawId = path.split('/').pop();
            const id = (rawId && rawId.includes('-')) ? rawId.split('-').pop() : rawId;

            if (id && id !== 'discovery') {
                let docSnap = await db.collection('model_showcase_images').doc(id).get();
                if (!docSnap.exists) {
                    docSnap = await db.collection('generations').doc(id).get();
                }

                if (docSnap.exists) {
                    const data = docSnap.data() as any;
                    const prompt = data.prompt || "AI Artwork";
                    title = `${prompt.slice(0, 60)}... | DreamBeesAI`;
                    desc = `Full details and prompt for this AI generation: "${prompt.slice(0, 150)}"`;
                    image = data.thumbnailUrl || data.url || data.imageUrl || image;
                    skeletonH1 = prompt;
                    skeletonP = `A beautiful AI generation created with DreamBeesAI. Model used: ${data.modelId || 'Stable Diffusion'}.`;

                    structuredData.push({
                        "@context": "https://schema.org",
                        "@type": "VisualArtwork",
                        "name": prompt.slice(0, 100),
                        "image": image,
                        "creator": { "@type": "Person", "name": data.userDisplayName || "AI Creator" }
                    });

                    structuredData.push({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
                            { "@type": "ListItem", "position": 2, "name": "Discovery", "item": `${baseUrl}/discovery` },
                            { "@type": "ListItem", "position": 3, "name": prompt.slice(0, 20), "item": canonicalUrl }
                        ]
                    });
                } else {
                    statusCode = 404;
                }
            } else {
                title = "Discover AI Generated Art | DreamBeesAI";
                desc = "Explore the best AI art generated by the DreamBees community. Photorealistic, anime, and 3D concept art.";
            }
        }
        // 2. BLOG
        else if (path.startsWith('/blog/')) {
            const id = path.split('/').pop();
            if (id === 'prompt-director-drift-evaluation') {
                title = "Prompt Director Drift Evaluation | DreamBeesAI";
                desc = "Evaluating the impact of prompt director models on image variance and quality.";
                skeletonH1 = "Blog: Prompt Director Drift Evaluation";
            } else if (id === 'elon-musk-docket-case') {
                title = "OpenAI vs Elon Musk: Analysis | DreamBeesAI";
                desc = "Analyzing the legal and governance implications of the OpenAI vs Elon Musk docket.";
                skeletonH1 = "Blog: OpenAI vs Elon Musk";
                image = `${baseUrl}/assets/blog/openai_vs_elon_musk.png`;
            } else if (id && id !== 'blog') {
                statusCode = 404;
            } else {
                title = "AI Art & Technology Blog | DreamBeesAI";
                desc = "Insights into stable diffusion, cloud rendering, and the future of AI art creation.";
            }
        }
        // 3. MODELS
        else if (path.startsWith('/model/')) {
            const id = path.split('/').pop();
            if (id && id !== 'model') {
                const modelSnap = await db.collection('models').doc(id).get();
                if (modelSnap.exists) {
                    const data = modelSnap.data() as any;
                    title = `${data.name} AI Model - DreamBeesAI`;
                    desc = data.description || `Instagram-style showcase feed for the ${data.name} AI model. High-quality trained weights for niche styles.`;
                    image = data.image || image;
                    skeletonH1 = `${data.name} AI Model Showcase`;
                    skeletonP = data.description || `Exlpore what's possible with the ${data.name} model on DreamBeesAI.`;

                    structuredData.push({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
                            { "@type": "ListItem", "position": 2, "name": "Models", "item": `${baseUrl}/models` },
                            { "@type": "ListItem", "position": 3, "name": data.name, "item": canonicalUrl }
                        ]
                    });
                } else {
                    statusCode = 404;
                }
            }
        }
        // 4. PRICING SUB-PAGES
        else if (PRICING_PAGE_SEO[path]) {
            const cfg = PRICING_PAGE_SEO[path];
            title = cfg.title;
            desc = cfg.desc;
            image = cfg.image;
            skeletonH1 = cfg.skeletonH1;
            skeletonP = cfg.skeletonP;
            if (cfg.structuredData) {
                structuredData.push(...cfg.structuredData);
            }
            // Always add breadcrumb for pricing sub-pages
            const pathLabel = path.replace('/pricing/', '').replace(/^\w/, c => c.toUpperCase());
            structuredData.push({
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                'itemListElement': [
                    { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': baseUrl },
                    { '@type': 'ListItem', 'position': 2, 'name': 'Pricing', 'item': `${baseUrl}/pricing` },
                    { '@type': 'ListItem', 'position': 3, 'name': pathLabel, 'item': canonicalUrl }
                ]
            });
        }
        // 5. LANDING / SPECIAL PAGES
        else if (path === '/landing' || path === '/') {
            structuredData.push({
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                "name": "DreamBeesAI",
                "applicationCategory": "DesignApplication",
                "operatingSystem": "Web",
                "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
                "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "ratingCount": "1240" },
                "description": desc
            });
        }

        const metaTags = `
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <link rel="canonical" href="${canonicalUrl}" />
  <meta property="og:site_name" content="DreamBeesAI" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:image" content="${image.startsWith('http') ? image : baseUrl + image}" />
  <meta property="og:url" content="${baseUrl}${path}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${image.startsWith('http') ? image : baseUrl + image}" />
  ${structuredData.length > 0 ? structuredData.map(sd => `<script type="application/ld+json">${JSON.stringify(sd)}</script>`).join('\n') : ''}
`;

        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    ${metaTags}
</head>
<body style="margin:0; background: #000; color: #fff;">
    <div id="root">
        <!-- SERVER-SIDE SKELETON FOR SEO -->
        <div style="padding: 2rem; max-width: 800px; margin: 0 auto; font-family: sans-serif; display: none; visibility: hidden;">
            <h1 style="color: #fff; font-size: 2.5rem; margin-bottom: 1rem;">${skeletonH1}</h1>
            <p style="color: #ccc; font-size: 1.25rem; line-height: 1.6;">${skeletonP}</p>
        </div>
    </div>
    <div id="loading-fallback" style="display: flex; align-items: center; justify-content: center; height: 100vh; font-family: sans-serif;">
        <p style="font-size: 1.2rem; letter-spacing: 0.1em; color: rgba(255,255,255,0.7);">ORCHESTRATING IMAGINATION...</p>
    </div>
    <script type="module" src="/src/main.jsx"></script>
</body>
</html>
        `;

        pageCache.set(path, { html, statusCode, expiresAt: Date.now() + APP_PAGE_CACHE_MS });
        res.set('Cache-Control', 'public, max-age=3600, s-maxage=3600');
        res.status(statusCode).send(html);
    } catch (err: any) {
        logger.error("Error in serveApp:", err);
        res.status(500).send("Internal Server Error");
    }
};
