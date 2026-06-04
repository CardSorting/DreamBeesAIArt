'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
    { label: 'Plan & Usage', href: '/account/subscription' },
    { label: 'Buy Credits', href: '/account/credits' },
    { label: 'History & Billing', href: '/account/billing' },
];

export function BillingSubNav() {
    const pathname = usePathname();

    return (
        <nav className="billing-tabs">
            {TABS.map((tab) => {
                const isActive = pathname === tab.href;
                return (
                    <Link
                        key={tab.href}
                        href={tab.href}
                        className={`billing-tab ${isActive ? 'active' : ''}`}
                    >
                        {tab.label}
                    </Link>
                );
            })}
        </nav>
    );
}
