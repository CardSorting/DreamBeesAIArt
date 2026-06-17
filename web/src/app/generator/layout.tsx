import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Generator',
  description: 'DreamBees web generator.',
  path: '/generator',
  noIndex: true,
});

export default function GeneratorLayout({ children }: { children: ReactNode }) {
  return children;
}
