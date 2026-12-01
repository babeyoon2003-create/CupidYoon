"use client";

import React, { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";

interface BouquetReasonsProps {
  reasons?: string[];
  recipientName: string;
}

const DEFAULT_REASONS = [
  "bae စိတ်ညစ်နေတဲ့အချိန်တိုင်း ဘေးနားကနေ နွေးနွေးထွေးထွေး ဖက်ထားပေးတတ်လို့ 🌹",
  "ဘယ်လောက်ပဲ အလုပ်များများ bae အတွက် အချိန်ပေးပြီး ဂရုစိုက်ပေးတတ်လို့ ✨",
  "ကိုကို့ရဲ့ ချစ်စရာကောင်းတဲ့ အပြုံးလေးက တစ်နေ့တာလုံးကို လင်းလက်စေလို့ 😊",
  "bae ရဲ့ ကလေးဆန်တဲ့ အကျင့်လေးတွေကိုပါ အမြဲသည်းခံ ချစ်ပေးတတ်လို့ 🤍",
  "အနာဂတ်တိုင်းမှာ bae နဲ့အတူ ရှိနေပေးမယ့် တစ်ဦးတည်းသောသူ ဖြစ်နေလို့ 💍",
];

const ROSE_POSITIONS = [
  { x: 0, y: -12, scale: 1.08, color: "#9F1D35", inner: "#D45D73", rot: -4 },
  { x: -34, y: 4, scale: 0.95, color: "#E899A8", inner: "#F7CFD6", rot: -18 },
  { x: 34, y: 6, scale: 0.96, color: "#B82942", inner: "#E57A8D", rot: 16 },
  { x: -18, y: -32, scale: 0.88, color: "#F2C6CE", inner: "#FFF1F3", rot: -10 },
  { x: 22, y: -28, scale: 0.9, color: "#7A1E2E", inner: "#C1475B", rot: 12 },
  { x: -46, y: -16, scale: 0.84, color: "#C9485E", inner: "#F4A4B2", rot: -26 },
  { x: 46, y: -14, scale: 0.84, color: "#E8A5B2", inner: "#FCE6EA", rot: 25 },
];

export default function BouquetReasons({
  reasons = DEFAULT_REASONS,
}: BouquetReasonsProps) {
  const list = reasons && reasons.length > 0 ? reasons : DEFAULT_REASONS;
  const [currentIdx, setCurrentIdx] = useState(0);

  const visibleRoses = Math.min(currentIdx + 1, ROSE_POSITIONS.length);
  const isLast = currentIdx >= list.length - 1;

  const handleNextReason = () => {
    if (isLast) {
      setCurrentIdx(0);
    } else {
      setCurrentIdx((prev) => prev + 1);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center px-3 select-none">
      {/* Eyebrow */}
      <div className="text-[10px] uppercase tracking-[0.26em] text-[#7A1E2E] font-semibold mb-1">
        A Bouquet of Reasons
      </div>
      <h2 className="font-editorial text-2xl md:text-3xl font-semibold text-[#1A110E] mb-4 text-center">
        What I love about you
      </h2>

      {/* Tactile Kraft-Paper Rose Bouquet */}
      <div className="relative w-56 h-52 flex items-center justify-center mb-3">
        {/* Eucalyptus & Foliage Backing */}
        <svg viewBox="0 0 220 210" className="w-full h-full drop-shadow-xl overflow-visible">
          {/* Leaves */}
          <ellipse cx="75" cy="85" rx="18" ry="34" transform="rotate(-32 75 85)" fill="#627860" />
          <ellipse cx="145" cy="85" rx="18" ry="34" transform="rotate(32 145 85)" fill="#566C54" />
          <ellipse cx="110" cy="60" rx="16" ry="32" fill="#6F866D" />

          {/* Blooming Roses (Added progressively with each tap) */}
          {ROSE_POSITIONS.slice(0, visibleRoses).map((rose, i) => (
            <g
              key={i}
              transform={`translate(${110 + rose.x}, ${88 + rose.y}) scale(${rose.scale}) rotate(${rose.rot})`}
              className="transition-all duration-500 origin-center"
            >
              <circle cx="0" cy="0" r="21" fill={rose.color} />
              <circle cx="-5" cy="-4" r="14" fill={rose.inner} opacity="0.55" />
              <path
                d="M-10,-2 C-8,-12 8,-12 10,-2 C12,8 -4,12 -10,4 C-13,0 -8,-8 0,-8 C6,-8 8,-2 3,3 C-1,6 -6,3 -4,-2"
                fill="none"
                stroke="#FFF7F8"
                strokeOpacity="0.65"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Kraft Paper Cone Wrap */}
          <polygon points="56,96 164,96 124,195 96,195" fill="#C9A882" />
          <polygon points="56,96 112,114 96,195" fill="#B8946E" opacity="0.8" />
          <polygon points="164,96 112,114 124,195" fill="#D5B792" opacity="0.9" />

          {/* Satin Burgundy Ribbon Bow */}
          <rect x="92" y="138" width="36" height="8" rx="3" fill="#7A1E2E" />
          <path d="M108,142 C92,130 82,146 104,146 Z" fill="#922638" />
          <path d="M112,142 C128,130 138,146 116,146 Z" fill="#922638" />
          <path d="M106,145 L98,172 L106,167 Z" fill="#631523" />
          <path d="M114,145 L122,172 L114,167 Z" fill="#631523" />
        </svg>
      </div>

      {/* Tied Cream Gift Tag Card */}
      <div className="relative w-full cotton-paper rounded-2xl p-5 border border-[#DFD3C3] text-center">
        {/* Tag Hole & String */}
        <div className="w-3 h-3 rounded-full bg-[#EFE8DC] border border-[#C9A461] mx-auto -mt-2 mb-2 shadow-inner" />

        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8B735B] mb-2">
          Reason {currentIdx + 1} of {list.length}
        </div>

        <p className="font-editorial italic text-lg md:text-xl text-[#1A110E] leading-relaxed min-h-[64px] flex items-center justify-center px-1">
          &ldquo;{list[currentIdx]}&rdquo;
        </p>

        <button
          onClick={handleNextReason}
          className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold shadow-md active:scale-95 transition cursor-pointer"
        >
          {isLast ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ပထမဆုံးမှ ပြန်ဖတ်မည်</span>
            </>
          ) : (
            <>
              <span>Pick the next reason</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
