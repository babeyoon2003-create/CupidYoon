"use client";

import React, { useState } from "react";
import { RotateCcw, Sparkles, Plus, Minus } from "lucide-react";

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
    title: "အကြောင်းပြချက် ပန်းစည်း",
    desc: "ပန်းစည်းလေးကို နှိပ်လိုက်တိုင်း ဘာကြောင့် ချစ်ရလဲဆိုတဲ့ အကြောင်းပြချက်လေးတွေ ပန်းတစ်ပွင့်ချင်းစီ ပွင့်လာပါမည်။",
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
    desc: "အမှတ်တရ ဓာတ်ပုံ ၁၀~၁၅ ပုံအထိ နေ့စွဲနှင့် စာသားလေးများပါ စီစဉ်ပြသထားပါမည်။",
  },
  {
    id: "date",
    icon: "📅",
    label: "တို့နှစ်ယောက်နေ့ရက်",
    title: "အမှတ်တရ ပြက္ခဒိန်",
    desc: "ချစ်သူစဖြစ်တဲ့နေ့ကနေ လက်ရှိစက္ကန့်အထိ အတူရှိခဲ့သော နှစ်၊ လ၊ ရက်များကို အချိန်နှင့်တစ်ပြေးညီ ရေတွက်ပြသပေးပါမည်။",
  },
  {
    id: "places",
    icon: "🗺️",
    label: "အမှတ်တရနေရာများ",
    title: "ခြေရာချခဲ့ဖူးတဲ့ မြေပုံ",
    desc: "နှစ်ယောက်အတူ ဆုံတွေ့ခဲ့တဲ့ နေရာလေးတွေကို ရှေးဟောင်းမြေပုံပေါ်မှာ Pin ထောက်ပြီး မှတ်တမ်းတင်ထားပါမည်။",
  },
  {
    id: "dreams",
    icon: "🌬️",
    label: "အနာဂတ်အိပ်မက်",
    title: "Dandelion ပန်းပွင့်လေး မှုတ်ခြင်း",
    desc: "Dandelion ပန်းလေးကို မှုတ်လိုက်တာနဲ့ အနာဂတ် အိပ်မက်လေးများ ကောင်းကင်သို့ လွင့်ပျံပေါ်လာပါမည်။",
  },
  {
    id: "song",
    icon: "🎵",
    label: "တို့နှစ်ယောက်သီချင်း",
    title: "Vinyl ဓာတ်ပြားစက် သီချင်း",
    desc: "နှစ်ယောက်သားရဲ့ အကြိုက်ဆုံး သီချင်းလေးကို Vinyl ဓာတ်ပြားစက်လေး လည်ပတ်ရင်း နားထောင်နိုင်ပါမည်။",
  },
];

