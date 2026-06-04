'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Crown, ExternalLink, Loader2, Check, Pause, ArrowDownCircle, Mail, PauseCircle, PlayCircle, ChevronRight,
    CreditCard, Info, AlertTriangle, Sparkles, BarChart3, Clock, ShieldCheck, Settings, ArrowRightCircle,
    Zap, Rocket, Heart, ArrowRight, Shield
} from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { BillingSubNav } from '@/components/BillingSubNav';
import './AccountBilling.css';

export default function AccountSubscriptionPage() {
    const { userData } = useAuth();
    const router = useRouter();
    const [portalLoading, setPortalLoading] = useState(false);
    const [resumeLoading, setResumeLoading] = useState(false);
    const [reactivating, setReactivating] = useState(false);

    const tier = userData?.tier || 'free';
    const zaps = userData?.zaps ?? 0;
    
    // Dynamic limits based on tier
    const limits = {
        free: { zaps: 10, anima: 20, fast: '0' },
        pro: { zaps: 500, anima: 100, fast: '100' },
        architect: { zaps: 2500, anima: 500, fast: '300' }
    }[tier as 'free' | 'pro' | 'architect'] || { zaps: 10, anima: 20, fast: '0' };

    const maxZaps = limits.zaps;
    const zapsSpent = Math.max(0, maxZaps - zaps);
    const usagePercent = (zapsSpent / maxZaps) * 100;
    
    const pausedUntil = userData?.pausedUntil?.toDate ? userData.pausedUntil.toDate() : null;
    const isPaused = userData?.subscriptionStatus === 'paused' || (pausedUntil && pausedUntil > new Date());

    const planNames: Record<string, string> = { free: 'Dreamer (Free)', pro: 'Alchemist (Pro)', architect: 'Architect (Enterprise)' };
    const planColors: Record<string, string> = { free: 'bg-zinc-800', pro: 'bg-gradient-to-br from-purple-500 to-indigo-600', architect: 'bg-gradient-to-br from-amber-400 to-orange-500' };

    const handlePortal = async () => {
        if (!userData?.stripeCustomerId) {
            router.push('/pricing/plans');
            return;
        }
        setPortalLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'createStripePortalSession', returnUrl: window.location.href });
            if (res.data?.url) window.location.href = res.data.url;
        } catch (err: any) {
            toast.error('Unable to open billing portal');
        } finally {
            setPortalLoading(false);
        }
    };

    const handleResume = async () => {
        setResumeLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'resumeSubscription' });
            if (res.data?.success) {
                toast.success('Subscription resumed successfully');
                router.refresh();
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to resume subscription');
        } finally {
            setResumeLoading(false);
        }
    };

    const handleReactivate = async () => {
        setReactivating(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'reactivateSubscription' });
            if (res.data?.success) {
                toast.success('Welcome back! Your subscription is active again.');
                router.refresh();
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to reactivate subscription');
        } finally {
            setReactivating(false);
        }
    };

    return (
        <div className="billing-container">
            <header className="billing-header" style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <div>
                    <h1>Plan & Usage</h1>
                    <p>Manage your subscription, workspace limits, and billing details.</p>
                </div>
                {tier === 'free' && (
                    <Link
                        href="/pricing/plans"
                        className="action-btn btn-primary"
                        style={{ padding: '16px 32px', borderRadius: '16px' }}
                    >
                        <Crown size={16} /> View Premium Plans
                    </Link>
                )}
            </header>

            <BillingSubNav />

            {/* Status Banner */}
            {isPaused && (
                <div className="status-banner" style={{ background: 'rgba(245, 158, 11, 0.05)', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '20px', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--billing-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <PauseCircle size={32} />
                        </div>
                        <div>
                            <h4 style={{ fontSize: '18px', fontWeight: 900 }}>Subscription is Paused</h4>
                            <p style={{ fontSize: '14px', color: 'var(--billing-text-muted)' }}>Resume on <span style={{ color: 'var(--billing-primary)', fontWeight: 700 }}>{pausedUntil?.toLocaleDateString()}</span>.</p>
                        </div>
                    </div>
                    <button onClick={handleResume} disabled={resumeLoading} className="action-btn btn-primary">
                        {resumeLoading ? <Loader2 size={16} className="animate-spin" /> : 'Resume Now'}
                    </button>
                </div>
            )}

            <div className="billing-grid">
                <div className="billing-main-column">
                    {/* Membership Card */}
                    <section className="billing-card">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                                <div className={`plan-icon ${planColors[tier]}`} style={{ width: '80px', height: '80px', borderRadius: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
                                    <Crown size={40} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: '24px', fontWeight: 900 }}>{planNames[tier]}</h2>
                                    <p className="billing-card-subtitle">{tier === 'free' ? 'Standard Personal Account' : 'Professional Creator Atelier'}</p>
                                </div>
                            </div>
                            <span className={`status-badge ${tier === 'free' ? 'muted' : 'active'}`} style={{ 
                                padding: '8px 16px', borderRadius: '99px', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase',
                                backgroundColor: tier === 'free' ? 'rgba(255,255,255,0.05)' : 'rgba(16, 185, 129, 0.1)',
                                color: tier === 'free' ? 'var(--billing-text-muted)' : 'var(--billing-accent)',
                                border: `1px solid ${tier === 'free' ? 'var(--billing-border)' : 'rgba(16, 185, 129, 0.2)'}`
                            }}>
                                {userData?.subscriptionStatus === 'active' ? 'Subscription Active' : 'Free Forever Plan'}
                            </span>
                        </div>

                        <div style={{ marginTop: '40px', paddingTop: '40px', borderTop: '1px solid var(--billing-border)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
                            <BenefitItem icon={ShieldCheck} label="Commercial Usage Rights" />
                            <BenefitItem icon={ShieldCheck} label="Private Generation Mode" />
                            <BenefitItem icon={ShieldCheck} label="Priority Batch Queueing" />
                            <BenefitItem icon={ShieldCheck} label="4K Resolution Exports" />
                        </div>
                    </section>

                    {/* Usage Card */}
                    <section className="billing-card" style={{ marginTop: '32px' }}>
                        <div className="billing-card-header">
                            <div>
                                <h3 className="billing-card-title"><BarChart3 size={22} color="var(--billing-text-muted)" /> Resource Usage</h3>
                                <p className="billing-card-subtitle">Current Usage Period</p>
                            </div>
                        </div>

                        <div style={{ marginTop: '32px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '16px' }}>
                                <div>
                                    <h4 style={{ fontSize: '14px', fontWeight: 900 }}>Monthly Zap Allowance</h4>
                                    <p style={{ fontSize: '10px', color: 'var(--billing-text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Included in Plan</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ fontSize: '24px', fontWeight: 900 }}>{zapsSpent.toLocaleString()}</span>
                                    <span style={{ fontSize: '14px', color: 'var(--billing-text-muted)', marginLeft: '4px' }}>/ {maxZaps.toLocaleString()}</span>
                                </div>
                            </div>
                            <div style={{ height: '12px', width: '100%', backgroundColor: '#09090b', borderRadius: '99px', overflow: 'hidden', padding: '2px', border: '1px solid var(--billing-border)' }}>
                                <div style={{ width: `${Math.min(100, usagePercent)}%`, height: '100%', backgroundColor: 'var(--billing-secondary)', borderRadius: '99px', boxShadow: '0 0 15px rgba(139, 92, 246, 0.4)' }} />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', alignItems: 'center' }}>
                                <p style={{ fontSize: '10px', color: '#52525b', display: 'flex', alignItems: 'center', gap: '6px', fontStyle: 'italic' }}>
                                    <Clock size={12} /> Resets every 30 days
                                </p>
                                <Link href="/account/credits" style={{ fontSize: '10px', fontWeight: 900, color: 'var(--billing-primary)', textTransform: 'uppercase', textDecoration: 'none' }}>
                                    Get Extra Credits <ArrowRight size={10} className="inline ml-1" />
                                </Link>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            <UsageStat label="Anima (Daily)" value={limits.anima} unit="Gens" color="amber" icon={Rocket} />
                            <UsageStat label="Fast Runs (Daily)" value={limits.fast} unit="Batches" color="purple" icon={Sparkles} />
                        </div>
                    </section>
                </div>

                {/* Side Management */}
                <aside className="billing-side-column">
                    <section className="billing-card">
                        <div className="billing-card-header">
                            <div>
                                <h3 className="billing-card-title"><CreditCard size={20} color="var(--billing-text-muted)" /> Payment</h3>
                                <p className="billing-card-subtitle">Secure via Stripe</p>
                            </div>
                        </div>
                        <p style={{ fontSize: '12px', color: 'var(--billing-text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
                            Update your credit card, download past invoices, and manage your billing address.
                        </p>
                        <button onClick={handlePortal} disabled={portalLoading} className="action-btn btn-outline" style={{ width: '100%' }}>
                            {portalLoading ? <Loader2 size={16} className="animate-spin" /> : <><ExternalLink size={16} /> Manage Billing</>}
                        </button>
                    </section>

                    <section className="billing-card" style={{ marginTop: '32px' }}>
                        <div className="billing-card-header">
                            <div>
                                <h3 className="billing-card-title"><Settings size={20} color="var(--billing-text-muted)" /> Controls</h3>
                                <p className="billing-card-subtitle">Plan Management</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {tier !== 'free' ? (
                                <>
                                    <ManagementLink href="/account/subscription/pause" icon={Pause} label="Pause Subscription" />
                                    <ManagementLink href="/account/subscription/downgrade" icon={ArrowDownCircle} label="Change Plan" />
                                    <ManagementLink href="/account/subscription/cancel" icon={AlertTriangle} label="Cancel Subscription" variant="danger" />
                                </>
                            ) : (
                                <Link href="/pricing/plans" className="action-btn btn-primary" style={{ width: '100%', padding: '18px' }}>
                                    Upgrade Now <Sparkles size={16} />
                                </Link>
                            )}
                        </div>
                    </section>
                </aside>
            </div>
        </div>
    );
}

function BenefitItem({ icon: Icon, label }: { icon: any, label: string }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '14px', fontWeight: 700, color: '#d1d5db' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                <Icon size={16} color="var(--billing-accent)" />
            </div>
            {label}
        </div>
    );
}

function UsageStat({ label, value, unit, color, icon: Icon }: { label: string, value: string | number, unit: string, color: 'amber' | 'purple', icon: any }) {
    const theme = color === 'amber' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(139, 92, 246, 0.1)';
    const text = color === 'amber' ? 'var(--billing-primary)' : 'var(--billing-secondary)';
    
    return (
        <div style={{ padding: '24px', borderRadius: '24px', backgroundColor: 'rgba(255,255,255,0.01)', border: '1px solid var(--billing-border)', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '16px', backgroundColor: theme, color: text, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${theme}` }}>
                <Icon size={20} />
            </div>
            <div>
                <span style={{ fontSize: '10px', fontWeight: 900, color: 'var(--billing-text-muted)', textTransform: 'uppercase' }}>{label}</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                    <span style={{ fontSize: '20px', fontWeight: 900 }}>{value}</span>
                    <span style={{ fontSize: '10px', fontWeight: 700, color: '#52525b', textTransform: 'uppercase' }}>{unit}</span>
                </div>
            </div>
        </div>
    );
}

function ManagementLink({ href, icon: Icon, label, variant = 'default' }: { href: string, icon: any, label: string, variant?: 'default' | 'danger' }) {
    return (
        <Link href={href} style={{ 
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderRadius: '16px',
            backgroundColor: variant === 'danger' ? 'rgba(239, 68, 68, 0.05)' : 'rgba(255,255,255,0.03)',
            border: `1px solid ${variant === 'danger' ? 'rgba(239, 68, 68, 0.1)' : 'var(--billing-border)'}`,
            textDecoration: 'none', transition: 'all 0.2s ease'
        }} className="hover:bg-white/5">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', fontWeight: 700, color: variant === 'danger' ? '#f87171' : '#fff' }}>
                <Icon size={18} />
                {label}
            </div>
            <ChevronRight size={16} color="#52525b" />
        </Link>
    );
}
