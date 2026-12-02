"use client";

import React from "react";

interface UnfoldingLetterProps {
  recipientName: string;
  senderName: string;
  letterContent?: string;
  eyebrowLabel?: string;
}

export default function UnfoldingLetter({
  recipientName,
  senderName,
  letterContent = "ဒီစာလေးကို အထူးအမှတ်တရအနေနဲ့ စကားလုံးတစ်လုံးချင်းစီကို ဖြည်းဖြည်းချင်း ဂရုတစိုက် ရေးသားပေးထားတာပါ။ အတူရှိခဲ့တဲ့ နေ့ရက်တိုင်းဟာ အလှပဆုံး လက်ဆောင်ပါပဲ 🤍",
  eyebrowLabel = "သင့်အတွက် မေတ္တာစာလွှာ",
}: UnfoldingLetterProps) {
  const firstChar = letterContent.charAt(0);
  const restText = letterContent.slice(1);

  return (
    <div className="w-full max-w-md mx-auto px-3 select-none relative">
      {/* Ambient 3D Floating Shadow */}
      <div className="absolute -bottom-5 inset-x-10 h-8 bg-[#8C4654]/18 rounded-full blur-xl pointer-events-none" />

      {/* Sculpted 3D Ceramic-Vellum Letter Sheet */}
      <div className="relative diorama-3d-card rounded-[2rem] p-6 md:p-8 border-2 border-white overflow-hidden">
        {/* Rose-Gold 3D Corner Rivets */}
        <div className="absolute top-4 left-4 w-2.5 h-2.5 rounded-full rose-gold-metal" />
        <div className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full rose-gold-metal" />
        <div className="absolute bottom-4 left-4 w-2.5 h-2.5 rounded-full rose-gold-metal" />
        <div className="absolute bottom-4 right-4 w-2.5 h-2.5 rounded-full rose-gold-metal" />

        {/* Subtle Top-Right Blush Glow */}
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#F8C8D2]/35 rounded-full blur-2xl pointer-events-none" />

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9E334B]/10 text-[#9E334B] text-[11px] font-semibold mb-3">
          <span>💌 {eyebrowLabel}</span>
        </div>

        {/* Salutation */}
        <h3 className="text-2xl md:text-3xl font-bold text-[#3A2324] mb-4">
          ချစ်ရတဲ့ {recipientName} ရေ...
        </h3>

        {/* Letter Body with Crimson Drop-Cap */}
        <div className="text-sm md:text-base text-[#4A3133] leading-[1.9] whitespace-pre-line mb-6 max-h-[250px] overflow-y-auto pr-1">
          <span className="float-left text-3xl font-bold text-[#9E334B] leading-none mr-2 mt-1">
            {firstChar}
          </span>
          {restText}
        </div>

        {/* Signature & 3D Glossy Heart Wax Seal */}
        <div className="border-t border-[#F0E1DD] pt-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-[#8E6F73] block mb-0.5">
              ချစ်ခြင်းများစွာဖြင့်၊
            </span>
            <span className="text-lg font-bold text-[#9E334B]">
              {senderName}
            </span>
          </div>

          {/* 3D Sculpted Rose-Pink Heart Wax Seal */}
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{
              background: "radial-gradient(circle at 32% 28%, #E57A93 0%, #B8425E 60%, #83223A 100%)",
              boxShadow: "0 8px 18px rgba(130, 34, 58, 0.35), inset 0 2px 4px rgba(255,255,255,0.6)",
            }}
          >
            <svg viewBox="0 0 32 32" className="w-6 h-6">
              <path
                d="M16 27s-9.5-6.1-11.7-12C2.8 10.9 5.5 6.5 9.8 6.5c2.5 0 4.8 1.4 6.2 3.4 1.4-2 3.7-3.4 6.2-3.4 4.3 0 7 4.4 5.5 8.5C25.5 20.9 16 27 16 27z"
                fill="#FFE8EE"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