const FAQ_ITEMS = [
  {
    q: "CupidYoon ဆိုတာ ဘာလဲ?",
    a: "ချစ်သူ၊ မိတ်ဆွေ သို့မဟုတ် မိသားစုဝင်များအတွက် ဖယောင်းတံဆိပ်ခတ်ထားသော စာအိတ်၊ မေတ္တာစာလွှာ၊ ပန်းစည်း၊ ပုံပြင်စာအုပ်၊ ဓာတ်ပုံများနှင့် သီချင်းတို့ကို အဆင့်ဆင့် ဖွင့်ကြည့်နိုင်အောင် ဖန်တီးပေးသော ဒစ်ဂျစ်တယ် လက်ဆောင်ပလက်ဖောင်း ဖြစ်ပါသည်။",
  },
  {
    q: "လက်ခံမည့်သူက App ဒေါင်းလုဒ်လုပ်ဖို့ လိုပါသလား?",
    a: "မလိုအပ်ပါ။ ပေးပို့လိုက်သော ဝဘ်လင့်ခ် (သို့မဟုတ် QR ကုဒ်) ကို နှိပ်လိုက်ရုံဖြင့် iPhone၊ Android နှင့် ကွန်ပျူတာ မည်သည့်စက်တွင်မဆို ချက်ချင်း ဖွင့်ကြည့်နိုင်ပါသည်။",
  },
  {
    q: "ငွေမပေးရသေးမီ နမူနာ အမြည်းကြည့်လို့ ရပါသလား?",
    a: "ရပါသည်။ စာအိတ်အဖုံးနှင့် အမြည်း Screen ကို ဦးစွာကြည့်ရှုနိုင်ပြီး Customer ထံမှ ငွေအပြည့်ရရှိမှသာ ဖွင့်ကြည့်ရန် Passcode ကို ပေးပို့နိုင်ပါသည်။",
  },
  {
    q: "လက်ဆောင်လင့်ခ် သက်တမ်း ဘယ်လောက် ကြာမြင့်ပါသလဲ?",
    a: "လက်ဆောင်လင့်ခ်တိုင်းသည် ဖန်တီးသည့်နေ့မှစ၍ ၁၀ ရက်တိတိ အသုံးပြုနိုင်ပြီး ၁၀ ရက်ပြည့်ပါက အလိုအလျောက် သက်တမ်းကုန်ဆုံးပါမည်။",
  },
  {
    q: "ဓာတ်ပုံ ဘယ်နှပုံနှင့် ဗီဒီယို ဘယ်လောက်အထိ ထည့်နိုင်ပါသလဲ?",
    a: "ဓာတ်ပုံ ၁၀ ပုံမှ ၁၅ ပုံအထိ နှင့် အရှည် ၃ မိနစ်အောက် ဗီဒီယိုများကို Upload တင်ချိန်တွင် အလိုအလျောက် Compress ပြုလုပ်ပြီး သိမ်းဆည်းပေးပါသည်။",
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
            <div className="absolute inset-0 rounded-xl envelope-liner-stripes border border-[#D8C9B8] shadow-lg overflow-hidden">
              <div
                className={`absolute inset-x-3 bottom-2 h-[88%] cotton-paper rounded-lg border border-[#DDD0BE] p-3 flex flex-col justify-between text-left transition-all duration-700 ${
                  opened ? "-translate-y-7 shadow-xl opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <div>
                  <span className="text-base font-bold text-[#7A1E2E] block leading-snug mb-1">
                    မေ ရေ...
                  </span>
                  <p className="text-[11px] text-[#2C1E19] leading-relaxed">
                    ဒီစာလေးကို အထူးအမှတ်တရအနေနဲ့ စကားလုံးတစ်လုံးချင်းစီ ဖြည်းဖြည်းချင်း ရေးသားပေးထားတာပါ 🤍
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#7A1E2E] text-right">
                  ချစ်ခြင်းများစွာဖြင့် — ခန့်
                </span>
              </div>
            </div>

            {!opened && (
              <div
                className="absolute inset-x-0 bottom-0 h-[62%] cotton-paper rounded-b-xl border-x border-b border-[#DDD0BE] z-10 flex flex-col items-center justify-end pb-3 text-center"
                style={{
                  clipPath: "polygon(0 0, 50% 26%, 100% 0, 100% 100%, 0 100%)",
                }}
              >
                <span className="text-[9px] text-[#7A1E2E] font-semibold">
                  ခန့် ထံမှ ပေးပို့သော
                </span>
                <span className="text-base font-bold text-[#1A110E]">
                  မေ့ အတွက် စာလွှာ
                </span>
              </div>
            )}

            {!opened && (
              <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-gradient-to-br from-[#A61C34] to-[#5B1320] border border-[#E8A5B2]/40 shadow-lg flex items-center justify-center text-white text-xs animate-pulse">
                🌹
              </div>
            )}
          </div>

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
  const [flower, setFlower] = useState<"roses" | "peonies">("roses");
  const current = TABLE_OBJECTS.find((o) => o.id === selectedId) || TABLE_OBJECTS[0];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Flower Selector Toggle (just like 2luv's Roses vs Peonies) */}
      <div className="flex justify-center gap-2 mb-8">
        <button
          onClick={() => setFlower("roses")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
            flower === "roses"
              ? "bg-[#E8D5B5] text-[#1A110E] border-[#E8D5B5]"
              : "bg-transparent text-[#D5C6B3] border-[#E8D5B5]/25 hover:border-[#E8D5B5]/60"
          }`}
        >
          🌹 နှင်းဆီပန်း စားပွဲ
        </button>
        <button
          onClick={() => setFlower("peonies")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
            flower === "peonies"
              ? "bg-[#E8D5B5] text-[#1A110E] border-[#E8D5B5]"
              : "bg-transparent text-[#D5C6B3] border-[#E8D5B5]/25 hover:border-[#E8D5B5]/60"
          }`}
        >
          🌸 ပီအိုနီပန်း စားပွဲ
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: 8 Tactile Objects Grid on Mahogany Tabletop */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 relative">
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
        <div className="lg:col-span-5 cotton-paper rounded-3xl p-7 border border-[#DFD3C3] text-[#1A110E] relative overflow-hidden">
          <div className="absolute top-3 right-4 text-2xl opacity-30">
            {flower === "roses" ? "🌹" : "🌸"}
          </div>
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

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className="cotton-paper rounded-2xl border border-[#DFD3C3] overflow-hidden"
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
            >
              <span className="font-bold text-sm text-[#1A110E] leading-snug">
                {item.q}
              </span>
              <span className="w-6 h-6 rounded-full bg-[#7A1E2E]/10 text-[#7A1E2E] flex items-center justify-center shrink-0">
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-xs md:text-sm text-[#5C4938] leading-relaxed border-t border-[#E6DAC8]/60 pt-3">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
