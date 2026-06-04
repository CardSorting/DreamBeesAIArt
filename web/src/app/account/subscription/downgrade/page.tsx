'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowDownCircle, Loader2, ChevronLeft, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

const TARGETS: Record<string, { target: string; label: string; newPrice: string; savings: string }> = {
    architect: { target: 'pro', label: 'Alchemist', newPrice: '$29/mo', savings: '$70/mo' },
    pro: { target: 'free', label: 'Dreamer (Free)', newPrice: '$0/mo', savings: '$29/mo' },
};

export default function DowngradePage() {
    const { userData } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const tier = userData?.tier || 'free';
    const target = TARGETS[tier];

    const handleDowngrade = async () => {
        if (!confirm(`Downgrade to ${target?.label}? You can re-upgrade anytime.`)) return;
        setLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'downgradeSubscription' });
            if (res.data?.success) {
                toast.success('Downgrade scheduled');
                router.push('/account/subscription');
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed');
        } finally {
            setLoading(false);
        }
    };

    if (!target) {
        return (
            <div className="p-8 rounded-3xl border border-white/10 bg-white/5 text-center">
                <p className="text-zinc-400">You are already on the free tier.</p>
                <Link href="/account/subscription" className="text-amber-400 mt-3 inline-block text-xs font-black uppercase">Back</Link>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Link href="/account/subscription" className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white font-bold uppercase tracking-widest mb-6">
                <ChevronLeft size={12} /> Back
            </Link>

            <div className="p-8 rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400 mb-4">
                    <ArrowDownCircle size={24} />
                </div>
                <h1 className="text-2xl font-black mb-2">Downgrade to {target.label}</h1>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    You will keep all your data and any credit-pack Zaps. The change takes effect at the end of your current billing cycle
                    (or immediately if you are on the monthly plan).
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                        <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Current</div>
                        <div className="text-lg font-black capitalize mt-1">{tier === 'pro' ? 'Alchemist' : 'Architect'}</div>
                        <div className="text-[10px] text-zinc-400 mt-1">{tier === 'pro' ? '$29/mo' : '$99/mo'}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/25 text-center">
                        <div className="text-[10px] font-black uppercase tracking-widest text-purple-400">New plan</div>
                        <div className="text-lg font-black mt-1">{target.label}</div>
                        <div className="text-[10px] text-zinc-300 mt-1">{target.newPrice}</div>
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs space-y-1.5 mb-6">
                    <div className="flex items-center gap-2 text-emerald-200">
                        <Check size={12} /> You will save <strong>{target.savings}</strong>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-200">
                        <Check size={12} /> Re-upgrade any time from this page
                    </div>
                    <div className="flex items-center gap-2 text-emerald-200">
                        <Check size={12} /> All credit-pack Zaps are kept (they never expire)
                    </div>
                </div>

                <button
                    onClick={handleDowngrade}
                    disabled={loading}
                    className="w-full py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-black uppercase tracking-widest text-xs hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                    {loading ? <Loader2 size={14} className="animate-spin" /> : <><ArrowDownCircle size={14} /> Confirm downgrade</>}
                </button>

                <p className="text-center text-zinc-500 text-[10px] mt-3">
                    Changed your mind? <Link href="/account/subscription/cancel" className="text-amber-400 hover:underline">Cancel entirely</Link>
                </p>
            </div>
        </div>
    );
}
