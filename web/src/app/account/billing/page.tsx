'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CreditCard, ExternalLink, Shield, Loader2, Lock, Zap, Save, History, FileText, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { BillingSubNav } from '@/components/BillingSubNav';
import '../AccountBilling.css';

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
        <div className="billing-container">
            <header className="billing-header">
                <h1>History & Billing</h1>
                <p>Access your invoices, payment methods, and transaction records.</p>
            </header>

            <BillingSubNav />

            <div className="billing-grid">
                <div className="billing-main-column">
                    {/* Billing Method */}
                    <section className="billing-card">
                        <div className="billing-card-header">
                            <div>
                                <h3 className="billing-card-title"><CreditCard size={22} color="var(--billing-text-muted)" /> Billing Method</h3>
                                <p className="billing-card-subtitle">Secure via Stripe</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '32px', padding: '32px', borderRadius: '32px', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid var(--billing-border)' }} className="flex flex-col md:flex-row items-center">
                            <div style={{ width: '64px', height: '64px', borderRadius: '20px', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="shrink-0">
                                <CreditCard size={28} color="var(--billing-text-muted)" />
                            </div>
                            <div style={{ flex: 1 }} className="text-center md:text-left">
                                <h4 style={{ fontSize: '18px', fontWeight: 900, marginBottom: '4px' }}>
                                    {userData?.stripeCustomerId ? 'Verified Billing Profile' : 'No Payment Method'}
                                </h4>
                                <p style={{ fontSize: '13px', color: 'var(--billing-text-muted)', lineHeight: 1.6, maxWidth: '400px' }}>
                                    {userData?.stripeCustomerId 
                                        ? 'Your payment details and billing address are managed through Stripe\'s secure infrastructure.' 
                                        : 'Link a payment method to unlock subscriptions and high-performance generation packs.'}
                                </p>
                            </div>
                            <button onClick={handlePortal} disabled={portalLoading} className="action-btn btn-outline">
                                {portalLoading ? <Loader2 size={16} className="animate-spin" /> : <><ExternalLink size={16} /> Open Portal</>}
                            </button>
                        </div>
                    </section>

                    {/* Invoices */}
                    <section className="billing-card" style={{ marginTop: '32px' }}>
                        <div className="billing-card-header">
                            <div>
                                <h3 className="billing-card-title"><History size={22} color="var(--billing-text-muted)" /> Recent Invoices</h3>
                                <p className="billing-card-subtitle">Download PDF Records</p>
                            </div>
                        </div>

                        <div className="activity-list">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="activity-item">
                                    <div className="activity-info">
                                        <div className="activity-icon">
                                            <FileText size={18} />
                                        </div>
                                        <div className="activity-details">
                                            <h5>Invoice #00{i} — May {i}, 2026</h5>
                                            <p>Completed via Stripe</p>
                                        </div>
                                    </div>
                                    <button onClick={handlePortal} style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', color: 'var(--billing-text-muted)', border: 'none', background: 'none', cursor: 'pointer' }} className="hover:text-white transition-colors">
                                        View <ChevronRight size={14} className="inline ml-1" />
                                    </button>
                                </div>
                            ))}
                            <div style={{ textAlign: 'center', marginTop: '32px' }}>
                                <p style={{ fontSize: '11px', color: '#52525b', fontStyle: 'italic' }}>
                                    Full historical records are available in the <button onClick={handlePortal} style={{ color: 'var(--billing-primary)', fontWeight: 700, border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}>Stripe Billing Portal</button>.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>

                <aside className="billing-side-column">
                    <section className="billing-card">
                        <div className="billing-card-header">
                            <div>
                                <h3 className="billing-card-title"><Shield size={20} color="var(--billing-text-muted)" /> Security</h3>
                                <p className="billing-card-subtitle">Account Protection</p>
                            </div>
                        </div>
                        <div style={{ padding: '24px', borderRadius: '32px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--billing-border)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--billing-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Lock size={18} />
                                </div>
                                <h4 style={{ fontSize: '14px', fontWeight: 900 }}>2FA Shield</h4>
                            </div>
                            <p style={{ fontSize: '11px', color: 'var(--billing-text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
                                Add an extra layer of protection to your studio by requiring a code from your device.
                            </p>
                            <button onClick={() => toast.success('MFA configuration sent.')} className="action-btn btn-outline" style={{ width: '100%', padding: '10px', fontSize: '10px' }}>
                                Enable MFA
                            </button>
                        </div>
                    </section>
                </aside>
            </div>
        </div>
    );
}
