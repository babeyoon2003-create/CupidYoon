"use client";

import React, { useState } from "react";
import { GiftPlace } from "@/types/database";
import { MapPin, Compass } from "lucide-react";

interface OurPlacesMapProps {
  places?: GiftPlace[];
  recipientName: string;
}

const DEFAULT_PLACES: GiftPlace[] = [
  {
    id: "pl-1",
    name: "ပထမဆုံး ဆုံတွေ့ခဲ့တဲ့ ကော်ဖီဆိုင်",
    date: "မေ ၁၈၊ ၂၀၂၁",
    note: "မိုးဖွဲဖွဲလေးရွာနေတဲ့ ညနေခင်းမှာ စကားတွေ အကြာကြီး ပြောဖြစ်ခဲ့ကြတဲ့ နေရာလေး ☕",
    x: 28,
    y: 38,
  },
  {
    id: "pl-2",
    name: "အင်းလျားကန်ဘောင် ညနေခင်း",
    date: "ဩဂုတ် ၁၂၊ ၂၀၂၂",
    note: "နေဝင်ချိန်ကို အတူကြည့်ရင်း လက်ချင်းဆက်တွဲခဲ့ကြတဲ့ အမှတ်တရ 🌅",
    x: 56,
    y: 58,
  },
  {
    id: "pl-3",
    name: "ပုဂံ ရှေးဟောင်းမြေ",
    date: "ဒီဇင်ဘာ ၂၄၊ ၂၀၂၄",
    note: "နှစ်ယောက်အတူ ပထမဆုံး ခရီးထွက်ပြီး ဘုရားဖူးခဲ့ကြတဲ့ နေ့ရက်လေး ✨",
    x: 74,
    y: 32,
  },
];

export default function OurPlacesMap({
  places = DEFAULT_PLACES,
  recipientName,
}: OurPlacesMapProps) {
  const list = places && places.length > 0 ? places : DEFAULT_PLACES;
  const [selectedId, setSelectedId] = useState(list[0]?.id || "");
  const activePlace = list.find((p) => p.id === selectedId) || list[0];

  return (
    <div className="w-full max-w-md mx-auto px-3 select-none">
      <div className="text-center mb-3">
        <div className="text-[11px] text-[#9E334B] font-semibold mb-0.5">
          🗺️ 3D အမှတ်တရ မြေပုံ
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-[#3A2324]">
          {recipientName} နဲ့အတူ ခြေရာချခဲ့ဖူးတဲ့ နေရာများ
        </h2>
      </div>

      {/* 3D Sculpted Cream & Rose-Gold Map Board */}
      <div className="relative w-full aspect-[4/3] rounded-[1.8rem] overflow-hidden border-2 border-white diorama-3d-card">
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <defs>
            <linearGradient id="terrain3d" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF7F2" />
              <stop offset="100%" stopColor="#F2DFD8" />
            </linearGradient>
            <filter id="islandShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#B88488" floodOpacity="0.25" />
            </filter>
          </defs>

          <rect width="400" height="300" fill="#F9EFEA" />

          {/* Soft 3D Raised Landmass Diorama */}
          <path
            d="M35,85 Q95,45 155,95 T280,80 T365,140 L350,240 Q250,265 160,220 T45,235 Z"
            fill="url(#terrain3d)"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            filter="url(#islandShadow)"
          />

          {/* Dashed Journey Path */}
          {list.length > 1 && (
            <polyline
              fill="none"
              stroke="#B84A62"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeOpacity="0.65"
              strokeLinecap="round"
              points={list.map((p) => `${p.x * 4},${p.y * 3}`).join(" ")}
            />
          )}
        </svg>

        {/* 3D Rose-Gold Compass */}
        <div className="absolute bottom-3 right-3 w-12 h-12 rounded-full rose-gold-metal p-0.5 shadow-lg border border-white flex items-center justify-center z-10 pointer-events-none">
          <div className="w-full h-full rounded-full bg-[#FFF9F6] flex items-center justify-center">
            <Compass className="w-6 h-6 text-[#9E334B]" />
          </div>
        </div>

        {/* 3D Interactive Pins */}
        {list.map((place, idx) => {
          const isSelected = place.id === activePlace?.id;
          return (
            <button
              key={place.id}
              onClick={() => setSelectedId(place.id)}
              style={{ left: `${place.x}%`, top: `${place.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-full z-20 transition-all cursor-pointer ${
                isSelected ? "scale-125" : "hover:scale-110 opacity-90"
              }`}
              title={place.name}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg border-2 border-white ${
                  isSelected
                    ? "bg-gradient-to-br from-[#B84A62] to-[#8E2940] text-white"
                    : "diorama-3d-card text-[#9E334B]"
                }`}
              >
                <MapPin className="w-4 h-4" />
              </div>
              <span className="mt-0.5 block px-2 py-0.5 rounded-full bg-[#3A2324]/85 text-white text-[9px] font-bold whitespace-nowrap shadow">
                {idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Place Frosted Card */}
      {activePlace && (
        <div className="mt-3 diorama-3d-card rounded-[1.5rem] p-4 border-2 border-white text-center animate-in fade-in">
          {activePlace.date && (
            <span className="text-[10px] text-[#9E334B] font-semibold block mb-0.5">
              {activePlace.date}
            </span>
          )}
          <h3 className="text-sm md:text-base font-bold text-[#3A2324] mb-1">
            📍 {activePlace.name}
          </h3>
          <p className="text-xs text-[#6E5A5B] leading-relaxed">
            {activePlace.note}
          </p>
        </div>
      )}
    </div>
  );
}
