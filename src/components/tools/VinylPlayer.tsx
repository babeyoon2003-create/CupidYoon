"use client";

import React, { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { normalizeMusicUrl } from "@/lib/music";

interface VinylPlayerProps {
  musicUrl?: string;
  autoPlay?: boolean;
}

export default function VinylPlayer({
  musicUrl = "/audio/romantic-piano.mp3",
  autoPlay = false,
}: VinylPlayerProps) {
  const safeUrl = normalizeMusicUrl(musicUrl);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    if (autoPlay) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {
        setIsPlaying(false);
      });
    }
  }, [autoPlay, safeUrl]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch((e) => console.log(e));
    }
  };

  if (!musicUrl) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <audio ref={audioRef} src={safeUrl} loop preload="auto" />

      <button
        onClick={toggleMusic}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full diorama-glass hover:bg-white/90 active:scale-95 transition-all cursor-pointer"
        title={isPlaying ? "သီချင်းခဏရပ်မည်" : "သီချင်းဖွင့်မည်"}
      >
        <div
          className={`relative w-6 h-6 rounded-full rose-gold-metal p-0.5 flex items-center justify-center transition-transform ${
            isPlaying ? "animate-spin-slow" : ""
          }`}
        >
          <div className="w-full h-full rounded-full bg-[#241C1D] flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#F5C7CF]" />
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs font-semibold">
          {isPlaying ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#9E334B] animate-pulse" />
              <span className="text-[11px] text-[#3A2324]">သီချင်းဖွင့်ထား</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#7D6366]" />
              <span className="text-[11px] text-[#7D6366]">အသံပိတ်ထား</span>
            </>
          )}
        </div>
      </button>
    </div>
  );
}
