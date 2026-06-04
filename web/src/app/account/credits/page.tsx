'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Zap, Loader2, ArrowRight, ShoppingCart, RefreshCw, Info, CreditCard, ShieldCheck, History, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { httpsCallable } from 'firebase/functions';
import { db, functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { collection, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore';
import toast from 'react-hot-toast';
import { BillingSubNav } from '@/components/BillingSubNav';
import '../AccountBilling.css';

type Pack = { 
    id: string; 
    name: string; 
    zaps: number; 
    price: string; 
    priceId: string; 
    popular?: boolean; 
    bestValue?: boolean; 
    description: string; 
    unitPrice: string; 
    savings?: string 
};

const PACKS: Pack[] = [
    { id: 'taste', name: 'Taste Test', zaps: 15, price: '1.99', priceId: 'price_1TePpZIA2zQnWbn5YiEaXajs', description: 'Try specific styles.', unitPrice: '$0.13/Zap' },
    { id: 'starter', name: 'Starter Pack', zaps: 50, price: '4.99', priceId: 'price_1TeOk2IA2zQnWbn5v0I8HQYB', description: 'Small creative boost.', unitPrice: '$0.10/Zap', savings: 'Basic' },
    { id: 'booster', name: 'Pro Booster', zaps: 150, price: '9.99', priceId: 'price_1TeOk3IA2zQnWbn5u8JeE7Z0', popular: true, description: 'Active design work.', unitPrice: '$0.067/Zap', savings: 'Save 30%' },
    { id: 'vault', name: 'Studio Vault', zaps: 350, price: '19.99', priceId: 'price_1TeOk3IA2zQnWbn569bphdyX', description: 'Excellent value.', unitPrice: '$0.057/Zap', savings: 'Save 45%' },
    { id: 'infinite', name: 'Infinite Source', zaps: 1000, price: '49.99', priceId: 'price_1TeOk4IA2zQnWbn5FpxaymDB', description: 'Production work.', unitPrice: '$0.050/Zap', savings: 'Save 60%' },
    { id: 'mystic', name: 'Mystic Bulk', zaps: 2500, price: '99.99', priceId: 'price_1TePpZIA2zQnWbn51HGTpUj6', bestValue: true, description: 'Best per-Zap rate.', unitPrice: '$0.040/Zap', savings: 'Save 70%' },
];

export default function AccountCreditsPage() {
    const { user, userData } = useAuth();
    const [loadingPack, setLoadingPack] = useState<string | null>(null);
    const [customZaps, setCustomZaps] = useState(500);
    const [customLoading, setCustomLoading] = useState(false);
    const [transactions, setTransactions] = useState<any[]>([]);
    const [txLoading, setTxLoading] = useState(true);

    // Auto-Replenish State
    const [autoEnabled, setAutoEnabled] = useState(userData?.autoReplenishEnabled || false);
    const [autoThreshold, setAutoThreshold] = useState(userData?.autoReplenishThreshold || 20);
    const [autoPack, setAutoPack] = useState(userData?.autoReplenishPack || 'booster');
    const [savingAuto, setSavingAuto] = useState(false);

    // Fetch Recent Activity
    useEffect(() => {
        if (!user?.uid) return;
        const q = query(
            collection(db, 'wallet_transactions'),
            where('userId', '==', user.uid),
            orderBy('timestamp', 'desc'),
            limit(10)
        );

        const unsub = onSnapshot(q, (snap) => {
            setTransactions(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setTxLoading(false);
        });

        return () => unsub();
    }, [user?.uid]);

    const buy = async (pack: Pack) => {
        setLoadingPack(pack.id);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({
                action: 'createStripeCheckout',
                priceId: pack.priceId,
                successUrl: window.location.origin + '/account/credits?success=true',
                cancelUrl: window.location.origin + '/account/credits?canceled=true',
                mode: 'payment',
            });
            if (res.data?.url) window.location.href = res.data.url;
        } catch (err: any) {
            toast.error(err.message || 'Payment portal unavailable');
        } finally {
            setLoadingPack(null);
        }
    };

    const buyCustom = async () => {
        setCustomLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({
                action: 'createDynamicCreditPack',
                zaps: customZaps,
                successUrl: window.location.origin + '/account/credits?success=true',
                cancelUrl: window.location.origin + '/account/credits?canceled=true',
            });
            if (res.data?.url) window.location.href = res.data.url;
        } catch (err: any) {
            toast.error(err.message || 'Payment portal unavailable');
        } finally {
            setCustomLoading(false);
        }
    };

    const saveAutoReplenish = async () => {
        setSavingAuto(true);
        try {
            const fn = httpsCallable(functions, 'api');
            await fn({
                action: 'updateAutoReplenishSettings',
                enabled: autoEnabled,
                threshold: autoThreshold,
                pack: autoPack,
            });
            toast.success('Auto-replenish settings saved');
        } catch (err: any) {
            toast.error(err.message || 'Failed to update auto-replenish');
        } finally {
            setSavingAuto(false);
        }
    };

    return (
        <div className="billing-container">
            <header className="billing-header">
                <h1>Billing & Credits</h1>
                <p>Manage your generation power and creative budget.</p>
            </header>

            <BillingSubNav />

            <div className="billing-grid">
                {/* Balance & Stats */}
                <div className="billing-main-column">
                    <section className="billing-card" style={{ 
                        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), transparent 60%)',
                        borderColor: 'rgba(245, 158, 11, 0.2)'
                    }}>
                        <div style={{ position: 'absolute', bottom: '-80px', right: '-80px', opacity: 0.03, transform: 'rotate(12deg)', pointerEvents: 'none' }}>
                            <Zap size={300} fill="white" />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '32px', position: 'relative', zIndex: 1 }}>
                            <div style={{ 
                                width: '96px', height: '96px', borderRadius: '32px', backgroundColor: 'var(--billing-primary)', 
                                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000',
                                boxShadow: '0 0 50px -10px rgba(245, 158, 11, 0.5)'
                            }} className="flex items-center justify-center">
                                <Zap size={48} fill="black" />
                            </div>
                            <div>
                                <div className="billing-card-subtitle" style={{ color: 'rgba(245, 158, 11, 0.8)', marginBottom: '8px' }}>Available Balance</div>
                                <div style={{ fontSize: '3.75rem', fontWeight: 900, color: '#fff', display: 'flex', alignItems: 'baseline', gap: '12px', letterSpacing: '-0.05em' }}>
                                    {userData?.zaps === 'unlimited' ? '∞' : (typeof userData?.zaps === 'number' ? userData.zaps.toFixed(0) : 0)}
                                    <span style={{ fontSize: '1.5rem', color: 'rgba(245, 158, 11, 0.5)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Zaps</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Recent Activity Ledger */}
                    <section className="billing-card" style={{ marginTop: '32px' }}>
                        <div className="billing-card-header">
                            <div>
                                <h3 className="billing-card-title">
                                    <History size={22} color="var(--billing-text-muted)" />
                                    Recent Zap Activity
                                </h3>
                                <p className="billing-card-subtitle">Transparency & Forensic Audit</p>
                            </div>
                        </div>

                        <div className="activity-list">
                            {txLoading ? (
                                <div className="flex items-center justify-center py-10">
                                    <Loader2 size={24} className="animate-spin text-zinc-700" />
                                </div>
                            ) : transactions.length > 0 ? (
                                transactions.map((tx) => (
                                    <div key={tx.id} className="activity-item">
                                        <div className="activity-info">
                                            <div className="activity-icon">
                                                {tx.type === 'debit' ? <Minus size={16} /> : <Plus size={16} />}
                                            </div>
                                            <div className="activity-details">
                                                <h5>{tx.metadata?.auditType || (tx.type === 'debit' ? 'Generation' : 'Purchase')}</h5>
                                                <p>{new Date(tx.timestamp?.toDate ? tx.timestamp.toDate() : tx.createdAt).toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <div className={`activity-amount ${tx.type === 'debit' ? 'amount-debit' : 'amount-credit'}`}>
                                            {tx.type === 'debit' ? '-' : '+'}{tx.amount?.toLocaleString()}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-10 text-zinc-600 text-xs italic">
                                    No recent transactions found.
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Auto-Replenish Card */}
                    <section className="billing-card" style={{ marginTop: '32px' }}>
                        <div className="billing-card-header">
                            <div>
                                <h3 className="billing-card-title">
                                    <RefreshCw size={22} color="var(--billing-text-muted)" />
                                    Smart Refill
                                </h3>
                                <p className="billing-card-subtitle">Automatic Top-Up</p>
                            </div>
                        </div>

                        <div className="status-banner" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--billing-border)' }}>
                            <div style={{ maxWidth: '400px' }}>
                                <h4 style={{ fontSize: '14px', fontWeight: 900, marginBottom: '4px' }}>Stay Powered Up</h4>
                                <p style={{ fontSize: '12px', color: 'var(--billing-text-muted)', lineHeight: 1.6 }}>
                                    Automatically top up your balance when it falls below a certain threshold. Never pause your creative workflow.
                                </p>
                            </div>
                            <div 
                                style={{ 
                                    position: 'relative', width: '56px', height: '28px', borderRadius: '9999px', 
                                    backgroundColor: autoEnabled ? 'var(--billing-secondary)' : '#27272a',
                                    cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    boxShadow: autoEnabled ? '0 0 15px rgba(139, 92, 246, 0.4)' : 'none'
                                }}
                                onClick={() => setAutoEnabled(!autoEnabled)}
                            >
                                <div style={{ 
                                    position: 'absolute', top: '4px', left: autoEnabled ? '32px' : '4px', 
                                    width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#fff',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                }} />
                            </div>
                        </div>

                        <AnimatePresence>
                            {autoEnabled && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', paddingTop: '24px' }}
                                >
                                    <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        <label style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', color: 'var(--billing-text-muted)', marginLeft: '8px' }}>Trigger Threshold</label>
                                        <select
                                            value={autoThreshold}
                                            onChange={(e) => setAutoThreshold(Number(e.target.value))}
                                            style={{ 
                                                width: '100%', backgroundColor: 'rgba(9, 9, 11, 0.5)', border: '1px solid var(--billing-border)',
                                                borderRadius: '16px', padding: '16px 20px', fontSize: '14px', fontWeight: 900, color: '#fff', outline: 'none'
                                            }}
                                        >
                                            <option value={10}>10 Zaps</option>
                                            <option value={20}>20 Zaps (Recommended)</option>
                                            <option value={50}>50 Zaps</option>
                                            <option value={100}>100 Zaps</option>
                                        </select>
                                    </div>
                                    <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        <label style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', color: 'var(--billing-text-muted)', marginLeft: '8px' }}>Refill Amount</label>
                                        <select
                                            value={autoPack}
                                            onChange={(e) => setAutoPack(e.target.value)}
                                            style={{ 
                                                width: '100%', backgroundColor: 'rgba(9, 9, 11, 0.5)', border: '1px solid var(--billing-border)',
                                                borderRadius: '16px', padding: '16px 20px', fontSize: '14px', fontWeight: 900, color: '#fff', outline: 'none'
                                            }}
                                        >
                                            {PACKS.filter(p => p.id !== 'taste').map(p => (
                                                <option key={p.id} value={p.id}>{p.name} (+{p.zaps} Zaps)</option>
                                            ))}
                                        </select>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div style={{ paddingTop: '24px', borderTop: '1px solid var(--billing-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '24px' }}>
                            <div style={{ fontSize: '10px', fontWeight: 900, color: '#52525b', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <CreditCard size={14} /> Billed to default card via Stripe
                            </div>
                            <button
                                onClick={saveAutoReplenish}
                                disabled={savingAuto}
                                className="action-btn btn-outline"
                            >
                                {savingAuto ? <Loader2 size={16} className="animate-spin" /> : 'Save Settings'}
                            </button>
                        </div>
                    </section>
                </div>

                {/* Custom Amount Side-Card */}
                <aside className="billing-side-column">
                    <section className="billing-card" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), transparent 70%)' }}>
                        <div className="billing-card-header">
                            <div>
                                <h3 className="billing-card-title">
                                    <Sparkles size={22} color="var(--billing-text-muted)" />
                                    Custom Pack
                                </h3>
                                <p className="billing-card-subtitle">Precision Refill</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px' }}>
                            <span style={{ fontSize: '2.25rem', fontWeight: 900 }}>{customZaps.toLocaleString()}</span>
                            <span style={{ fontSize: '10px', fontWeight: 900, color: 'var(--billing-secondary)', textTransform: 'uppercase' }}>Zaps</span>
                        </div>

                        <input
                            type="range"
                            min={50}
                            max={10000}
                            step={50}
                            value={customZaps}
                            onChange={(e) => setCustomZaps(Number(e.target.value))}
                            style={{ width: '100%', height: '8px', borderRadius: '9999px', backgroundColor: '#18181b', appearance: 'none', cursor: 'pointer' }}
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', fontWeight: 900, color: '#3f3f46', marginTop: '12px' }}>
                            <span>50</span><span>5k</span><span>10k</span>
                        </div>

                        <div style={{ marginTop: '40px', padding: '24px', borderRadius: '32px', backgroundColor: 'rgba(0, 0, 0, 0.4)', border: '1px solid var(--billing-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} className="flex justify-between items-center">
                            <div>
                                <div style={{ fontSize: '10px', fontWeight: 900, color: '#52525b', textTransform: 'uppercase' }}>Total Cost</div>
                                <div style={{ fontSize: '1.875rem', fontWeight: 900 }}>${((customZaps * 5) / 100).toFixed(2)}</div>
                            </div>
                            <button
                                onClick={buyCustom}
                                disabled={customLoading}
                                style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: 'var(--billing-secondary)', color: '#fff' }}
                                className="flex items-center justify-center hover:scale-105 transition-all"
                            >
                                {customLoading ? <Loader2 size={20} className="animate-spin" /> : <ShoppingCart size={22} />}
                            </button>
                        </div>
                    </section>

                    {/* Standard Packs List */}
                    <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {PACKS.slice(0, 3).map(pack => (
                            <div key={pack.id} className="billing-card" style={{ padding: '24px', borderRadius: '24px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h4 style={{ fontSize: '16px', fontWeight: 900 }}>{pack.name}</h4>
                                        <p style={{ fontSize: '10px', color: 'var(--billing-text-muted)' }}>{pack.zaps} Zaps • {pack.unitPrice}</p>
                                    </div>
                                    <button onClick={() => buy(pack)} className="action-btn btn-primary" style={{ padding: '8px 16px', fontSize: '10px' }}>
                                        ${pack.price}
                                    </button>
                                </div>
                            </div>
                        ))}
                        <Link href="/pricing/credits" className="text-center text-[10px] font-black uppercase tracking-widest text-zinc-600 hover:text-white transition-colors">
                            View All Packs <ArrowRight size={10} className="inline ml-1" />
                        </Link>
                    </div>
                </aside>
            </div>
        </div>
    );
}
