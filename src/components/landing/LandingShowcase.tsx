"use client";

import React, { useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";

const TABLE_OBJECTS = [
  {
    id: "letter",
    icon: "💌",
    label: "မေတ္တာစာလွှာ",
    title: "ဖယောင်းတံဆိပ်ခတ် မေတ္တာစာလွှာ",
    desc: "ဖယောင်းတံဆိပ်ခတ်ထားသော စာအိတ်လေးကို ဖွင့်လိုက်တာနဲ့ ချစ်သူနာမည်နဲ့ ရေးသားထားတဲ့ မေတ္တာစာလွှာလေး ပြန့်ထွက်လာပါမည်။",
  },
  {
    id: "reasons",
    icon: "💐",
    label: "ချစ်ရတဲ့အကြောင်း",
    title: "အကြောင်းပြချက် နှင်းဆီပန်းစည်း",
    desc: "နှင်းဆီပန်းစည်းလေးကို နှိပ်လိုက်တိုင်း ဘာကြောင့် ချစ်ရလဲဆိုတဲ့ အကြောင်းပြချက်လေးတွေ တစ်ပွင့်ချင်း ပွင့်လာပါမည်။",
  },
  {
    id: "story",
    icon: "📖",
    label: "တို့နှစ်ယောက်ပုံပြင်",
    title: "အမှတ်တရ ပုံပြင်စာအုပ်",
    desc: "နှစ်ယောက်အတူ စတင်ခဲ့ပုံလေးကို စာအုပ်လှန်ဖတ်သလို တစ်မျက်နှာချင်းစီ ဖတ်ရှုနိုင်ပါမည်။",
  },
  {
    id: "photos",
    icon: "📸",
    label: "အမှတ်တရဓာတ်ပုံ",
    title: "Polaroid ဓာတ်ပုံအယ်လ်ဘမ်",
    desc: "အမှတ်တရ ဓာတ်ပုံ ၁၀~၁၅ ပုံအထိ စာသားလေးများနှင့် Polaroid ပုံစံ စီစဉ်ပြသထားပါမည်။",
  },
  {
    id: "date",
    icon: "📅",
    label: "အမှတ်တရနေ့ရက်",
    title: "တို့နှစ်ယောက်ရဲ့ နေ့ရက်",
    desc: "ချစ်သူစဖြစ်တဲ့ရက်ကနေ လက်ရှိစက္ကန့်အထိ အတူရှိခဲ့သော နှစ်၊ လ၊ ရက်များကို အချိန်နှင့်တစ်ပြေးညီ ရေတွက်ပြသပေးပါမည်။",
  },
  {
    id: "cake",
    icon: "🎂",
    label: "မွေးနေ့ကိတ်",
    title: "ဖယောင်းတိုင်မှုတ်ရသော ကိတ်မုန့်",
    desc: "ဖယောင်းတိုင်မီးကို နှိပ်ပြီး မှုတ်လိုက်ပါက မီးငြိမ်းပြီး မွေးနေ့စက္ကူကြဲများ ပေါ်လာပါမည်။",
  },
  {
    id: "dreams",
    icon: "🌬️",
    label: "အနာဂတ်အိပ်မက်",
    title: "ပန်းပွင့်လေး မှုတ်ပြီး ဆုတောင်း",
    desc: "Dandelion ပန်းလေးကို မှုတ်လိုက်တာနဲ့ အနာဂတ် အိပ်မက်လေးများ ကောင်းကင်သို့ လွင့်ပျံပေါ်လာပါမည်။",
  },
  {
    id: "song",
    icon: "🎵",
    label: "တို့သီချင်း",
    title: "Vinyl ဓာတ်ပြားစက် သီချင်း",
    desc: "နှစ်ယောက်သားရဲ့ အကြိုက်ဆုံး သီချင်းလေးကို Vinyl ဓာတ်ပြားစက်လေး လည်ပတ်ရင်း နားထောင်နိုင်ပါမည်။",
  },
];

export function InlineEnvelopeDemo() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="w-full max-w-[310px] mx-auto select-none">
      {/* Smartphone Mockup Frame */}
      <div className="rounded-[2.4rem] bg-[#1A110E] p-3 shadow-[0_30px_60px_-15px_rgba(26,17,14,0.45)] border-4 border-[#33241F]">
        <div className="rounded-[1.8rem] linen-table p-5 min-h-[380px] flex flex-col items-center justify-between relative overflow-hidden">
          <div className="text-[10px] tracking-wider text-[#7A1E2E] font-semibold">
            စမ်းသပ်ကြည့်ရန် နမူနာ
          </div>

          {/* Mini Envelope */}
          <div
            onClick={() => setOpened(true)}
            className="relative w-full aspect-[4/3] cursor-pointer my-4"
          >
            {/* Envelope Back */}
            <div className="absolute inset-0 rounded-xl envelope-liner-stripes border border-[#D8C9B8] shadow-lg overflow-hidden">
              {/* Sliding Letter Card */}
              <div
                className={`absolute inset-x-3 bottom-2 h-[88%] cotton-paper rounded-lg border border-[#DDD0BE] p-3 flex flex-col justify-between text-left transition-all duration-700 ${
                  opened ? "-translate-y-7 shadow-xl opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <div>
                  <span className="text-base font-bold text-[#7A1E2E] block leading-snug mb-1">
                    ချစ်ရတဲ့ ကိုကို,
                  </span>
                  <p className="text-[11px] text-[#2C1E19] leading-relaxed">
                    ဒီစာလေးကို အထူးအမှတ်တရအနေနဲ့ ဖြည်းဖြည်းချင်း ရေးသားပေးထားတာပါ 🤍
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#7A1E2E] text-right">
                  ချစ်ခြင်းများစွာဖြင့် — ယွန်း
                </span>
              </div>
            </div>

            {/* Front Pocket */}
            {!opened && (
              <div
                className="absolute inset-x-0 bottom-0 h-[62%] cotton-paper rounded-b-xl border-x border-b border-[#DDD0BE] z-10 flex flex-col items-center justify-end pb-3 text-center"
                style={{
                  clipPath: "polygon(0 0, 50% 26%, 100% 0, 100% 100%, 0 100%)",
                }}
              >
                <span className="text-[9px] text-[#7A1E2E] font-semibold">
                  ယွန်း ထံမှ ပေးပို့သော
                </span>
                <span className="text-base font-bold text-[#1A110E]">
                  ကိုကို့ အတွက် စာလွှာ
                </span>
              </div>
            )}

            {/* Wax Seal */}
            {!opened && (
              <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-gradient-to-br from-[#A61C34] to-[#5B1320] border border-[#E8A5B2]/40 shadow-lg flex items-center justify-center text-white text-xs animate-pulse">
                🌹
              </div>
            )}
          </div>

          {/* Action Button */}
          {!opened ? (
            <button
              onClick={() => setOpened(true)}
              className="px-5 py-2.5 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold shadow-md transition active:scale-95 cursor-pointer"
            >
              တံဆိပ်ကို နှိပ်ပြီး ဖွင့်ကြည့်ပါ
            </button>
          ) : (
            <button
              onClick={() => setOpened(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#7A1E2E] text-[#7A1E2E] hover:bg-[#7A1E2E] hover:text-[#FAF7F2] text-xs font-semibold transition cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>ပြန်ဖွင့်ကြည့်မည်</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function InteractiveTabletopShowcase() {
  const [selectedId, setSelectedId] = useState("letter");
  const current = TABLE_OBJECTS.find((o) => o.id === selectedId) || TABLE_OBJECTS[0];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: 8 Tactile Objects Grid on Mahogany Tabletop */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TABLE_OBJECTS.map((obj) => {
            const isSelected = obj.id === selectedId;
            return (
              <button
                key={obj.id}
                onClick={() => setSelectedId(obj.id)}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2 ${
                  isSelected
                    ? "bg-[#FAF7F2] text-[#1A110E] border-[#E8D5B5] shadow-[0_12px_30px_rgba(0,0,0,0.4)] scale-[1.03]"
                    : "bg-[#2B1B17]/80 text-[#FAF7F2] border-[#E8D5B5]/15 hover:border-[#E8D5B5]/40"
                }`}
              >
                <span className="text-3xl">{obj.icon}</span>
                <span className="font-bold text-xs leading-snug">
                  {obj.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Cotton Paper Description Card */}
        <div className="lg:col-span-5 cotton-paper rounded-3xl p-7 border border-[#DFD3C3] text-[#1A110E]">
          <div className="inline-flex items-center gap-1.5 text-[11px] text-[#7A1E2E] font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>လက်ဆောင်ထဲတွင် ပါဝင်သောအရာ</span>
          </div>
          <div className="text-4xl mb-2">{current.icon}</div>
          <h3 className="text-xl font-bold text-[#1A110E] mb-2 leading-snug">
            {current.title}
          </h3>
          <p className="text-sm text-[#4A3B31] leading-relaxed">
            {current.desc}
          </p>
        </div>
      </div>
    </div>
  );
}
