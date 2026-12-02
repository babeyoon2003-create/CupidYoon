"use client";

import React, { useState } from "react";
import { Wind, Sparkles, ArrowRight } from "lucide-react";

interface DandelionDreamsProps {
  dreams?: string[];
  recipientName: string;
  headingLabel?: string;
}

const DEFAULT_DREAMS = [
  "နှစ်ယောက်အတူတူ ခရီးတွေ အများကြီး ထွက်ကြမယ် ✈️",
  "မနက်တိုင်း ကော်ဖီအတူသောက်ရင်း နွေးထွေးတဲ့ အိမ်လေးတစ်လုံး တည်ဆောက်မယ် ☕🏡",
  "ဘဝရဲ့ အသက်ကြီးတဲ့အထိ လက်တွဲပြီး အမြဲပျော်ရွှင်စွာ နေထိုင်သွားမယ် 💍✨",
];

const SEED_VECTORS = [
  { tx: "-115px", ty: "-150px", rot: "-120deg" },
  { tx: "-60px", ty: "-190px", rot: "-45deg" },
  { tx: "20px", ty: "-200px", rot: "40deg" },
  { tx: "95px", ty: "-170px", rot: "110deg" },
  { tx: "140px", ty: "-110px", rot: "160deg" },
  { tx: "-140px", ty: "-95px", rot: "-150deg" },
  { tx: "55px", ty: "-140px", rot: "85deg" },
  { tx: "-25px", ty: "-165px", rot: "-75deg" },
];

export default function DandelionDreams({
  dreams = DEFAULT_DREAMS,
  recipientName,
  headingLabel = "အနာဂတ်အတွက် ဆုတောင်းလိုက်ပါ ✨",
}: DandelionDreamsProps) {
  const dreamList = dreams && dreams.length > 0 ? dreams : DEFAULT_DREAMS;
  const [blown, setBlown] = useState(false);
  const [dreamIdx, setDreamIdx] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const handleBlow = () => {
    setBurstKey((k) => k + 1);
    if (!blown) {
      setBlown(true);
    } else {
      setDreamIdx((prev) => (prev + 1) % dreamList.length);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center px-3 select-none relative">
      <div className="text-[11px] text-[#9E334B] font-semibold mb-1">
        🌬️ တောက်ပသော 3D Dandelion
      </div>
      <h2 className="text-xl md:text-2xl font-bold text-[#3A2324] mb-3 text-center leading-snug">
        {headingLabel}
      </h2>

      {/* Glowing 3D Dandelion Puff */}
      <div className="relative w-56 h-48 flex items-end justify-center mb-2 overflow-visible animate-float-gentle">
        {/* Warm Golden Halo Glow */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-36 h-36 bg-[#FDE68A]/55 rounded-full blur-2xl pointer-events-none" />

        {/* Scattering Golden Sparks & Seeds */}
        {blown &&
          SEED_VECTORS.map((v, idx) => (
            <div
              key={`${burstKey}-${idx}`}
              style={
                {
                  "--tx": v.tx,
                  "--ty": v.ty,
                  "--rot": v.rot,
                } as React.CSSProperties
              }
              className="absolute top-12 left-1/2 pointer-events-none animate-seed-drift z-20"
            >
              <div className="w-3 h-3 rounded-full bg-[#FDE68A] shadow-[0_0_12px_#F59E0B]" />
            </div>
          ))}

        <svg viewBox="0 0 180 170" className="w-44 h-44 overflow-visible relative z-10">
          <defs>
            <radialGradient id="dandelionGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="55%" stopColor="#FEF3C7" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FCD34D" stopOpacity="0" />
            </radialGradient>
            <filter id="glowFilter" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft Sage 3D Stem */}
          <path d="M90,165 Q86,120 90,74" stroke="#8FA891" strokeWidth="4" fill="none" strokeLinecap="round" />

          {/* Glowing Core */}
          <circle cx="90" cy="68" r="36" fill="url(#dandelionGlow)" />
          <circle cx="90" cy="68" r="8" fill="#FDE68A" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Glowing 3D Filaments */}
          {Array.from({ length: blown ? 12 : 24 }).map((_, i) => {
            const angle = (i / (blown ? 12 : 24)) * Math.PI * 2;
            const x2 = 90 + Math.cos(angle) * 42;
            const y2 = 68 + Math.sin(angle) * 42;
            return (
              <g key={i} filter="url(#glowFilter)">
                <line
                  x1="90"
                  y1="68"
                  x2={x2}
                  y2={y2}
                  stroke="#FFFFFF"
                  strokeOpacity="0.92"
                  strokeWidth="1.3"
                />
                <circle cx={x2} cy={y2} r="2.6" fill="#FEF3C7" />
              </g>
            );
          })}
        </svg>
      </div>

      {!blown ? (
        <div className="w-full diorama-3d-card rounded-[1.8rem] p-5 border-2 border-white text-center">
          <p className="text-sm text-[#5C3D42] mb-4 leading-relaxed">
            {recipientName} နဲ့အတူ မက်ထားတဲ့ အနာဂတ်အိပ်မက်လေးတွေကို ဖွင့်ကြည့်ဖို့ Dandelion ပန်းလေးကို မှုတ်လိုက်ပါ
          </p>
          <button
            onClick={handleBlow}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-white text-xs font-bold shadow-lg active:scale-95 transition cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
            }}
          >
            <Wind className="w-4 h-4" />
            <span>ပန်းပွင့်လေးကို မှုတ်လိုက်ပါ</span>
          </button>
        </div>
      ) : (
        <div className="w-full diorama-3d-card rounded-[1.8rem] p-5 border-2 border-white text-center animate-in fade-in zoom-in duration-500">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#9E334B] mb-2 font-semibold">
            <Sparkles className="w-3 h-3" />
            <span>အိပ်မက် {dreamIdx + 1} / {dreamList.length}</span>
          </div>

          <p className="text-sm md:text-base font-medium text-[#3A2324] leading-relaxed min-h-[60px] flex items-center justify-center">
            &ldquo;{dreamList[dreamIdx]}&rdquo;
          </p>

          <button
            onClick={handleBlow}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full diorama-glass text-[#9E334B] hover:bg-white text-xs font-bold transition active:scale-95 cursor-pointer"
          >
            <span>နောက်အိပ်မက် ကြည့်မယ်</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
