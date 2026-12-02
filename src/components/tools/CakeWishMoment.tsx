"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";

interface CakeWishMomentProps {
  recipientName: string;
}

export default function CakeWishMoment({ recipientName }: CakeWishMomentProps) {
  const [isBlown, setIsBlown] = useState(false);

  const handleBlow = () => {
    if (isBlown) return;
    setIsBlown(true);
    try {
      confetti({
        particleCount: 95,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#F43F5E", "#FBBF24", "#FB7185", "#FDE68A", "#C084FC"],
      });
    } catch {}
  };

  return (
    <div className="w-full max-w-md mx-auto px-3 select-none text-center">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9E334B]/10 text-[#9E334B] text-[11px] font-semibold mb-2">
        <Sparkles className="w-3.5 h-3.5" />
        <span>🎂 3D မွေးနေ့ကိတ်</span>
      </div>

      <h2 className="text-xl md:text-2xl font-bold text-[#3A2324] mb-1">
        မွေးနေ့ ဆုတောင်းလေး တောင်းလိုက်ပါဦး ✨
      </h2>
      <p className="text-xs text-[#6E5A5B] mb-5">
        {isBlown
          ? "မီးငြိမ်းသွားပါပြီ! ဆုတောင်းတွေ အကုန်ပြည့်ပါစေ 🎉"
          : "ဖယောင်းတိုင်မီးလေးကို နှိပ်ပြီး မှုတ်လိုက်ပါ"}
      </p>

      {/* 3D Pastel Macaron & Cream Birthday Cake */}
      <div className="diorama-3d-card rounded-[2rem] p-6 border-2 border-white flex flex-col items-center">
        <div
          onClick={handleBlow}
          className="relative flex flex-col items-center cursor-pointer group active:scale-95 transition-transform"
        >
          {/* Candle & Flame */}
          <div className="flex flex-col items-center z-20 -mb-1">
            {!isBlown ? (
              <div className="relative flex flex-col items-center mb-1">
                <div className="w-4 h-6 rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 shadow-[0_0_20px_#F59E0B] animate-pulse" />
              </div>
            ) : (
              <div className="h-7 flex flex-col items-center justify-end">
                <span className="text-[11px] text-[#8E6F73] italic animate-bounce">
                  puff~ 💨
                </span>
              </div>
            )}
            <div className="w-3.5 h-11 rounded-t-md bg-gradient-to-r from-[#FCE4E8] via-white to-[#F2B5C0] border border-white shadow" />
          </div>

          {/* Cake Tier 1 */}
          <div className="relative z-10 w-36 h-14 rounded-2xl bg-gradient-to-r from-[#FFF0F3] via-white to-[#FCE1E6] border-2 border-white shadow-lg flex items-center justify-center">
            <span className="text-xs font-bold text-[#9E334B]">{recipientName}</span>
            <span className="absolute -top-2.5 left-3 text-sm">🍓</span>
            <span className="absolute -top-2.5 right-3 text-sm">🍓</span>
          </div>

          {/* Cake Tier 2 */}
          <div className="relative -mt-2 w-48 h-16 rounded-2xl bg-gradient-to-r from-[#F9D2DA] via-[#FCE7EC] to-[#F4B8C4] border-2 border-white shadow-xl flex items-center justify-around px-5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FDE68A]" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FDE68A]" />
          </div>

          {/* Rose-Gold Cake Stand */}
          <div className="w-56 h-3.5 rounded-full rose-gold-metal mt-1" />
        </div>

        {isBlown && (
          <div className="mt-5 p-3.5 rounded-2xl diorama-glass text-xs text-[#3A2324] font-medium animate-in fade-in zoom-in">
            ✨ {recipientName} အတွက် အပျော်ရွှင်ဆုံးနဲ့ အလှပဆုံး မွေးနေ့နှစ်သစ်လေး ဖြစ်ပါစေ ✨
          </div>
        )}
      </div>
    </div>
  );
}
