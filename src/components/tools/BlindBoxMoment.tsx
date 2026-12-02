"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Sparkles, Gift as GiftIcon, RotateCcw } from "lucide-react";

interface BlindBoxMomentProps {
  recipientName: string;
  senderName: string;
  photoUrl?: string;
  secretMessage?: string;
}

export default function BlindBoxMoment({
  recipientName,
  senderName,
  photoUrl,
  secretMessage = "SECRET RARE EDITION ✨ တစ်လောကလုံးမှာ တစ်ခုတည်းသာရှိတဲ့ အထူးတန်ဖိုးရှိသူလေး 🎁",
}: BlindBoxMomentProps) {
  // Stage: 0 = sealed box, 1 = foil pouch, 2 = unboxed rare card
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  const handleRipBox = () => {
    setStage(1);
  };

  const handleOpenFoil = () => {
    setStage(2);
    try {
      confetti({
        particleCount: 100,
        spread: 85,
        origin: { y: 0.55 },
        colors: ["#FDE68A", "#F472B6", "#60A5FA", "#A78BFA"],
      });
    } catch {}
  };

  return (
    <div className="w-full max-w-md mx-auto px-3 select-none text-center">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9E334B]/10 text-[#9E334B] text-[11px] font-semibold mb-1.5">
        <Sparkles className="w-3.5 h-3.5" />
        <span>🎁 Mystery Blind Box ဖောက်မယ်</span>
      </div>
      <h2 className="text-xl font-bold text-[#3A2324] mb-4">
        {stage === 0
          ? "Blind Box ဘူးလေးကို ဆွဲဖြဲကြည့်ပါ!"
          : stage === 1
          ? "အတွင်းက ငွေရောင်အိတ်လေးကို ထပ်ဖောက်ပါ ✨"
          : "🎉 SECRET RARE ကတ် ထွက်လာပါပြီ!"}
      </h2>

      {stage === 0 && (
        <div
          onClick={handleRipBox}
          className="relative w-60 h-64 mx-auto rounded-[1.8rem] p-5 border-2 border-white shadow-2xl cursor-pointer group animate-float-gentle flex flex-col items-center justify-between"
          style={{
            background: "linear-gradient(155deg, #FFE8EE 0%, #F9C6D4 55%, #F0A6BA 100%)",
          }}
        >
          {/* Tear-Strip Zipper Across Top */}
          <div className="w-full py-1.5 px-3 rounded-lg border-y-2 border-dashed border-white/90 bg-white/30 flex items-center justify-between text-[10px] font-bold text-[#8E2940]">
            <span>✂️ PULL TO TEAR</span>
            <span>→→→</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-white/80 shadow-md flex items-center justify-center text-3xl mb-2 group-hover:scale-110 transition">
              🎁
            </div>
            <span className="font-editorial font-black text-lg text-[#3A2324]">
              MYSTERY BOX
            </span>
            <span className="text-[11px] text-[#7A2136] font-semibold">
              {recipientName} Edition · 1/1 Secret
            </span>
          </div>

          <span className="px-4 py-1.5 rounded-full bg-[#9E334B] text-white text-[11px] font-bold shadow">
            ဘူးကို နှိပ်ပြီး ဆွဲဖြဲမည် ✂️
          </span>
        </div>
      )}

      {stage === 1 && (
        <div
          onClick={handleOpenFoil}
          className="relative w-56 h-64 mx-auto rounded-[1.6rem] p-5 border-2 border-white shadow-2xl cursor-pointer animate-in zoom-in flex flex-col items-center justify-between"
          style={{
            background:
              "linear-gradient(135deg, #E2E8F0 0%, #FFFFFF 35%, #CBD5E1 65%, #F8FAFC 100%)",
          }}
        >
          <div className="w-full h-3 border-b-2 border-dashed border-slate-400/70" />
          <div className="text-center">
            <GiftIcon className="w-12 h-12 text-[#9E334B] mx-auto mb-2 animate-bounce" />
            <div className="font-mono text-xs font-black tracking-widest text-slate-700">
              FOIL POUCH
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              အထဲမှာ ဘာပါမလဲ ဖောက်ကြည့်ရအောင်!
            </p>
          </div>
          <button
            type="button"
            className="px-5 py-2 rounded-full bg-[#3A2324] text-white text-xs font-bold shadow cursor-pointer"
          >
            ငွေရောင်အိတ် ဖောက်မည် ✨
          </button>
        </div>
      )}

      {stage === 2 && (
        <div className="diorama-3d-card rounded-[2rem] p-5 border-2 border-[#FDE68A] shadow-2xl animate-in zoom-in duration-500 relative overflow-hidden">
          {/* Holographic Shimmer Badge */}
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 via-pink-400 to-purple-400 text-white text-[10px] font-black tracking-wider mb-3 shadow">
            <span>★ SECRET RARE 0.01% ★</span>
          </div>

          {photoUrl && (
            <div className="w-44 h-44 mx-auto rounded-2xl overflow-hidden border-2 border-white shadow-lg mb-3">
              <img src={photoUrl} alt="Secret Rare" className="w-full h-full object-cover" />
            </div>
          )}

          <h3 className="text-base font-bold text-[#3A2324] mb-1">
            {recipientName} · Special Collector Card
          </h3>
          <p className="text-xs text-[#5C3D42] leading-relaxed mb-3">
            {secretMessage}
          </p>
          <div className="flex items-center justify-between border-t border-[#F0E1DD] pt-3 text-[11px] text-[#8E6F73]">
            <span>From {senderName} 💌</span>
            <button
              onClick={() => setStage(0)}
              className="inline-flex items-center gap-1 text-[#9E334B] font-bold cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>ပြန်ဖောက်မည်</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
