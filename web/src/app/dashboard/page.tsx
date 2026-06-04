'use client';

/**
 * /dashboard compatibility shim.
 * Reads user's last-active tab from localStorage and redirects to the
 * appropriate /account/* route. This preserves the canonical inbound URL
 * `dreambees-alchemist.web.app/dashboard` while routing users into the
 * new SEO-friendly /account/* schema.
 */
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

const TAB_TO_PATH: Record<string, string> = {
  profile: '/account',
  subscription: '/account/subscription',
  billing: '/account/billing',
  developer: '/account/api',
  settings: '/account/settings',
};

export default function DashboardShim() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const tab = localStorage.getItem('web_dashboard_active_tab') || 'profile';
      const path = TAB_TO_PATH[tab] || '/account';
      // Use replace so the shim URL does not appear in browser history
      router.replace(path);
    } catch {
      router.replace('/account');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-[#070708] flex flex-col items-center justify-center text-white">
      <Loader2 className="animate-spin text-purple-500 mb-3" size={36} />
      <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Redirecting…</p>
    </div>
  );
}
