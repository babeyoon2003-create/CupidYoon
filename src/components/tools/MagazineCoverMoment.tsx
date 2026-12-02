"use client";

import React, { useState } from "react";
import { Sparkles, BookOpen, X } from "lucide-react";

interface MagazineCoverMomentProps {
  recipientName: string;
  senderName: string;
  photoUrl?: string;
  headline?: string;
  articleText?: string;
  badgeText?: string;
}

export default function MagazineCoverMoment({
  recipientName,
  senderName,
  photoUrl = "https://images.unsplash.com/photo-1623461487986-9400110de28e?w=1000&auto=format&fit=crop&q=80",
  headline = "GRADUATE OF THE YEAR 2026",
  articleText = "နှစ်ပေါင်းများစွာ ဇွဲရှိရှိ ကြိုးစားအားထုတ်ခဲ့မှုတွေဟာ ဒီနေ့မှာ လှပတဲ့ အောင်မြင်မှုအဖြစ် သက်သေပြနိုင်ခဲ့ပါပြီ။",
  badgeText = "SPECIAL EDITION ★ 2026",
}: MagazineCoverMomentProps) {
  const [showArticle, setShowArticle] = useState(false);

  return (
    <div className="w-full max-w-sm mx-auto px-3 select-none">
      {/* Luxury Magazine Front Cover */}
      <div className="relative w-full aspect-[3/4] max-h-[440px] rounded-[1.6rem] overflow-hidden shadow-[0_28px_55px_-12px_rgba(26,17,14,0.45)] border-2 border-white bg-[#1E293B] group">
        {/* Full-Bleed Portrait Photo */}
        <img
          src={photoUrl}
          alt={recipientName}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Editorial Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/85" />

        {/* Top Masthead Title */}
        <div className="absolute top-4 inset-x-4 text-center text-white">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#1E293B] text-[9px] font-black tracking-widest mb-1">
            {badgeText}
          </span>
          <div className="font-editorial text-4xl sm:text-5xl font-black tracking-[0.14em] leading-none drop-shadow-lg">
            THE ICON
          </div>
          <div className="text-[9px] tracking-[0.25em] uppercase text-white/80 mt-1">
            CUPIDYOON EXCLUSIVE FEATURE
          </div>
        </div>

        {/* Side Editorial Callouts */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 max-w-[140px] text-left">
          <span className="text-[9px] font-bold uppercase tracking-widest text-[#FDE68A] block">
            COVER STAR
          </span>
          <p className="text-xs font-bold text-white drop-shadow leading-snug">
            {recipientName} ၏ ဂုဏ်ယူဖွယ် အောင်မြင်မှု ခရီးစဉ် ✨
          </p>
        </div>

        {/* Bottom Main Cover Headline & CTA */}
        <div className="absolute bottom-4 inset-x-4 text-white text-left">
          <div className="text-[10px] font-mono tracking-widest text-[#FDE68A] mb-0.5">
            {headline}
          </div>
          <h3 className="text-xl font-bold leading-snug mb-3 drop-shadow">
            {recipientName} — အတောက်ပဆုံး ကြယ်ပွင့်တစ်ပွင့် 🎓✨
          </h3>

          <button
            onClick={() => setShowArticle(true)}
            className="w-full py-2.5 rounded-full bg-white/95 hover:bg-white text-[#1E293B] text-xs font-bold shadow-lg flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#9E334B]" />
            <span>မဂ္ဂဇင်း အထူးဆောင်းပါး ဖတ်မည်</span>
          </button>
        </div>
      </div>

      {/* Editorial Article Modal */}
      {showArticle && (
        <div
          onClick={() => setShowArticle(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md diorama-3d-card rounded-[2rem] p-6 border-2 border-white text-left text-[#1E293B] relative max-h-[80vh] overflow-y-auto"
          >
            <button
              onClick={() => setShowArticle(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-[#F3EDE2] text-[#1E293B]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#9E334B] uppercase tracking-widest mb-1">
              <Sparkles className="w-3 h-3" />
              <span>Exclusive Editorial</span>
            </div>
            <h3 className="text-xl font-bold mb-3 border-b border-[#E6DAC8] pb-2">
              {recipientName} အတွက် ဂုဏ်ပြုဆောင်းပါး
            </h3>
            <p className="text-sm text-[#334155] leading-[1.9] whitespace-pre-line mb-4">
              {articleText}
            </p>
            <div className="text-xs font-semibold text-[#9E334B] text-right">
              — ရေးသားဂုဏ်ပြုသူ: {senderName} ✨
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
