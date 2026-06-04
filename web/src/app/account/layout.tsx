'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    User, CreditCard, History, Settings, LogOut, Zap, Crown,
    Loader2, Code, ChevronLeft, ChevronRight, Coins, Heart
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

type NavItem = {
    href: string;
    label: string;
    icon: any;
    architectOnly?: boolean;
};

const NAV: NavItem[] = [
    { href: '/account', label: 'Profile', icon: User },
    { href: '/account/subscription', label: 'Subscription', icon: CreditCard },
    { href: '/account/billing', label: 'Billing', icon: History },
    { href: '/account/credits', label: 'Credits', icon: Coins },
    { href: '/account/referrals', label: 'Refer & Earn', icon: Heart },
    { href: '/account/api', label: 'Developer API', icon: Code, architectOnly: true },
    { href: '/account/settings', label: 'Settings', icon: Settings },
];

/**
 * Authenticated /account/* layout.
 * Client component (uses useAuth, useState, useEffect).
 *
 * SEO note: the Firebase `web` cloud function injects
 * `<meta name="robots" content="noindex, nofollow">` for all
 * /account/* routes via the noindexRoutes configuration in
 * appHandler.ts, so authenticated pages are kept out of search indexes.
 */
export default function AccountLayout({ children }: { children: React.ReactNode }) {
    const { user, userData, loading, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setCollapsed(localStorage.getItem('web_account_sidebar_collapsed') === 'true');
        }
    }, []);

    // Inject noindex/nofollow meta tag for authenticated routes so search
    // engines don't index user-specific dashboards. Since /account/* pages
    // require auth, no unauthenticated crawler should ever see them, but
    // this belt-and-suspenders tag prevents any leak (e.g. shared public
    // bookmarks, accidental public profile links).
    useEffect(() => {
        if (typeof document === 'undefined') return;
        let meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('name', 'robots');
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', 'noindex, nofollow, nocache');
        return () => {
            // On unmount, restore default indexing so we don't pollute other routes
            // (though this layout only wraps /account/*, so it's a safety net).
            const m = document.querySelector('meta[name="robots"]');
            if (m) m.setAttribute('content', 'index, follow');
        };
    }, []);

    useEffect(() => {
        if (!loading && !user) {
            router.push('/auth?next=' + encodeURIComponent(pathname || '/account'));
        }
    }, [loading, user, router, pathname]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#070708] flex items-center justify-center">
                <Loader2 className="animate-spin text-purple-500" size={48} />
            </div>
        );
    }

    if (!user) {
        return null;
    }

    const tier = userData?.tier || 'free';
    const isCurrent = (href: string) => {
        if (href === '/account') return pathname === '/account';
        return pathname === href || pathname?.startsWith(href + '/');
    };

    const handleLogout = async () => {
        await logout();
        router.push('/');
    };

    const toggleSidebar = () => {
        setCollapsed((prev) => {
            const next = !prev;
            if (typeof window !== 'undefined') {
                localStorage.setItem('web_account_sidebar_collapsed', String(next));
            }
            return next;
        });
    };

    return (
        <div className="min-h-screen bg-[#070708] text-white flex flex-col font-[family-name:var(--font-outfit)]">
            <SiteHeader />
            <div className="flex-1 flex pt-24">
                {/* Sidebar (desktop) */}
                <aside
                    className={`border-r border-white/10 p-4 lg:p-6 hidden lg:flex flex-col gap-3 bg-black/30 backdrop-blur-2xl transition-all duration-300 sticky top-24 h-[calc(100vh-6rem)] ${collapsed ? 'w-20 px-3' : 'w-72'
                        }`}
                >
                    <div className="flex items-center justify-between px-2 gap-2">
                        {!collapsed && (
                            <div className="flex items-center gap-2">
                                <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center text-black font-black shrink-0">
                                    <Zap size={18} fill="black" />
                                </div>
                                <span className="text-base font-black tracking-tight">Your Account</span>
                            </div>
                        )}
                        <button
                            onClick={toggleSidebar}
                            className="text-zinc-500 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-all cursor-pointer ml-auto"
                            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                        >
                            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                        </button>
                    </div>

                    {!collapsed && (
                        <div className="px-3 py-2.5 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white ${tier === 'free' ? 'bg-zinc-700' : 'bg-purple-500'}`}>
                                <Crown size={16} />
                            </div>
                            <div>
                                <div className="text-[9px] font-black uppercase tracking-widest text-purple-400">Plan</div>
                                <div className="text-sm font-black capitalize">
                                    {tier === 'free' ? 'Dreamer' : tier === 'pro' ? 'Alchemist' : 'Architect'}
                                </div>
                            </div>
                        </div>
                    )}

                    <nav className="flex-1 flex flex-col gap-1.5 mt-2 overflow-y-auto">
                        {NAV.filter((item) => !item.architectOnly || tier === 'architect').map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer relative ${isCurrent(item.href)
                                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <item.icon size={18} className="shrink-0" />
                                {!collapsed && <span>{item.label}</span>}
                            </Link>
                        ))}
                    </nav>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 transition-all font-bold text-sm cursor-pointer"
                    >
                        <LogOut size={18} className="shrink-0" />
                        {!collapsed && <span>Sign out</span>}
                    </button>
                </aside>

                {/* Mobile horizontal nav */}
                <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#0c0c0e]/95 backdrop-blur-xl border-t border-white/10 lg:hidden flex justify-around items-center z-40 px-2 overflow-x-auto">
                    {NAV.filter((item) => !item.architectOnly || tier === 'architect').slice(0, 5).map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[64px] ${isCurrent(item.href) ? 'text-amber-500' : 'text-zinc-500'
                                }`}
                        >
                            <item.icon size={18} />
                            <span className="text-[8px] font-black uppercase tracking-wider">{item.label.split(' ')[0]}</span>
                        </Link>
                    ))}
                </nav>

                {/* Main content */}
                <main className="flex-1 p-6 md:p-10 pb-24 lg:pb-10 overflow-y-auto">
                    <div className="max-w-4xl mx-auto">{children}</div>
                </main>
            </div>
            <SiteFooter />
        </div>
    );
}
