import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMetadata } from '@/lib/seo';

/** Private account routes — noindex per Google best practices for authenticated areas. */
export const metadata: Metadata = pageMetadata({
  title: 'Account',
  description: 'DreamBees account settings and billing.',
  path: '/account',
  noIndex: true,
});

export default function AccountLayout({ children }: { children: ReactNode }) {
  return children;
}
