'use client';

import React, { useEffect, useState } from 'react';
import { Save, Loader2, ExternalLink, User as UserIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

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
            toast.success('Settings updated');
        } catch (err: any) {
            toast.error(err.message || 'Failed to save');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Settings</h1>
                <p className="text-zinc-400 text-sm">Your profile, display, and personal info.</p>
            </header>

            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-base font-black mb-4 flex items-center gap-2"><UserIcon size={16} /> Profile</h3>
                <form onSubmit={handleSave} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-purple-400 pl-2">Display name</label>
                        <input
                            type="text"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-3 outline-none focus:border-purple-500/50 font-medium text-white text-sm"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-purple-400 pl-2">Birth date</label>
                        <input
                            type="date"
                            value={birthday}
                            onChange={(e) => setBirthday(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-3 outline-none focus:border-purple-500/50 font-medium text-white text-sm"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-amber-600 font-black uppercase tracking-widest text-xs shadow-xl shadow-purple-900/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:scale-100 cursor-pointer text-white"
                    >
                        {loading ? <Loader2 size={14} className="animate-spin" /> : <><Save size={14} /> Save settings</>}
                    </button>
                </form>
            </section>

            <section className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-base font-black mb-3">Workspace downloads</h3>
                <p className="text-zinc-400 text-xs mb-3">Grab the latest native binary installer for your OS.</p>
                <a href="/downloads" className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 font-black text-xs uppercase tracking-widest">
                    <ExternalLink size={12} /> Open downloads
                </a>
            </section>
        </div>
    );
}
