'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PlayCircle, Loader2, Sparkles, Check, ChevronLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';

export default function ReactivatePage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleReactivate = async () => {
        setLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'reactivateSubscription' });
            if (res.data?.success) {
                toast.success('Welcome back! Your subscription is active.');
                router.push('/account/subscription');
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to reactivate');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Link href="/account/subscription" className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white font-bold uppercase tracking-widest mb-6">
                <ChevronLeft size={12} /> Back
            </Link>
            <div className="p-8 rounded-[32px] border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-xl text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                    <Sparkles size={28} />
                </div>
                <h1 className="text-2xl font-black mb-2">Welcome back!</h1>
                <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                    We saved your tier, your data, and your Zaps balance. Pick up where you left off with one click.
                </p>
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 space-y-1 mb-6 text-left">
                    <div className="flex items-center gap-2"><Check size={12} /> Your previous tier benefits are restored</div>
                    <div className="flex items-center gap-2"><Check size={12} /> All credit-pack Zaps are intact (they never expired)</div>
                    <div className="flex items-center gap-2"><Check size={12} /> Skip the onboarding & resume immediately</div>
                </div>
                <button
                    onClick={handleReactivate}
                    disabled={loading}
                    className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase tracking-widest text-xs inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                    {loading ? <Loader2 size={14} className="animate-spin" /> : <><PlayCircle size={14} /> Reactivate my subscription</>}
                </button>
                <p className="text-zinc-500 text-[10px] mt-3">
                    Want a different plan? <Link href="/pricing/plans" className="text-amber-400 hover:underline">View plans</Link>.
                </p>
            </div>
        </div>
    );
}
