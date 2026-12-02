"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";

interface ProposalRingMomentProps {
  recipientName: string;
  senderName: string;
}

export default function ProposalRingMoment({
  recipientName,
  senderName,
}: ProposalRingMomentProps) {
  const [openedBox, setOpenedBox] = useState(false);
  const [saidYes, setSaidYes] = useState(false);

  const handleOpenBox = () => {
    setOpenedBox(true);
  };

  const handleYes = () => {
    setSaidYes(true);
    try {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.55 },
        colors: ["#D4AF37", "#FDE68A", "#F5C7CF", "#FFFFFF"],
      });
    } catch {}
  };

  return (
    <div className="w-full max-w-md mx-auto px-3 select-none text-center">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9A461]/20 text-[#8F6D32] text-[11px] font-semibold mb-2">
        <Sparkles className="w-3.5 h-3.5" />
        <span>💍 တစ်သက်တာ ကတိသစ္စာ</span>
      </div>

      <div className="diorama-3d-card rounded-[2rem] p-6 md:p-8 border-2 border-white text-[#3A2324]">
        {!openedBox ? (
          <div onClick={handleOpenBox} className="cursor-pointer group py-3">
            {/* 3D Velvet Ring Box */}
            <div className="w-28 h-24 mx-auto rounded-3xl bg-gradient-to-br from-[#7A1E2E] to-[#4A0E19] border-2 border-[#E8D5B5]/60 shadow-2xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform animate-float-gentle">
              <div className="w-20 h-1 bg-[#E8D5B5]/70 rounded-full" />
            </div>
            <h3 className="text-lg font-bold mb-1">
              ကတ္တီပါဘူးလေးကို ဖွင့်ကြည့်ပါ 💍
            </h3>
            <p className="text-xs text-[#6E5A5B] mb-4">
              {senderName} ပြင်ဆင်ထားသော အရေးကြီးဆုံး လက်ဆောင်
            </p>
            <button
              type="button"
              className="px-6 py-2.5 rounded-full rose-gold-metal text-white text-xs font-bold shadow cursor-pointer"
            >
              ဘူးလေး ဖွင့်ကြည့်မည် ✨
            </button>
          </div>
        ) : !saidYes ? (
          <div className="animate-in fade-in zoom-in py-2">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#FFFDF7] to-[#F4DFC8] border-2 border-[#C9A461] shadow-xl flex items-center justify-center text-4xl mb-4 animate-bounce">
              💍
            </div>
            <h3 className="text-xl font-bold mb-2">
              {recipientName}... ကိုယ့်ကို လက်ထပ်ခွင့်ပြုနိုင်မလား? 💐
            </h3>
            <p className="text-xs text-[#6E5A5B] leading-relaxed mb-6">
              ဘဝရဲ့ ကျန်ရှိနေတဲ့ နေ့ရက်အားလုံးကို အတူတူ လျှောက်လှမ်းသွားချင်ပါတယ်
            </p>
            <button
              onClick={handleYes}
              className="px-8 py-3 rounded-full text-white text-xs font-bold shadow-xl active:scale-95 transition cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
              }}
            >
              လက်ခံပါတယ် · Forever Yes! 💍✨
            </button>
          </div>
        ) : (
          <div className="animate-in fade-in zoom-in py-4">
            <div className="text-5xl mb-3 animate-bounce">🥂💐💍</div>
            <h3 className="text-xl font-bold text-[#9E334B] mb-2">
              Forever Begins Today! ✨
            </h3>
            <p className="text-xs md:text-sm text-[#5C3D42]">
              {senderName} နှင့် {recipientName} တို့ တစ်သက်လုံး ပျော်ရွှင်စွာ လက်တွဲသွားနိုင်ကြပါစေ 💖
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
