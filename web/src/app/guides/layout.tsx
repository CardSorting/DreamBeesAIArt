import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: {
    types: {
      'application/rss+xml': `${SITE_URL}/guides/rss.xml`,
    },
  },
};

export default function GuidesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
