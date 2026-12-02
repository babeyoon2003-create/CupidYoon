"use client";

import React, { useState, useEffect } from "react";
import { Gift } from "@/types/database";
import { fetchGiftBySlug } from "@/lib/supabase";
import { getDemoGiftBySlug } from "@/lib/occasions";
import TeaserScreen from "@/components/gift/TeaserScreen";
import FullGiftView from "@/components/gift/FullGiftView";
import { Frown, PauseCircle } from "lucide-react";
import Link from "next/link";

interface GiftClientViewProps {
  slug: string;
}

function getDemoFallback(slug: string): Gift | null {
  return getDemoGiftBySlug(slug);
}

export default function GiftClientView({ slug }: GiftClientViewProps) {
  const [gift, setGift] = useState<Gift | null>(null);
  const [loading, setLoading] = useState(true);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    let active = true;

    const safetyTimer = setTimeout(() => {
      if (active) {
        const fallback = getDemoFallback(slug);
        if (fallback) {
          setGift((prev) => prev || fallback);
        }
        setLoading(false);
      }
    }, 1500);

    const loadGift = async () => {
      try {
        const data = await fetchGiftBySlug(slug);
        if (active) {
          if (data) {
            setGift(data);
            if (!data.teaser_enabled) {
              setIsUnlocked(true);
            }
          } else {
            const demo = getDemoFallback(slug);
            if (demo) setGift(demo);
          }
        }
      } catch (err) {
        console.error("Gift load error:", err);
        const demo = getDemoFallback(slug);
        if (demo && active) setGift(demo);
      } finally {
        if (active) {
          setLoading(false);
          clearTimeout(safetyTimer);
        }
      }
    };

    loadGift();

    return () => {
      active = false;
      clearTimeout(safetyTimer);
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 linen-table text-[#1A110E]">
        <div className="w-12 h-12 rounded-full border-4 border-[#7A1E2E] border-t-transparent animate-spin mb-4" />
        <p className="text-sm text-[#5C4938] font-medium">
          မေတ္တာစာလွှာလေးကို ဖွင့်လှစ်နေပါသည်... ✨
        </p>
      </div>
    );
  }

  if (!gift) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 linen-table text-[#1A110E] text-center">
        <Frown className="w-14 h-14 text-[#7A1E2E] mb-4 animate-bounce" />
        <h2 className="text-xl font-bold mb-2">
          စာလွှာလင့်ခ်ကို ရှာမတွေ့ပါ
        </h2>
        <p className="text-xs text-[#6E5A47] max-w-sm mb-6 leading-relaxed">
          လင့်ခ်စာလုံးပေါင်း မှားယွင်းနေခြင်း သို့မဟုတ် လက်ဆောင်လင့်ခ်ကို ဖယ်ရှားလိုက်ခြင်း ဖြစ်နိုင်ပါသည်။
        </p>
        <Link
          href="/"
          className="px-6 py-2.5 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] font-semibold text-xs shadow-lg transition"
        >
          မူလစာမျက်နှာသို့ သွားမည်
        </Link>
      </div>
    );
  }

  if (gift.theme_config?.isPaused || !gift.is_active) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-5 diorama-silk text-[#3A2324] text-center">
        <div className="max-w-sm w-full diorama-3d-card rounded-[2rem] p-7 border-2 border-white">
          <PauseCircle className="w-14 h-14 text-[#9E334B] mx-auto mb-3" />
          <h2 className="text-xl font-bold mb-2">
            လက်ဆောင်လင့်ခ် ယာယီပိတ်ထားပါသည်
          </h2>
          <p className="text-xs text-[#6E5A5B] leading-relaxed mb-5">
            ဤစာလွှာလင့်ခ်ကို စီမံခန့်ခွဲသူမှ ခေတ္တပိတ်ထားပါသည်။ ပြန်လည်ဖွင့်ပေးရန် ပေးပို့သူ သို့မဟုတ် CupidYoon ထံ ဆက်သွယ်ပေးပါနော် 💌
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-2.5 rounded-full bg-[#9E334B] hover:bg-[#7A1E2E] text-white font-semibold text-xs shadow-md transition"
          >
            မူလစာမျက်နှာသို့ သွားမည်
          </Link>
        </div>
      </div>
    );
  }

  const isExpired = new Date(gift.expires_at).getTime() < Date.now();

  if (gift.teaser_enabled && !isUnlocked) {
    return (
      <TeaserScreen
        gift={gift}
        isExpired={isExpired}
        onUnlock={() => setIsUnlocked(true)}
      />
    );
  }

  return <FullGiftView gift={gift} />;
}
