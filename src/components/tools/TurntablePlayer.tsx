"use client";

import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, Music } from "lucide-react";

interface TurntablePlayerProps {
  musicUrl?: string;
  recipientName: string;
  senderName: string;
}

export default function TurntablePlayer({
  musicUrl = "https://assets.mixkit.co/music/preview/mixkit-romantic-moment-114.mp3",
  recipientName,
  senderName,
}: TurntablePlayerProps) {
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
      <audio ref={audioRef} src={musicUrl} loop preload="metadata" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* Left: Gold-Rimmed Vinyl Turntable */}
        <div className="relative w-56 h-56 mx-auto rounded-3xl bg-[#1A110E] p-4 shadow-[0_24px_45px_-12px_rgba(26,17,14,0.45)] border-2 border-[#C9A461]/50 flex items-center justify-center">
          {/* Spinning Vinyl Record */}
          <div
            onClick={togglePlay}
            className={`relative w-44 h-44 rounded-full bg-gradient-to-br from-[#191919] via-[#0c0c0c] to-[#1f1f1f] border-2 border-[#C9A461]/40 shadow-inner flex items-center justify-center cursor-pointer ${
              isPlaying ? "animate-spin-slow" : ""
            }`}
          >
            {/* Vinyl Grooves */}
            <div className="absolute inset-2 rounded-full border border-white/10" />
            <div className="absolute inset-5 rounded-full border border-white/5" />
            <div className="absolute inset-8 rounded-full border border-white/10" />

            {/* Custom Center Paper Label */}
            <div className="w-20 h-20 rounded-full cotton-paper border-2 border-[#C9A461] flex flex-col items-center justify-center text-center p-1.5 shadow">
              <span className="text-[7px] uppercase tracking-[0.18em] text-[#7A1E2E] font-bold">
                FOR {recipientName}
              </span>
              <span className="text-sm my-0.5">🌹</span>
              <span className="text-[6px] uppercase tracking-[0.14em] text-[#6E5A47]">
                CHOSEN BY {senderName}
              </span>
              <div className="w-2 h-2 rounded-full bg-[#1A110E] mt-0.5" />
            </div>
          </div>

          {/* Golden Tonearm */}
          <div
            className={`absolute top-4 right-4 origin-top-right transition-transform duration-500 pointer-events-none ${
              isPlaying ? "rotate-[22deg]" : "rotate-0"
            }`}
          >
            <div className="w-4 h-4 rounded-full bg-[#C9A461] border-2 border-[#8F6D32] shadow" />
            <div className="w-1 h-24 bg-gradient-to-b from-[#D9B87A] to-[#9E7B3B] mx-auto -mt-1 rounded-full shadow" />
            <div className="w-3 h-4 bg-[#7A1E2E] mx-auto -mt-1 rounded-sm" />
          </div>
        </div>

        {/* Right: Cotton Paper Song Card */}
        <div className="cotton-paper rounded-2xl p-6 border border-[#DFD3C3] text-center md:text-left">
          <div className="text-[10px] uppercase tracking-[0.24em] text-[#7A1E2E] font-semibold mb-1">
            For {recipientName}
          </div>
          <h3 className="font-editorial text-2xl font-bold text-[#1A110E] mb-1">
            Our song
          </h3>
          <p className="font-editorial italic text-sm text-[#6E5A47] mb-4">
            &ldquo;Some things only a song can say.&rdquo;
          </p>

          <div className="text-[11px] text-[#8B735B] mb-5 flex items-center justify-center md:justify-start gap-1.5">
            <Music className="w-3.5 h-3.5 text-[#7A1E2E]" />
            <span>Chosen by {senderName}</span>
          </div>

          <button
            onClick={togglePlay}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold shadow-lg active:scale-95 transition cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Pause our song</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play our song</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
