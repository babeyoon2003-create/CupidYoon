"use client";

import React, { useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

interface YearWrappedMomentProps {
  recipientName: string;
  senderName: string;
  startDate?: string;
  topPlace?: string;
  highlightNote?: string;
}

export default function YearWrappedMoment({
  recipientName,
  senderName,
  startDate = "2021-05-18T00:00:00.000Z",
  topPlace = "အတူသွားခဲ့ဖူးတဲ့ အကြိုက်ဆုံး နေရာလေး",
  highlightNote = "တစ်နှစ်တာလုံးရဲ့ အပျော်ရွှင်ဆုံး အခိုက်အတန့်များ",
}: YearWrappedMomentProps) {
  const [slideIdx, setSlideIdx] = useState(0);

  const daysTogether = Math.max(
    1,
    Math.floor((Date.now() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))
  );
  const hoursTogether = (daysTogether * 24).toLocaleString();

  const slides = [
    {
      bg: "from-[#9E334B] via-[#C85A72] to-[#E899A8]",
      tag: "OUR WRAPPED · 01",
      bigNumber: `${daysTogether.toLocaleString()} ရက်`,
      title: "အတူတူ ဖြတ်သန်းလာခဲ့တဲ့ ရက်ပေါင်း",
      desc: `စုစုပေါင်း နာရီပေါင်း ${hoursTogether}+ နာရီတိုင်အောင် အမှတ်တရတွေ အတူဖန်တီးခဲ့ကြတယ် ✨`,
    },
    {
      bg: "from-[#4C1D95] via-[#7C3AED] to-[#C084FC]",
      tag: "OUR WRAPPED · 02",
      bigNumber: "Top #1",
      title: topPlace,
      desc: "ဒီနှစ်အတွင်း ပြန်တွေးမိတိုင်း အပြုံးဖြစ်စေဆုံး အမှတ်တရ နေရာလေး 📍",
    },
    {
      bg: "from-[#065F46] via-[#059669] to-[#34D399]",
      tag: "OUR WRAPPED · 03",
      bigNumber: "∞",
      title: "ရယ်မောခဲ့ရတဲ့ အကြိမ်ရေ",
      desc: highlightNote,
    },
    {
      bg: "from-[#92400E] via-[#D97706] to-[#FBBF24]",
      tag: "FINAL SUMMARY · 100%",
      bigNumber: "100%",
      title: `${senderName} & ${recipientName}`,
      desc: "Top 0.001% အလိုက်ဖက်ဆုံးနဲ့ အချစ်ဆုံး လူသားနှစ်ဦး 🏆✨",
    },
  ];

  const current = slides[slideIdx];

  const handleNext = () => {
    setSlideIdx((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="w-full max-w-sm mx-auto px-3 select-none">
      <div className="text-center mb-2.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9E334B]/10 text-[#9E334B] text-[11px] font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>📊 Our Year Wrapped Story</span>
        </span>
      </div>

      {/* Spotify-Wrapped Style Story Card */}
      <div
        onClick={handleNext}
        className={`relative w-full min-h-[370px] rounded-[2rem] p-6 bg-gradient-to-br ${current.bg} text-white shadow-2xl border-2 border-white/60 flex flex-col justify-between cursor-pointer overflow-hidden transition-all duration-500`}
      >
        {/* Top Story Progress Bars */}
        <div className="grid grid-cols-4 gap-1.5 relative z-10">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all ${
                i <= slideIdx ? "bg-white" : "bg-white/30"
              }`}
            />
          ))}
        </div>

        {/* Center Bold Metric */}
        <div className="my-auto text-center py-6 relative z-10 animate-in fade-in zoom-in duration-300" key={slideIdx}>
          <span className="inline-block px-3 py-0.5 rounded-full bg-black/25 text-[10px] font-mono tracking-widest mb-4">
            {current.tag}
          </span>
          <div className="text-4xl md:text-5xl font-black tracking-tight drop-shadow-lg mb-3">
            {current.bigNumber}
          </div>
          <h3 className="text-lg font-bold mb-2 leading-snug">
            {current.title}
          </h3>
          <p className="text-xs text-white/90 leading-relaxed max-w-xs mx-auto">
            {current.desc}
          </p>
        </div>

        {/* Bottom Tap Hint */}
        <div className="flex items-center justify-between text-[11px] text-white/85 border-t border-white/20 pt-3 relative z-10">
          <span className="font-semibold">CupidYoon Wrapped</span>
          <span className="inline-flex items-center gap-1 font-bold">
            <span>နောက်ကတ် ကြည့်ရန် နှိပ်ပါ</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Decorative Glowing Circles */}
        <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-white/15 blur-xl pointer-events-none" />
        <div className="absolute -top-12 -left-12 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none" />
      </div>
    </div>
  );
}
