"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { HeartHandshake } from "lucide-react";

interface ApologyForgiveMomentProps {
  recipientName: string;
  senderName: string;
}

export default function ApologyForgiveMoment({
  recipientName,
  senderName,
}: ApologyForgiveMomentProps) {
  const [forgiven, setForgiven] = useState(false);
  const [dodgePos, setDodgePos] = useState({ x: 0, y: 0, scale: 1 });
  const [dodgeCount, setDodgeCount] = useState(0);

  const handleForgive = () => {
    setForgiven(true);
    try {
      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.6 },
        colors: ["#9E334B", "#F5C7CF", "#C4B5FD", "#FDE68A"],
      });
    } catch {}
  };

  const handleDodge = () => {
    const nextX = (Math.random() - 0.5) * 140;
    const nextY = (Math.random() - 0.5) * 80;
    setDodgeCount((c) => c + 1);
    setDodgePos({
      x: nextX,
      y: nextY,
      scale: Math.max(0.55, 1 - dodgeCount * 0.1),
    });
  };

  return (
    <div className="w-full max-w-md mx-auto px-3 select-none text-center">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6D4C7D]/10 text-[#6D4C7D] text-[11px] font-semibold mb-2">
        <span>🕊️ စိတ်ပြေပေးပါနော်</span>
      </div>

      <div className="diorama-3d-card rounded-[2rem] p-6 md:p-8 border-2 border-white text-[#3A2324] relative overflow-hidden">
        {!forgiven ? (
          <div>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#F3E8FF] to-[#FBCFE8] border-2 border-white shadow-md mx-auto flex items-center justify-center text-3xl mb-4 animate-bounce">
              🥺
            </div>
            <h3 className="text-xl font-bold mb-2">
              {senderName} ကို ခွင့်လွှတ်ပေးနိုင်မလား {recipientName}? 🤍
            </h3>
            <p className="text-xs text-[#6E5A5B] leading-relaxed mb-6">
              နောက်တစ်ခါ စိတ်မကောင်း ဖြစ်အောင် မလုပ်တော့ပါဘူးလို့ ကတိပေးပါတယ်...
            </p>

            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 min-h-[90px]">
              <button
                onClick={handleForgive}
                className="px-6 py-3 rounded-full text-white text-xs font-bold shadow-lg active:scale-95 transition cursor-pointer z-10"
                style={{
                  background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
                }}
              >
                ခွင့်လွှတ်ပေးလိုက်ပြီ 🤍
              </button>

              <button
                onMouseEnter={handleDodge}
                onClick={handleDodge}
                style={{
                  transform: `translate(${dodgePos.x}px, ${dodgePos.y}px) scale(${dodgePos.scale})`,
                }}
                className="px-5 py-2.5 rounded-full diorama-glass text-[#6E5A5B] text-xs font-semibold transition-all duration-200 cursor-pointer"
              >
                {dodgeCount > 2 ? "ခွင့်လွှတ်ပေးပါနော် 🥺" : "စိတ်ဆိုးနေတုန်း"}
              </button>
            </div>
          </div>
        ) : (
          <div className="py-4 animate-in fade-in zoom-in">
            <HeartHandshake className="w-14 h-14 text-[#9E334B] mx-auto mb-3 animate-bounce" />
            <h3 className="text-xl font-bold text-[#9E334B] mb-2">
              ကျေးဇူးအများကြီး တင်ပါတယ် 🤍
            </h3>
            <p className="text-xs md:text-sm text-[#5C3D42] leading-relaxed">
              ခွင့်လွှတ်ပေးတဲ့အတွက် အရမ်းပျော်ရပါတယ် {recipientName}!
              ဒီနေ့ကစပြီး ပိုပြီး ဂရုစိုက်နားလည်ပေးပါ့မယ် ✨
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
