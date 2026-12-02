"use client";

import React, { useState } from "react";
import { GiftPhoto } from "@/types/database";
import { Camera, RotateCcw } from "lucide-react";

interface PhotoBoothMomentProps {
  photos: GiftPhoto[];
  recipientName: string;
  senderName: string;
}

export default function PhotoBoothMoment({
  photos = [],
  recipientName,
  senderName,
}: PhotoBoothMomentProps) {
  const [phase, setPhase] = useState<"curtain" | "countdown" | "printed">("curtain");
  const [count, setCount] = useState(3);
  const [flash, setFlash] = useState(false);

  const stripPhotos = photos.slice(0, 3);

  const startBooth = () => {
    setPhase("countdown");
    setCount(3);

    setTimeout(() => setCount(2), 650);
    setTimeout(() => setCount(1), 1300);
    setTimeout(() => {
      setFlash(true);
      setTimeout(() => {
        setFlash(false);
        setPhase("printed");
      }, 260);
    }, 1950);
  };

  return (
    <div className="w-full max-w-md mx-auto px-3 select-none text-center relative">
      {/* Camera Flash Overlay */}
      {flash && (
        <div className="fixed inset-0 z-50 bg-white pointer-events-none animate-in fade-in duration-100" />
      )}

      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9E334B]/10 text-[#9E334B] text-[11px] font-semibold mb-1.5">
        <Camera className="w-3.5 h-3.5" />
        <span>📸 Retro Photo Booth</span>
      </div>
      <h2 className="text-xl font-bold text-[#3A2324] mb-3">
        ဓာတ်ပုံရိုက်ခန်း Strip ထုတ်ကြမယ် ✨
      </h2>

      {phase === "curtain" && (
        <div className="diorama-3d-card rounded-[2rem] p-6 border-2 border-white flex flex-col items-center">
          {/* Velvet Photo Booth Curtain Preview */}
          <div className="w-full h-44 rounded-2xl overflow-hidden relative mb-4 flex shadow-inner border border-white">
            <div className="w-1/2 h-full bg-gradient-to-r from-[#7A1E2E] via-[#9E334B] to-[#6E1828]" />
            <div className="w-1/2 h-full bg-gradient-to-l from-[#7A1E2E] via-[#9E334B] to-[#6E1828]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/15">
              <Camera className="w-10 h-10 mb-2 animate-pulse" />
              <span className="text-xs font-bold tracking-wider">PHOTO BOOTH · 3 FRAMES</span>
            </div>
          </div>

          <button
            onClick={startBooth}
            className="px-7 py-3 rounded-full text-white text-xs font-bold shadow-lg active:scale-95 transition cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
            }}
          >
            ကင်မရာ ခလုတ်နှိပ်မယ် (3-2-1 Flash!) 📸
          </button>
        </div>
      )}

      {phase === "countdown" && (
        <div className="diorama-3d-card rounded-[2rem] p-12 border-2 border-white flex flex-col items-center justify-center min-h-[260px]">
          <div className="text-6xl font-black text-[#9E334B] animate-ping">
            {count}
          </div>
          <p className="text-xs text-[#6E5A5B] mt-6 font-semibold">
            ပြုံးထားနော်... ဓာတ်ပုံရိုက်နေပါပြီ! 📸
          </p>
        </div>
      )}

      {phase === "printed" && (
        <div className="flex flex-col items-center animate-in slide-in-from-top duration-700">
          {/* Printer Slot */}
          <div className="w-56 h-3 rounded-full bg-[#3A2324] shadow-inner mb-[-4px] z-10" />

          {/* Printed Vertical Film Strip */}
          <div className="w-52 bg-white rounded-b-xl p-3 shadow-2xl border border-[#E8D7D2] space-y-2.5">
            {stripPhotos.length > 0 ? (
              stripPhotos.map((p, i) => (
                <div key={p.id || i} className="relative aspect-[4/3] rounded-md overflow-hidden bg-neutral-100">
                  <img src={p.url} alt="" className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 right-1.5 px-1.5 py-0.5 rounded bg-black/55 text-white text-[8px] font-mono">
                    0{i + 1}
                  </span>
                </div>
              ))
            ) : (
              <div className="py-10 text-xs text-gray-400">ဓာတ်ပုံများ ထည့်သွင်းပါ</div>
            )}

            <div className="pt-1 border-t border-dashed border-[#DFD3C3] text-center">
              <div className="font-editorial italic font-bold text-xs text-[#9E334B]">
                {recipientName} &amp; {senderName}
              </div>
              <div className="text-[9px] font-mono text-[#8E6F73]">
                CUPIDYOON PHOTO BOOTH ★
              </div>
            </div>
          </div>

          <button
            onClick={() => setPhase("curtain")}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full diorama-glass text-[#9E334B] text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>ထပ်ရိုက်ကြည့်မည်</span>
          </button>
        </div>
      )}
    </div>
  );
}
