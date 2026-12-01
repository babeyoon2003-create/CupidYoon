"use client";

import React from "react";

interface UnfoldingLetterProps {
  recipientName: string;
  senderName: string;
  letterContent?: string;
}

export default function UnfoldingLetter({
  recipientName,
  senderName,
  letterContent = "ကိုကို... မွေးနေ့မှာ ပျော်ရွှင်ပါစေနော်။ bae ကို အမြဲဂရုစိုက်ပေးပြီး ချစ်ပေးတဲ့အတွက် ကျေးဇူးအများကြီးတင်ပါတယ်။ အမြဲတမ်း စိတ်ချမ်းသာ ကိုယ်ကျန်းမာပြီး လိုအင်ဆန္ဒတွေ အကုန်ပြည့်ပါစေ။ ချစ်တဲ့ bae 💖",
}: UnfoldingLetterProps) {
  const firstChar = letterContent.charAt(0);
  const restText = letterContent.slice(1);

  return (
    <div className="w-full max-w-md mx-auto px-3 select-none">
      {/* Vertical Cotton Paper Sheet */}
      <div className="relative cotton-paper rounded-2xl p-6 md:p-8 border border-[#DDD0BE] overflow-hidden">
        {/* Antique Gold Corner Filigree Accents */}
        <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#C9A461]/70 rounded-tl-sm pointer-events-none" />
        <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#C9A461]/70 rounded-tr-sm pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#C9A461]/70 rounded-bl-sm pointer-events-none" />
        <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#C9A461]/70 rounded-br-sm pointer-events-none" />

        {/* Subtle Botanical Top-Right Flourish */}
        <div className="absolute -top-2 -right-2 opacity-20 pointer-events-none text-4xl">
          🌹
        </div>

        {/* Eyebrow */}
        <div className="text-[10px] uppercase tracking-[0.26em] text-[#7A1E2E] font-semibold mb-3">
          A Letter For You
        </div>

        {/* Great Vibes Cursive Salutation */}
        <h3 className="font-script text-3xl md:text-4xl text-[#1A110E] mb-4">
          {recipientName},
        </h3>

        {/* Letter Body with Crimson Drop-Cap */}
        <div className="font-editorial text-base md:text-lg text-[#2C1E19] leading-[1.8] whitespace-pre-line mb-6 max-h-[260px] overflow-y-auto pr-1">
          <span className="float-left font-editorial text-4xl font-bold text-[#7A1E2E] leading-none mr-2 mt-1">
            {firstChar}
          </span>
          {restText}
        </div>

        {/* Signature & Crimson Wax Seal */}
        <div className="border-t border-[#E6DAC8] pt-4 flex items-center justify-between">
          <div>
            <span className="font-editorial italic text-xs text-[#8B735B] block">
              With all my love,
            </span>
            <span className="font-script text-2xl text-[#7A1E2E]">
              {senderName}
            </span>
          </div>

          {/* Mini Crimson Floral Wax Seal */}
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#9F1D35] via-[#7A1E2E] to-[#52101B] shadow-md border border-[#B83B50]/60 flex items-center justify-center text-[#FAF7F2]">
            <span className="font-editorial italic text-xs font-bold tracking-tighter">
              CY
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
