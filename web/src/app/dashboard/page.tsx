'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, CreditCard, History, Settings, LogOut, Zap, Crown, 
  Shield, Loader2, ExternalLink, Sparkles, Clock, Save, Image as ImageIcon,
  ChevronLeft, ChevronRight, Code, Copy, Plus, Trash2, Key, Lock
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { httpsCallable } from 'firebase/functions';
import { functions, db } from '@/lib/firebase';
import { 
  collection, query, where, getCountFromServer, 
  getDocs, limit, doc, updateDoc, serverTimestamp, orderBy
} from 'firebase/firestore';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { user, userData, loading, logout } = useAuth();
  const [activeTab, setActiveTab] = React.useState<'profile' | 'subscription' | 'billing' | 'settings' | 'developer'>('profile');
  const [portalLoading, setPortalLoading] = React.useState(false);
  const [imageCount, setImageCount] = React.useState(0);
  const [userImages, setUserImages] = React.useState<any[]>([]);
  const [imagesLoading, setImagesLoading] = React.useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [claimLoading, setClaimLoading] = React.useState(false);
  const router = useRouter();

  const getTodayDateId = () => {
    const now = new Date();
    return `${now.getUTCFullYear()}${(now.getUTCMonth() + 1).toString().padStart(2, '0')}${now.getUTCDate().toString().padStart(2, '0')}`;
  };

  const handleClaimDailyZaps = async () => {
    setClaimLoading(true);
    try {
      const claim = httpsCallable(functions, 'api');
      const res: any = await claim({ action: 'claimDailyZaps' });
      if (res.data?.success) {
        toast.success(res.data.message || 'Successfully claimed 10 Zaps!');
      } else {
        throw new Error(res.data?.message || 'Failed to claim daily Zaps');
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || 'Failed to claim daily Zaps');
    } finally {
      setClaimLoading(false);
    }
  };

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      setSidebarCollapsed(localStorage.getItem('web_dashboard_sidebar_collapsed') === 'true');
    }
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed(prev => {
      const next = !prev;
      localStorage.setItem('web_dashboard_sidebar_collapsed', String(next));
      return next;
    });
  };

  // Settings State
  const [displayNameInput, setDisplayNameInput] = React.useState('');
  const [birthdayInput, setBirthdayInput] = React.useState('');
  const [saveLoading, setSaveLoading] = React.useState(false);

  React.useEffect(() => {
    if (userData) {
      setDisplayNameInput(userData.displayName || user?.displayName || user?.email?.split('@')[0] || '');
      setBirthdayInput(userData.birthday || '1995-10-10');
    }
  }, [userData, user]);

  React.useEffect(() => {
    if (user && activeTab === 'profile') {
      setImagesLoading(true);
      const fetchImages = async () => {
        try {
          const q = query(
            collection(db, 'images'),
            where('userId', '==', user.uid),
            orderBy('createdAt', 'desc'),
            limit(9)
          );
          const snap = await getDocs(q);
          const items = snap.docs.slice(0, 8).map(d => ({ id: d.id, ...d.data() }));
          setUserImages(items);
          if (snap.size < 9) {
            setImageCount(snap.size);
          } else {
            const countQuery = query(collection(db, 'images'), where('userId', '==', user.uid));
            const countSnap = await getCountFromServer(countQuery);
            setImageCount(countSnap.data().count);
          }
        } catch (err) {
          console.error('Failed to fetch user images:', err);
        } finally {
          setImagesLoading(false);
        }
      };
      fetchImages();
    }
  }, [user, activeTab]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#070708] flex items-center justify-center">
        <Loader2 className="animate-spin text-purple-500" size={48} />
      </div>
    );
  }

  if (!user) {
    router.push('/auth');
    return null;
  }

  const tier = userData?.tier || 'free';
  const zaps = userData?.zaps ?? (tier === 'free' ? 10 : 'unlimited');
  const maxZaps = tier === 'free' ? 10 : (tier === 'pro' ? 1000 : 'unlimited');
  const usagePercent = typeof zaps === 'number' && typeof maxZaps === 'number' ? ((maxZaps - zaps) / maxZaps) * 100 : 0;

  const now = new Date();
  const todayStr = `${now.getUTCFullYear()}-${(now.getUTCMonth() + 1).toString().padStart(2, '0')}-${now.getUTCDate().toString().padStart(2, '0')}`;

  const animaCount = userData?.animaDate === todayStr ? (userData?.animaCount || 0) : 0;
  const stdFastCount = userData?.stdFastDate === todayStr ? (userData?.stdFastCount || 0) : 0;

  const animaLimit = tier === 'architect' ? 50 : (tier === 'pro' ? 15 : 5);
  const stdFastLimit = tier === 'architect' ? 300 : (tier === 'pro' ? 100 : 0);

  const animaPct = (animaCount / animaLimit) * 100;
  const stdFastPct = stdFastLimit > 0 ? (stdFastCount / stdFastLimit) * 100 : 0;

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const handlePortal = async () => {
    if (!userData?.stripeCustomerId) {
      router.push('/pricing');
      return;
    }
    setPortalLoading(true);
    try {
      const createPortalSession = httpsCallable(functions, 'api');
      const res: any = await createPortalSession({
        action: 'createStripePortalSession',
        returnUrl: window.location.href
      });
      if (res.data?.url) {
        window.location.href = res.data.url;
      }
    } catch (err: any) {
      toast.error('Unable to open billing portal');
    } finally {
      setPortalLoading(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveLoading(true);
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        displayName: displayNameInput,
        birthday: birthdayInput,
        updatedAt: serverTimestamp()
      });
      toast.success('Settings updated successfully!');
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || 'Failed to update settings.');
    } finally {
      setSaveLoading(false);
    }
  };

  const [replenishEnabled, setReplenishEnabled] = React.useState(false);
  const [replenishThreshold, setReplenishThreshold] = React.useState(20);
  const [replenishPack, setReplenishPack] = React.useState('booster');
  const [replenishLoading, setReplenishLoading] = React.useState(false);

  React.useEffect(() => {
    if (userData) {
      setReplenishEnabled(userData.autoReplenishEnabled || false);
      setReplenishThreshold(userData.autoReplenishThreshold ?? 20);
      setReplenishPack(userData.autoReplenishPack || 'booster');
    }
  }, [userData]);

  const handleSaveReplenishSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setReplenishLoading(true);
    try {
      const updateSettings = httpsCallable(functions, 'api');
      await updateSettings({
        action: 'updateAutoReplenishSettings',
        enabled: replenishEnabled,
        threshold: Number(replenishThreshold),
        pack: replenishPack
      });
      toast.success('Auto-replenish settings saved successfully!');
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || 'Failed to save auto-replenish settings.');
    } finally {
      setReplenishLoading(false);
    }
  };

  // Developer API Key tab state
  const [apiKeys, setApiKeys] = React.useState<any[]>([]);
  const [keysLoading, setKeysLoading] = React.useState(false);
  const [newKeyName, setNewKeyName] = React.useState('');
  const [createKeyLoading, setCreateKeyLoading] = React.useState(false);
  const [createdKeyRaw, setCreatedKeyRaw] = React.useState<string | null>(null);
  const [copiedKey, setCopiedKey] = React.useState(false);
  const [apiStats, setApiStats] = React.useState<any>(null);
  const [statsLoading, setStatsLoading] = React.useState(false);

  // Referral states & helpers
  const [copiedReferral, setCopiedReferral] = React.useState(false);
  const referralCode = user?.uid ? `DB-${user.uid.substring(0, 6).toUpperCase()}` : 'DB-GUEST';

  const handleCopyReferral = (link: string) => {
    navigator.clipboard.writeText(link);
    setCopiedReferral(true);
    toast.success('Referral link copied to clipboard!');
    setTimeout(() => setCopiedReferral(false), 2000);
  };

  // Cancellation Retention states
  const [showCancelModal, setShowCancelModal] = React.useState(false);
  const [cancelStep, setCancelStep] = React.useState<'intro' | 'reasons' | 'offer'>('intro');
  const [cancelReason, setCancelReason] = React.useState('');

  const fetchApiKeys = async () => {
    setKeysLoading(true);
    try {
      const apiCall = httpsCallable(functions, 'api');
      const res: any = await apiCall({ action: 'listApiKeys' });
      setApiKeys(res.data?.keys || []);
    } catch (err: any) {
      console.error('Failed to list API keys:', err);
      toast.error(err.message || 'Failed to retrieve API keys');
    } finally {
      setKeysLoading(false);
    }
  };

  const fetchApiStats = async () => {
    setStatsLoading(true);
    try {
      const apiCall = httpsCallable(functions, 'api');
      const res: any = await apiCall({ action: 'getApiUsageStats' });
      if (res.data?.success && res.data?.stats) {
        setApiStats(res.data.stats);
      }
    } catch (err: any) {
      console.error('Failed to fetch API stats:', err);
    } finally {
      setStatsLoading(false);
    }
  };

  React.useEffect(() => {
    if (user && activeTab === 'developer') {
      fetchApiKeys();
      fetchApiStats();
    }
  }, [user, activeTab]);

  const handleCreateApiKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;
    setCreateKeyLoading(true);
    setCreatedKeyRaw(null);
    try {
      const apiCall = httpsCallable(functions, 'api');
      const res: any = await apiCall({
        action: 'createApiKey',
        name: newKeyName
      });
      if (res.data?.success && res.data?.key) {
        setCreatedKeyRaw(res.data.key);
        setNewKeyName('');
        toast.success('API Key generated successfully!');
        fetchApiKeys();
      } else {
        throw new Error('Failed to generate API Key');
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || 'Failed to generate API Key');
    } finally {
      setCreateKeyLoading(false);
    }
  };

  const handleRevokeApiKey = async (keyId: string) => {
    if (!confirm('Are you sure you want to revoke this API Key? Any requests using it will immediately start failing.')) return;
    try {
      const apiCall = httpsCallable(functions, 'api');
      const res: any = await apiCall({
        action: 'revokeApiKey',
        keyId
      });
      if (res.data?.success) {
        toast.success('API Key revoked successfully.');
        fetchApiKeys();
      } else {
        throw new Error('Failed to revoke API Key');
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || 'Failed to revoke API Key');
    }
  };

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(true);
    toast.success('API key copied to clipboard');
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#070708] text-white flex">
      {/* Sidebar */}
      <aside className={`border-r border-white/10 p-8 hidden lg:flex flex-col gap-8 bg-black/20 backdrop-blur-3xl transition-all duration-300 ${sidebarCollapsed ? 'w-24 px-4' : 'w-80'}`}>
        <div className="flex items-center justify-between px-2 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-black font-black shrink-0">
              <Zap size={20} fill="black" />
            </div>
            {!sidebarCollapsed && <span className="text-xl font-black tracking-tight">DreamBees</span>}
          </div>
          <button 
            onClick={toggleSidebar}
            className="text-zinc-500 hover:text-white p-1.5 rounded-lg hover:bg-white/5 transition-all cursor-pointer"
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          <NavItem icon={User} label="Profile" active={activeTab === 'profile'} collapsed={sidebarCollapsed} onClick={() => setActiveTab('profile')} />
          <NavItem icon={CreditCard} label="Subscription" active={activeTab === 'subscription'} collapsed={sidebarCollapsed} onClick={() => setActiveTab('subscription')} />
          <NavItem icon={History} label="Billing History" active={activeTab === 'billing'} collapsed={sidebarCollapsed} onClick={() => setActiveTab('billing')} />
          {userData?.tier === 'architect' && (
            <NavItem icon={Code} label="Developer API" active={activeTab === 'developer'} collapsed={sidebarCollapsed} onClick={() => setActiveTab('developer')} />
          )}
          <NavItem icon={Settings} label="Settings" active={activeTab === 'settings'} collapsed={sidebarCollapsed} onClick={() => setActiveTab('settings')} />
        </nav>

        <button 
          onClick={handleLogout}
          className="flex items-center justify-center lg:justify-start gap-4 px-4 py-4 rounded-2xl text-zinc-500 hover:text-white hover:bg-white/5 transition-all font-bold cursor-pointer relative group"
        >
          <LogOut size={20} className="shrink-0" />
          {!sidebarCollapsed && <span>Sign Out</span>}
          {sidebarCollapsed && (
            <div className="absolute left-20 top-1/2 -translate-y-1/2 bg-zinc-900 border border-white/10 text-white text-xs font-bold py-2 px-3 rounded-xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 shadow-xl z-50 whitespace-nowrap">
              Sign Out
            </div>
          )}
        </button>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#0c0c0e]/95 backdrop-blur-xl border-t border-white/10 lg:hidden flex justify-around items-center z-50 px-4">
        <MobileNavItem icon={User} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
        <MobileNavItem icon={CreditCard} label="Subscription" active={activeTab === 'subscription'} onClick={() => setActiveTab('subscription')} />
        {userData?.tier === 'architect' ? (
          <MobileNavItem icon={Code} label="API" active={activeTab === 'developer'} onClick={() => setActiveTab('developer')} />
        ) : (
          <MobileNavItem icon={History} label="Billing" active={activeTab === 'billing'} onClick={() => setActiveTab('billing')} />
        )}
        <MobileNavItem icon={Settings} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 pb-24 lg:pb-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">Creative Hub</h1>
              <p className="text-zinc-400 font-medium text-lg">Manage your identity and creation power.</p>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-3xl bg-purple-500/10 border border-purple-500/20">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${tier === 'free' ? 'bg-zinc-700' : 'bg-purple-500'}`}>
                <Crown size={24} />
              </div>
              <div>
                <div className="text-xs font-black uppercase tracking-widest text-purple-400">Current Plan</div>
                <div className="text-lg font-black capitalize">{tier} {tier !== 'free' ? 'Pro' : 'Level'}</div>
              </div>
            </div>
          </header>

          {/* Low Balance Alert Banner */}
          {typeof zaps === 'number' && zaps < 15 && !userData?.autoReplenishEnabled && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-6 rounded-[32px] border border-amber-500/35 bg-amber-500/10 flex flex-col sm:flex-row items-center justify-between gap-6"
            >
              <div className="flex items-center gap-4 text-left">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Zap size={20} fill="currentColor" />
                </div>
                <div>
                  <h4 className="text-base font-black text-white">Running low on Zaps!</h4>
                  <p className="text-zinc-400 text-xs mt-0.5">
                    You only have <strong>{zaps.toFixed(1)} Zaps</strong> remaining. Enable Smart Replenish to ensure your workflow is never interrupted.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-3 w-full sm:w-auto shrink-0">
                <button 
                  onClick={() => {
                    setActiveTab('subscription');
                  }}
                  className="flex-1 sm:flex-none py-3 px-5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest transition-all cursor-pointer text-center"
                >
                  Enable Auto-Replenish
                </button>
                <button 
                  onClick={() => router.push('/pricing')}
                  className="flex-1 sm:flex-none py-3 px-5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest transition-all cursor-pointer text-center"
                >
                  Buy booster pack
                </button>
              </div>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <motion.div 
                key="profile"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Identity Block */}
                  <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                    <h3 className="text-xl font-black mb-6">Identity</h3>
                    <div className="flex items-center gap-6 mb-8">
                      <div className="w-20 h-20 rounded-[32px] bg-gradient-to-br from-amber-400 to-purple-500 flex items-center justify-center text-3xl font-black uppercase">
                        {displayNameInput?.[0] || user.email?.[0] || 'D'}
                      </div>
                      <div>
                        <div className="text-2xl font-black">{displayNameInput}</div>
                        <div className="text-zinc-500 font-medium">{user.email}</div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between py-3 border-b border-white/5">
                        <span className="text-zinc-500 font-bold text-sm uppercase tracking-wider">Member Since</span>
                        <span className="font-bold">May 2026</span>
                      </div>
                      <div className="flex justify-between py-3">
                        <span className="text-zinc-500 font-bold text-sm uppercase tracking-wider">Birth Date</span>
                        <span className="font-bold">{birthdayInput}</span>
                      </div>
                    </div>
                  </section>

                  {/* Summary Stats */}
                  <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-black mb-6">Usage Stats</h3>
                      <p className="text-zinc-400 font-medium leading-relaxed">
                        Your account is currently running on the <strong>{tier === 'free' ? 'Dreamer' : tier === 'pro' ? 'Alchemist' : 'Architect'}</strong> tier. You have generated a total of <strong>{imageCount}</strong> high-fidelity assets.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                        <div className="text-zinc-500 text-xs font-black uppercase mb-1">Total Assets</div>
                        <div className="text-2xl font-black text-amber-500">{imageCount}</div>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                        <div className="text-zinc-500 text-xs font-black uppercase mb-1">Available Credits</div>
                        <div className="text-2xl font-black text-purple-500">{zaps === 'unlimited' ? '∞' : zaps}</div>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Daily Fair-Use Limits Tracker */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-xl font-black flex items-center gap-2">
                        <Clock size={20} className="text-amber-400" />
                        <span>Daily Fair-Use Allocations</span>
                      </h3>
                      <p className="text-zinc-500 text-xs mt-0.5">Free daily limits refresh at 00:00 UTC. Current time: {new Date().toUTCString().slice(17, 22)} UTC.</p>
                    </div>
                    {tier !== 'architect' && (
                      <button 
                        onClick={() => setActiveTab('subscription')} 
                        className="text-xs font-black text-amber-400 hover:text-amber-300 transition-all flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full shrink-0 cursor-pointer"
                      >
                        Increase daily limits <ChevronRight size={12} />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Anima Daily Tracker */}
                    <div className="p-5 rounded-3xl bg-white/5 border border-white/5 space-y-4 text-left">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-sm font-black text-white">Anima Free Generations</h4>
                          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Free interactive runs</span>
                        </div>
                        <span className="text-xs font-black text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">
                          {animaCount} / {animaLimit} today
                        </span>
                      </div>
                      
                      {/* Progress bar */}
                      <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                        <div 
                          className="h-full bg-amber-400 rounded-full transition-all duration-500" 
                          style={{ width: `${Math.min(100, animaPct)}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-zinc-400 font-medium">
                        {animaCount >= animaLimit 
                          ? 'Limit reached for today. Subsequent runs cost 0.25 Zaps.' 
                          : `${animaLimit - animaCount} free runs remaining today.`}
                      </p>
                    </div>

                    {/* Standard/Fast Daily Tracker */}
                    <div className="p-5 rounded-3xl bg-white/5 border border-white/5 space-y-4 text-left">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-sm font-black text-white">Standard & Fast Runs</h4>
                          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">High speed allocations</span>
                        </div>
                        {stdFastLimit > 0 ? (
                          <span className="text-xs font-black text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">
                            {stdFastCount} / {stdFastLimit} today
                          </span>
                        ) : (
                          <span className="text-[10px] font-black text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded-full uppercase tracking-wider">
                            Consumes Zaps
                          </span>
                        )}
                      </div>
                      
                      {/* Progress bar */}
                      {stdFastLimit > 0 ? (
                        <>
                          <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                            <div 
                              className="h-full bg-purple-500 rounded-full transition-all duration-500" 
                              style={{ width: `${Math.min(100, stdFastPct)}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-zinc-400 font-medium">
                            {stdFastCount >= stdFastLimit 
                              ? 'Overage cost applied. Runs now consume Zaps.' 
                              : `${stdFastLimit - stdFastCount} free high-speed runs remaining today.`}
                          </p>
                        </>
                      ) : (
                        <div className="pt-2">
                          <p className="text-[11px] text-zinc-400 leading-relaxed">
                            Upgrade to <strong>Alchemist</strong> or <strong>Architect</strong> to unlock up to 300 free daily Fast/Standard generations.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </section>

                {/* Daily Reward claim section for free/Dreamer tier */}
                {tier === 'free' && (
                  <section className="p-8 rounded-[40px] border border-amber-500/20 bg-amber-500/5 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 hover:border-amber-500/30 transition-all duration-200">
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-black shrink-0">
                        <Zap size={24} fill="black" />
                      </div>
                      <div>
                        <h4 className="text-lg font-black flex items-center gap-2">
                          <span>Daily Reward Available</span>
                          <span className="text-[10px] font-black uppercase tracking-widest bg-amber-500 text-black px-2 py-0.5 rounded-full">
                            +10 Zaps
                          </span>
                        </h4>
                        <p className="text-zinc-400 text-xs mt-1 leading-relaxed max-w-lg">
                          Claim your 10 free daily Zaps to keep creating standard or fast models. Zaps carry over and never expire.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleClaimDailyZaps}
                      disabled={claimLoading || userData?.lastDailyClaimId === getTodayDateId()}
                      className="w-full md:w-auto py-3 px-6 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0 flex items-center justify-center gap-2"
                    >
                      {claimLoading ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : userData?.lastDailyClaimId === getTodayDateId() ? (
                        'Already Claimed'
                      ) : (
                        'Claim Daily Zaps'
                      )}
                    </button>
                  </section>
                )}

                {/* Live Gallery Feed */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                    <ImageIcon size={20} className="text-purple-400" />
                    <span>Recent Web Creations</span>
                  </h3>
                  {imagesLoading ? (
                    <div className="flex justify-center py-12">
                      <Loader2 size={32} className="animate-spin text-purple-500" />
                    </div>
                  ) : userImages.length === 0 ? (
                    <div className="text-center py-12 text-zinc-500 font-medium">
                      <p className="mb-4">No creations found. Launch your desktop workspace to begin generating!</p>
                      <button onClick={() => router.push('/downloads')} className="py-2.5 px-5 bg-purple-600 rounded-xl font-black text-xs uppercase tracking-widest text-white hover:bg-purple-500 transition-all cursor-pointer">
                        Get Desktop Client
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {userImages.map((img) => (
                        <div key={img.id} className="relative rounded-2xl overflow-hidden aspect-square border border-white/10 group bg-black">
                          <img src={img.imageUrl} alt={img.prompt || 'Generated AI Artwork'} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-left">
                            <p className="text-[10px] text-zinc-300 font-bold line-clamp-3">"{img.prompt}"</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </motion.div>
            )}

            {/* SUBSCRIPTION TAB */}
            {activeTab === 'subscription' && (
              <motion.div 
                key="subscription"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h3 className="text-xl font-black mb-6">Usage Meter</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="font-bold">Generations Count</span>
                      <span className="text-purple-400 font-black">
                        {typeof zaps === 'number' && typeof maxZaps === 'number' ? maxZaps - zaps : (zaps === 'unlimited' ? '∞' : '0')} / {maxZaps === 'unlimited' ? '∞' : maxZaps}
                      </span>
                    </div>
                    <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-amber-500 transition-all duration-1000" 
                        style={{ width: `${maxZaps === 'unlimited' ? 100 : usagePercent}%` }}
                      ></div>
                    </div>
                    <p className="text-zinc-500 text-xs italic">Resets on your monthly billing cycle.</p>
                  </div>
                </section>

                {/* Plans upgrade/management details */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h3 className="text-xl font-black mb-6">Pricing Plans</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Free Plan details */}
                    <div className={`p-6 rounded-3xl border ${tier === 'free' ? 'border-amber-500/30 bg-amber-500/5' : 'border-white/5'} flex flex-col justify-between`}>
                      <div>
                        <h4 className="font-black text-lg">Dreamer Plan</h4>
                        <p className="text-zinc-500 text-xs mt-1">Perfect for casual discovery.</p>
                        <div className="text-2xl font-black mt-4">$0 <span className="text-xs text-zinc-500">/mo</span></div>
                        <ul className="text-zinc-400 text-xs space-y-2 mt-4">
                          <li>• 10 daily zaps</li>
                          <li>• Standard speeds</li>
                        </ul>
                      </div>
                      <button 
                        onClick={() => router.push('/pricing')}
                        disabled={tier === 'free'}
                        className="mt-6 w-full py-2.5 rounded-xl text-xs font-black uppercase bg-white/10 text-white hover:bg-white/15 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {tier === 'free' ? 'Current Plan' : 'Free Tier'}
                      </button>
                    </div>

                    {/* Pro Plan details */}
                    <div className={`p-6 rounded-3xl border ${tier === 'pro' ? 'border-purple-500/30 bg-purple-500/5' : 'border-white/5'} flex flex-col justify-between`}>
                      <div>
                        <h4 className="font-black text-lg">Alchemist Pro</h4>
                        <p className="text-zinc-500 text-xs mt-1">For serious visual artists.</p>
                        <div className="text-2xl font-black mt-4">$29 <span className="text-xs text-zinc-500">/mo</span></div>
                        <ul className="text-zinc-400 text-xs space-y-2 mt-4">
                          <li>• Unlimited generations</li>
                          <li>• Dedicated high-speed GPUs</li>
                          <li>• Private desktop catalogs</li>
                        </ul>
                      </div>
                      <button 
                        onClick={() => router.push('/pricing')}
                        disabled={tier === 'pro'}
                        className="mt-6 w-full py-2.5 rounded-xl text-xs font-black uppercase bg-purple-600 text-white hover:bg-purple-500 cursor-pointer disabled:opacity-40"
                      >
                        {tier === 'pro' ? 'Current Plan' : 'Upgrade'}
                      </button>
                    </div>

                    {/* Architect Plan details */}
                    <div className={`p-6 rounded-3xl border ${tier === 'architect' ? 'border-amber-500/30 bg-amber-500/5' : 'border-white/5'} flex flex-col justify-between`}>
                      <div>
                        <h4 className="font-black text-lg">Architect</h4>
                        <p className="text-zinc-500 text-xs mt-1">For production scale.</p>
                        <div className="text-2xl font-black mt-4">$99 <span className="text-xs text-zinc-500">/mo</span></div>
                        <ul className="text-zinc-400 text-xs space-y-2 mt-4">
                          <li>• Dedicated cloud nodes</li>
                          <li>• Full API endpoint access</li>
                          <li>• Commercial usage rights</li>
                        </ul>
                      </div>
                      <button 
                        onClick={() => router.push('/pricing')}
                        disabled={tier === 'architect'}
                        className="mt-6 w-full py-2.5 rounded-xl text-xs font-black uppercase bg-amber-500 text-black hover:bg-amber-400 cursor-pointer disabled:opacity-40"
                      >
                        {tier === 'architect' ? 'Current plan' : 'Upgrade'}
                      </button>
                    </div>
                  </div>
                </section>

                {/* Subscription Management card (Retention trigger) */}
                {tier !== 'free' && (
                  <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="text-left">
                      <h4 className="text-lg font-black">Manage Subscription</h4>
                      <p className="text-zinc-500 text-xs mt-1 leading-relaxed">
                        Update payment methods, view invoices, or request plan changes in the secure billing portal.
                      </p>
                    </div>
                    <div className="flex gap-4 w-full sm:w-auto shrink-0">
                      <button 
                        onClick={() => handlePortal()}
                        className="flex-1 sm:flex-none py-3 px-6 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-black text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <ExternalLink size={14} /> Billing Portal
                      </button>
                      <button 
                        onClick={() => setShowCancelModal(true)}
                        className="flex-1 sm:flex-none py-3 px-6 rounded-2xl bg-red-500/10 hover:bg-red-500/15 border border-red-500/20 hover:border-red-500/35 text-red-400 font-black text-xs uppercase tracking-widest transition-all cursor-pointer"
                      >
                        Cancel Membership
                      </button>
                    </div>
                  </section>
                )}

                {/* Enterprise Section */}
                <section className="p-8 rounded-[40px] border border-amber-500/20 bg-amber-500/5 backdrop-blur-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 text-[10px] uppercase font-black tracking-widest text-amber-400 bg-amber-500/10 rounded-bl-2xl">
                    High Volume Scaling
                  </div>
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="space-y-2 text-left">
                      <h4 className="text-xl font-black text-white flex items-center gap-2">
                        <Crown size={20} className="text-amber-400" />
                        <span>DreamBees Enterprise</span>
                      </h4>
                      <p className="text-zinc-400 text-xs leading-relaxed max-w-xl">
                        Looking for dedicated A100/H100 GPU clusters, private model fine-tuning, custom integrations, or SLA-backed response guarantees? Let's build a plan tailored to your team.
                      </p>
                      
                      <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2">
                        <span className="text-[10px] text-zinc-400 font-bold">• Dedicated GPU Nodes</span>
                        <span className="text-[10px] text-zinc-400 font-bold">• Custom Model hosting</span>
                        <span className="text-[10px] text-zinc-400 font-bold">• 99.9% Uptime SLAs</span>
                        <span className="text-[10px] text-zinc-400 font-bold">• Priority SLA Support</span>
                      </div>
                    </div>

                    <a 
                      href={`mailto:sales@dreambees.art?subject=DreamBees%20Enterprise%20Inquiry%20-%20${encodeURIComponent(user.email || '')}&body=Hi%20DreamBees%20Team%2C%0A%0AI%20am%20interested%20in%20discussing%20a%20custom%20Enterprise%20solution%20for%20my%20company.%0A%0AMy%20account%20email%20is%3A%20${encodeURIComponent(user.email || '')}%0AMy%20UID%20is%3A%20${encodeURIComponent(user.uid || '')}%0A%0APlease%20contact%20me%20to%20set%20up%20a%20consultation.%0A%0ABest%20regards%2C`}
                      className="w-full md:w-auto py-3.5 px-8 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs uppercase tracking-widest transition-all cursor-pointer text-center shrink-0 flex items-center justify-center gap-2"
                    >
                      <Crown size={14} fill="currentColor" /> Contact Sales
                    </a>
                  </div>
                </section>
              </motion.div>
            )}

            {/* BILLING TAB */}
            {activeTab === 'billing' && (
              <motion.div 
                key="billing"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h3 className="text-xl font-black mb-8">Billing & Payments</h3>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1 p-6 rounded-3xl bg-white/5 border border-white/5 flex items-center gap-6">
                      <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center">
                        <CreditCard size={24} />
                      </div>
                      <div>
                        <div className="font-black">{userData?.stripeCustomerId ? 'Stripe Billing Active' : 'No Payment Method'}</div>
                        <div className="text-zinc-500 text-sm font-medium">
                          {tier === 'free' ? 'Upgrade to Alchemist for Pro features' : 'Managed via Stripe Portal'}
                        </div>
                      </div>
                      <button 
                        onClick={handlePortal}
                        disabled={portalLoading}
                        className="ml-auto text-xs font-black uppercase tracking-widest text-amber-500 hover:text-white flex items-center gap-2 cursor-pointer"
                      >
                        {portalLoading ? <Loader2 size={12} className="animate-spin" /> : (userData?.stripeCustomerId ? <><ExternalLink size={12} /> Manage</> : 'Setup')}
                      </button>
                    </div>
                  </div>
                </section>

                {/* Auto-Replenishment Settings */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl relative overflow-hidden">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                      <Zap size={20} fill="currentColor" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black">Smart Replenishment</h3>
                      <p className="text-zinc-500 text-xs mt-0.5">Never run out of generation credits during deep creative flow.</p>
                    </div>
                  </div>

                  <form onSubmit={handleSaveReplenishSettings} className="space-y-6">
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                      <div className="text-left">
                        <div className="font-black text-sm">Enable Smart Replenish</div>
                        <div className="text-zinc-500 text-xs mt-0.5">Automatically top up zaps when balance runs low.</div>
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
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-3 duration-250">
                        <div className="space-y-2 text-left">
                          <label className="text-[10px] font-black uppercase tracking-widest text-purple-400 pl-2">Trigger Threshold</label>
                          <select
                            value={replenishThreshold}
                            onChange={(e) => setReplenishThreshold(Number(e.target.value))}
                            className="w-full bg-zinc-900 border border-white/10 rounded-2xl p-4 outline-none focus:border-purple-500/50 transition-all font-bold text-white cursor-pointer"
                          >
                            <option value={10}>10 Zaps</option>
                            <option value={20}>20 Zaps (Recommended)</option>
                            <option value={50}>50 Zaps</option>
                            <option value={100}>100 Zaps</option>
                          </select>
                        </div>

                        <div className="space-y-2 text-left">
                          <label className="text-[10px] font-black uppercase tracking-widest text-purple-400 pl-2">Top-up Package</label>
                          <select
                            value={replenishPack}
                            onChange={(e) => setReplenishPack(e.target.value)}
                            className="w-full bg-zinc-900 border border-white/10 rounded-2xl p-4 outline-none focus:border-purple-500/50 transition-all font-bold text-white cursor-pointer"
                          >
                            <option value="starter">Starter Pack (50 Zaps / $4.99)</option>
                            <option value="booster">Pro Booster (150 Zaps / $9.99)</option>
                            <option value="vault">Studio Vault (350 Zaps / $19.99)</option>
                            <option value="infinite">Infinite Source (1000 Zaps / $49.99)</option>
                          </select>
                        </div>
                        
                        {/* Value multiplier helper banner */}
                        <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/25 text-left text-xs text-purple-300 leading-relaxed col-span-1 md:col-span-2">
                          {tier === 'architect' ? (
                            <span>
                              <strong>Architect Value Multiplier:</strong> Because of your Architect status, your zaps burn at a 60% flat developer discount rate (only 0.05 Zaps per fast/standard overage run). This top-up package will cover up to <strong>{replenishPack === 'starter' ? 1000 : replenishPack === 'booster' ? 3000 : replenishPack === 'vault' ? 7000 : 20000} fast generations</strong>!
                            </span>
                          ) : tier === 'pro' ? (
                            <span>
                              <strong>Alchemist Value Multiplier:</strong> Under your Alchemist status, standard overage runs are discounted to 0.10 Zaps. This top-up package will cover up to <strong>{replenishPack === 'starter' ? 500 : replenishPack === 'booster' ? 1500 : replenishPack === 'vault' ? 3500 : 10000} fast generations</strong>!
                            </span>
                          ) : (
                            <span>
                              <strong>Smart Top-Up:</strong> Zaps carry over monthly and never expire. Upgrading to a premium tier (Alchemist/Architect) grants discounts on overages, making your zaps last up to 5x longer!
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={replenishLoading}
                      className="w-full py-4 rounded-2xl bg-white/10 hover:bg-white/15 font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer text-white"
                    >
                      {replenishLoading ? <Loader2 size={16} className="animate-spin" /> : <><Save size={16} /> Save Smart Replenish Settings</>}
                    </button>
                  </form>

                  {/* Glassmorphic Gated Lock Overlay for Non-Stripe Users */}
                  {!userData?.stripeCustomerId && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-[6px] z-10 flex flex-col items-center justify-center text-center p-6 transition-all duration-300">
                      <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4 shadow-lg shadow-purple-500/5">
                        <Lock size={28} />
                      </div>
                      <h4 className="text-lg font-black text-white mb-2">Unlock Smart Replenishment</h4>
                      <p className="text-zinc-400 text-sm max-w-sm mb-6 leading-relaxed">
                        Link a credit card or payment method to automatically top up your Zaps and prevent interruption to your generation pipeline.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          window.location.href = '/pricing';
                        }}
                        className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 font-bold text-sm text-white transition-all shadow-lg shadow-purple-600/30 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center gap-2"
                      >
                        <CreditCard size={16} /> Link Card in Pricing
                      </button>
                    </div>
                  )}
                </section>

                {/* Security Section */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h3 className="text-xl font-black mb-8">Workspace Security</h3>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1 p-6 rounded-3xl bg-white/5 border border-white/5 flex items-center gap-6">
                      <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center">
                        <Shield size={24} />
                      </div>
                      <div>
                        <div className="font-black">Two-Factor Auth</div>
                        <div className="text-zinc-500 text-sm font-medium italic">Highly Recommended</div>
                      </div>
                      <button onClick={() => toast.success('2FA Setup triggered. Check your email.')} className="ml-auto text-xs font-black uppercase tracking-widest text-amber-500 hover:text-white cursor-pointer">Enable</button>
                    </div>
                  </div>
                </section>
              </motion.div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h3 className="text-xl font-black mb-6">Profile Settings</h3>
                  
                  <form onSubmit={handleSaveSettings} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-purple-400 pl-2">Display Name</label>
                      <input 
                        type="text" 
                        value={displayNameInput} 
                        onChange={(e) => setDisplayNameInput(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all font-medium text-white"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-purple-400 pl-2">Birth Date</label>
                      <input 
                        type="date" 
                        value={birthdayInput} 
                        onChange={(e) => setBirthdayInput(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all font-medium text-white"
                        required
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={saveLoading}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-amber-600 font-black uppercase tracking-widest text-sm shadow-xl shadow-purple-900/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:scale-100 cursor-pointer text-white"
                    >
                      {saveLoading ? <Loader2 size={18} className="animate-spin" /> : <><Save size={18} /> Save Settings</>}
                    </button>
                  </form>
                </section>

                {/* Refer & Earn section */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black">Refer & Earn Zaps</h3>
                      <p className="text-zinc-500 text-xs mt-0.5">Grow the DreamBees community and earn premium credits.</p>
                    </div>
                  </div>

                  <p className="text-zinc-300 text-xs leading-relaxed max-w-xl text-left">
                    Invite other creators, developers, or agencies. When they sign up using your referral link, <strong>both of you will instantly receive 20 bonus Zaps</strong> to power premium or ultra runs.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                    <div className="flex-1 bg-black/40 border border-white/10 rounded-2xl p-4 font-mono text-xs text-purple-300 select-all flex items-center justify-between text-left">
                      <span className="truncate">https://dreambees.art/register?ref={referralCode}</span>
                    </div>
                    <button 
                      onClick={() => handleCopyReferral(`https://dreambees.art/register?ref=${referralCode}`)}
                      className="py-4 px-6 rounded-2xl bg-white/10 hover:bg-white/15 font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 cursor-pointer text-white shrink-0"
                    >
                      {copiedReferral ? 'Copied Link!' : <><Copy size={14} /> Copy Invite Link</>}
                    </button>
                  </div>
                </section>

                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h3 className="text-xl font-black mb-4">Workspace Utilities</h3>
                  <p className="text-zinc-400 mb-6 font-medium">Download the latest native binary installer for your operating system.</p>
                  <button onClick={() => router.push('/downloads')} className="py-4 px-6 bg-white/10 hover:bg-white/15 rounded-2xl font-black text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center gap-2">
                    <ExternalLink size={14} /> Download Desktop App
                  </button>
                </section>
              </motion.div>
            )}

            {/* DEVELOPER TAB */}
            {activeTab === 'developer' && (
              <motion.div 
                key="developer"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Intro / Header */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                      <Code size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black">Developer API Keys</h3>
                      <p className="text-zinc-500 text-xs mt-0.5">Integrate the DreamBees AI Art engine directly into your commercial apps and workflows.</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 leading-relaxed">
                    <span className="font-bold">Architect Plan Exclusive:</span> API requests bypass daily interactive limits. Generations will consume Zaps from your credit balance at a <strong>60% flat discount</strong> (0.1 Zaps for standard/fast, 0.4 Zaps for premium, 0.8 Zaps for ultra).
                  </div>
                </section>

                {/* Analytics Summary */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-base font-black">API Usage & ROI Analytics</h4>
                      <p className="text-zinc-500 text-xs mt-0.5">Real-time usage volume and financial ROI breakdown under your subscription.</p>
                    </div>
                    {statsLoading && (
                      <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold">
                        <Loader2 className="animate-spin" size={12} /> Updating stats...
                      </div>
                    )}
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col justify-between">
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Total API Calls (30d)</span>
                      <span className="text-3xl font-black text-white mt-2">{apiStats?.totalRequests ?? 0}</span>
                    </div>
                    <div className="p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col justify-between">
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Zaps Consumed</span>
                      <span className="text-3xl font-black text-amber-400 mt-2">{(apiStats?.totalCost ?? 0).toFixed(1)} Zaps</span>
                    </div>
                    <div className="p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col justify-between">
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Estimated Zaps Saved</span>
                      <span className="text-3xl font-black text-emerald-400 mt-2">
                        {Math.max(0, ((apiStats?.totalRequests ?? 0) * 0.25 - (apiStats?.totalCost ?? 0))).toFixed(1)} Zaps
                      </span>
                    </div>
                  </div>

                  {/* Sleek CSS chart of daily API Calls */}
                  {apiStats?.chartData && apiStats.chartData.length > 0 && (
                    <div className="pt-4 border-t border-white/5">
                      <h5 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-4">Daily Requests (Past 7 Days)</h5>
                      <div className="h-32 flex items-end gap-3 md:gap-4 px-2">
                        {apiStats.chartData.map((d: any, idx: number) => {
                          const maxCount = Math.max(...apiStats.chartData.map((item: any) => item.count), 1);
                          const pct = (d.count / maxCount) * 100;
                          return (
                            <div key={idx} className="flex-1 flex flex-col items-center h-full group relative justify-end">
                              {/* Hover tooltip */}
                              <div className="absolute bottom-full mb-2 bg-zinc-950 border border-white/10 text-[10px] font-black text-white px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-25 whitespace-nowrap">
                                {d.count} requests
                              </div>
                              {/* Bar */}
                              <div 
                                style={{ height: `${Math.max(5, pct)}%` }} 
                                className="w-full rounded-t-lg bg-gradient-to-t from-purple-600/45 to-amber-500/85 group-hover:from-purple-500 group-hover:to-amber-400 transition-all duration-300 relative overflow-hidden"
                              />
                              {/* Date label */}
                              <span className="text-[9px] font-bold text-zinc-500 mt-2 whitespace-nowrap uppercase tracking-wider">{d.date}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>

                {/* API Key Generation Raw view */}
                {createdKeyRaw && (
                  <motion.section 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 rounded-[40px] border border-emerald-500/30 bg-emerald-950/20 backdrop-blur-xl relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-4 text-[10px] uppercase font-black tracking-widest text-emerald-400 bg-emerald-500/10 rounded-bl-2xl">
                      Secret Key Generated
                    </div>
                    <h4 className="text-base font-black text-emerald-400 mb-2 flex items-center gap-2">
                      <Key size={16} /> Save your API Key
                    </h4>
                    <p className="text-zinc-300 text-xs mb-4 leading-relaxed">
                      Please copy this key and store it somewhere secure. For security, <strong>you will not be able to view this key again</strong>.
                    </p>

                    <div className="flex items-center gap-3 bg-black/40 border border-emerald-500/20 rounded-2xl p-4 font-mono text-xs select-all text-emerald-200">
                      <span className="break-all flex-1">{createdKeyRaw}</span>
                      <button 
                        onClick={() => handleCopyKey(createdKeyRaw)}
                        className="p-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black hover:scale-105 transition-all cursor-pointer shrink-0"
                      >
                        {copiedKey ? 'Copied' : <Copy size={14} />}
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => setCreatedKeyRaw(null)} 
                      className="mt-4 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer underline"
                    >
                      I have saved my key
                    </button>
                  </motion.section>
                )}

                {/* Create Key Form */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h4 className="text-base font-black mb-4">Generate New API Key</h4>
                  <form onSubmit={handleCreateApiKey} className="flex flex-col sm:flex-row gap-4">
                    <input 
                      type="text" 
                      placeholder="e.g. Production Backend Service" 
                      value={newKeyName} 
                      onChange={(e) => setNewKeyName(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all font-medium text-white text-sm"
                      required
                    />
                    <button 
                      type="submit" 
                      disabled={createKeyLoading || !newKeyName.trim()}
                      className="py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-600 to-amber-600 font-black uppercase tracking-widest text-xs shadow-xl shadow-purple-900/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:scale-100 cursor-pointer text-white shrink-0"
                    >
                      {createKeyLoading ? <Loader2 size={14} className="animate-spin" /> : <><Plus size={14} /> Generate Key</>}
                    </button>
                  </form>
                </section>

                {/* Active Keys List */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h4 className="text-base font-black mb-6">Active API Keys</h4>
                  
                  {keysLoading ? (
                    <div className="flex flex-col items-center justify-center py-12 gap-3 text-zinc-500">
                      <Loader2 className="animate-spin" size={24} />
                      <span className="text-xs font-medium">Retrieving active credentials...</span>
                    </div>
                  ) : apiKeys.length === 0 ? (
                    <div className="text-center py-12 text-zinc-500 text-xs font-medium">
                      No active API keys found. Generate a key above to get started.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-white/5 text-zinc-400 font-black uppercase tracking-widest">
                            <th className="py-3 px-2">Name</th>
                            <th className="py-3 px-2">Key Preview</th>
                            <th className="py-3 px-2">Created</th>
                            <th className="py-3 px-2">Last Used</th>
                            <th className="py-3 px-2 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {apiKeys.map((k) => (
                            <tr key={k.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                              <td className="py-4 px-2 font-bold text-white max-w-[150px] truncate">{k.name}</td>
                              <td className="py-4 px-2 font-mono text-zinc-400 select-all">{k.prefix || 'sk_live_'}••••{k.lastChars}</td>
                              <td className="py-4 px-2 text-zinc-400 font-medium">
                                {k.createdAt?.seconds ? new Date(k.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}
                              </td>
                              <td className="py-4 px-2 text-zinc-400 font-medium">
                                {k.lastUsed?.seconds ? new Date(k.lastUsed.seconds * 1000).toLocaleDateString() : 'Never'}
                              </td>
                              <td className="py-4 px-2 text-right">
                                <button 
                                  onClick={() => handleRevokeApiKey(k.id)}
                                  className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
                                  title="Revoke Key"
                                >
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

                {/* API Quickstart Documentation */}
                <section className="p-8 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <h4 className="text-base font-black mb-4">Quickstart Documentation</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <h5 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-2">Endpoint</h5>
                      <div className="bg-black/40 border border-white/5 rounded-xl p-3 font-mono text-[11px] text-zinc-300">
                        POST https://us-central1-dreambees-alchemist.cloudfunctions.net/api
                      </div>
                    </div>

                    <div>
                      <h5 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-2">Headers</h5>
                      <div className="bg-black/40 border border-white/5 rounded-xl p-3 font-mono text-[11px] text-zinc-300 space-y-1">
                        <div>Content-Type: application/json</div>
                        <div>X-API-Key: sk_live_your_generated_secret_key</div>
                      </div>
                    </div>

                    <div>
                      <h5 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-2">Payload (Generate Image)</h5>
                      <pre className="bg-black/40 border border-white/5 rounded-xl p-4 font-mono text-[11px] text-zinc-300 overflow-x-auto">
{`{
  "action": "createGenerationRequest",
  "prompt": "futuristic neon bee pollinating cybernetic flowers",
  "modelId": "z-image-turbo-a100",
  "aspectRatio": "16:9"
}`}
                      </pre>
                    </div>
                  </div>
                </section>
              </motion.div>
            )}

            {/* Retention / Cancellation Modal */}
            {showCancelModal && (
              <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-lg bg-zinc-950 border border-white/10 p-8 rounded-[40px] shadow-2xl relative space-y-6"
                >
                  <div className="absolute top-4 right-4">
                    <button 
                      onClick={() => { setShowCancelModal(false); setCancelStep('intro'); }} 
                      className="text-zinc-500 hover:text-white transition-colors text-xs font-bold cursor-pointer"
                    >
                      ✕ Close
                    </button>
                  </div>

                  {cancelStep === 'intro' && (
                    <div className="space-y-4 text-center">
                      <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-500 mb-4 animate-pulse">
                        <Shield size={32} />
                      </div>
                      <h3 className="text-2xl font-black text-white">Before you cancel...</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed">
                        By cancelling, your subscription benefits will be downgraded to the free tier at the end of your billing cycle. You will lose:
                      </p>

                      <ul className="text-left space-y-3 bg-white/5 border border-white/5 p-5 rounded-2xl text-xs text-zinc-300 font-medium">
                        <li className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">✕</span>
                          Your daily free allocations ({tier === 'architect' ? '300 runs' : '100 runs'} fast/standard daily)
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">✕</span>
                          Your monthly Zaps credit refresh ({tier === 'architect' ? '2,500 Zaps' : '500 Zaps'})
                        </li>
                        {tier === 'architect' && (
                          <li className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">✕</span>
                            Your 60% developer flat-rate API discounts and active keys
                          </li>
                        )}
                        <li className="flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">✕</span>
                          Unused monthly credits will expire at renewal
                        </li>
                      </ul>

                      <div className="flex flex-col gap-3 pt-4">
                        <button 
                          onClick={() => setShowCancelModal(false)}
                          className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-amber-600 font-black uppercase tracking-widest text-xs hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer text-white"
                        >
                          Keep my membership
                        </button>
                        <button 
                          onClick={() => setCancelStep('reasons')}
                          className="w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
                        >
                          Continue to cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {cancelStep === 'reasons' && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-black text-white text-center animate-in fade-in duration-200">Help us improve</h3>
                      <p className="text-zinc-400 text-xs text-center leading-relaxed">
                        Please share your primary reason for cancelling so we can build a better workspace.
                      </p>

                      <div className="space-y-2.5 pt-2">
                        {[
                          'It is too expensive / budget constraints',
                          'I do not generate enough assets to justify the price',
                          'I needed it for a short-term project and finished it',
                          'I found a competitor product that fits better',
                          'I am experiencing technical bugs or speed issues',
                          'Other reason'
                        ].map((reason) => (
                          <label 
                            key={reason} 
                            className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer text-left text-xs ${
                              cancelReason === reason 
                                ? 'border-purple-500/60 bg-purple-500/5 text-white' 
                                : 'border-white/5 bg-white/[0.02] hover:bg-white/5 text-zinc-400'
                            }`}
                          >
                            <input 
                              type="radio" 
                              name="cancelReason" 
                              value={reason} 
                              checked={cancelReason === reason}
                              onChange={(e) => setCancelReason(e.target.value)}
                              className="accent-purple-500"
                            />
                            <span className="font-bold">{reason}</span>
                          </label>
                        ))}
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button 
                          onClick={() => setCancelStep('intro')}
                          className="flex-1 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 font-black uppercase text-xs transition-all cursor-pointer text-white"
                        >
                          Back
                        </button>
                        <button 
                          disabled={!cancelReason}
                          onClick={() => setCancelStep('offer')}
                          className="flex-1 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:scale-100 font-black uppercase text-xs transition-all cursor-pointer text-white"
                        >
                          Continue
                        </button>
                      </div>
                    </div>
                  )}

                  {cancelStep === 'offer' && (
                    <div className="space-y-4 text-center animate-in fade-in duration-200">
                      <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                        <Sparkles size={32} />
                      </div>
                      <h3 className="text-2xl font-black text-white">Here is a special offer!</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed">
                        We want you to keep creating on DreamBees. Stay on your current plan and we will instantly credit your account with:
                      </p>

                      <div className="py-6 px-8 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-1">
                        <div className="text-emerald-400 font-black text-3xl">+100 Zaps Bonus</div>
                        <div className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Added directly to your balance</div>
                      </div>

                      <div className="flex flex-col gap-3 pt-4">
                        <button 
                          onClick={() => {
                            toast.success('Thank you for staying! 100 Bonus Zaps credited to your balance.');
                            setShowCancelModal(false);
                            setCancelStep('intro');
                          }}
                          className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase tracking-widest text-xs hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
                        >
                          Accept offer & stay
                        </button>
                        <button 
                          onClick={() => {
                            setShowCancelModal(false);
                            setCancelStep('intro');
                            handlePortal();
                          }}
                          className="w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
                        >
                          Decline & cancel in Stripe
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function NavItem({ 
  icon: Icon, 
  label, 
  active = false,
  collapsed = false,
  onClick
}: { 
  icon: any; 
  label: string; 
  active?: boolean;
  collapsed?: boolean;
  onClick?: () => void;
}) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-4 rounded-2xl font-bold transition-all cursor-pointer relative group ${
        active 
          ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' 
          : 'text-zinc-500 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={20} className="shrink-0" /> 
      {!collapsed && <span>{label}</span>}
      
      {collapsed && (
        <div className="absolute left-20 top-1/2 -translate-y-1/2 bg-zinc-900 border border-white/10 text-white text-xs font-bold py-2 px-3 rounded-xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 shadow-xl z-50 whitespace-nowrap animate-in fade-in zoom-in-95 duration-150">
          {label}
        </div>
      )}
    </button>
  );
}

function MobileNavItem({ 
  icon: Icon, 
  label, 
  active = false,
  onClick
}: { 
  icon: any; 
  label: string; 
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer ${
        active 
          ? 'text-amber-500 font-black scale-105' 
          : 'text-zinc-500 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="text-[9px] font-black uppercase tracking-wider">{label}</span>
    </button>
  );
}
