"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Sparkles, RotateCw } from "lucide-react";

interface GachaponMomentProps {
  recipientName: string;
  coupons?: string[];
}

const DEFAULT_COUPONS = [
  "🍜 အကြိုက်ဆုံး အစားအစာ တစ်နပ် အခမဲ့ ဝယ်ကျွေးခွင့်",
  "🎬 ရုပ်ရှင်အတူကြည့်မယ့် VIP လက်မှတ် (မုန့်အပြည့်အစုံ)",
  "🤍 စိတ်ဆိုးပြေလက်မှတ် — ဘယ်အချိန်သုံးသုံး ချက်ချင်းပြန်ချော့မယ်",
  "☕ မနက်ခင်း ကော်ဖီတစ်ခွက် အိမ်အရောက် ပို့ပေးခွင့်",
  "🛍️ လိုချင်တဲ့ လက်ဆောင်လေးတစ်ခု စိတ်ကြိုက်ရွေးချယ်ခွင့်",
];

const CAPSULE_COLORS = [
  { top: "#F472B6", bottom: "#FFF1F2" },
  { top: "#FBBF24", bottom: "#FFFBEB" },
  { top: "#A78BFA", bottom: "#F5F3FF" },
  { top: "#34D399", bottom: "#ECFDF5" },
  { top: "#FB7185", bottom: "#FFE4E6" },
];

export default function GachaponMoment({
  recipientName,
  coupons = DEFAULT_COUPONS,
}: GachaponMomentProps) {
  const list = coupons && coupons.length > 0 ? coupons : DEFAULT_COUPONS;
  const [isCranking, setIsCranking] = useState(false);
  const [drawIdx, setDrawIdx] = useState<number | null>(null);
  const [drawCount, setDrawCount] = useState(0);

  const handleCrank = () => {
    if (isCranking) return;
    setIsCranking(true);
    setDrawIdx(null);

    setTimeout(() => {
      const next = drawCount % list.length;
      setDrawIdx(next);
      setDrawCount((c) => c + 1);
      setIsCranking(false);
      try {
        confetti({
          particleCount: 65,
          spread: 70,
          origin: { y: 0.65 },
          colors: ["#F472B6", "#FBBF24", "#A78BFA", "#FB7185"],
        });
      } catch {}
    }, 850);
  };

  return (
    <div className="w-full max-w-md mx-auto px-3 select-none text-center">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9E334B]/10 text-[#9E334B] text-[11px] font-semibold mb-1.5">
        <Sparkles className="w-3.5 h-3.5" />
        <span>🕹️ Gachapon ကံစမ်းမဲစက်</span>
      </div>
      <h2 className="text-xl font-bold text-[#3A2324] mb-3">
        {recipientName} အတွက် လျှို့ဝှက် Coupon လှည့်ဖောက်ပါ 🎁
      </h2>

      {/* 3D Pastel Gachapon Machine */}
      <div className="relative w-56 mx-auto mb-4">
        {/* Glass Dome Full of Capsules */}
        <div
          className={`relative w-44 h-40 mx-auto rounded-t-[4rem] rounded-b-2xl border-4 border-white overflow-hidden shadow-inner transition-transform ${
            isCranking ? "animate-bounce" : ""
          }`}
          style={{
            background: "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.92), rgba(252,231,243,0.55))",
            boxShadow: "inset 0 8px 18px rgba(255,255,255,0.9), 0 12px 24px rgba(130,65,80,0.16)",
          }}
        >
          {/* Floating Colorful Capsules Inside Dome */}
          <div className="absolute inset-x-3 bottom-2 flex flex-wrap justify-center gap-1.5">
            {CAPSULE_COLORS.map((c, i) => (
              <div
                key={i}
                className={`w-10 h-10 rounded-full border-2 border-white shadow-md overflow-hidden flex flex-col transition-transform duration-300 ${
                  isCranking ? "rotate-180 scale-95" : ""
                }`}
              >
                <div className="h-1/2 w-full" style={{ backgroundColor: c.top }} />
                <div className="h-1/2 w-full" style={{ backgroundColor: c.bottom }} />
              </div>
            ))}
          </div>
          {/* Glass Specular Reflection */}
          <div className="absolute top-3 left-5 w-6 h-16 rounded-full bg-white/60 rotate-[18deg] blur-[1px]" />
        </div>

        {/* Pastel Machine Body & Crank Dial */}
        <div
          className="relative -mt-2 w-48 mx-auto rounded-3xl p-4 border-2 border-white shadow-xl flex flex-col items-center gap-3"
          style={{
            background: "linear-gradient(155deg, #FCE3E7 0%, #F4B9C6 100%)",
          }}
        >
          {/* Crank Dial Button */}
          <button
            onClick={handleCrank}
            disabled={isCranking}
            className={`w-16 h-16 rounded-full rose-gold-metal border-2 border-white flex items-center justify-center text-white shadow-lg cursor-pointer active:scale-90 transition-transform ${
              isCranking ? "animate-spin" : "hover:scale-105"
            }`}
            title="လှည့်ဖောက်ရန် နှိပ်ပါ"
          >
            <RotateCw className="w-7 h-7" />
          </button>

          {/* Dispenser Chute */}
          <div className="w-24 h-8 rounded-xl bg-[#3A2324]/85 border-2 border-white/60 shadow-inner flex items-center justify-center">
            <span className="text-[10px] text-[#FDE68A] font-mono font-bold">
              {isCranking ? "DROPPING..." : "PUSH TO SPIN"}
            </span>
          </div>
        </div>
      </div>

      {/* Revealed Capsule Coupon Card */}
      {drawIdx !== null ? (
        <div className="diorama-3d-card rounded-[1.8rem] p-5 border-2 border-white animate-in fade-in zoom-in duration-400">
          <div className="text-[10px] uppercase tracking-widest text-[#9E334B] font-bold mb-1">
            🎟️ VIP Coupon #{drawIdx + 1} ရရှိပါပြီ!
          </div>
          <p className="text-sm md:text-base font-bold text-[#3A2324] leading-relaxed mb-3">
            {list[drawIdx]}
          </p>
          <button
            onClick={handleCrank}
            className="px-5 py-2 rounded-full diorama-glass text-[#9E334B] text-xs font-bold hover:bg-white cursor-pointer"
          >
            နောက်တစ်လုံး ထပ်လှည့်မယ် 🕹️
          </button>
        </div>
      ) : (
        <button
          onClick={handleCrank}
          disabled={isCranking}
          className="px-7 py-3 rounded-full text-white text-xs font-bold shadow-lg active:scale-95 transition cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
          }}
        >
          {isCranking ? "ဘောလုံးလေး လှည့်ချနေပါသည်..." : "Gachapon ခလုတ်လှည့်မည် 🕹️"}
        </button>
      )}
    </div>
  );
}
