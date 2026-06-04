'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Code, Plus, Copy, Trash2, Key, Loader2, Check, ExternalLink, BarChart3, Shield, Terminal, Zap, TrendingUp, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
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

export default function AccountApiPage() {
    const router = useRouter();
    const { userData } = useAuth();
    const [apiKeys, setApiKeys] = useState<any[]>([]);
    const [keysLoading, setKeysLoading] = useState(false);
    const [newKeyName, setNewKeyName] = useState('');
    const [createKeyLoading, setCreateKeyLoading] = useState(false);
    const [createdKeyRaw, setCreatedKeyRaw] = useState<string | null>(null);
    const [apiStats, setApiStats] = useState<any>(null);
    const [statsLoading, setStatsLoading] = useState(false);

    useEffect(() => {
        if (userData?.tier !== 'architect') {
            router.replace('/account/subscription');
            return;
        }
        fetchApiKeys();
        fetchApiStats();
    }, [userData, router]);

    const fetchApiKeys = async () => {
        setKeysLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'listApiKeys' });
            setApiKeys(res.data?.keys || []);
        } catch (err: any) {
            toast.error(err.message || 'Failed to load keys');
        } finally {
            setKeysLoading(false);
        }
    };

    const fetchApiStats = async () => {
        setStatsLoading(true);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'getApiUsageStats' });
            if (res.data?.success) setApiStats(res.data.stats);
        } catch (err) {
            // ignore
        } finally {
            setStatsLoading(false);
        }
    };

    const handleCreateKey = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newKeyName.trim()) return;
        setCreateKeyLoading(true);
        setCreatedKeyRaw(null);
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'createApiKey', name: newKeyName });
            if (res.data?.success && res.data?.key) {
                setCreatedKeyRaw(res.data.key);
                setNewKeyName('');
                toast.success('API key generated');
                fetchApiKeys();
            } else {
                throw new Error('Failed');
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to generate key');
        } finally {
            setCreateKeyLoading(false);
        }
    };

    const handleRevoke = async (keyId: string) => {
        if (!confirm('Revoke this key? Any request using it will start failing.')) return;
        try {
            const fn = httpsCallable(functions, 'api');
            const res: any = await fn({ action: 'revokeApiKey', keyId });
            if (res.data?.success) {
                toast.success('Key revoked');
                fetchApiKeys();
            } else {
                throw new Error('Failed');
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to revoke');
        }
    };

    const handleCopy = (k: string) => {
        navigator.clipboard.writeText(k);
        toast.success('Copied to clipboard');
    };

    if (userData?.tier !== 'architect') return null;

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <header>
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                    Developer API
                </h1>
                <p className="text-zinc-500 text-sm font-medium">Build custom integrations and automate your creative pipelines.</p>
            </header>

            {/* Generated key notice */}
            {createdKeyRaw && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-1 rounded-[36px] bg-gradient-to-r from-emerald-500/50 via-teal-500/50 to-emerald-500/50 shadow-2xl shadow-emerald-500/10"
                >
                    <div className="bg-[#070708] rounded-[32px] p-8">
                        <h3 className="text-xl font-black text-emerald-400 mb-2 flex items-center gap-3"><Shield size={22} /> Secure Key Transmission</h3>
                        <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                            This is the only time we will display this key. Save it securely. If lost, you must generate a new one.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4 bg-black/60 border border-emerald-500/20 rounded-2xl p-4 font-mono text-sm text-emerald-100 group">
                            <span className="break-all flex-1 tracking-tight">{createdKeyRaw}</span>
                            <button
                                onClick={() => handleCopy(createdKeyRaw)}
                                className="w-full sm:w-auto py-3 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                            >
                                <Copy size={14} /> Copy Key
                            </button>
                        </div>
                        <button onClick={() => setCreatedKeyRaw(null)} className="mt-6 text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
                            I have safely stored this key
                        </button>
                    </div>
                </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Stats */}
                    <Card title="Traffic Metrics" icon={BarChart3} subtitle="30-Day Activity">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <UsageStat icon={Terminal} label="API Requests" value={apiStats?.totalRequests ?? 0} color="purple" />
                            <UsageStat icon={Zap} label="Energy Usage" value={(apiStats?.totalCost ?? 0).toFixed(0)} color="amber" />
                            <UsageStat icon={TrendingUp} label="Optimized Cost" value={Math.max(0, ((apiStats?.totalRequests ?? 0) * 0.25 - (apiStats?.totalCost ?? 0))).toFixed(1)} color="emerald" />
                        </div>
                    </Card>

                    {/* Keys list */}
                    <Card title="Live Access Keys" icon={Key} subtitle="Integration Tokens">
                        <div className="space-y-4">
                            <form onSubmit={handleCreateKey} className="flex flex-col sm:flex-row gap-3 mb-8">
                                <input
                                    type="text"
                                    value={newKeyName}
                                    onChange={(e) => setNewKeyName(e.target.value)}
                                    placeholder="e.g. Production Cluster A"
                                    className="flex-1 bg-zinc-900/50 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500/50 font-bold text-white text-sm transition-all"
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={createKeyLoading || !newKeyName.trim()}
                                    className="py-4 px-8 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-black text-xs uppercase tracking-[0.2em] inline-flex items-center justify-center gap-3 transition-all border border-white/5 disabled:opacity-50 shadow-lg"
                                >
                                    {createKeyLoading ? <Loader2 size={16} className="animate-spin" /> : <><Plus size={16} /> New Key</>}
                                </button>
                            </form>

                            {keysLoading ? (
                                <div className="flex flex-col items-center justify-center py-12 gap-4">
                                    <Loader2 className="animate-spin text-purple-500" size={32} />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Querying keyvault...</span>
                                </div>
                            ) : apiKeys.length === 0 ? (
                                <div className="text-center py-12 bg-black/20 rounded-3xl border border-dashed border-white/5">
                                    <Key size={48} className="mx-auto text-zinc-800 mb-4" />
                                    <p className="text-zinc-500 text-sm font-medium">No active API keys found.</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {apiKeys.map((k) => (
                                        <div key={k.id} className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 group hover:bg-white/[0.03] transition-all flex items-center justify-between">
                                            <div className="flex items-center gap-5">
                                                <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-600 group-hover:text-zinc-400">
                                                    <Key size={18} />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-black text-white">{k.name}</div>
                                                    <div className="flex items-center gap-3 mt-1">
                                                        <span className="font-mono text-[10px] text-zinc-500">sk_live_••••{k.lastChars}</span>
                                                        <span className="w-1 h-1 rounded-full bg-zinc-800" />
                                                        <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-widest">
                                                            {k.createdAt?.seconds ? new Date(k.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleRevoke(k.id)}
                                                className="p-3 text-zinc-600 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
                                                title="Revoke Key"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </Card>
                </div>

                <div className="space-y-8">
                    {/* Documentation Hub */}
                    <Card title="Documentation" icon={Code} subtitle="Quickstart Guide">
                        <p className="text-zinc-500 text-xs mb-8 leading-relaxed">
                            Access our full API reference, integration examples, and SDK downloads to start building.
                        </p>
                        <Link
                            href="/account/api/docs"
                            className="w-full py-4 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all border border-amber-500/20 shadow-xl shadow-amber-500/5 active:scale-95"
                        >
                            <ExternalLink size={16} /> Reference Guide
                        </Link>
                    </Card>

                    {/* Developer Community */}
                    <div className="p-8 rounded-[40px] border border-white/5 bg-white/[0.01] flex flex-col items-center text-center">
                        <Terminal size={32} className="text-zinc-800 mb-4" />
                        <h4 className="text-xs font-black text-zinc-500 mb-2 uppercase tracking-[0.2em]">Developer Discord</h4>
                        <p className="text-[10px] text-zinc-600 leading-relaxed mb-6">
                            Join our community of engineers and share your projects.
                        </p>
                        <Link href="https://discord.gg/dreambees" className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white flex items-center gap-2">
                            Join Community <ChevronRight size={14} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

function UsageStat({ icon: Icon, label, value, color }: { icon: any, label: string, value: string | number, color: string }) {
    const colors: any = {
        amber: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
        purple: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
        emerald: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    };

    return (
        <div className="p-6 rounded-[32px] bg-white/[0.01] border border-white/5 group hover:bg-white/[0.03] transition-all">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform ${colors[color]}`}>
                <Icon size={18} />
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-1">{label}</div>
            <div className="text-2xl font-black text-white tracking-tighter">{value}</div>
        </div>
    );
}
