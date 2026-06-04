'use client';

import React, { useEffect, useState } from 'react';
import { Save, Loader2, ExternalLink, User as UserIcon, Settings, Download, ShieldCheck, Mail, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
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

export default function AccountSettingsPage() {
    const { user, userData } = useAuth();
    const [displayName, setDisplayName] = useState('');
    const [birthday, setBirthday] = useState('1995-10-10');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (userData) {
            setDisplayName(userData.displayName || user?.displayName || user?.email?.split('@')[0] || '');
            setBirthday(userData.birthday || '1995-10-10');
        }
    }, [userData, user]);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setLoading(true);
        try {
            await updateDoc(doc(db, 'users', user.uid), {
                displayName,
                birthday,
                updatedAt: serverTimestamp(),
            });
            toast.success('Profile updated successfully');
        } catch (err: any) {
            toast.error(err.message || 'Failed to save changes');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <header>
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                    Account Settings
                </h1>
                <p className="text-zinc-500 text-sm font-medium">Manage your identity, preferences, and workspace access.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card title="Public Identity" icon={UserIcon} subtitle="Personal Details">
                        <form onSubmit={handleSave} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-2">Display Name</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={displayName}
                                            onChange={(e) => setDisplayName(e.target.value)}
                                            className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 pl-12 outline-none focus:border-purple-500/50 font-bold text-white text-sm transition-all"
                                            placeholder="Your artist name"
                                            required
                                        />
                                        <UserIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-2">Birth Date</label>
                                    <div className="relative">
                                        <input
                                            type="date"
                                            value={birthday}
                                            onChange={(e) => setBirthday(e.target.value)}
                                            className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl p-4 pl-12 outline-none focus:border-purple-500/50 font-bold text-white text-sm transition-all"
                                            required
                                        />
                                        <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 ml-2">Email Address</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        value={user?.email || ''}
                                        disabled
                                        className="w-full bg-black/40 border border-white/5 rounded-2xl p-4 pl-12 font-bold text-zinc-500 text-sm cursor-not-allowed"
                                    />
                                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-800" />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                        <span className="text-[9px] font-black uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md text-zinc-600">Locked</span>
                                    </div>
                                </div>
                                <p className="text-[10px] text-zinc-600 italic ml-2">Email changes require manual verification. Contact support for assistance.</p>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-amber-600 font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-purple-900/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:scale-100 cursor-pointer text-white"
                                >
                                    {loading ? <Loader2 size={18} className="animate-spin" /> : <><Save size={18} /> Sync Profile</>}
                                </button>
                            </div>
                        </form>
                    </Card>

                    <Card title="Resources" icon={Download} subtitle="Software Hub">
                        <div className="flex flex-col md:flex-row items-center gap-8 p-6 rounded-[32px] bg-white/[0.03] border border-white/5 group">
                            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                                <Download size={28} />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h4 className="text-white font-black text-lg mb-1">DreamBees Desktop Atelier</h4>
                                <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
                                    Unlock the full potential of our models with the native high-performance workspace for macOS and Windows.
                                </p>
                            </div>
                            <a 
                                href="/downloads" 
                                className="w-full md:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all border border-white/5 active:scale-95 shadow-lg"
                            >
                                <ExternalLink size={16} /> Downloads
                            </a>
                        </div>
                    </Card>
                </div>

                <div className="space-y-8">
                    <Card title="Session" icon={ShieldCheck} subtitle="Current Status">
                        <div className="space-y-6">
                            <div className="p-6 rounded-[32px] bg-white/[0.03] border border-white/5">
                                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-2">Member UID</div>
                                <div className="font-mono text-[10px] text-zinc-400 break-all bg-black/40 p-3 rounded-xl border border-white/5">
                                    {user?.uid}
                                </div>
                            </div>

                            <div className="p-6 rounded-[32px] bg-emerald-500/5 border border-emerald-500/10 text-center">
                                <ShieldCheck size={32} className="mx-auto text-emerald-500 mb-3" />
                                <h4 className="text-xs font-black text-emerald-400 mb-1">Secure Workspace</h4>
                                <p className="text-[9px] text-zinc-500 leading-tight">Your data is synchronized across all registered hive devices.</p>
                            </div>

                            <div className="pt-4 text-center">
                                <p className="text-[10px] text-zinc-600 italic">
                                    Last synchronized: {new Date().toLocaleString()}
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
