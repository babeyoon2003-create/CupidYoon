"use client";

import React, { useState, useEffect } from "react";

interface LoveCounterProps {
  startDate?: string;
  senderName: string;
  recipientName: string;
}

const MYANMAR_MONTHS = [
  "ဇန်နဝါရီ",
  "ဖေဖော်ဝါရီ",
  "မတ်",
  "ဧပြီ",
  "မေ",
  "ဇွန်",
  "ဇူလိုင်",
  "ဩဂုတ်",
  "စက်တင်ဘာ",
  "အောက်တိုဘာ",
  "နိုဝင်ဘာ",
  "ဒီဇင်ဘာ",
];

const MYANMAR_WEEKDAYS = [
  "တနင်္ဂနွေနေ့",
  "တနင်္လာနေ့",
  "အင်္ဂါနေ့",
  "ဗုဒ္ဓဟူးနေ့",
  "ကြာသပတေးနေ့",
  "သောကြာနေ့",
  "စနေနေ့",
];

export default function LoveCounter({
  startDate = "2022-11-23T00:00:00.000Z",
  senderName,
  recipientName,
}: LoveCounterProps) {
  const [elapsed, setElapsed] = useState({
    years: 0,
    months: 0,
    remDays: 0,
    totalDays: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const parsedStart = new Date(startDate);
  const monthLabel = MYANMAR_MONTHS[parsedStart.getMonth()] || "";
  const yearLabel = parsedStart.getFullYear();
  const dayNum = parsedStart.getDate();
  const weekdayLabel = MYANMAR_WEEKDAYS[parsedStart.getDay()] || "";

  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(startDate);
      const now = new Date();
      const diff = Math.max(0, now.getTime() - start.getTime());

      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      let years = now.getFullYear() - start.getFullYear();
      let months = now.getMonth() - start.getMonth();
      let remDays = now.getDate() - start.getDate();

      if (remDays < 0) {
        months -= 1;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        remDays += prevMonth.getDate();
      }
      if (months < 0) {
        years -= 1;
        months += 12;
      }

      setElapsed({
        years: Math.max(0, years),
        months: Math.max(0, months),
        remDays: Math.max(0, remDays),
        totalDays,
        hours,
        minutes,
        seconds,
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [startDate]);

  return (
    <div className="w-full max-w-sm mx-auto px-3 select-none">
      {/* Brass Clip at Top */}
      <div className="relative z-10 w-16 h-6 mx-auto -mb-3 rounded-t-lg bg-gradient-to-b from-[#DFC07C] via-[#C9A461] to-[#9E7B3B] border border-[#8A682B] shadow-md flex items-center justify-center">
        <div className="w-8 h-1.5 rounded-full bg-[#1A110E]/30" />
      </div>

      {/* Deckle-Edged Cotton Calendar Sheet */}
      <div className="cotton-paper rounded-2xl p-6 md:p-7 border border-[#DDD0BE] text-center relative overflow-hidden">
        <div className="text-[11px] text-[#7A1E2E] font-semibold mb-1">
          တို့နှစ်ယောက်ရဲ့ အမှတ်တရနေ့ 📅
        </div>

        <div className="text-xs font-medium text-[#6E5A47] mb-3">
          {yearLabel} ခုနှစ် · {monthLabel}လ
        </div>

        {/* Day Number Framed Inside Rose Wreath */}
        <div className="relative w-32 h-32 mx-auto flex items-center justify-center mb-2">
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke="#6B7E68"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              opacity="0.7"
            />
            <circle cx="60" cy="12" r="5" fill="#9F1D35" />
            <circle cx="24" cy="30" r="4" fill="#D47484" />
            <circle cx="96" cy="30" r="4" fill="#D47484" />
            <circle cx="24" cy="90" r="4" fill="#E8A5B2" />
            <circle cx="96" cy="90" r="4" fill="#E8A5B2" />
            <circle cx="60" cy="108" r="5" fill="#7A1E2E" />
          </svg>
          <span className="absolute font-editorial text-5xl font-bold text-[#1A110E]">
            {dayNum}
          </span>
        </div>

        <div className="text-base font-bold text-[#7A1E2E] mb-3">
          {weekdayLabel}
        </div>

        {/* Together Duration Readout */}
        <div className="p-3.5 rounded-xl bg-[#EFE7DA]/80 border border-[#DFD3C3] mb-3">
          <p className="text-xs md:text-sm text-[#1A110E] font-medium leading-relaxed">
            အတူရှိခဲ့တာ{" "}
            <span className="text-[#7A1E2E] font-bold">
              {elapsed.years} နှစ်၊ {elapsed.months} လ နဲ့ {elapsed.remDays} ရက်
            </span>{" "}
            ရှိပါပြီ
          </p>
          <p className="text-[11px] font-mono text-[#6E5A47] mt-1">
            (စုစုပေါင်း {elapsed.totalDays.toLocaleString()} ရက် • {String(elapsed.hours).padStart(2, "0")} နာရီ{" "}
            {String(elapsed.minutes).padStart(2, "0")} မိနစ်{" "}
            {String(elapsed.seconds).padStart(2, "0")} စက္ကန့်)
          </p>
        </div>

        <p className="text-[11px] text-[#8B735B] italic">
          {senderName} နှင့် {recipientName} — &ldquo;စက္ကန့်တိုင်းမှာ ပိုချစ်လာတယ်&rdquo; 🤍
        </p>
      </div>
    </div>
  );
}
