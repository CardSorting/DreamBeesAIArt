'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Code, Plus, Copy, Trash2, Key, Loader2, Check, ExternalLink, BarChart3 } from 'lucide-react';
import toast from 'react-hot-toast';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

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
        toast.success('Copied');
    };

    if (userData?.tier !== 'architect') return null;

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Developer API</h1>
                <p className="text-zinc-400 text-sm">Architect-only access. Use the API to integrate DreamBees into your backend.</p>
            </header>

            {/* Generated key notice */}
            {createdKeyRaw && (
                <section className="p-5 rounded-2xl border border-emerald-500/30 bg-emerald-950/20">
                    <h3 className="text-sm font-black text-emerald-400 mb-2 flex items-center gap-2"><Key size={14} /> Save your API key</h3>
                    <p className="text-zinc-300 text-xs mb-3">Copy this key and store it somewhere secure. You will not be able to view it again.</p>
                    <div className="flex items-center gap-2 bg-black/40 border border-emerald-500/20 rounded-xl p-3 font-mono text-xs text-emerald-200">
                        <span className="break-all flex-1">{createdKeyRaw}</span>
                        <button onClick={() => handleCopy(createdKeyRaw)} className="p-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black"><Copy size={12} /></button>
                    </div>
                    <button onClick={() => setCreatedKeyRaw(null)} className="mt-2 text-xs text-zinc-400 hover:text-white underline">I have saved my key</button>
                </section>
            )}

            {/* Stats */}
            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-base font-black mb-4 flex items-center gap-2"><BarChart3 size={16} className="text-purple-400" /> Usage (30d)</h3>
                <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-[10px] font-black uppercase text-zinc-500 mb-1">API calls</div>
                        <div className="text-xl font-black">{apiStats?.totalRequests ?? 0}</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-[10px] font-black uppercase text-zinc-500 mb-1">Zaps used</div>
                        <div className="text-xl font-black text-amber-400">{(apiStats?.totalCost ?? 0).toFixed(1)}</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-[10px] font-black uppercase text-zinc-500 mb-1">Zaps saved</div>
                        <div className="text-xl font-black text-emerald-400">
                            {Math.max(0, ((apiStats?.totalRequests ?? 0) * 0.25 - (apiStats?.totalCost ?? 0))).toFixed(1)}
                        </div>
                    </div>
                </div>
            </section>

            {/* Create new key */}
            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-base font-black mb-3">Generate new key</h3>
                <form onSubmit={handleCreateKey} className="flex flex-col sm:flex-row gap-2">
                    <input
                        type="text"
                        value={newKeyName}
                        onChange={(e) => setNewKeyName(e.target.value)}
                        placeholder="e.g. Production Backend"
                        className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-3 outline-none focus:border-purple-500/50 font-medium text-white text-sm"
                        required
                    />
                    <button
                        type="submit"
                        disabled={createKeyLoading || !newKeyName.trim()}
                        className="py-3 px-5 rounded-2xl bg-gradient-to-r from-purple-600 to-amber-600 font-black text-xs uppercase tracking-widest inline-flex items-center justify-center gap-2 disabled:opacity-50 text-white"
                    >
                        {createKeyLoading ? <Loader2 size={14} className="animate-spin" /> : <><Plus size={14} /> Generate</>}
                    </button>
                </form>
            </section>

            {/* Keys list */}
            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-base font-black mb-3">Active keys</h3>
                {keysLoading ? (
                    <div className="flex justify-center py-8"><Loader2 className="animate-spin text-purple-500" size={24} /></div>
                ) : apiKeys.length === 0 ? (
                    <p className="text-center py-6 text-zinc-500 text-xs">No active API keys. Generate one above.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                            <thead>
                                <tr className="border-b border-white/5 text-zinc-400 font-black uppercase tracking-widest">
                                    <th className="py-2 px-2 text-left">Name</th>
                                    <th className="py-2 px-2 text-left">Key</th>
                                    <th className="py-2 px-2 text-left">Created</th>
                                    <th className="py-2 px-2 text-left">Last used</th>
                                    <th className="py-2 px-2 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {apiKeys.map((k) => (
                                    <tr key={k.id} className="border-b border-white/5">
                                        <td className="py-3 px-2 font-bold max-w-[140px] truncate">{k.name}</td>
                                        <td className="py-3 px-2 font-mono text-zinc-400">sk_live_••••{k.lastChars}</td>
                                        <td className="py-3 px-2 text-zinc-400">{k.createdAt?.seconds ? new Date(k.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}</td>
                                        <td className="py-3 px-2 text-zinc-400">{k.lastUsed?.seconds ? new Date(k.lastUsed.seconds * 1000).toLocaleDateString() : 'Never'}</td>
                                        <td className="py-3 px-2 text-right">
                                            <button onClick={() => handleRevoke(k.id)} className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl" title="Revoke">
                                                <Trash2 size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {/* Quickstart docs link */}
            <section className="p-6 rounded-3xl border border-amber-500/20 bg-amber-500/5 text-center">
                <h3 className="text-base font-black mb-2 flex items-center justify-center gap-2"><Code size={16} className="text-amber-400" /> API documentation</h3>
                <p className="text-zinc-400 text-xs mb-4">Endpoint, headers, payloads, and example curl commands.</p>
                <Link href="/account/api/docs" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-[10px] uppercase tracking-widest">
                    <ExternalLink size={12} /> Open quickstart
                </Link>
            </section>
        </div>
    );
}
