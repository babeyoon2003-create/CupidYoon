"use client";

import React, { useState, useEffect } from "react";

interface LoveCounterProps {
  startDate?: string;
  senderName: string;
  recipientName: string;
  titleLabel?: string;
  footerQuote?: string;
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
  startDate = "2021-05-18T00:00:00.000Z",
  senderName,
  recipientName,
  titleLabel = "တို့နှစ်ယောက်ရဲ့ အမှတ်တရနေ့ 📅",
  footerQuote = "စက္ကန့်တိုင်းမှာ ပိုချစ်လာတယ် 🤍",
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
      {/* 3D Rose-Gold Spiral Rings */}
      <div className="relative z-10 flex justify-center gap-6 -mb-3">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-3.5 h-7 rounded-full rose-gold-metal border border-white/70"
          />
        ))}
      </div>

      {/* 3D Sculpted Ceramic Desk Calendar Plaque */}
      <div className="diorama-3d-card rounded-[2rem] p-6 md:p-7 border-2 border-white text-center relative overflow-hidden">
        <div className="text-[11px] text-[#9E334B] font-semibold mb-1">
          {titleLabel}
        </div>

        <div className="text-xs font-medium text-[#7D6366] mb-3">
          {yearLabel} ခုနှစ် · {monthLabel}လ
        </div>

        {/* Sculpted 3D Pastel Floral Wreath & Day Number */}
        <div className="relative w-32 h-32 mx-auto flex items-center justify-center mb-2">
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke="#9EB6A0"
              strokeWidth="2.5"
              strokeDasharray="5 4"
              opacity="0.8"
            />
            <circle cx="60" cy="12" r="6" fill="#D67C90" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="24" cy="30" r="5" fill="#F2C2CB" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="96" cy="30" r="5" fill="#F2C2CB" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="24" cy="90" r="5" fill="#E8D7D1" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="96" cy="90" r="5" fill="#E8D7D1" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="60" cy="108" r="6" fill="#9E334B" stroke="#FFFFFF" strokeWidth="1" />
          </svg>
          <span className="absolute font-editorial text-5xl font-bold text-[#3A2324]">
            {dayNum}
          </span>
        </div>

        <div className="text-base font-bold text-[#9E334B] mb-3">
          {weekdayLabel}
        </div>

        {/* Frosted-Glass Together Duration Readout */}
        <div className="p-3.5 rounded-2xl diorama-glass mb-3">
          <p className="text-xs md:text-sm text-[#3A2324] font-medium leading-relaxed">
            အမှတ်တရ ဖြတ်သန်းလာခဲ့တာ{" "}
            <span className="text-[#9E334B] font-bold">
              {elapsed.years} နှစ်၊ {elapsed.months} လ နဲ့ {elapsed.remDays} ရက်
            </span>{" "}
            ရှိပါပြီ
          </p>
          <p className="text-[11px] font-mono text-[#6E5A5B] mt-1">
            (စုစုပေါင်း {elapsed.totalDays.toLocaleString()} ရက် • {String(elapsed.hours).padStart(2, "0")} နာရီ{" "}
            {String(elapsed.minutes).padStart(2, "0")} မိနစ်{" "}
            {String(elapsed.seconds).padStart(2, "0")} စက္ကန့်)
          </p>
        </div>

        <p className="text-[11px] text-[#8E6F73] italic">
          {senderName} နှင့် {recipientName} — &ldquo;{footerQuote}&rdquo;
        </p>
      </div>
    </div>
  );
}
