'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CreditCard, ExternalLink, Shield, Loader2, Lock, Zap, Save, ExternalLink as ExtLink } from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

export default function BillingPage() {
    const { userData } = useAuth();
    const router = useRouter();
    const [portalLoading, setPortalLoading] = useState(false);
    const [replenishEnabled, setReplenishEnabled] = useState(false);
    const [replenishThreshold, setReplenishThreshold] = useState(20);
    const [replenishPack, setReplenishPack] = useState('booster');
    const [replenishLoading, setReplenishLoading] = useState(false);

    useEffect(() => {
        if (userData) {
            setReplenishEnabled(userData.autoReplenishEnabled || false);
            setReplenishThreshold(userData.autoReplenishThreshold ?? 20);
            setReplenishPack(userData.autoReplenishPack || 'booster');
        }
    }, [userData]);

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

    const handleSaveReplenish = async (e: React.FormEvent) => {
        e.preventDefault();
        setReplenishLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            await fn({ action: 'updateAutoReplenishSettings', enabled: replenishEnabled, threshold: Number(replenishThreshold), pack: replenishPack });
            toast.success('Auto-replenish saved');
        } catch (err: any) {
            toast.error(err.message || 'Failed');
        } finally {
            setReplenishLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Billing</h1>
                <p className="text-zinc-400 text-sm">Payment methods, invoices, and smart replenishment.</p>
            </header>

            {/* Payment method */}
            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-base font-black mb-4">Payment method</h3>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center shrink-0">
                        <CreditCard size={22} />
                    </div>
                    <div className="flex-1">
                        <div className="font-black text-sm">{userData?.stripeCustomerId ? 'Stripe-managed payment' : 'No payment method'}</div>
                        <div className="text-zinc-500 text-xs">
                            {userData?.stripeCustomerId ? 'Update cards, billing details, and view invoices in the secure portal.' : 'Add a card to enable subscriptions and credit pack purchases.'}
                        </div>
                    </div>
                    <button
                        onClick={handlePortal}
                        disabled={portalLoading}
                        className="px-4 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 font-black text-xs uppercase tracking-widest flex items-center gap-1 disabled:opacity-50"
                    >
                        {portalLoading ? <Loader2 size={12} className="animate-spin" /> : <><ExtLink size={12} /> Open portal</>}
                    </button>
                </div>
            </section>

            {/* Smart Replenish */}
            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl relative overflow-hidden">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                        <Zap size={20} fill="currentColor" />
                    </div>
                    <div>
                        <h3 className="text-base font-black">Smart Replenishment</h3>
                        <p className="text-zinc-500 text-xs mt-0.5">Never run out of Zaps. Auto top-up when your balance runs low.</p>
                    </div>
                </div>

                <form onSubmit={handleSaveReplenish} className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-left">
                            <div className="font-black text-sm">Enable Smart Replenish</div>
                            <div className="text-zinc-500 text-xs mt-0.5">Top up automatically when your balance runs low.</div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setReplenishEnabled(!replenishEnabled)}
                            className={`w-12 h-6 rounded-full transition-all duration-300 relative ${replenishEnabled ? 'bg-purple-500' : 'bg-zinc-700'}`}
                        >
                            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ${replenishEnabled ? 'left-7' : 'left-1'}`}></span>
                        </button>
                    </div>

                    {replenishEnabled && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2 text-left">
                                <label className="text-[10px] font-black uppercase tracking-widest text-purple-400 pl-2">Trigger threshold</label>
                                <select
                                    value={replenishThreshold}
                                    onChange={(e) => setReplenishThreshold(Number(e.target.value))}
                                    className="w-full bg-zinc-900 border border-white/10 rounded-2xl p-3 outline-none focus:border-purple-500/50 font-bold text-white text-sm"
                                >
                                    <option value={10}>10 Zaps</option>
                                    <option value={20}>20 Zaps (recommended)</option>
                                    <option value={50}>50 Zaps</option>
                                    <option value={100}>100 Zaps</option>
                                </select>
                            </div>
                            <div className="space-y-2 text-left">
                                <label className="text-[10px] font-black uppercase tracking-widest text-purple-400 pl-2">Top-up pack</label>
                                <select
                                    value={replenishPack}
                                    onChange={(e) => setReplenishPack(e.target.value)}
                                    className="w-full bg-zinc-900 border border-white/10 rounded-2xl p-3 outline-none focus:border-purple-500/50 font-bold text-white text-sm"
                                >
                                    <option value="starter">Starter (50 / $4.99)</option>
                                    <option value="booster">Pro Booster (150 / $9.99)</option>
                                    <option value="vault">Studio Vault (350 / $19.99)</option>
                                    <option value="infinite">Infinite Source (1000 / $49.99)</option>
                                </select>
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={replenishLoading}
                        className="w-full py-3 rounded-2xl bg-white/10 hover:bg-white/15 font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer text-white"
                    >
                        {replenishLoading ? <Loader2 size={14} className="animate-spin" /> : <><Save size={14} /> Save</>}
                    </button>
                </form>

                {/* Lock overlay for non-Stripe users */}
                {!userData?.stripeCustomerId && (
                    <div className="absolute inset-0 bg-black/85 backdrop-blur-[6px] z-10 flex flex-col items-center justify-center text-center p-6">
                        <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-3">
                            <Lock size={24} />
                        </div>
                        <h4 className="text-base font-black mb-1">Link a card to enable</h4>
                        <p className="text-zinc-400 text-xs max-w-xs mb-4">Smart Replenish charges your card automatically. Set it up in pricing.</p>
                        <Link href="/pricing/plans" className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 font-bold text-xs uppercase tracking-widest text-white">
                            Add payment method
                        </Link>
                    </div>
                )}
            </section>

            {/* Security */}
            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-base font-black mb-4">Security</h3>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center shrink-0">
                        <Shield size={22} />
                    </div>
                    <div className="flex-1">
                        <div className="font-black text-sm">Two-Factor Authentication</div>
                        <div className="text-zinc-500 text-xs">Add an extra layer of security to your account.</div>
                    </div>
                    <button
                        onClick={() => toast.success('2FA setup email sent.')}
                        className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-black text-xs uppercase tracking-widest"
                    >
                        Enable
                    </button>
                </div>
            </section>
        </div>
    );
}
