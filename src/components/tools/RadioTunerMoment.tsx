"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { Radio, Volume2, VolumeX, Heart, Sparkles } from "lucide-react";
import { normalizeMusicUrl } from "@/lib/music";

interface RadioTunerMomentProps {
  recipientName: string;
  senderName: string;
  letterContent?: string;
  musicUrl?: string;
  occasion?: string;
}

const TARGET_FREQ = 102.4;

export default function RadioTunerMoment({
  recipientName,
  senderName,
  letterContent,
  musicUrl,
  occasion,
}: RadioTunerMomentProps) {
  const [freq, setFreq] = useState<number>(92.0);
  const [hasCelebrated, setHasCelebrated] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const distance = Math.abs(freq - TARGET_FREQ);
  const isLocked = distance <= 0.4;
  const signalStrength = Math.max(8, Math.min(100, Math.round(100 - distance * 14)));

  useEffect(() => {
    if (isLocked && !hasCelebrated) {
      setHasCelebrated(true);
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.6 },
        colors: ["#F472B6", "#FBBF24", "#FB7185", "#FFF1F2"],
      });
    }
  }, [isLocked, hasCelebrated]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current || !musicUrl) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const snapToSecret = () => {
    setFreq(TARGET_FREQ);
  };

  const secretMessage =
    letterContent && letterContent.trim().length > 0
      ? letterContent.slice(0, 220) + (letterContent.length > 220 ? "..." : "")
      : occasion === "apology"
      ? `${recipientName} ရေ... ကိုယ့်ရဲ့ အမှားတွေအတွက် တကယ်ရင်ထဲက တောင်းပန်ပါတယ်။ ဒီလှိုင်းလေးလိုပဲ နှလုံးသားချင်း ပြန်ချိတ်ဆက်ခွင့်ပေးပါနော် 🕊️`
      : `${recipientName} ရေ... ဒီလှိုင်းလေးကို ရှာတွေ့သွားပြီနော်။ ဘယ်အချိန်မဆို မင်းဘေးနားမှာ အမြဲရှိနေမယ်လို့ ${senderName} က ကတိပေးပါတယ် 💖`;

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-4 px-2">
      <div className="text-center space-y-1">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#D97757]/12 text-[#9A4329] border border-[#D97757]/20">
          <Radio className="w-3.5 h-3.5" />
          FM နှလုံးသား ရေဒီယို လှိုင်းညှိစက်
        </span>
        <h2 className="text-xl font-bold text-[#3D2C2E]">
          လျှို့ဝှက် FM လှိုင်းလေးကို ရှာကြည့်ပါ
        </h2>
        <p className="text-xs text-[#7D6668]">
          အရိပ်အမြွက် — လှိုင်းနံပါတ် <span className="font-bold text-[#B8536B]">{TARGET_FREQ.toFixed(1)} MHz</span> ကို ဖြည်းဖြည်းချင်း ဆွဲညှိကြည့်ပါ 📻
        </p>
      </div>

      {/* Retro Cream & Rose-Gold 3D Radio Body */}
      <div className="w-full rounded-[30px] p-5 bg-gradient-to-b from-[#FFF9F2] via-[#F7EAE0] to-[#EAD6C8] shadow-[0_18px_38px_rgba(78,52,46,0.18),inset_0_2px_4px_rgba(255,255,255,0.95)] border-2 border-white/80">
        {/* Top Speaker Grille & Signal Badge */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col gap-1 w-28">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="h-1.5 rounded-full bg-[#B69686]/45 shadow-inner"
              />
            ))}
          </div>
          <div
            className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide transition-all duration-300 ${
              isLocked
                ? "bg-[#10B981] text-white shadow-[0_0_14px_rgba(16,185,129,0.5)]"
                : "bg-[#3D2C2E]/10 text-[#6F585A]"
            }`}
          >
            {isLocked ? "SIGNAL LOCKED ✓" : `SIGNAL ${signalStrength}%`}
          </div>
        </div>

        {/* Glowing Analog Glass Display */}
        <div className="rounded-2xl bg-[#231B1C] p-4 border-2 border-[#D4A59A]/60 shadow-[inset_0_4px_16px_rgba(0,0,0,0.8)] relative overflow-hidden">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-[10px] tracking-[0.2em] text-[#E6B8A2]/70 uppercase">
              CUPID FM STEREO
            </span>
            <span
              className={`font-mono text-2xl font-bold transition-colors ${
                isLocked ? "text-[#6EE7B7]" : "text-[#FDE68A]"
              }`}
            >
              {freq.toFixed(1)}{" "}
              <span className="text-xs font-normal opacity-80">MHz</span>
            </span>
          </div>

          {/* Animated Frequency Wave Bars */}
          <div className="h-12 flex items-end justify-between gap-1 px-1 mb-3">
            {Array.from({ length: 18 }).map((_, i) => {
              const waveHeight = isLocked
                ? 25 + Math.sin(i * 0.7) * 20 + 20
                : 12 + ((i * 19 + Math.round(freq * 10)) % 34);
              return (
                <div
                  key={i}
                  style={{ height: `${Math.max(12, Math.min(100, waveHeight))}%` }}
                  className={`flex-1 rounded-t-sm transition-all duration-150 ${
                    isLocked
                      ? "bg-gradient-to-t from-[#34D399] to-[#FDE68A]"
                      : "bg-[#F59E0B]/45"
                  }`}
                />
              );
            })}
          </div>

          {/* Scale Ticks */}
          <div className="flex justify-between text-[9px] font-mono text-white/45 px-0.5">
            <span>88</span>
            <span>93</span>
            <span>98</span>
            <span className="text-[#FDE68A] font-bold">102.4</span>
            <span>108</span>
          </div>
        </div>

        {/* Interactive Tuning Slider */}
        <div className="mt-4 space-y-2">
          <input
            type="range"
            min={88.0}
            max={108.0}
            step={0.2}
            value={freq}
            onChange={(e) => setFreq(parseFloat(e.target.value))}
            aria-label="FM လှိုင်းညှိရန်"
            className="w-full h-3 rounded-full accent-[#C85C75] bg-[#DEC5B6] cursor-pointer"
          />
          <div className="flex items-center justify-between text-[11px] text-[#7D6668]">
            <span>{isLocked ? "✨ လှိုင်းမိသွားပါပြီ!" : "📡 လှိုင်းညှိနေပါသည်..."}</span>
            {!isLocked && (
              <button
                type="button"
                onClick={snapToSecret}
                className="text-[#B8536B] font-semibold underline underline-offset-2 cursor-pointer"
              >
                {TARGET_FREQ.toFixed(1)} MHz သို့ တန်းညှိမယ်
              </button>
            )}
          </div>
        </div>

        {/* Broadcast Message Card */}
        <div
          className={`mt-4 rounded-2xl p-4 transition-all duration-500 border ${
            isLocked
              ? "bg-white/95 border-[#F3B8C8] shadow-md"
              : "bg-white/45 border-white/60"
          }`}
        >
          {isLocked ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B8536B]">
                  <Heart className="w-3.5 h-3.5 fill-[#B8536B]" />
                  {senderName} ထံမှ လျှို့ဝှက်ထုတ်လွှင့်ချက်
                </span>
                {musicUrl && (
                  <button
                    type="button"
                    onClick={toggleAudio}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B8536B] text-white text-[11px] font-semibold cursor-pointer active:scale-95 transition-transform"
                  >
                    {isPlaying ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" /> ရပ်မယ်
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" /> သီချင်းဖွင့်မယ်
                      </>
                    )}
                  </button>
                )}
              </div>
              <p className="text-sm leading-relaxed text-[#3D2C2E] whitespace-pre-line">
                {secretMessage}
              </p>
              <p className="text-[11px] text-[#8E6F73] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#D97757]" />
                {recipientName} တစ်ယောက်တည်းအတွက် ထုတ်လွှင့်ပေးထားပါတယ်
              </p>
            </div>
          ) : (
            <div className="text-center py-3 space-y-1">
              <p className="text-xs font-semibold text-[#8E6F73]">
                ~~~ ရှဲ... ရှဲ... အသံမကြည်သေးပါဘူး ~~~
              </p>
              <p className="text-[11px] text-[#9A8184]">
                Slider ကို <span className="font-bold text-[#B8536B]">102.4 MHz</span> နားရောက်အောင် ဆွဲညှိပြီး လျှို့ဝှက်စာကို နားထောင်ပါ
              </p>
            </div>
          )}
        </div>
      </div>

      {musicUrl && <audio ref={audioRef} src={normalizeMusicUrl(musicUrl)} loop preload="none" />}
    </div>
  );
}
