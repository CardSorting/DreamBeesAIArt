'use client';

import React, { useState } from 'react';
import { Sparkles, Copy, Check, Heart, Users, Gift, Share2, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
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
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <header>
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                    Rewards & Referrals
                </h1>
                <p className="text-zinc-500 text-sm font-medium">Invite fellow creators and grow the DreamBees community together.</p>
            </header>

            {/* Hero Referral Card */}
            <section className="p-10 rounded-[48px] border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:scale-110 transition-transform duration-1000 rotate-12">
                    <Heart size={300} fill="white" />
                </div>
                
                <div className="relative z-10 max-w-2xl">
                    <div className="w-16 h-16 rounded-[24px] bg-amber-500 text-black flex items-center justify-center mb-8 shadow-2xl shadow-amber-500/20">
                        <Gift size={32} />
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
                        Give 20 Zaps, <br />
                        <span className="text-amber-500 text-4xl md:text-5xl">Get 20 Zaps.</span>
                    </h2>
                    
                    <p className="text-zinc-400 text-base leading-relaxed mb-10">
                        Share your unique invite link with friends, colleagues, or your creative network. 
                        When they join the hive, <strong>both of you instantly receive 20 bonus Zaps</strong> to power your next masterpiece.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center bg-black/40 border border-white/5 p-2 rounded-[28px] backdrop-blur-3xl shadow-2xl">
                        <div className="flex-1 px-4 py-3 font-mono text-sm text-amber-500/80 truncate select-all">
                            {link}
                        </div>
                        <button
                            onClick={handleCopy}
                            className="py-4 px-8 rounded-[22px] bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-[0.2em] inline-flex items-center justify-center gap-3 shrink-0 transition-all shadow-xl shadow-amber-500/20 active:scale-95"
                        >
                            {copied ? <><Check size={18} /> Copied</> : <><Copy size={18} /> Copy Link</>}
                        </button>
                    </div>
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Stats Section */}
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <RewardStat icon={Users} label="Total Signups" value="0" color="purple" />
                    <RewardStat icon={TrendingUp} label="Conversion Rate" value="0%" color="indigo" />
                    <RewardStat icon={Zap} label="Earned Zaps" value="0" color="amber" />
                </div>

                {/* Info Card */}
                <div className="p-8 rounded-[40px] border border-white/5 bg-white/[0.02] backdrop-blur-3xl">
                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-500 mb-6 flex items-center gap-2">
                        <Share2 size={14} /> Quick Share
                    </h3>
                    <div className="space-y-4">
                        <button onClick={handleCopy} className="w-full p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold flex items-center justify-between group transition-all">
                            <span>Share on Twitter</span>
                            <ChevronRight size={16} className="text-zinc-600 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button onClick={handleCopy} className="w-full p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold flex items-center justify-between group transition-all">
                            <span>Share on Discord</span>
                            <ChevronRight size={16} className="text-zinc-600 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button onClick={handleCopy} className="w-full p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold flex items-center justify-between group transition-all">
                            <span>Email Invitation</span>
                            <ChevronRight size={16} className="text-zinc-600 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                    <div className="mt-8 pt-8 border-t border-white/5">
                        <p className="text-[10px] text-zinc-600 leading-relaxed italic text-center">
                            Referral credits are subject to fair-use monitoring. Bonus Zaps are applied instantly upon successful email verification of the referred account.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function RewardStat({ icon: Icon, label, value, color }: { icon: any, label: string, value: string, color: string }) {
    const colors: any = {
        amber: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
        purple: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
        indigo: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    };

    return (
        <div className="p-8 rounded-[40px] border border-white/5 bg-white/[0.03] group hover:bg-white/[0.06] transition-all">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform ${colors[color]}`}>
                <Icon size={24} />
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-1">{label}</div>
            <div className="text-3xl font-black text-white tracking-tighter">{value}</div>
        </div>
    );
}

function ChevronRight({ size, className }: { size: number, className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="m9 18 6-6-6-6" />
        </svg>
    );
}
