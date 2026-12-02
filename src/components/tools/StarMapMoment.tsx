"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { Sparkles, Star } from "lucide-react";

interface StarMapMomentProps {
  recipientName: string;
  senderName: string;
  specialDate?: string;
  reasons?: string[];
  accentColor?: string;
}

const STAR_COORDS = [
  { id: 0, x: 22, y: 28, size: 18, label: "★" },
  { id: 1, x: 42, y: 18, size: 15, label: "✦" },
  { id: 2, x: 66, y: 26, size: 20, label: "★" },
  { id: 3, x: 78, y: 50, size: 16, label: "✦" },
  { id: 4, x: 52, y: 66, size: 19, label: "★" },
  { id: 5, x: 26, y: 58, size: 15, label: "✦" },
];

const DEFAULT_NOTES = [
  "မင်းနဲ့စတွေ့ခဲ့တဲ့နေ့ကစပြီး ကောင်းကင်တစ်ခုလုံး ပိုလင်းလက်လာတယ် ✨",
  "အမှောင်ဆုံးညတွေမှာတောင် မင်းအပြုံးက လမ်းပြကြယ်လေးပါ 💫",
  "အတူတူဖြတ်သန်းခဲ့တဲ့ အခိုက်အတန့်တိုင်းက တန်ဖိုးဖြတ်လို့မရပါဘူး 🌙",
  "နောင်နှစ်ပေါင်းများစွာတိုင်အောင် ဒီကြယ်စုလေးအောက်မှာ အတူရှိချင်တယ် 💍",
  "ကမ္ဘာပေါ်မှာ အထူးခြားဆုံးလူသားလေးက မင်းပါပဲ 🤍",
  "ဘယ်နေရာရောက်ရောက် နှလုံးသားချင်း အမြဲနီးစပ်နေမယ် 🌌",
];

const BG_STARS = [
  { x: 8, y: 12, r: 1.5, d: "0s" },
  { x: 15, y: 42, r: 1.2, d: "0.8s" },
  { x: 32, y: 8, r: 1.8, d: "1.4s" },
  { x: 55, y: 11, r: 1.3, d: "0.4s" },
  { x: 84, y: 16, r: 1.6, d: "1.9s" },
  { x: 91, y: 34, r: 1.2, d: "0.6s" },
  { x: 12, y: 74, r: 1.5, d: "1.2s" },
  { x: 39, y: 82, r: 1.7, d: "0.2s" },
  { x: 69, y: 79, r: 1.4, d: "1.6s" },
  { x: 87, y: 72, r: 1.8, d: "0.9s" },
  { x: 48, y: 42, r: 1.2, d: "1.1s" },
  { x: 62, y: 48, r: 1.1, d: "0.5s" },
  { x: 19, y: 88, r: 1.3, d: "1.7s" },
  { x: 75, y: 89, r: 1.5, d: "0.3s" },
];

