"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { Home, Lamp, Image as ImageIcon, BookOpen, Sparkles, X } from "lucide-react";

interface IsometricRoomMomentProps {
  recipientName: string;
  senderName: string;
  photos?: { url: string; caption?: string }[];
  letterContent?: string;
  ourStory?: string[];
}

type ActiveSpot = "none" | "frame" | "diary";

export default function IsometricRoomMoment({
  recipientName,
  senderName,
  photos,
  letterContent,
  ourStory,
}: IsometricRoomMomentProps) {
  const [nightMode, setNightMode] = useState<boolean>(false);
  const [activeSpot, setActiveSpot] = useState<ActiveSpot>("none");
  const [fireworksCount, setFireworksCount] = useState<number>(0);

  const featuredPhoto =
    photos && photos.length > 0
      ? photos[0]
      : {
          url: "/images/diorama-hero.jpg",
          caption: `${senderName} ♥ ${recipientName} အမှတ်တရ`,
        };

  const diaryTitle = `${recipientName} အတွက် လျှို့ဝှက်ဒိုင်ယာရီ`;

  const diaryBody =
    ourStory && ourStory.length > 0 && ourStory[0]
      ? ourStory[0]
      : letterContent && letterContent.trim().length > 0
      ? letterContent.slice(0, 200) + (letterContent.length > 200 ? "..." : "")
      : `${recipientName} နဲ့အတူ နေထိုင်ရမယ့် နွေးထွေးတဲ့ အိမ်လေးတစ်လုံးကို စိတ်ကူးထဲမှာ အမြဲပုံဖော်ထားပါတယ် 🤍`;

  const triggerWindowFireworks = () => {
    setNightMode(true);
    setFireworksCount((c) => c + 1);
    confetti({
      particleCount: 75,
      spread: 85,
      origin: { y: 0.45 },
      colors: ["#FDE68A", "#F472B6", "#60A5FA", "#A78BFA", "#FFFFFF"],
    });
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-4 px-2">
      <div className="text-center space-y-1">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#B8536B]/10 text-[#9B3E54] border border-[#B8536B]/20">
          <Home className="w-3.5 h-3.5" />
          3D အမှတ်တရ အခန်းလေး
        </span>
        <h2 className="text-xl font-bold text-[#3D2C2E]">
          တို့နှစ်ယောက်ရဲ့ နွေးထွေးတဲ့ အခန်းငယ်
        </h2>
        <p className="text-xs text-[#7D6668]">
          အခန်းထဲက မီးအိမ်၊ နံရံဓာတ်ပုံ၊ ဒိုင်ယာရီနဲ့ ပြတင်းပေါက်လေးတွေကို နှိပ်ကြည့်ပါ ✨
        </p>
      </div>

      {/* Interactive 3D Diorama Cozy Room Box */}
      <div
        className={`relative w-full aspect-[4/3] rounded-[28px] overflow-hidden border-2 transition-all duration-700 shadow-[0_20px_45px_rgba(61,44,46,0.18)] ${
          nightMode
            ? "bg-gradient-to-b from-[#231B36] via-[#2F2442] to-[#3B283C] border-[#FDE68A]/35"
            : "bg-gradient-to-b from-[#FFF4EB] via-[#FCE6D8] to-[#F2D3C2] border-white"
        }`}
      >
        {/* Back Wall & Floor Perspective Split */}
        <div
          className={`absolute bottom-0 inset-x-0 h-[34%] transition-colors duration-700 ${
            nightMode
              ? "bg-gradient-to-b from-[#2A1D2B] to-[#1D1320]"
              : "bg-gradient-to-b from-[#E5BFA8] to-[#D4A78D]"
          }`}
        />
        {/* Cozy Rug */}
        <div
          className={`absolute bottom-3 left-1/2 -translate-x-1/2 w-[62%] h-[18%] rounded-full border-2 border-dashed transition-colors duration-700 ${
            nightMode
              ? "bg-[#6D3B56]/60 border-[#FDE68A]/30"
              : "bg-[#F9D5DE]/80 border-white/70"
          }`}
        />

        {/* Warm Candlelight Glow When Night Mode is Active */}
        {nightMode && (
          <div className="absolute right-[18%] bottom-[32%] w-36 h-36 rounded-full bg-[#FBBF24]/25 blur-2xl pointer-events-none" />
        )}

        {/* 1. WINDOW HOTSPOT (Top Left) */}
        <button
          type="button"
          onClick={triggerWindowFireworks}
          className="group absolute top-5 left-5 w-[34%] h-[36%] rounded-2xl border-4 border-[#FFF9F2] shadow-md overflow-hidden cursor-pointer transition-transform hover:scale-105 active:scale-95"
          aria-label="ပြတင်းပေါက်"
        >
          <div
            className={`w-full h-full transition-colors duration-700 relative ${
              nightMode
                ? "bg-gradient-to-b from-[#0F172A] to-[#312E81]"
                : "bg-gradient-to-b from-[#93C5FD] via-[#FDE68A]/60 to-[#FBCFE8]"
            }`}
          >
            {/* Moon or Sun */}
            <div
              className={`absolute top-2.5 right-3 w-5 h-5 rounded-full transition-all duration-700 ${
                nightMode
                  ? "bg-[#FEF3C7] shadow-[0_0_12px_#FEF3C7]"
                  : "bg-[#FDE047] shadow-[0_0_12px_#FDE047]"
              }`}
            />
            {nightMode && (
              <>
                <span className="absolute top-3 left-3 text-[10px] text-[#FDE68A] animate-pulse">✦</span>
                <span className="absolute bottom-3 left-6 text-[9px] text-white animate-pulse">★</span>
              </>
            )}
            {/* Window Panes */}
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-[#FFF9F2]/90" />
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 bg-[#FFF9F2]/90" />
          </div>
          <span className="absolute bottom-1 inset-x-1 text-[9px] font-bold bg-black/55 text-white rounded-md py-0.5">
            🪟 မီးရှူးမီးပန်း
          </span>
        </button>

        {/* 2. WALL PHOTO FRAME HOTSPOT (Top Right) */}
        <button
          type="button"
          onClick={() => setActiveSpot("frame")}
          className="group absolute top-6 right-7 w-[27%] h-[34%] rounded-xl p-1.5 bg-[#FFFDF9] border-2 border-[#D4A59A] shadow-lg cursor-pointer transition-transform hover:scale-105 active:scale-95"
          aria-label="နံရံဓာတ်ပုံ"
        >
          <div className="w-full h-full rounded-lg overflow-hidden relative bg-[#F5E1DA]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={featuredPhoto.url}
              alt="အမှတ်တရ ဓာတ်ပုံ"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-0.5 inset-x-0.5 text-[8px] font-bold bg-black/60 text-white rounded py-0.5">
              🖼️ ဓာတ်ပုံ
            </span>
          </div>
        </button>

        {/* 3. COZY DESK + DIARY HOTSPOT (Bottom Left/Center) */}
        <div className="absolute bottom-[18%] left-[12%] w-[46%] h-[22%] rounded-xl bg-gradient-to-b from-[#C89477] to-[#A67157] shadow-lg border-t-2 border-[#E7C2AC] flex items-center justify-center">
          <button
            type="button"
            onClick={() => setActiveSpot("diary")}
            className="-mt-7 px-3 py-2 rounded-xl bg-gradient-to-br from-[#FFF5F7] to-[#F9D5DF] border border-[#E598AC] shadow-md flex items-center gap-1.5 text-[11px] font-bold text-[#8E354A] cursor-pointer hover:scale-105 active:scale-95 transition-transform"
          >
            <BookOpen className="w-3.5 h-3.5" />
            📖 ဒိုင်ယာရီ
          </button>
        </div>

        {/* 4. WARM LAMP HOTSPOT (Bottom Right) */}
        <button
          type="button"
          onClick={() => setNightMode((prev) => !prev)}
          className="absolute bottom-[19%] right-[12%] flex flex-col items-center cursor-pointer group hover:scale-105 active:scale-95 transition-transform"
          aria-label="မီးအိမ် ဖွင့်/ပိတ်"
        >
          <div
            className={`w-12 h-9 rounded-t-full border-2 transition-all duration-500 flex items-center justify-center ${
              nightMode
                ? "bg-[#FDE68A] border-[#F59E0B] shadow-[0_0_24px_#FBBF24]"
                : "bg-[#FFF1E6] border-[#D9A796] shadow-sm"
            }`}
          >
            <Lamp
              className={`w-4 h-4 ${
                nightMode ? "text-[#B45309]" : "text-[#9C6654]"
              }`}
            />
          </div>
          <div className="w-2 h-6 bg-[#9C6654]" />
          <div className="w-9 h-2 rounded-full bg-[#7F5040]" />
          <span
            className={`mt-1 px-2 py-0.5 rounded-full text-[9px] font-bold ${
              nightMode
                ? "bg-[#FDE68A] text-[#3D2C2E]"
                : "bg-[#3D2C2E]/80 text-white"
            }`}
          >
            {nightMode ? "💡 နေ့ဘက်ပြောင်း" : "💡 ညမီးဖွင့်"}
          </span>
        </button>

        {/* Fireworks Status Toast */}
        {fireworksCount > 0 && (
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-sm text-[10px] text-[#FDE68A] font-semibold flex items-center gap-1 pointer-events-none">
            <Sparkles className="w-3 h-3" />
            မီးရှူးမီးပန်း လွှတ်ပြီး ({fireworksCount})
          </div>
        )}
      </div>

      {/* Quick Action Pill Bar */}
      <div className="grid grid-cols-4 gap-2 w-full">
        <button
          type="button"
          onClick={() => setNightMode((p) => !p)}
          className="py-2 px-1 rounded-xl bg-white/85 border border-[#EEDBD2] text-[11px] font-semibold text-[#5C4446] shadow-sm flex flex-col items-center gap-1 cursor-pointer active:scale-95"
        >
          <Lamp className="w-4 h-4 text-[#D97757]" />
          မီးအိမ်
        </button>
        <button
          type="button"
          onClick={() => setActiveSpot("frame")}
          className="py-2 px-1 rounded-xl bg-white/85 border border-[#EEDBD2] text-[11px] font-semibold text-[#5C4446] shadow-sm flex flex-col items-center gap-1 cursor-pointer active:scale-95"
        >
          <ImageIcon className="w-4 h-4 text-[#B8536B]" />
          ဓာတ်ပုံ
        </button>
        <button
          type="button"
          onClick={() => setActiveSpot("diary")}
          className="py-2 px-1 rounded-xl bg-white/85 border border-[#EEDBD2] text-[11px] font-semibold text-[#5C4446] shadow-sm flex flex-col items-center gap-1 cursor-pointer active:scale-95"
        >
          <BookOpen className="w-4 h-4 text-[#8B5CF6]" />
          ဒိုင်ယာရီ
        </button>
        <button
          type="button"
          onClick={triggerWindowFireworks}
          className="py-2 px-1 rounded-xl bg-white/85 border border-[#EEDBD2] text-[11px] font-semibold text-[#5C4446] shadow-sm flex flex-col items-center gap-1 cursor-pointer active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-[#F59E0B]" />
          မီးရှူး
        </button>
      </div>

      {/* Popup Detail Card for Wall Frame or Desk Diary */}
      {activeSpot !== "none" && (
        <div className="w-full rounded-2xl bg-white/95 border border-[#EEDBD2] p-4 shadow-lg relative animate-in fade-in duration-200">
          <button
            type="button"
            onClick={() => setActiveSpot("none")}
            aria-label="ပိတ်မည်"
            className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#F7EAE2] text-[#5C4446] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {activeSpot === "frame" ? (
            <div className="space-y-2.5 text-center">
              <p className="text-xs font-bold text-[#B8536B]">🖼️ နံရံပေါ်က အမှတ်တရ ဓာတ်ပုံ</p>
              <div className="w-full max-h-56 rounded-xl overflow-hidden bg-[#F7EAE2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featuredPhoto.url}
                  alt={featuredPhoto.caption || "Memory"}
                  className="w-full h-52 object-cover"
                />
              </div>
              <p className="text-xs text-[#5C4446] font-medium">
                {featuredPhoto.caption || `${senderName} ♥ ${recipientName}`}
              </p>
            </div>
          ) : (
            <div className="space-y-2 pr-6">
              <p className="text-xs font-bold text-[#8E354A]">📖 {diaryTitle}</p>
              <p className="text-sm leading-relaxed text-[#3D2C2E] whitespace-pre-line">
                {diaryBody}
              </p>
              <p className="text-[11px] text-[#8E6F73] pt-1">
                — {senderName} မှ {recipientName} သို့
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
