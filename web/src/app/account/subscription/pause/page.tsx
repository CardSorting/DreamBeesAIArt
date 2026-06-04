'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Pause, Loader2, Check, ChevronLeft, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';

export default function PauseSubscriptionPage() {
    const router = useRouter();
    const [months, setMonths] = useState<1 | 2 | 3>(1);
    const [loading, setLoading] = useState(false);

    const handlePause = async () => {
        setLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'pauseSubscription', months });
            if (res.data?.success) {
                toast.success(`Paused for ${months} month${months > 1 ? 's' : ''}`);
                router.push('/account/subscription');
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to pause');
        } finally {
            setLoading(false);
        }
    };

    const resumeAt = new Date();
    resumeAt.setUTCMonth(resumeAt.getUTCMonth() + months);

    return (
        <div className="max-w-2xl mx-auto">
            <Link href="/account/subscription" className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white font-bold uppercase tracking-widest mb-6">
                <ChevronLeft size={12} /> Back
            </Link>

            <div className="p-8 rounded-[32px] border border-amber-500/30 bg-amber-500/5 backdrop-blur-xl">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 mb-4">
                    <Pause size={24} />
                </div>
                <h1 className="text-2xl font-black mb-2">Pause your subscription</h1>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    Take a break. We will keep your tier benefits, your data, and your Zaps balance intact.
                    You will not be billed during the pause. Resume any time.
                </p>

                <div className="space-y-3 mb-6">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 pl-2">Pause length</label>
                    <div className="grid grid-cols-3 gap-2">
                        {[1, 2, 3].map((m) => (
                            <button
                                key={m}
                                onClick={() => setMonths(m as 1 | 2 | 3)}
                                className={`py-3 rounded-2xl font-black text-sm transition-all ${months === m ? 'bg-amber-500 text-black' : 'bg-white/5 text-zinc-400 hover:bg-white/10'
                                    }`}
                            >
                                {m} {m === 1 ? 'month' : 'months'}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-xs space-y-1.5 mb-6">
                    <div className="flex items-center gap-2 text-zinc-300">
                        <Check size={12} className="text-emerald-400" /> No billing during the pause window
                    </div>
                    <div className="flex items-center gap-2 text-zinc-300">
                        <Check size={12} className="text-emerald-400" /> Your tier benefits & Zaps balance are frozen (not forfeited)
                    </div>
                    <div className="flex items-center gap-2 text-zinc-300">
                        <Check size={12} className="text-emerald-400" /> Resume any time from your subscription page
                    </div>
                    <div className="flex items-center gap-2 text-zinc-300">
                        <Check size={12} className="text-emerald-400" /> Resume date: <strong className="text-amber-300 inline-flex items-center gap-1"><Calendar size={10} /> {resumeAt.toLocaleDateString()}</strong>
                    </div>
                </div>

                <button
                    onClick={handlePause}
                    disabled={loading}
                    className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black uppercase tracking-widest text-xs hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                    {loading ? <Loader2 size={14} className="animate-spin" /> : <><Pause size={14} /> Pause for {months} month{months > 1 ? 's' : ''}</>}
                </button>

                <p className="text-center text-zinc-500 text-[10px] mt-3">
                    Not what you want? <Link href="/account/subscription/cancel" className="text-amber-400 hover:underline">Cancel instead</Link>
                </p>
            </div>
        </div>
    );
}