export default function StarMapMoment({
  recipientName,
  senderName,
  specialDate,
  reasons,
}: StarMapMomentProps) {
  const [litStars, setLitStars] = useState<number[]>([0]);
  const [activeStar, setActiveStar] = useState<number>(0);

  const notes = STAR_COORDS.map((_, idx) => {
    const custom = reasons && reasons[idx] ? reasons[idx].trim() : "";
    return custom || DEFAULT_NOTES[idx];
  });

  const handleStarClick = (id: number) => {
    setActiveStar(id);
    if (!litStars.includes(id)) {
      const next = [...litStars, id];
      setLitStars(next);
      if (next.length === STAR_COORDS.length) {
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#FDE68A", "#F9A8D4", "#C4B5FD", "#FFFFFF"],
        });
      }
    }
  };

  const launchShootingStar = () => {
    setLitStars(STAR_COORDS.map((s) => s.id));
    confetti({
      particleCount: 85,
      spread: 95,
      origin: { y: 0.55 },
      colors: ["#FDE68A", "#FBBF24", "#F472B6", "#93C5FD", "#FFFFFF"],
    });
  };

  const formattedDate = specialDate
    ? specialDate
    : "အမှတ်တရ ကြယ်စုံည";

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-4 px-2">
      <div className="text-center space-y-1">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#1E1B4B]/10 text-[#312E81] border border-[#312E81]/15">
          <Sparkles className="w-3.5 h-3.5" />
          ကြယ်စုံညကောင်းကင် မြေပုံ
        </span>
        <h2 className="text-xl font-bold text-[#3D2C2E]">
          {recipientName} အတွက် ကြယ်စုလေး
        </h2>
        <p className="text-xs text-[#7D6668]">
          တောက်ပနေတဲ့ ကြယ်လေးတွေကို တစ်လုံးချင်း နှိပ်ပြီး ဖတ်ကြည့်ပါ ✨ ({litStars.length}/{STAR_COORDS.length})
        </p>
      </div>

      {/* 3D Celestial Diorama Frame */}
      <div className="w-full rounded-[28px] p-3 bg-gradient-to-b from-[#FFFDF9] to-[#F7EAE2] shadow-[0_18px_40px_rgba(61,44,46,0.14),inset_0_2px_4px_rgba(255,255,255,0.9)] border border-white/80">
        <div className="relative w-full aspect-square rounded-[22px] overflow-hidden bg-[radial-gradient(ellipse_at_top,#1E2559_0%,#0E1330_55%,#070919_100%)] shadow-[inset_0_0_35px_rgba(0,0,0,0.7)] border border-[#FDE68A]/25">
          {/* Subtle Celestial Circle Rings */}
          <div className="absolute inset-5 rounded-full border border-[#FDE68A]/15 pointer-events-none" />
          <div className="absolute inset-11 rounded-full border border-dashed border-white/10 pointer-events-none" />

          {/* Ambient Twinkling Background Stars */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {BG_STARS.map((s, i) => (
              <circle
                key={i}
                cx={s.x}
                cy={s.y}
                r={s.r * 0.45}
                fill="#FFFFFF"
                opacity="0.65"
                className="animate-pulse"
                style={{ animationDelay: s.d }}
              />
            ))}

            {/* Constellation Connecting Lines */}
            {STAR_COORDS.map((star, idx) => {
              const next = STAR_COORDS[(idx + 1) % STAR_COORDS.length];
              const bothLit =
                litStars.includes(star.id) && litStars.includes(next.id);
              return (
                <line
                  key={`line-${star.id}`}
                  x1={star.x}
                  y1={star.y}
                  x2={next.x}
                  y2={next.y}
                  stroke={bothLit ? "#FDE68A" : "rgba(255,255,255,0.22)"}
                  strokeWidth={bothLit ? "0.7" : "0.4"}
                  strokeDasharray={bothLit ? "none" : "1.5 1.5"}
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>

          {/* Interactive Clickable Constellation Stars */}
          {STAR_COORDS.map((star, idx) => {
            const isLit = litStars.includes(star.id);
            const isActive = activeStar === star.id;
            return (
              <button
                key={star.id}
                type="button"
                onClick={() => handleStarClick(star.id)}
                aria-label={`ကြယ် ${idx + 1}`}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  isActive ? "scale-125 z-20" : "hover:scale-115 z-10"
                }`}
              >
                <span
                  className={`absolute inset-1 rounded-full transition-opacity duration-500 ${
                    isActive
                      ? "bg-[#FDE68A]/35 animate-ping opacity-75"
                      : isLit
                      ? "bg-[#FDE68A]/20 opacity-90"
                      : "bg-white/10 opacity-40"
                  }`}
                />
                <Star
                  className={`relative w-5 h-5 transition-all duration-300 ${
                    isLit
                      ? "text-[#FDE68A] fill-[#FDE68A] drop-shadow-[0_0_10px_rgba(253,230,138,0.95)]"
                      : "text-white/75 fill-white/25"
                  }`}
                />
                <span className="absolute -bottom-3 text-[9px] font-bold text-[#FDE68A]/90">
                  {idx + 1}
                </span>
              </button>
            );
          })}

          {/* Coordinates Footer Inside Sky Dome */}
          <div className="absolute bottom-3 inset-x-0 text-center pointer-events-none">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#FDE68A]/80 font-medium">
              {formattedDate} • {senderName} ♥ {recipientName}
            </p>
          </div>
        </div>

        {/* Active Star Message Plaque */}
        <div className="mt-3 rounded-2xl bg-white/90 border border-[#EEDBD2] p-4 shadow-sm text-center min-h-[84px] flex flex-col justify-center">
          <p className="text-[11px] font-semibold text-[#A05C6B] mb-1">
            ✦ ကြယ်နံပါတ် ({activeStar + 1}) ၏ မှတ်တမ်း
          </p>
          <p className="text-sm leading-relaxed text-[#3D2C2E] font-medium">
            {notes[activeStar]}
          </p>
        </div>
      </div>

      {/* Shooting Star / Fireworks Action */}
      <button
        type="button"
        onClick={launchShootingStar}
        className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-[#2E296B] via-[#4C3A85] to-[#7B4B94] text-white text-sm font-semibold shadow-[0_10px_24px_rgba(46,41,107,0.3)] active:scale-[0.98] transition-transform flex items-center justify-center gap-2 cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-[#FDE68A]" />
        ကြယ်ကြွေလေးတွေနဲ့ မီးရှူးမီးပန်း လွှတ်မယ် ✨
      </button>
    </div>
  );
}
