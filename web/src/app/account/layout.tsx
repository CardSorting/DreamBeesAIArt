'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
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

type NavGroup = {
    title: string;
    items: NavItem[];
};

const NAV_GROUPS: NavGroup[] = [
    {
        title: 'Workspace',
        items: [
            { href: '/account', label: 'Dashboard', icon: User },
        ]
    },
    {
        title: 'Billing & Plan',
        items: [
            { href: '/account/subscription', label: 'Plan & Usage', icon: Zap },
            { href: '/account/credits', label: 'Get More Zaps', icon: Coins },
            { href: '/account/billing', label: 'Payment History', icon: History },
        ]
    },
    {
        title: 'Growth',
        items: [
            { href: '/account/referrals', label: 'Rewards', icon: Heart },
        ]
    },
    {
        title: 'Advanced',
        items: [
            { href: '/account/api', label: 'Developer API', icon: Code, architectOnly: true },
        ]
    },
    {
        title: 'Preferences',
        items: [
            { href: '/account/settings', label: 'Account Settings', icon: Settings },
        ]
    }
];

const ALL_NAV_ITEMS = NAV_GROUPS.flatMap(g => g.items);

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

    // Inject noindex/nofollow meta tag for authenticated routes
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
                    className={`border-r border-white/5 p-4 lg:p-6 hidden lg:flex flex-col gap-6 bg-black/40 backdrop-blur-3xl transition-all duration-300 sticky top-24 h-[calc(100vh-6rem)] ${collapsed ? 'w-20 px-3' : 'w-72'
                        }`}
                >
                    <div className="flex items-center justify-between px-2 gap-2">
                        {!collapsed && (
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-black font-black shrink-0 shadow-lg shadow-amber-500/20">
                                    <Zap size={16} fill="black" />
                                </div>
                                <span className="text-sm font-black tracking-tight uppercase">Management</span>
                            </div>
                        )}
                        <button
                            onClick={toggleSidebar}
                            className="text-zinc-600 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-all cursor-pointer ml-auto"
                            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                        >
                            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                        </button>
                    </div>

                    {!collapsed && (
                        <div className="px-4 py-4 rounded-3xl bg-gradient-to-br from-white/[0.05] to-transparent border border-white/5 flex items-center gap-4 group">
                            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-2xl transition-transform group-hover:scale-105 ${tier === 'free' ? 'bg-zinc-800' : 'bg-gradient-to-br from-purple-500 to-indigo-600'}`}>
                                <Crown size={20} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-[8px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-0.5">Active Plan</div>
                                <div className="text-sm font-black truncate text-white">
                                    {tier === 'free' ? 'Dreamer (Free)' : tier === 'pro' ? 'Alchemist (Pro)' : 'Architect (Enterprise)'}
                                </div>
                            </div>
                        </div>
                    )}

                    <nav className="flex-1 flex flex-col gap-8 mt-2 overflow-y-auto pr-2 custom-scrollbar">
                        {NAV_GROUPS.map((group, gIdx) => {
                            const filteredItems = group.items.filter((item) => !item.architectOnly || tier === 'architect');
                            if (filteredItems.length === 0) return null;

                            return (
                                <div key={gIdx} className="flex flex-col gap-1.5">
                                    {!collapsed && (
                                        <div className="px-3 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-600 mb-1">
                                            {group.title}
                                        </div>
                                    )}
                                    {filteredItems.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer relative group ${isCurrent(item.href)
                                                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                                                : 'text-zinc-500 hover:text-white hover:bg-white/[0.04]'
                                                }`}
                                        >
                                            <item.icon size={18} className={`shrink-0 ${isCurrent(item.href) ? 'text-black' : 'text-zinc-600 group-hover:text-zinc-300'}`} />
                                            {!collapsed && (
                                                <div className="flex flex-col">
                                                    <span>{item.label}</span>
                                                    {item.href === '/account/credits' && <span className="text-[8px] opacity-60 -mt-0.5 font-medium">Credits</span>}
                                                    {item.href === '/account/subscription' && <span className="text-[8px] opacity-60 -mt-0.5 font-medium">Billing</span>}
                                                </div>
                                            )}
                                            {isCurrent(item.href) && !collapsed && (
                                                <motion.div
                                                    layoutId="active-nav"
                                                    className="absolute right-2 w-1.5 h-1.5 rounded-full bg-black/20"
                                                />
                                            )}
                                        </Link>
                                    ))}
                                </div>
                            );
                        })}
                    </nav>

                    <div className="mt-auto pt-4 border-t border-white/5 flex flex-col gap-2">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-600 hover:text-red-400 hover:bg-red-500/5 transition-all font-bold text-sm cursor-pointer"
                        >
                            <LogOut size={18} className="shrink-0" />
                            {!collapsed && <span>Sign out</span>}
                        </button>
                    </div>
                </aside>

                {/* Mobile horizontal nav */}
                <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#0c0c0e]/95 backdrop-blur-2xl border-t border-white/5 lg:hidden flex justify-around items-center z-40 px-2 overflow-x-auto safe-bottom">
                    {ALL_NAV_ITEMS.filter((item) => !item.architectOnly || tier === 'architect').slice(0, 5).map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex flex-col items-center justify-center gap-1 py-1 px-2 rounded-xl transition-all cursor-pointer min-w-[64px] ${isCurrent(item.href) ? 'text-amber-500' : 'text-zinc-500'
                                }`}
                        >
                            <item.icon size={18} />
                            <span className="text-[8px] font-black uppercase tracking-wider">{item.label.split(' ')[0]}</span>
                        </Link>
                    ))}
                </nav>

                {/* Main content */}
                <main className="flex-1 p-6 md:p-10 lg:p-12 pb-24 lg:pb-12 overflow-y-auto">
                    <div className="max-w-5xl mx-auto">{children}</div>
                </main>
            </div>
            <SiteFooter />
            <style jsx global>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.1);
                }
                .safe-bottom {
                    padding-bottom: env(safe-area-inset-bottom);
                }
            `}</style>
        </div>
    );
}

