"use client";

import React, { useState } from "react";
import { Wind, Sparkles, ArrowRight } from "lucide-react";

interface DandelionDreamsProps {
  dreams?: string[];
  recipientName: string;
}

const DEFAULT_DREAMS = [
  "နှစ်ယောက်အတူတူ ခရီးတွေ အများကြီး ထွက်ကြမယ် ✈️",
  "မနက်တိုင်း ကော်ဖီအတူသောက်ရင်း နွေးထွေးတဲ့ အိမ်လေးတစ်လုံး တည်ဆောက်မယ် ☕🏡",
  "ဘဝရဲ့ အသက်ကြီးတဲ့အထိ လက်တွဲပြီး အမြဲပျော်ရွှင်စွာ နေထိုင်သွားမယ် 💍✨",
];

const SEED_VECTORS = [
  { tx: "-110px", ty: "-150px", rot: "-120deg" },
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
      <div className="text-[10px] uppercase tracking-[0.26em] text-[#7A1E2E] font-semibold mb-1">
        Our Dreams Together
      </div>
      <h2 className="font-editorial text-2xl md:text-3xl font-semibold text-[#1A110E] mb-4 text-center">
        Make a wish for our future
      </h2>

      {/* Dandelion Visual Stage */}
      <div className="relative w-52 h-44 flex items-end justify-center mb-3 overflow-visible">
        {/* Scattering Floating Seeds */}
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
              <svg width="20" height="24" viewBox="0 0 20 24">
                <line x1="10" y1="22" x2="10" y2="8" stroke="#8B735B" strokeWidth="1" />
                <path d="M10,8 L3,2 M10,8 L10,1 M10,8 L17,2" stroke="#FFFFFF" strokeWidth="1.2" />
                <circle cx="10" cy="22" r="1.5" fill="#6E5A47" />
              </svg>
            </div>
          ))}

        {/* Upright Dandelion Stem & Puff */}
        <svg viewBox="0 0 160 160" className="w-40 h-40 drop-shadow-md overflow-visible">
          {/* Stem */}
          <path d="M80,155 Q77,115 80,72" stroke="#6B7E68" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Core */}
          <circle cx="80" cy="68" r="7" fill="#D5C6B3" />
          {/* Puff Filaments (fewer after blown) */}
          {Array.from({ length: blown ? 10 : 22 }).map((_, i) => {
            const angle = (i / (blown ? 10 : 22)) * Math.PI * 2;
            const x2 = 80 + Math.cos(angle) * 38;
            const y2 = 68 + Math.sin(angle) * 38;
            return (
              <g key={i}>
                <line
                  x1="80"
                  y1="68"
                  x2={x2}
                  y2={y2}
                  stroke="#FFFFFF"
                  strokeOpacity="0.85"
                  strokeWidth="1.2"
                />
                <circle cx={x2} cy={y2} r="2.2" fill="#FFFDF8" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Dream Card or Blow CTA */}
      {!blown ? (
        <div className="w-full cotton-paper rounded-2xl p-5 border border-[#DFD3C3] text-center">
          <p className="font-editorial italic text-base text-[#5C4938] mb-4">
            {recipientName} နဲ့အတူ မက်ထားတဲ့ အနာဂတ်အိပ်မက်လေးတွေကို ဖွင့်ကြည့်ဖို့ Dandelion ပန်းလေးကို မှုတ်လိုက်ပါ 🌬️
          </p>
          <button
            onClick={handleBlow}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold shadow-lg active:scale-95 transition cursor-pointer"
          >
            <Wind className="w-4 h-4" />
            <span>Blow the dandelion</span>
          </button>
        </div>
      ) : (
        <div className="w-full cotton-paper rounded-2xl p-5 border border-[#DFD3C3] text-center animate-in fade-in zoom-in duration-500">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#7A1E2E] mb-2">
            <Sparkles className="w-3 h-3" />
            <span>Dream {dreamIdx + 1} of {dreamList.length}</span>
          </div>

          <p className="font-editorial italic text-lg md:text-xl text-[#1A110E] leading-relaxed min-h-[60px] flex items-center justify-center">
            &ldquo;{dreamList[dreamIdx]}&rdquo;
          </p>

          <button
            onClick={handleBlow}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#7A1E2E] text-[#7A1E2E] hover:bg-[#7A1E2E] hover:text-[#FAF7F2] text-xs font-semibold transition active:scale-95 cursor-pointer"
          >
            <span>Next dream</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
