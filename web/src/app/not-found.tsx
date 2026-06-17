import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Page Not Found',
  description: 'The page you requested does not exist on DreamBees.',
  path: '/404',
  noIndex: true,
});

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#070708] text-white px-6 text-center">
      <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">404</p>
      <h1 className="text-3xl font-black mb-3">Page not found</h1>
      <p className="text-zinc-400 max-w-md mb-8">
        This URL does not exist. Try the homepage, pricing, or downloads instead.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/" className="px-5 py-2.5 rounded-xl bg-amber-400 text-black font-bold text-sm">
          Home
        </Link>
        <Link href="/pricing" className="px-5 py-2.5 rounded-xl border border-white/15 text-sm font-bold">
          Pricing
        </Link>
        <Link href="/downloads" className="px-5 py-2.5 rounded-xl border border-white/15 text-sm font-bold">
          Downloads
        </Link>
      </div>
    </main>
  );
}
