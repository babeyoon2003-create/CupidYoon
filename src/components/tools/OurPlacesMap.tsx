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
    date: "မေ ၁၈၊ ၂၀၂၂",
    note: "မိုးဖွဲဖွဲလေးရွာနေတဲ့ ညနေခင်းမှာ စကားတွေ အကြာကြီး ပြောဖြစ်ခဲ့ကြတဲ့ နေရာလေး ☕",
    x: 28,
    y: 38,
  },
  {
    id: "pl-2",
    name: "အင်းလျားကန်ဘောင် ညနေခင်း",
    date: "ဩဂုတ် ၁၂၊ ၂၀၂၃",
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
        <div className="text-[11px] text-[#7A1E2E] font-semibold mb-0.5">
          အမှတ်တရ နေရာများ 🗺️
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-[#1A110E]">
          {recipientName} နဲ့အတူ ခြေရာချခဲ့ဖူးတဲ့ နေရာများ
        </h2>
      </div>

      {/* Folded Antique Parchment Map */}
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#C9B79C] shadow-[0_24px_45px_-12px_rgba(26,17,14,0.35)] bg-[#EFE4D1]">
        {/* Fold Crease Lines */}
        <div className="absolute inset-y-0 left-1/3 w-px bg-[#1A110E]/10 shadow-[1px_0_4px_rgba(26,17,14,0.1)] pointer-events-none z-10" />
        <div className="absolute inset-y-0 left-2/3 w-px bg-[#1A110E]/10 shadow-[1px_0_4px_rgba(26,17,14,0.1)] pointer-events-none z-10" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-[#1A110E]/10 pointer-events-none z-10" />

        {/* Subtle Cartography Grid & Dotted Route SVG */}
        <svg viewBox="0 0 400 300" className="w-full h-full opacity-75">
          <defs>
            <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#CBB799" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#mapGrid)" />

          {/* Decorative Landmass Contours */}
          <path
            d="M35,85 Q95,45 155,95 T280,80 T365,140 L350,240 Q250,265 160,220 T45,235 Z"
            fill="#E3D2B7"
            stroke="#C2AC8C"
            strokeWidth="1.2"
          />

          {/* Dashed Journey Path Connecting Pins */}
          {list.length > 1 && (
            <polyline
              fill="none"
              stroke="#7A1E2E"
              strokeWidth="2"
              strokeDasharray="5 5"
              strokeOpacity="0.6"
              points={list.map((p) => `${p.x * 4},${p.y * 3}`).join(" ")}
            />
          )}
        </svg>

        {/* Antique Brass Compass (Bottom Right) */}
        <div className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-gradient-to-br from-[#DFC07C] via-[#C9A461] to-[#8F6D32] p-0.5 shadow-lg border border-[#745622] flex items-center justify-center z-10 pointer-events-none">
          <div className="w-full h-full rounded-full bg-[#FAF5EC] flex items-center justify-center">
            <Compass className="w-6 h-6 text-[#7A1E2E]" />
          </div>
        </div>

        {/* Interactive Pins */}
        {list.map((place, idx) => {
          const isSelected = place.id === activePlace?.id;
          return (
            <button
              key={place.id}
              onClick={() => setSelectedId(place.id)}
              style={{ left: `${place.x}%`, top: `${place.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-full z-20 transition-all cursor-pointer group ${
                isSelected ? "scale-125" : "hover:scale-110 opacity-85"
              }`}
              title={place.name}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 ${
                  isSelected
                    ? "bg-[#7A1E2E] text-[#FAF7F2] border-[#FAF7F2]"
                    : "bg-[#FAF7F2] text-[#7A1E2E] border-[#7A1E2E]"
                }`}
              >
                <MapPin className="w-4 h-4" />
              </div>
              <span className="mt-0.5 block px-1.5 py-0.5 rounded bg-[#1A110E]/85 text-[#FAF7F2] text-[9px] font-bold whitespace-nowrap shadow">
                {idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Place Detail Card */}
      {activePlace && (
        <div className="mt-3 cotton-paper rounded-2xl p-4 border border-[#DFD3C3] text-center animate-in fade-in">
          {activePlace.date && (
            <span className="text-[10px] text-[#7A1E2E] font-semibold block mb-0.5">
              {activePlace.date}
            </span>
          )}
          <h3 className="text-sm md:text-base font-bold text-[#1A110E] mb-1">
            📍 {activePlace.name}
          </h3>
          <p className="text-xs text-[#5C4938] leading-relaxed">
            {activePlace.note}
          </p>
        </div>
      )}
    </div>
  );
}
