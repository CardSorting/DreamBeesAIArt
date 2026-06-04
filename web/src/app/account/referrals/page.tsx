'use client';

import React, { useState } from 'react';
import { Sparkles, Copy, Check, Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/contexts/AuthContext';

export default function AccountReferralsPage() {
    const { user } = useAuth();
    const [copied, setCopied] = useState(false);
    const code = user?.uid ? `DB-${user.uid.substring(0, 6).toUpperCase()}` : 'DB-GUEST';
    const link = `https://dreambees.art/register?ref=${code}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(link);
        setCopied(true);
        toast.success('Referral link copied');
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Refer & Earn Zaps</h1>
                <p className="text-zinc-400 text-sm">Grow the community. Earn bonus Zaps together.</p>
            </header>

            <section className="p-6 rounded-3xl border border-amber-500/25 bg-amber-500/5 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                        <Heart size={20} />
                    </div>
                    <div>
                        <h2 className="text-base font-black">+20 Zaps per signup</h2>
                        <p className="text-zinc-400 text-xs">For you and your friend, instantly.</p>
                    </div>
                </div>
                <p className="text-zinc-300 text-xs leading-relaxed max-w-xl mb-5">
                    Share your link. When other creators, developers, or agencies sign up using your referral,
                    <strong> both of you instantly receive 20 bonus Zaps</strong> to power premium or ultra runs.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                    <div className="flex-1 bg-black/40 border border-white/10 rounded-2xl p-3 font-mono text-xs text-amber-300 select-all flex items-center truncate">
                        {link}
                    </div>
                    <button
                        onClick={handleCopy}
                        className="py-3 px-5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest inline-flex items-center justify-center gap-2 shrink-0"
                    >
                        {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy link</>}
                    </button>
                </div>
            </section>

            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-base font-black mb-3 flex items-center gap-2"><Sparkles size={16} className="text-purple-400" /> Your stats</h3>
                <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-[10px] font-black uppercase text-zinc-500 mb-1">Code</div>
                        <div className="text-sm font-black text-amber-400">{code}</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-[10px] font-black uppercase text-zinc-500 mb-1">Signups</div>
                        <div className="text-sm font-black text-purple-400">—</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-[10px] font-black uppercase text-zinc-500 mb-1">Earned</div>
                        <div className="text-sm font-black text-emerald-400">— Zaps</div>
                    </div>
                </div>
                <p className="text-zinc-500 text-[10px] mt-3 text-center">Stats are aggregated nightly.</p>
            </section>
        </div>
    );
}
