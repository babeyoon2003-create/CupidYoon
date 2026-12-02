"use client";

import React, { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";

interface BouquetReasonsProps {
  reasons?: string[];
  recipientName: string;
  headingLabel?: string;
}

const DEFAULT_REASONS = [
  "စိတ်ညစ်နေတဲ့အချိန်တိုင်း ဘေးနားကနေ နွေးနွေးထွေးထွေး အားပေးတတ်လို့ 🌹",
  "သေးငယ်တဲ့ အမှတ်တရလေးတွေကအစ အမြဲတန်ဖိုးထား မှတ်မိပေးတတ်လို့ ✨",
  "ချစ်စရာကောင်းတဲ့ ရယ်မောသံလေးက တစ်နေ့တာလုံးကို လင်းလက်စေလို့ 😊",
  "ဘယ်လောက်ပဲ အလုပ်များများ အချိန်ပေးပြီး ဂရုစိုက်ပေးတတ်လို့ 🤍",
  "အနာဂတ်တိုင်းမှာ အတူတူ လျှောက်လှမ်းချင်တဲ့ တစ်ဦးတည်းသောသူ ဖြစ်နေလို့ 💍",
];

const ROSE_POSITIONS = [
  { x: 0, y: -14, scale: 1.12, grad: "roseGradDeep", rot: -4 },
  { x: -36, y: 4, scale: 0.96, grad: "roseGradBlush", rot: -18 },
  { x: 36, y: 6, scale: 0.96, grad: "roseGradCream", rot: 16 },
  { x: -18, y: -36, scale: 0.88, grad: "roseGradCream", rot: -10 },
  { x: 22, y: -32, scale: 0.9, grad: "roseGradDeep", rot: 12 },
  { x: -48, y: -16, scale: 0.84, grad: "roseGradBlush", rot: -26 },
  { x: 48, y: -14, scale: 0.84, grad: "roseGradDeep", rot: 25 },
];

export default function BouquetReasons({
  reasons = DEFAULT_REASONS,
  headingLabel = "ဘာကြောင့် အများကြီး ချစ်ရသလဲဆိုတော့...",
}: BouquetReasonsProps) {
  const list = reasons && reasons.length > 0 ? reasons : DEFAULT_REASONS;
  const [currentIdx, setCurrentIdx] = useState(0);

  const visibleRoses = Math.min(currentIdx + 1, ROSE_POSITIONS.length);
  const isLast = currentIdx >= list.length - 1;

  const handleNextReason = () => {
    setCurrentIdx((prev) => (isLast ? 0 : prev + 1));
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center px-3 select-none">
      <div className="text-[11px] text-[#9E334B] font-semibold mb-1">
        💐 3D နှင်းဆီပန်းစည်း
      </div>
      <h2 className="text-xl md:text-2xl font-bold text-[#3A2324] mb-3 text-center leading-snug">
        {headingLabel}
      </h2>

      {/* 3D Sculpted Pastel Rose Bouquet in Frosted Vellum */}
      <div className="relative w-60 h-56 flex items-center justify-center mb-2 animate-float-gentle">
        <svg viewBox="0 0 240 220" className="w-full h-full overflow-visible">
          <defs>
            <filter id="soft3dShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#7A3A46" floodOpacity="0.22" />
            </filter>
            <radialGradient id="roseGradDeep" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#F5B8C4" />
              <stop offset="55%" stopColor="#D67C90" />
              <stop offset="100%" stopColor="#A6465C" />
            </radialGradient>
            <radialGradient id="roseGradBlush" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF0F3" />
              <stop offset="55%" stopColor="#F2C2CB" />
              <stop offset="100%" stopColor="#D4929F" />
            </radialGradient>
            <radialGradient id="roseGradCream" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#F7ECE4" />
              <stop offset="100%" stopColor="#DFCBBF" />
            </radialGradient>
            <linearGradient id="vellumCone" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="60%" stopColor="#F4EAE5" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#E4D2CC" stopOpacity="0.82" />
            </linearGradient>
            <linearGradient id="satinBow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FCE4E8" />
              <stop offset="50%" stopColor="#E6B3BD" />
              <stop offset="100%" stopColor="#C98D99" />
            </linearGradient>
          </defs>

          {/* Back Translucent Vellum Fan */}
          <polygon
            points="120,20 48,108 192,108"
            fill="url(#vellumCone)"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            filter="url(#soft3dShadow)"
          />

          {/* Sculpted Sage Leaves */}
          <ellipse cx="72" cy="86" rx="18" ry="34" transform="rotate(-35 72 86)" fill="#9EB6A0" />
          <ellipse cx="168" cy="86" rx="18" ry="34" transform="rotate(35 168 86)" fill="#8FA891" />
          <ellipse cx="120" cy="54" rx="16" ry="30" fill="#ABC2AD" />

          {/* 3D Sculpted Blooming Roses */}
          {ROSE_POSITIONS.slice(0, visibleRoses).map((rose, i) => (
            <g
              key={i}
              transform={`translate(${120 + rose.x}, ${94 + rose.y}) scale(${rose.scale}) rotate(${rose.rot})`}
              filter="url(#soft3dShadow)"
              className="transition-all duration-500 origin-center"
            >
              <circle cx="0" cy="0" r="22" fill={`url(#${rose.grad})`} />
              {/* Sculpted Spiral Petals */}
              <path
                d="M-12,-2 C-10,-14 10,-14 12,-2 C14,10 -5,14 -12,5 C-15,0 -9,-10 0,-10 C8,-10 10,-2 4,4 C-1,8 -7,4 -5,-2"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.72"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <ellipse cx="-6" cy="-8" rx="6" ry="3" fill="#FFFFFF" fillOpacity="0.35" transform="rotate(-25 -6 -8)" />
            </g>
          ))}

          {/* Frosted Vellum Front Cone Wrap */}
          <g filter="url(#soft3dShadow)">
            <polygon points="56,104 184,104 134,208 106,208" fill="url(#vellumCone)" stroke="#FFFFFF" strokeWidth="1.5" />
            <polygon points="56,104 122,126 106,208" fill="#FFFFFF" fillOpacity="0.28" />
          </g>

          {/* Sculpted Satin Blush Ribbon Bow */}
          <g transform="translate(120, 152)" filter="url(#soft3dShadow)">
            <path d="M-4,0 C-28,-16 -34,12 -4,6 Z" fill="url(#satinBow)" stroke="#FFFFFF" strokeWidth="0.8" />
            <path d="M4,0 C28,-16 34,12 4,6 Z" fill="url(#satinBow)" stroke="#FFFFFF" strokeWidth="0.8" />
            <path d="M-4,6 L-14,36 L-3,30 Z" fill="url(#satinBow)" />
            <path d="M4,6 L14,36 L3,30 Z" fill="url(#satinBow)" />
            <rect x="-7" y="-5" width="14" height="12" rx="5" fill="url(#satinBow)" stroke="#FFFFFF" strokeWidth="1" />
          </g>
        </svg>
      </div>

      {/* 3D Frosted Gift Tag Card */}
      <div className="relative w-full diorama-3d-card rounded-[1.8rem] p-5 border-2 border-white text-center">
        <div className="w-3.5 h-3.5 rounded-full rose-gold-metal mx-auto -mt-2 mb-2" />

        <div className="text-[11px] font-mono text-[#9E334B] font-semibold mb-2">
          အကြောင်းပြချက် {currentIdx + 1} / {list.length}
        </div>

        <p className="text-sm md:text-base font-medium text-[#3A2324] leading-relaxed min-h-[60px] flex items-center justify-center px-1">
          &ldquo;{list[currentIdx]}&rdquo;
        </p>

        <button
          onClick={handleNextReason}
          className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-white text-xs font-bold shadow-lg active:scale-95 transition cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
          }}
        >
          {isLast ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ပထမဆုံးမှ ပြန်ဖတ်မည်</span>
            </>
          ) : (
            <>
              <span>နောက်တစ်ချက် ကြည့်မယ်</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
