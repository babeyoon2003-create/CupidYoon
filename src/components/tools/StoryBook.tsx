"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface StoryBookProps {
  pages?: string[];
  senderName: string;
  recipientName: string;
  storyTitle?: string;
  storyEmoji?: string;
}

const DEFAULT_PAGES = [
  "အစကတော့ နှစ်ယောက်သား မသိကျွမ်းတဲ့ လူစိမ်းတွေ ဖြစ်ခဲ့ကြပေမယ့်... တိုက်ဆိုင်မှုလေးတွေကနေတစ်ဆင့် စကားစမြည် ပြောဖြစ်ခဲ့ကြတယ်။",
  "ညဉ့်နက်တဲ့အထိ မအိပ်ဘဲ စကားတွေ ပြောဖြစ်ခဲ့တဲ့ ညတွေ၊ ရယ်မောခဲ့ရတဲ့ အချိန်လေးတွေဟာ ဘဝမှာ အလှပဆုံး အစပြုမှုလေးပါပဲ။",
  "ဒီနေ့အထိ လက်တွဲမဖြုတ်ဘဲ အတူတူ ဖြတ်သန်းလာခဲ့တဲ့ နေ့ရက်တိုင်းအတွက် ကျေးဇူးအများကြီး တင်ပါတယ် 🤍",
];

export default function StoryBook({
  pages = DEFAULT_PAGES,
  senderName,
  recipientName,
  storyTitle = "တို့နှစ်ယောက်ရဲ့ ပုံပြင်",
  storyEmoji = "🏡",
}: StoryBookProps) {
  const storyPages = pages && pages.length > 0 ? pages : DEFAULT_PAGES;
  const [pageIdx, setPageIdx] = useState(0);

  const handlePrev = () => setPageIdx((prev) => Math.max(0, prev - 1));
  const handleNext = () => setPageIdx((prev) => Math.min(storyPages.length - 1, prev + 1));

  return (
    <div className="w-full max-w-lg mx-auto px-2 select-none">
      {/* 3D Pop-up Diorama Scene Above Book */}
      <div className="relative h-24 -mb-6 z-20 flex items-end justify-center pointer-events-none animate-float-gentle">
        <svg viewBox="0 0 220 100" className="w-52 h-24 overflow-visible">
          <defs>
            <filter id="popupShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#5C3D42" floodOpacity="0.22" />
            </filter>
          </defs>
          {/* Left Pop-up Trees & Flowers */}
          <g filter="url(#popupShadow)">
            <rect x="42" y="65" width="6" height="25" rx="2" fill="#A68272" />
            <circle cx="45" cy="52" r="18" fill="#8FB092" />
            <circle cx="38" cy="48" r="11" fill="#A9C8AC" />
            <circle cx="62" cy="80" r="6" fill="#F2B5C0" />
            <circle cx="72" cy="84" r="5" fill="#FCE1E6" />
          </g>
          {/* Center Miniature Pop-up Cozy Cottage */}
          <g filter="url(#popupShadow)" transform="translate(86, 30)">
            <rect x="4" y="24" width="40" height="34" rx="3" fill="#FFF8F2" stroke="#E5D5CB" strokeWidth="1.2" />
            <polygon points="0,26 24,4 48,26" fill="#C97082" stroke="#FFFFFF" strokeWidth="1.2" />
            <rect x="18" y="38" width="12" height="20" rx="6" fill="#DFAA9B" />
            <circle cx="12" cy="36" r="4" fill="#FDE68A" />
            <circle cx="36" cy="36" r="4" fill="#FDE68A" />
          </g>
          {/* Right Pop-up Trees & Flowers */}
          <g filter="url(#popupShadow)">
            <rect x="166" y="62" width="6" height="28" rx="2" fill="#A68272" />
            <circle cx="169" cy="48" r="20" fill="#82A386" />
            <circle cx="176" cy="44" r="12" fill="#A0BF9F" />
            <circle cx="148" cy="82" r="6" fill="#E899A8" />
          </g>
        </svg>
      </div>

      {/* 3D Sculpted Cream & Rose-Gold Hardcover Book */}
      <div
        className="relative rounded-[1.8rem] p-3 border-2 border-white"
        style={{
          background: "linear-gradient(155deg, #E8D7D1 0%, #D5BEB8 100%)",
          boxShadow: "0 28px 50px -12px rgba(95, 55, 60, 0.3), inset 0 2px 5px rgba(255,255,255,0.8)",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-[1.3rem] overflow-hidden diorama-3d-card border border-white relative">
          {/* Book Spine Depth */}
          <div className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-transparent via-[#B89088]/20 to-transparent pointer-events-none z-10" />

          {/* Left Page: Sculpted Story Title & Keepsake */}
          <div className="hidden md:flex flex-col items-center justify-center p-6 border-r border-[#F0E1DD] bg-[#FFFDF9]/80 text-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FCE3E7] to-[#F3C5CE] border-2 border-white shadow-md flex items-center justify-center text-2xl mb-3">
              {storyEmoji}
            </div>
            <div className="text-xs font-bold text-[#9E334B] mb-1">
              Pop-up အမှတ်တရ စာအုပ်
            </div>
            <span className="text-xs text-[#6E5A5B]">
              {senderName} နှင့် {recipientName}
            </span>
          </div>

          {/* Right Page: Story Chapter Text */}
          <div className="p-6 md:p-7 pt-8 flex flex-col justify-between min-h-[250px] md:min-h-[280px]">
            <div>
              <div className="flex items-center justify-between mb-3 border-b border-[#F0E1DD] pb-2">
                <span className="text-xs text-[#9E334B] font-bold">
                  {storyTitle} 📖
                </span>
                <span className="text-[11px] font-mono text-[#8E6F73]">
                  စာမျက်နှာ {pageIdx + 1} / {storyPages.length}
                </span>
              </div>

              <p className="text-sm md:text-base text-[#3A2324] leading-[1.85] whitespace-pre-line">
                {storyPages[pageIdx]}
              </p>
            </div>

            {/* 3D Page Turn Controls */}
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#F0E1DD]">
              <button
                onClick={handlePrev}
                disabled={pageIdx === 0}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full diorama-glass text-[11px] font-semibold text-[#5C3D42] hover:bg-white disabled:opacity-35 transition cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>အရှေ့သို့</span>
              </button>

              <div className="flex gap-1.5">
                {storyPages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPageIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === pageIdx ? "w-4 bg-[#9E334B]" : "w-1.5 bg-[#E2CFD1]"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                disabled={pageIdx === storyPages.length - 1}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-white text-[11px] font-semibold disabled:opacity-35 transition cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
                }}
              >
                <span>စာမျက်နှာလှန်မည်</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
