"use client";

import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, Music } from "lucide-react";
import { normalizeMusicUrl } from "@/lib/music";

interface TurntablePlayerProps {
  musicUrl?: string;
  recipientName: string;
  senderName: string;
}

export default function TurntablePlayer({
  musicUrl = "/audio/romantic-piano.mp3",
  recipientName,
  senderName,
}: TurntablePlayerProps) {
  const safeUrl = normalizeMusicUrl(musicUrl);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", onEnded);
    return () => audio.removeEventListener("ended", onEnded);
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto px-3 select-none">
      <audio ref={audioRef} src={safeUrl} loop preload="metadata" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* Sleek Cream & Rose-Gold 3D Miniature Vinyl Turntable */}
        <div
          className="relative w-60 h-56 mx-auto rounded-[1.8rem] p-4 border-2 border-white flex items-center justify-between"
          style={{
            background: "linear-gradient(155deg, #FFFFFF 0%, #F7EAE2 65%, #EAD5CB 100%)",
            boxShadow:
              "0 26px 48px -12px rgba(105, 60, 62, 0.28), inset 0 3px 6px rgba(255,255,255,0.95), inset 0 -6px 12px rgba(185, 145, 135, 0.2)",
          }}
        >
          {/* Rose-Gold Platter Ring & Vinyl Record */}
          <div className="relative w-40 h-40 rounded-full rose-gold-metal p-1.5 flex items-center justify-center shadow-lg">
            <div
              onClick={togglePlay}
              className={`relative w-full h-full rounded-full bg-gradient-to-br from-[#282223] via-[#120F10] to-[#221C1D] flex items-center justify-center cursor-pointer ${
                isPlaying ? "animate-spin-slow" : ""
              }`}
            >
              <div className="absolute inset-2 rounded-full border border-white/10" />
              <div className="absolute inset-5 rounded-full border border-white/5" />
              <div className="absolute inset-8 rounded-full border border-white/10" />

              {/* Center Blush Label */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FFF5F7] to-[#F4CBD3] border-2 border-[#DFA495] flex flex-col items-center justify-center text-center p-1 shadow">
                <span className="text-[7px] text-[#9E334B] font-bold truncate max-w-[54px]">
                  {recipientName}
                </span>
                <span className="text-xs">🌹</span>
                <div className="w-2 h-2 rounded-full rose-gold-metal mt-0.5" />
              </div>
            </div>
          </div>

          {/* Right Control Deck: Rose-Gold Tonearm, Knob & Pitch Slider */}
          <div className="h-full flex flex-col items-center justify-between py-2 pr-1">
            {/* Rose-Gold Tonearm Pivot */}
            <div className="relative">
              <div className="w-6 h-6 rounded-full rose-gold-metal border border-white flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#FFF5F0]" />
              </div>
              <div
                className={`absolute top-3 right-2.5 origin-top transition-transform duration-500 pointer-events-none ${
                  isPlaying ? "rotate-[28deg]" : "rotate-0"
                }`}
              >
                <div className="w-1.5 h-20 rounded-full rose-gold-metal" />
                <div className="w-3 h-4 bg-[#9E334B] rounded-sm -ml-[3px] -mt-1" />
              </div>
            </div>

            {/* 3D Pitch Slider & Knob */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-2 h-12 rounded-full bg-[#E5D2CB] shadow-inner relative flex items-center justify-center">
                <div
                  className={`w-4 h-2.5 rounded-sm rose-gold-metal transition-all duration-500 ${
                    isPlaying ? "-translate-y-3" : "translate-y-3"
                  }`}
                />
              </div>
              <div className="w-5 h-5 rounded-full rose-gold-metal border border-white" />
            </div>
          </div>
        </div>

        {/* Right: 3D Ceramic Song Card */}
        <div className="diorama-3d-card rounded-[1.8rem] p-6 border-2 border-white text-center md:text-left">
          <div className="text-[11px] text-[#9E334B] font-semibold mb-1">
            {recipientName} အတွက် သီချင်းလက်ဆောင်
          </div>
          <h3 className="text-xl font-bold text-[#3A2324] mb-1">
            တို့နှစ်ယောက်ရဲ့ သီချင်း 🎵
          </h3>
          <p className="text-xs text-[#6E5A5B] mb-4 leading-relaxed">
            &ldquo;စကားလုံးတွေနဲ့ မပြောနိုင်တဲ့ ခံစားချက်တွေကို သီချင်းလေးက ပြောပြပေးပါလိမ့်မယ်&rdquo;
          </p>

          <div className="text-[11px] text-[#8E6F73] mb-5 flex items-center justify-center md:justify-start gap-1.5">
            <Music className="w-3.5 h-3.5 text-[#9E334B]" />
            <span>{senderName} ရွေးချယ်ပေးထားသော သီချင်း</span>
          </div>

          <button
            onClick={togglePlay}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-white text-xs font-bold shadow-lg active:scale-95 transition cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
            }}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>သီချင်း ခဏရပ်မည်</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>သီချင်း ဖွင့်မည်</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
