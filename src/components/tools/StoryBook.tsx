"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface StoryBookProps {
  pages?: string[];
  senderName: string;
  recipientName: string;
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
}: StoryBookProps) {
  const storyPages = pages && pages.length > 0 ? pages : DEFAULT_PAGES;
  const [pageIdx, setPageIdx] = useState(0);

  const handlePrev = () => setPageIdx((prev) => Math.max(0, prev - 1));
  const handleNext = () => setPageIdx((prev) => Math.min(storyPages.length - 1, prev + 1));

  return (
    <div className="w-full max-w-lg mx-auto px-2 select-none">
      {/* Sage Cloth Hardcover Book Frame */}
      <div className="relative rounded-2xl bg-[#6B7E68] p-2.5 md:p-3 shadow-[0_24px_45px_-12px_rgba(26,17,14,0.4)] border border-[#566753]">
        {/* Open Book Pages Spread */}
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-xl overflow-hidden cotton-paper border border-[#DDD0BE] relative">
          {/* Center Book Spine Shadow (Desktop) */}
          <div className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 bg-gradient-to-r from-transparent via-[#1A110E]/10 to-transparent pointer-events-none z-10" />

          {/* Left Page: Botanical Illustration & Pressed Flower */}
          <div className="hidden md:flex flex-col items-center justify-center p-6 border-r border-[#E6DAC8] bg-[#FAF5EC]/80 relative">
            <svg viewBox="0 0 140 160" className="w-28 h-32 opacity-85">
              {/* Sepia Botanical Sketch */}
              <path
                d="M70,140 C68,105 72,72 70,40"
                stroke="#6E5A47"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M70,105 C50,95 45,78 58,76 C65,75 68,88 70,105 Z"
                fill="#8EA089"
                fillOpacity="0.45"
                stroke="#5F725B"
                strokeWidth="1"
              />
              <path
                d="M70,88 C92,78 96,60 82,58 C75,58 72,72 70,88 Z"
                fill="#8EA089"
                fillOpacity="0.45"
                stroke="#5F725B"
                strokeWidth="1"
              />
              {/* Rose Sketch */}
              <circle cx="70" cy="36" r="16" fill="#D47484" fillOpacity="0.35" stroke="#7A1E2E" strokeWidth="1" />
              <path
                d="M62,36 C64,26 76,26 78,36 C79,44 65,46 62,38 C60,32 70,29 73,34"
                fill="none"
                stroke="#7A1E2E"
                strokeWidth="1"
              />
            </svg>
            <span className="font-editorial italic text-xs text-[#7D6B59] mt-2">
              Rosa centifolia
            </span>
            <span className="text-[9px] uppercase tracking-[0.22em] text-[#A2907E] mt-1">
              {senderName} &amp; {recipientName}
            </span>
          </div>

          {/* Right Page: Story Chapter Text */}
          <div className="p-6 md:p-7 flex flex-col justify-between min-h-[260px] md:min-h-[300px]">
            <div>
              <div className="flex items-center justify-between mb-3 border-b border-[#E5D8C5] pb-2">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#7A1E2E] font-semibold">
                  Our Story
                </span>
                <span className="text-[10px] font-mono text-[#8B735B]">
                  Page {pageIdx + 1} of {storyPages.length}
                </span>
              </div>

              <p className="font-editorial text-base md:text-lg text-[#2C1E19] leading-relaxed whitespace-pre-line">
                {storyPages[pageIdx]}
              </p>
            </div>

            {/* Page Turn Controls */}
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#E5D8C5]">
              <button
                onClick={handlePrev}
                disabled={pageIdx === 0}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#D4C4B0] text-[11px] font-semibold text-[#5C4938] hover:bg-[#EFE7DA] disabled:opacity-35 transition cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              <div className="flex gap-1.5">
                {storyPages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPageIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === pageIdx ? "w-4 bg-[#7A1E2E]" : "w-1.5 bg-[#D4C4B0]"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                disabled={pageIdx === storyPages.length - 1}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#7A1E2E] text-[#FAF7F2] text-[11px] font-semibold hover:bg-[#5B1320] disabled:opacity-35 transition cursor-pointer"
              >
                <span>Turn page</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
