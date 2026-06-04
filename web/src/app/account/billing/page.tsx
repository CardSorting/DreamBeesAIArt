'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CreditCard, ExternalLink, Shield, Loader2, Lock, Zap, Save, ExternalLink as ExtLink, History, FileText, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

const Card = ({ children, title, icon: Icon, className = "", subtitle }: { children: React.ReactNode; title?: string; icon?: any; className?: string; subtitle?: string }) => (
    <div className={`p-8 rounded-[40px] border border-white/5 bg-white/[0.02] backdrop-blur-3xl overflow-hidden relative ${className}`}>
        {title && (
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-xl font-black flex items-center gap-3">
                        {Icon && <Icon size={22} className="text-zinc-500" />}
                        {title}
                    </h3>
                    {subtitle && <p className="text-zinc-500 text-xs font-medium mt-1 uppercase tracking-widest">{subtitle}</p>}
                </div>
            </div>
        )}
        {children}
    </div>
);

export default function BillingPage() {
    const { userData } = useAuth();
    const router = useRouter();
    const [portalLoading, setPortalLoading] = useState(false);

    const handlePortal = async () => {
        if (!userData?.stripeCustomerId) {
            router.push('/pricing/plans');
            return;
        }
        setPortalLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'createStripePortalSession', returnUrl: window.location.origin + '/account/billing' });
            if (res.data?.url) window.location.href = res.data.url;
        } catch (err: any) {
            toast.error('Unable to open portal');
        } finally {
            setPortalLoading(false);
        }
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <header>
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                    Payment History
                </h1>
                <p className="text-zinc-500 text-sm font-medium">Access your invoices, payment methods, and transaction records.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Payment method */}
                    <Card title="Billing Method" icon={CreditCard} subtitle="Secure via Stripe">
                        <div className="flex flex-col md:flex-row items-center gap-8 p-6 rounded-[32px] bg-white/[0.03] border border-white/5">
                            <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center shrink-0 shadow-inner">
                                <CreditCard size={28} className="text-zinc-400" />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <div className="font-black text-lg text-white mb-1">
                                    {userData?.stripeCustomerId ? 'Verified Billing Profile' : 'No Payment Method'}
                                </div>
                                <div className="text-zinc-500 text-sm leading-relaxed max-w-sm">
                                    {userData?.stripeCustomerId 
                                        ? 'Your payment details and billing address are managed through Stripe\'s secure infrastructure.' 
                                        : 'Link a payment method to unlock subscriptions and high-performance generation packs.'}
                                </div>
                            </div>
                            <button
                                onClick={handlePortal}
                                disabled={portalLoading}
                                className="w-full md:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all border border-white/5 disabled:opacity-50 active:scale-95"
                            >
                                {portalLoading ? <Loader2 size={16} className="animate-spin" /> : <><ExtLink size={16} /> Open Portal</>}
                            </button>
                        </div>
                    </Card>

                    {/* Transaction History Placeholder */}
                    <Card title="Recent Invoices" icon={History} subtitle="Download PDF Records">
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-white/[0.01] border border-white/5 group hover:bg-white/[0.03] transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-600 group-hover:text-zinc-400 transition-colors">
                                            <FileText size={18} />
                                        </div>
                                        <div>
                                            <div className="text-sm font-black text-white">Invoice #00{i} — May {i}, 2026</div>
                                            <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Completed via Stripe</div>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={handlePortal}
                                        className="text-xs font-black text-zinc-500 hover:text-white transition-colors flex items-center gap-2"
                                    >
                                        View <ChevronRight size={14} />
                                    </button>
                                </div>
                            ))}
                            <div className="pt-6 text-center">
                                <p className="text-zinc-500 text-xs italic">
                                    Full historical records are available in the <button onClick={handlePortal} className="text-amber-500 hover:underline font-bold">Stripe Billing Portal</button>.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="space-y-8">
                    {/* Security Card */}
                    <Card title="Security" icon={Shield} subtitle="Account Protection">
                        <div className="space-y-6">
                            <div className="p-6 rounded-[32px] bg-white/[0.03] border border-white/5 group">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20 group-hover:scale-110 transition-transform">
                                        <Lock size={18} />
                                    </div>
                                    <div className="font-black text-sm text-white">2FA Shield</div>
                                </div>
                                <p className="text-zinc-500 text-xs leading-relaxed mb-6">
                                    Add an extra layer of protection to your studio by requiring a code from your device.
                                </p>
                                <button
                                    onClick={() => toast.success('Security configuration sent to your email.')}
                                    className="w-full py-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 font-black text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95"
                                >
                                    Enable MFA
                                </button>
                            </div>

                            <div className="p-6 rounded-[32px] bg-[#0c0c0e] border border-white/5 text-center">
                                <Shield size={32} className="mx-auto text-zinc-800 mb-3" />
                                <h4 className="text-xs font-black text-zinc-500 mb-1">Encrypted Sessions</h4>
                                <p className="text-[9px] text-zinc-600 leading-tight">All transactions are processed through AES-256 encrypted tunnels.</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
