import Link from 'next/link';
import { INDEXABLE_MARKETING_ROUTES, SITE_URL } from '@/lib/seo';

const LABELS: Record<string, string> = {
  '/': 'Home',
  '/downloads': 'Download DreamBees Lite',
  '/pricing': 'Pricing',
  '/pricing/plans': 'Subscription Plans',
  '/pricing/credits': 'Credit Packs',
  '/pricing/compare': 'Compare AI Art Generators',
  '/pricing/enterprise': 'Enterprise',
  '/pricing/calculator': 'Cost Calculator',
  '/alternatives': 'AI Art Alternatives',
  '/alternatives/midjourney': 'Midjourney Alternative',
  '/alternatives/leonardo-ai': 'Leonardo AI Alternative',
  '/alternatives/adobe-firefly': 'Adobe Firefly Alternative',
  '/alternatives/stable-diffusion': 'Stable Diffusion Alternative',
  '/alternatives/dall-e-3': 'DALL·E 3 Alternative',
  '/alternatives/comfyui': 'ComfyUI Alternative',
  '/alternatives/ideogram': 'Ideogram Alternative',
  '/alternatives/civitai': 'Civitai Alternative',
  '/alternatives/bing-image-creator': 'Bing Image Creator Alternative',
  '/alternatives/canva-ai': 'Canva AI Alternative',
  '/alternatives/playground-ai': 'Playground AI Alternative',
  '/alternatives/nightcafe': 'NightCafe Alternative',
  '/alternatives/starryai': 'StarryAI Alternative',
  '/alternatives/getimg-ai': 'GetImg.ai Alternative',
  '/alternatives/novelai': 'NovelAI Alternative',
  '/alternatives/fotor': 'Fotor Alternative',
  '/alternatives/deepai': 'DeepAI Alternative',
  '/guides': 'AI Art Guides',
  '/guides/best-ai-image-generator': 'Best AI Image Generator 2026',
  '/guides/free-ai-image-generator': 'Free AI Image Generator 2026',
  '/guides/stable-diffusion-for-beginners': 'Stable Diffusion for Beginners',
  '/guides/ai-art-commercial-use': 'AI Art Commercial Use',
  '/guides/how-to-write-ai-art-prompts': 'How to Write AI Art Prompts',
  '/guides/flux-vs-sdxl': 'Flux vs SDXL Guide',
  '/guides/best-anime-ai-image-generator': 'Best Anime AI Generator',
  '/guides/best-photorealistic-ai-image-generator': 'Best Photoreal AI Generator',
  '/use-cases': 'AI Art Use Cases',
  '/use-cases/anime-ai-art': 'Anime AI Art Generator',
  '/use-cases/furry-ai-art': 'Furry AI Art Generator',
  '/use-cases/private-local-ai-art': 'Private Local AI Art',
  '/use-cases/photorealistic-ai-art': 'Photorealistic AI Art',
  '/use-cases/ai-art-without-discord': 'AI Art Without Discord',
  '/use-cases/game-concept-art': 'Game Concept Art AI',
  '/use-cases/flux-ai-art': 'Flux AI Image Generator',
  '/use-cases/api-ai-image-generation': 'AI Image Generation API',
  '/use-cases/product-photography-ai': 'AI Product Photography',
  '/use-cases/social-media-ai-art': 'AI Social Media Art',
  '/use-cases/logo-branding-ai': 'AI Logo & Branding',
  '/use-cases/book-cover-ai-art': 'AI Book Cover Art',
  '/use-cases/print-on-demand-ai-art': 'AI Print-on-Demand Art',
  '/use-cases/interior-design-ai-art': 'AI Interior Design',
};

/**
 * Server-rendered internal links for crawlers and accessibility.
 * Mirrors footer sitemap — visible to screen readers, hidden visually.
 */
export function SeoCrawlerNav() {
  return (
    <nav aria-label="Site pages" className="sr-only">
      <ul>
        {INDEXABLE_MARKETING_ROUTES.map((path) => (
          <li key={path}>
            <Link href={path}>{LABELS[path] ?? path}</Link>
          </li>
        ))}
        <li>
          <a href={`${SITE_URL}/discovery`}>Discover AI Art</a>
        </li>
        <li>
          <a href={`${SITE_URL}/sitemap.xml`}>XML Sitemap</a>
        </li>
      </ul>
    </nav>
  );
}
