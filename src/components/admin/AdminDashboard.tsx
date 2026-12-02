"use client";

import React, { useState, useEffect } from "react";
import { Gift, AgentUser } from "@/types/database";
import {
  fetchAllGiftsWithStatus,
  deleteGiftById,
  saveGift,
  syncLocalGiftsToCloud,
} from "@/lib/supabase";
import { OCCASION_TEMPLATES } from "@/lib/occasions";
import GiftBuilder from "./GiftBuilder";
import {
  Sparkles,
  Heart,
  Plus,
  Copy,
  Check,
  ExternalLink,
  Trash2,
  Eye,
  EyeOff,
  Users,
  Gift as GiftIcon,
  Clock,
  TrendingUp,
  Search,
  LogOut,
  Shield,
  Cloud,
  RefreshCw,
  X,
  Calendar,
  CalendarPlus,
  Pencil,
  User as UserIcon,
  Wallet,
  Power,
  ChevronRight,
} from "lucide-react";

interface AdminDashboardProps {
  currentUser: {
    username: string;
    role: "admin" | "agent";
  };
  onLogout: () => void;
}

function formatDateTime(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function formatShortDate(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function AdminDashboard({ currentUser, onLogout }: AdminDashboardProps) {
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [loading, setLoading] = useState(true);
  const [cloudConnected, setCloudConnected] = useState<boolean | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showBuilder, setShowBuilder] = useState(false);
  const [editingGift, setEditingGift] = useState<Gift | null>(null);
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const [updatingModal, setUpdatingModal] = useState(false);
  const [modalNotice, setModalNotice] = useState("");
  const [activeTab, setActiveTab] = useState<"gifts" | "agents">("gifts");

  // Copy tracking & visible passcodes
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [visiblePasscodes, setVisiblePasscodes] = useState<Record<string, boolean>>({});

  // Sub-agents state
  const [agents, setAgents] = useState<AgentUser[]>([
    {
      id: "agent-1",
      username: "agent_su",
      role: "agent",
      quota: 20,
      created_gifts_count: 5,
      is_active: true,
      created_at: new Date().toISOString(),
    },
  ]);
  const [newAgentName, setNewAgentName] = useState("");
  const [newAgentQuota, setNewAgentQuota] = useState(15);

  const loadData = async (autoSync = false) => {
    setLoading(true);
    const res = await fetchAllGiftsWithStatus();
    setGifts(res.gifts);
    setCloudConnected(res.cloudConnected);
    setLoading(false);

    if (autoSync && res.cloudConnected) {
      const synced = await syncLocalGiftsToCloud();
      if (synced.syncedCount > 0) {
        const refreshed = await fetchAllGiftsWithStatus();
        setGifts(refreshed.gifts);
        setSyncMessage(`☁️ စက်ထဲရှိ Gift ${synced.syncedCount} ခုကို Cloud သို့ အလိုအလျောက် Sync တင်ပြီးပါပြီ!`);
        setTimeout(() => setSyncMessage(""), 5000);
      }
    }
  };

  const handleManualSync = async () => {
    setSyncing(true);
    setSyncMessage("");
    const synced = await syncLocalGiftsToCloud();
    const refreshed = await fetchAllGiftsWithStatus();
    setGifts(refreshed.gifts);
    setCloudConnected(refreshed.cloudConnected);
    setSyncing(false);
    if (refreshed.cloudConnected) {
      setSyncMessage(
        synced.syncedCount > 0
          ? `☁️ Gift ${synced.syncedCount} ခုကို Cloud သို့ Sync တင်ပြီးပါပြီ!`
          : "☁️ Cloud Database နှင့် အားလုံး တူညီနေပါပြီ!"
      );
    } else {
      setSyncMessage(`⚠️ Cloud မချိတ်ဆက်နိုင်သေးပါ (${refreshed.cloudError || "Check Supabase"})`);
    }
    setTimeout(() => setSyncMessage(""), 5000);
  };

  useEffect(() => {
    loadData(true);
  }, []);

  const handleCopy = (slug: string, id: string) => {
    const url = `${window.location.origin}/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const togglePasscodeVisibility = (id: string) => {
    setVisiblePasscodes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDelete = async (id: string, slug?: string) => {
    if (confirm("ဤလက်ဆောင်လင့်ခ်ကို အမှန်တကယ် ဖျက်ပစ်လိုပါသလား?")) {
      await deleteGiftById(id, slug);
      setGifts((prev) => prev.filter((g) => g.id !== id));
      if (selectedGift?.id === id) {
        setSelectedGift(null);
      }
    }
  };

  const updateGiftQuickly = async (updated: Gift, successMsg: string) => {
    setUpdatingModal(true);
    setModalNotice("");
    const res = await saveGift(updated);
    const finalGift = res.gift || updated;
    setGifts((prev) =>
      prev.map((g) => (g.id === updated.id || g.slug === updated.slug ? finalGift : g))
    );
    setSelectedGift(finalGift);
    setUpdatingModal(false);
    setModalNotice(successMsg);
    setTimeout(() => setModalNotice(""), 3500);
  };

  const handleTogglePayment = (gift: Gift, nextStatus: "paid" | "unpaid") => {
    const updated: Gift = {
      ...gift,
      theme_config: {
        ...gift.theme_config,
        paymentStatus: nextStatus,
      },
    };
    updateGiftQuickly(
      updated,
      nextStatus === "paid"
        ? "✅ ငွေရှင်းပြီး (Paid) အဖြစ် မှတ်သားပြီးပါပြီ"
        : "⏳ ငွေမရှင်းရသေး (Unpaid) အဖြစ် ပြောင်းပြီးပါပြီ"
    );
  };

  const handleTogglePause = (gift: Gift, shouldPause: boolean) => {
    const updated: Gift = {
      ...gift,
      theme_config: {
        ...gift.theme_config,
        isPaused: shouldPause,
      },
    };
    updateGiftQuickly(
      updated,
      shouldPause
        ? "⏸ လင့်ခ်ကို ယာယီပိတ်ထားပြီးပါပြီ"
        : "🟢 လင့်ခ်ကို ပြန်လည်ဖွင့်ပေးပြီးပါပြီ"
    );
  };

  const handleExtendExpiry = (gift: Gift) => {
    const currentExpiryMs = new Date(gift.expires_at).getTime();
    const baseMs = Math.max(Date.now(), Number.isNaN(currentExpiryMs) ? Date.now() : currentExpiryMs);
    const nextExpiry = new Date(baseMs + 10 * 24 * 60 * 60 * 1000).toISOString();
    const updated: Gift = {
      ...gift,
      expires_at: nextExpiry,
    };
    updateGiftQuickly(updated, "✨ သက်တမ်း +၁၀ ရက် ထပ်တိုးပြီးပါပြီ!");
  };

  const handleOpenEdit = (gift: Gift) => {
    setSelectedGift(null);
    setEditingGift(gift);
    setShowBuilder(true);
  };

  const handleCreateAgent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAgentName) return;
    const newAgent: AgentUser = {
      id: `agent-${Date.now()}`,
      username: newAgentName.trim(),
      role: "agent",
      quota: newAgentQuota,
      created_gifts_count: 0,
      is_active: true,
      created_at: new Date().toISOString(),
    };
    setAgents((prev) => [...prev, newAgent]);
    setNewAgentName("");
  };

  const filteredGifts = gifts.filter(
    (g) =>
      g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.recipient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.sender_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalViews = gifts.reduce((acc, g) => acc + (g.views_count || 0), 0);
  const activeGifts = gifts.filter(
    (g) => new Date(g.expires_at).getTime() > Date.now() && !g.theme_config?.isPaused
  );

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#0f0b17] text-gray-900 dark:text-neutral-100">
      {/* Top Navbar (Mobile Responsive) */}
      <header className="sticky top-0 z-30 bg-white/85 dark:bg-[#161024]/85 backdrop-blur-md border-b border-gray-200/60 dark:border-neutral-800 px-3 sm:px-6 md:px-8 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-rose-500/20 shrink-0">
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
          </div>
          <div className="min-w-0">
            <h1 className="font-serif font-black text-sm sm:text-lg tracking-tight bg-gradient-to-r from-rose-600 to-pink-500 bg-clip-text text-transparent truncate">
              CupidYoon Studio
            </h1>
            <p className="text-[10px] text-gray-400 truncate">
              {currentUser.role === "admin" ? "Master Admin (Yoon)" : `Agent (${currentUser.username})`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            onClick={handleManualSync}
            disabled={syncing}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border text-[11px] sm:text-xs font-semibold transition cursor-pointer ${
              cloudConnected
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                : "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300"
            }`}
            title="Cloud Database နှင့် Sync ပြုလုပ်မည်"
          >
            {syncing ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Cloud className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {syncing ? "Syncing..." : cloudConnected ? "Cloud Synced" : "Cloud Sync"}
            </span>
          </button>

          <button
            onClick={() => {
              setEditingGift(null);
              setShowBuilder(true);
            }}
            className="flex items-center gap-1 px-3 sm:px-4 py-2 rounded-xl bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] font-bold text-[11px] sm:text-xs shadow-lg shadow-[#7A1E2E]/25 active:scale-95 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">လက်ဆောင်အသစ် ဖန်တီးမည်</span>
            <span className="sm:hidden">အသစ်</span>
          </button>

          <button
            onClick={onLogout}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-neutral-800 transition cursor-pointer"
            title="အကောင့်မှ ထွက်မည်"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto p-3.5 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
        {syncMessage && (
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold text-center animate-in fade-in">
            {syncMessage}
          </div>
        )}

        {/* Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#1a1329] border border-gray-200/80 dark:border-neutral-800 shadow-sm">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] sm:text-xs text-gray-500">စုစုပေါင်း Gifts</span>
              <GiftIcon className="w-4 h-4 text-rose-500" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono">{gifts.length}</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#1a1329] border border-gray-200/80 dark:border-neutral-800 shadow-sm">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] sm:text-xs text-gray-500">Active Links</span>
              <Sparkles className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-500">
              {activeGifts.length}
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#1a1329] border border-gray-200/80 dark:border-neutral-800 shadow-sm">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] sm:text-xs text-gray-500">Total Views</span>
              <TrendingUp className="w-4 h-4 text-blue-500" />
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono">{totalViews}</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#1a1329] border border-gray-200/80 dark:border-neutral-800 shadow-sm">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] sm:text-xs text-gray-500">Link Expiry</span>
              <Clock className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-[11px] sm:text-xs font-semibold text-amber-500 mt-1.5">
              Auto 10 Days Policy
            </div>
          </div>
        </div>

        {/* Tab Switcher for Admin */}
        {currentUser.role === "admin" && (
          <div className="flex gap-2 border-b border-gray-200 dark:border-neutral-800 pb-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab("gifts")}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "gifts"
                  ? "bg-rose-500 text-white"
                  : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
              }`}
            >
              <GiftIcon className="w-3.5 h-3.5" />
              <span>Gifts စီမံခန့်ခွဲမှု</span>
            </button>
            <button
              onClick={() => setActiveTab("agents")}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "agents"
                  ? "bg-rose-500 text-white"
                  : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Agent အကောင့်များ</span>
            </button>
          </div>
        )}

        {/* Tab 1: Gifts Manager */}
        {activeTab === "gifts" && (
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-white dark:bg-[#1a1329] border border-gray-200/80 dark:border-neutral-800 w-full sm:max-w-md">
              <Search className="w-4 h-4 text-gray-400 ml-1.5 shrink-0" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="လင့်ခ်၊ ခေါင်းစဉ် သို့မဟုတ် နာမည်ဖြင့် ရှာဖွေပါ..."
                className="w-full bg-transparent text-xs outline-none px-1.5"
              />
            </div>

            {/* Gifts Grid */}
            {loading ? (
              <div className="text-center py-12 text-xs text-gray-400">
                Gifts များကို ဆွဲတင်နေပါသည်...
              </div>
            ) : filteredGifts.length === 0 ? (
              <div className="text-center py-14 bg-white dark:bg-[#1a1329] rounded-3xl border border-gray-200 dark:border-neutral-800 px-4">
                <GiftIcon className="w-12 h-12 text-rose-300 mx-auto mb-2" />
                <h3 className="text-sm font-bold mb-1">လက်ဆောင်လင့်ခ် မရှိသေးပါ</h3>
                <p className="text-xs text-gray-400 mb-4">
                  Customer အတွက် ပထမဆုံး Gift link လေး စတင်ဖန်တီးလိုက်ပါ
                </p>
                <button
                  onClick={() => {
                    setEditingGift(null);
                    setShowBuilder(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-rose-500 text-white text-xs font-bold cursor-pointer"
                >
                  + Create Gift
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                {filteredGifts.map((gift) => {
                  const isExpired = new Date(gift.expires_at).getTime() < Date.now();
                  const isPaused = Boolean(gift.theme_config?.isPaused);
                  const isPaid = gift.theme_config?.paymentStatus === "paid";
                  const daysLeft = Math.max(
                    0,
                    Math.ceil(
                      (new Date(gift.expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                    )
                  );

                  return (
                    <div
                      key={gift.id}
                      onClick={() => {
                        setModalNotice("");
                        setSelectedGift(gift);
                      }}
                      className={`group bg-white dark:bg-[#1a1329] rounded-3xl p-4 sm:p-5 border shadow-sm flex flex-col justify-between transition cursor-pointer active:scale-[0.99] ${
                        isPaused
                          ? "border-amber-300/80 dark:border-amber-700/50 opacity-90"
                          : "border-gray-200/80 dark:border-neutral-800 hover:border-rose-300 hover:shadow-md"
                      }`}
                    >
                      <div>
                        {/* Top Badges Row */}
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                isPaused
                                  ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                                  : isExpired
                                  ? "bg-red-500/10 text-red-500"
                                  : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              }`}
                            >
                              {isPaused
                                ? "⏸ ပိတ်ထား"
                                : isExpired
                                ? "Expired"
                                : `${daysLeft} Days Left`}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                isPaid
                                  ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                  : "bg-gray-100 dark:bg-neutral-800 text-gray-500 dark:text-gray-400"
                              }`}
                            >
                              {isPaid ? "💰 Paid" : "⏳ Unpaid"}
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-400 font-mono truncate max-w-[105px]">
                            /{gift.slug}
                          </span>
                        </div>

                        <h3 className="font-serif font-bold text-sm text-gray-900 dark:text-white mb-1 truncate">
                          {gift.title}
                        </h3>
                        <p className="text-xs text-rose-500 font-medium mb-2 truncate">
                          To: {gift.recipient_name} • From: {gift.sender_name}
                        </p>

                        {/* Created Time & Detail Hint */}
                        <div className="flex items-center justify-between text-[11px] text-gray-400 mb-3">
                          <span className="inline-flex items-center gap-1 truncate">
                            <Calendar className="w-3 h-3 shrink-0" />
                            <span>{formatShortDate(gift.created_at)}</span>
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-rose-500/80 font-semibold shrink-0 group-hover:translate-x-0.5 transition-transform">
                            <span>အသေးစိတ်</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>

                        {/* Passcode Box */}
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center justify-between p-2 rounded-xl bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-neutral-800 mb-3.5 text-xs font-mono"
                        >
                          <span className="text-gray-400 text-[11px]">Passcode:</span>
                          <div className="flex items-center gap-1 font-bold text-rose-600 dark:text-rose-400">
                            <span>
                              {visiblePasscodes[gift.id] ? gift.passcode : "••••"}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePasscodeVisibility(gift.id);
                              }}
                              className="text-gray-400 hover:text-gray-600 ml-1 p-1 cursor-pointer"
                            >
                              {visiblePasscodes[gift.id] ? (
                                <EyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <Eye className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-between border-t border-gray-100 dark:border-neutral-800 pt-3"
                      >
                        <button
                          onClick={() => handleCopy(gift.slug, gift.id)}
                          className="flex items-center gap-1 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:text-rose-500 py-1 cursor-pointer"
                        >
                          {copiedId === gift.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                              <span className="text-emerald-500">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>

                        <div className="flex items-center gap-1.5">
                          <a
                            href={`/${gift.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-500 hover:text-rose-500 transition"
                            title="Preview Link"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => handleDelete(gift.id, gift.slug)}
                            className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Agent Management */}
        {activeTab === "agents" && currentUser.role === "admin" && (
          <div className="space-y-6">
            <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#1a1329] border border-gray-200/80 dark:border-neutral-800 shadow-sm max-w-lg">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-4 h-4 text-rose-500" />
                <h3 className="font-bold text-sm">Agent အကောင့် အသစ်ဖွင့်ပေးရန်</h3>
              </div>
              <form onSubmit={handleCreateAgent} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">
                    Agent အမည် (Username)
                  </label>
                  <input
                    type="text"
                    value={newAgentName}
                    onChange={(e) => setNewAgentName(e.target.value)}
                    placeholder="agent_thida"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-transparent text-xs outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">
                    လင့်ခ် ပြုလုပ်ခွင့် Quota (အရေအတွက် ကန့်သတ်ချက်)
                  </label>
                  <input
                    type="number"
                    value={newAgentQuota}
                    onChange={(e) => setNewAgentQuota(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-neutral-700 bg-transparent text-xs outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs shadow-md transition cursor-pointer"
                >
                  Agent အကောင့် ဖန်တီးမည် ✨
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {agents.map((ag) => (
                <div
                  key={ag.id}
                  className="p-5 rounded-3xl bg-white dark:bg-[#1a1329] border border-gray-200/80 dark:border-neutral-800 shadow-sm flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white">
                      {ag.username}
                    </h4>
                    <span className="text-[11px] text-gray-400">
                      ဖန်တီးပြီးသော Gifts: {ag.created_gifts_count} / {ag.quota} Quota
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ================= GIFT DETAIL POP-UP MODAL (MOBILE-FIRST) ================= */}
      {selectedGift && (() => {
        const isExpired = new Date(selectedGift.expires_at).getTime() < Date.now();
        const isPaused = Boolean(selectedGift.theme_config?.isPaused);
        const isPaid = selectedGift.theme_config?.paymentStatus === "paid";
        const daysLeft = Math.max(
          0,
          Math.ceil(
            (new Date(selectedGift.expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
          )
        );
        const eventTpl =
          selectedGift.event_type && selectedGift.event_type !== "custom"
            ? OCCASION_TEMPLATES[selectedGift.event_type]
            : null;

        return (
          <div
            onClick={() => setSelectedGift(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-lg bg-white dark:bg-[#1a1329] rounded-t-[2rem] sm:rounded-[2rem] max-h-[90dvh] flex flex-col overflow-hidden shadow-2xl border-t sm:border border-gray-200/80 dark:border-neutral-800 animate-in slide-in-from-bottom-4 sm:zoom-in-95 duration-200"
            >
              {/* Mobile Drag Pill */}
              <div className="w-10 h-1 rounded-full bg-gray-300 dark:bg-neutral-700 mx-auto mt-2.5 sm:hidden shrink-0" />

              {/* Sticky Modal Header */}
              <div className="px-5 pt-3.5 pb-3.5 border-b border-gray-100 dark:border-neutral-800 flex items-start justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap mb-1">
                    {eventTpl && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-[10px] font-bold">
                        {eventTpl.label}
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-gray-400">
                      /{selectedGift.slug}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-base sm:text-lg text-gray-900 dark:text-white leading-snug truncate">
                    {selectedGift.title}
                  </h3>
                  <p className="text-xs text-rose-500 font-medium mt-0.5">
                    To: {selectedGift.recipient_name} • From: {selectedGift.sender_name}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedGift(null)}
                  className="p-2 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-500 hover:text-gray-800 dark:hover:text-white shrink-0 cursor-pointer"
                  aria-label="ပိတ်မည်"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Modal Body */}
              <div className="overflow-y-auto px-5 py-4 space-y-4 flex-1">
                {modalNotice && (
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold text-center animate-in fade-in">
                    {modalNotice}
                  </div>
                )}

                {/* 2x2 Info Grid: Created Time, Expire Date, Views, Creator */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-2xl bg-gray-50 dark:bg-black/25 border border-gray-200/70 dark:border-neutral-800">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 mb-1">
                      <Calendar className="w-3.5 h-3.5 text-rose-500" />
                      <span>ဖန်တီးချိန် (Created)</span>
                    </div>
                    <div className="text-xs font-bold text-gray-800 dark:text-gray-100 leading-snug">
                      {formatDateTime(selectedGift.created_at)}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-gray-50 dark:bg-black/25 border border-gray-200/70 dark:border-neutral-800">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 mb-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>သက်တမ်းကုန်ရက် (Expires)</span>
                    </div>
                    <div className="text-xs font-bold text-gray-800 dark:text-gray-100 leading-snug">
                      {formatDateTime(selectedGift.expires_at)}
                    </div>
                    <div
                      className={`text-[10px] font-bold mt-0.5 ${
                        isExpired ? "text-red-500" : "text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {isExpired ? "သက်တမ်းကုန်ပြီး" : `ကျန်ရှိချိန် — ${daysLeft} ရက်`}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-gray-50 dark:bg-black/25 border border-gray-200/70 dark:border-neutral-800">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 mb-1">
                      <TrendingUp className="w-3.5 h-3.5 text-blue-500" />
                      <span>ဝင်ကြည့်မှု (Views)</span>
                    </div>
                    <div className="text-sm font-bold font-mono text-gray-800 dark:text-gray-100">
                      {selectedGift.views_count || 0}{" "}
                      <span className="text-[11px] font-sans font-normal text-gray-400">ကြိမ်</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-gray-50 dark:bg-black/25 border border-gray-200/70 dark:border-neutral-800">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 mb-1">
                      <UserIcon className="w-3.5 h-3.5 text-purple-500" />
                      <span>ဖန်တီးသူ (Creator)</span>
                    </div>
                    <div className="text-xs font-bold text-gray-800 dark:text-gray-100 truncate">
                      {selectedGift.created_by || "yoon"}
                    </div>
                  </div>
                </div>

                {/* Passcode & Quick Link Strip */}
                <div className="p-3 rounded-2xl bg-rose-500/5 border border-rose-500/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-center justify-between sm:justify-start gap-2">
                    <span className="text-xs text-gray-500">Passcode:</span>
                    <div className="flex items-center gap-1.5 font-mono font-bold text-sm text-rose-600 dark:text-rose-400">
                      <span>
                        {visiblePasscodes[selectedGift.id] ? selectedGift.passcode : "••••"}
                      </span>
                      <button
                        onClick={() => togglePasscodeVisibility(selectedGift.id)}
                        className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
                      >
                        {visiblePasscodes[selectedGift.id] ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(selectedGift.slug, selectedGift.id)}
                      className="flex-1 sm:flex-initial px-3 py-2 rounded-xl bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition"
                    >
                      {copiedId === selectedGift.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-emerald-600">ကူးပြီး!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Link ကူးမည်</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`/${selectedGift.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-2 rounded-xl bg-[#7A1E2E] text-white text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-95 transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>ဖွင့်ကြည့်</span>
                    </a>
                  </div>
                </div>

                {/* 💰 Paid / Unpaid Toggle */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 flex items-center gap-1.5">
                    <Wallet className="w-3.5 h-3.5 text-emerald-600" />
                    <span>ငွေရှင်းမှု အခြေအနေ (Payment Status)</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={updatingModal}
                      onClick={() => handleTogglePayment(selectedGift, "paid")}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer active:scale-[0.98] ${
                        isPaid
                          ? "bg-emerald-500 text-white border-emerald-500 shadow-sm"
                          : "bg-white dark:bg-neutral-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-neutral-700"
                      }`}
                    >
                      ✅ ငွေရှင်းပြီး (Paid)
                    </button>
                    <button
                      type="button"
                      disabled={updatingModal}
                      onClick={() => handleTogglePayment(selectedGift, "unpaid")}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer active:scale-[0.98] ${
                        !isPaid
                          ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                          : "bg-white dark:bg-neutral-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-neutral-700"
                      }`}
                    >
                      ⏳ မရှင်းရသေး (Unpaid)
                    </button>
                  </div>
                </div>

                {/* 🔌 Active / Pause Link Toggle */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 flex items-center gap-1.5">
                    <Power className="w-3.5 h-3.5 text-rose-500" />
                    <span>လင့်ခ် ဖွင့်/ပိတ် အခြေအနေ (Link Status)</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={updatingModal}
                      onClick={() => handleTogglePause(selectedGift, false)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer active:scale-[0.98] ${
                        !isPaused
                          ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                          : "bg-white dark:bg-neutral-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-neutral-700"
                      }`}
                    >
                      🟢 ဖွင့်ထားမည် (Active)
                    </button>
                    <button
                      type="button"
                      disabled={updatingModal}
                      onClick={() => handleTogglePause(selectedGift, true)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer active:scale-[0.98] ${
                        isPaused
                          ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                          : "bg-white dark:bg-neutral-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-neutral-700"
                      }`}
                    >
                      ⏸ ယာယီပိတ်မည် (Pause)
                    </button>
                  </div>
                </div>

                {/* Primary Management Buttons: Extend +10 Days & Edit Gift */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    disabled={updatingModal}
                    onClick={() => handleExtendExpiry(selectedGift)}
                    className="w-full py-3 px-4 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
                  >
                    <CalendarPlus className="w-4 h-4" />
                    <span>သက်တမ်း +၁၀ ရက် ထပ်တိုးမည်</span>
                  </button>

                  <button
                    type="button"
                    disabled={updatingModal}
                    onClick={() => handleOpenEdit(selectedGift)}
                    className="w-full py-3 px-4 rounded-2xl bg-[#7A1E2E] hover:bg-[#5B1320] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition active:scale-[0.98] cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                    <span>စာလွှာ ပြန်ပြင်မည် (Edit)</span>
                  </button>
                </div>

                {/* Secondary Delete Button */}
                <div className="pt-2 border-t border-gray-100 dark:border-neutral-800 flex justify-end">
                  <button
                    type="button"
                    disabled={updatingModal}
                    onClick={() => handleDelete(selectedGift.id, selectedGift.slug)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>ဤလက်ဆောင်လင့်ခ်ကို ဖျက်မည်</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Gift Builder Modal (Create or Edit) */}
      {showBuilder && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in">
          <div className="w-full max-w-2xl my-3 sm:my-8">
            <GiftBuilder
              initialGift={editingGift}
              onCancel={() => {
                setShowBuilder(false);
                setEditingGift(null);
              }}
              onSuccess={(savedGift) => {
                setGifts((prev) => {
                  const exists = prev.some(
                    (g) => g.id === savedGift.id || g.slug === savedGift.slug
                  );
                  if (exists) {
                    return prev.map((g) =>
                      g.id === savedGift.id || g.slug === savedGift.slug ? savedGift : g
                    );
                  }
                  return [savedGift, ...prev];
                });
              }}
              currentUserRole={currentUser.role}
            />
          </div>
        </div>
      )}
    </div>
  );
}
