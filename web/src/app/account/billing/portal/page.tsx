'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ExternalLink, Loader2 } from 'lucide-react';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

export default function BillingPortalPage() {
    const router = useRouter();
    const { userData } = useAuth();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userData) return;
        if (!userData.stripeCustomerId) {
            router.replace('/pricing/plans');
            return;
        }
        (async () => {
            try {
                const fn = httpsCallable(functions, 'api');
                const res: any = await fn({ action: 'createStripePortalSession', returnUrl: window.location.origin + '/account/billing' });
                if (res.data?.url) {
                    window.location.href = res.data.url;
                } else {
                    router.replace('/account/billing');
                }
            } catch (err) {
                console.error(err);
                router.replace('/account/billing');
            } finally {
                setLoading(false);
            }
        })();
    }, [userData, router]);

    return (
        <div className="min-h-[40vh] flex flex-col items-center justify-center text-center">
            <Loader2 className="animate-spin text-purple-500 mb-4" size={40} />
            <h1 className="text-xl font-black mb-1">Opening Stripe portal…</h1>
            <p className="text-zinc-500 text-sm">If this does not open in a few seconds, <a href="/account/billing" className="text-amber-400 hover:underline">go back</a>.</p>
        </div>
    );
}
