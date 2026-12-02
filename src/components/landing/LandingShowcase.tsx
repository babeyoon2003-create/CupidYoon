"use client";

import React, { useState } from "react";
import { RotateCcw, Sparkles, Plus, Minus } from "lucide-react";

const TABLE_OBJECTS = [
  {
    id: "letter",
    icon: "💌",
    label: "3D မေတ္တာစာလွှာ",
    title: "3D ဖယောင်းတံဆိပ်ခတ် မေတ္တာစာလွှာ",
    desc: "ဖောင်းကြွ 3D စာအိတ်လေးကို ဖွင့်လိုက်တာနဲ့ ချစ်သူနာမည်နဲ့ ရေးသားထားတဲ့ မေတ္တာစာလွှာလေး ပြန့်ထွက်လာပါမည်။",
  },
  {
    id: "reasons",
    icon: "💐",
    label: "ချစ်ရတဲ့အကြောင်း",
    title: "3D နှင်းဆီပန်းစည်း",
    desc: "Frosted Vellum နဲ့ထုပ်ထားတဲ့ 3D ပန်းစည်းလေးကို နှိပ်လိုက်တိုင်း ဘာကြောင့် ချစ်ရလဲဆိုတာ ပန်းတစ်ပွင့်ချင်း ပွင့်လာပါမည်။",
  },
  {
    id: "story",
    icon: "📖",
    label: "တို့နှစ်ယောက်ပုံပြင်",
    title: "3D Pop-up ပုံပြင်စာအုပ်",
    desc: "စာအုပ်အလယ်ကနေ 3D အိမ်လေးနဲ့ ပန်းဥယျာဉ်လေး ထွက်ပေါ်နေတဲ့ စာအုပ်လေးကို တစ်မျက်နှာချင်း လှန်ဖတ်နိုင်ပါမည်။",
  },
  {
    id: "photos",
    icon: "📸",
    label: "အမှတ်တရဓာတ်ပုံ",
    title: "မှန်သား Polaroid ဓာတ်ပုံများ",
    desc: "Frosted-Glass မှန်သားဘောင်လေးတွေထဲမှာ ဓာတ်ပုံ ၁၀~၁၅ ပုံအထိ နေ့စွဲနှင့် စာသားလေးများပါ ပြသထားပါမည်။",
  },
  {
    id: "date",
    icon: "📅",
    label: "တို့နှစ်ယောက်နေ့ရက်",
    title: "3D အမှတ်တရ ပြက္ခဒိန်",
    desc: "Rose-Gold ကွင်းလေးတွေနဲ့ 3D ပြက္ခဒိန်ပေါ်မှာ အတူရှိခဲ့သော နှစ်၊ လ၊ ရက်၊ စက္ကန့်များကို အချိန်နှင့်တစ်ပြေးညီ ရေတွက်ပြသပေးပါမည်။",
  },
  {
    id: "places",
    icon: "🗺️",
    label: "အမှတ်တရနေရာများ",
    title: "3D အမှတ်တရ မြေပုံ",
    desc: "နှစ်ယောက်အတူ ဆုံတွေ့ခဲ့တဲ့ နေရာလေးတွေကို Rose-Gold Pin များဖြင့် 3D မြေပုံပေါ်မှာ မှတ်တမ်းတင်ထားပါမည်။",
  },
  {
    id: "dreams",
    icon: "🌬️",
    label: "အနာဂတ်အိပ်မက်",
    title: "တောက်ပသော 3D Dandelion",
    desc: "ရွှေရောင်အလင်းတန်းလေးတွေ တောက်ပနေတဲ့ Dandelion ပန်းလေးကို မှုတ်လိုက်တာနဲ့ အနာဂတ် အိပ်မက်များ ပေါ်လာပါမည်။",
  },
  {
    id: "song",
    icon: "🎵",
    label: "တို့နှစ်ယောက်သီချင်း",
    title: "Rose-Gold 3D ဓာတ်ပြားစက်",
    desc: "Cream & Rose-Gold 3D ဓာတ်ပြားစက်လေး လည်ပတ်ရင်း နှစ်ယောက်သားရဲ့ အကြိုက်ဆုံး သီချင်းလေးကို နားထောင်နိုင်ပါမည်။",
  },
];

const FAQ_ITEMS = [
  {
    q: "CupidYoon 3D Tactile Diorama ဆိုတာ ဘာလဲ?",
    a: "ချစ်သူ၊ မိတ်ဆွေ သို့မဟုတ် မိသားစုဝင်များအတွက် 3D စာအိတ်၊ Pop-up စာအုပ်၊ မှန်သား Polaroid ဓာတ်ပုံဘောင်များ၊ 3D ပန်းစည်းနှင့် Rose-Gold ဓာတ်ပြားစက်တို့ကို အဆင့်ဆင့် ဖွင့်ကြည့်နိုင်အောင် ဖန်တီးပေးသော ဒစ်ဂျစ်တယ် လက်ဆောင်ပလက်ဖောင်း ဖြစ်ပါသည်။",
  },
  {
    q: "လက်ခံမည့်သူက App ဒေါင်းလုဒ်လုပ်ဖို့ လိုပါသလား?",
    a: "မလိုအပ်ပါ။ ပေးပို့လိုက်သော ဝဘ်လင့်ခ် (သို့မဟုတ် QR ကုဒ်) ကို နှိပ်လိုက်ရုံဖြင့် iPhone၊ Android နှင့် ကွန်ပျူတာ မည်သည့်စက်တွင်မဆို ချက်ချင်း ဖွင့်ကြည့်နိုင်ပါသည်။",
  },
  {
    q: "ငွေမပေးရသေးမီ နမူနာ အမြည်းကြည့်လို့ ရပါသလား?",
    a: "ရပါသည်။ 3D စာအိတ်အဖုံးနှင့် အမြည်း Screen ကို ဦးစွာကြည့်ရှုနိုင်ပြီး Customer ထံမှ ငွေအပြည့်ရရှိမှသာ ဖွင့်ကြည့်ရန် Passcode ကို ပေးပို့နိုင်ပါသည်။",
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
      {/* Sleek Cream & Rose-Gold Phone Mockup */}
      <div
        className="rounded-[2.4rem] p-3 border-2 border-white shadow-[0_30px_60px_-15px_rgba(110,65,68,0.28)]"
        style={{
          background: "linear-gradient(145deg, #FFFFFF 0%, #EFE2DC 100%)",
        }}
      >
        <div className="rounded-[1.8rem] diorama-silk p-5 min-h-[380px] flex flex-col items-center justify-between relative overflow-hidden border border-white">
          <div className="text-[10px] tracking-wider text-[#9E334B] font-semibold">
            3D စာအိတ် စမ်းသပ်ကြည့်ရန်
          </div>

          {/* 3D Mini Blush Envelope */}
          <div
            onClick={() => setOpened(true)}
            className="relative w-full aspect-[4/3] cursor-pointer my-4 animate-float-gentle"
          >
            <div className="absolute inset-0 rounded-[1.3rem] diorama-blush-3d border border-white/80 overflow-hidden">
              <div
                className={`absolute inset-0 envelope-liner-stripes transition-opacity duration-500 ${
                  opened ? "opacity-100" : "opacity-0"
                }`}
              />
              <div
                className={`absolute inset-x-3 bottom-2 h-[88%] diorama-3d-card rounded-2xl p-3 flex flex-col justify-between text-left transition-all duration-700 z-10 ${
                  opened ? "-translate-y-7 shadow-xl opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <div>
                  <span className="text-base font-bold text-[#9E334B] block leading-snug mb-1">
                    မေ ရေ...
                  </span>
                  <p className="text-[11px] text-[#3A2324] leading-relaxed">
                    ဒီစာလေးကို အထူးအမှတ်တရအနေနဲ့ စကားလုံးတစ်လုံးချင်းစီ ဖြည်းဖြည်းချင်း ရေးသားပေးထားတာပါ 🤍
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#9E334B] text-right">
                  ချစ်ခြင်းများစွာဖြင့် — ခန့်
                </span>
              </div>
            </div>

            {!opened && (
              <div
                className="absolute inset-x-0 bottom-0 h-[64%] diorama-blush-3d rounded-b-[1.3rem] border-x border-b border-white/70 z-20 flex flex-col items-center justify-end pb-3 text-center"
                style={{
                  clipPath: "polygon(0 0, 50% 30%, 100% 0, 100% 100%, 0 100%)",
                }}
              >
                <span className="text-[9px] text-[#8E354A] font-semibold">
                  ခန့် ထံမှ ပေးပို့သော
                </span>
                <span className="text-base font-bold text-[#3A2324]">
                  မေ့ အတွက် စာလွှာ
                </span>
              </div>
            )}

            {!opened && (
              <div
                className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full flex items-center justify-center animate-pulse-glow"
                style={{
                  background: "radial-gradient(circle at 32% 28%, #E57A93 0%, #B8425E 60%, #83223A 100%)",
                }}
              >
                <span className="text-white text-sm">♥</span>
              </div>
            )}
          </div>

          {!opened ? (
            <button
              onClick={() => setOpened(true)}
              className="px-5 py-2.5 rounded-full text-white text-xs font-semibold shadow-md transition active:scale-95 cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
              }}
            >
              3D တံဆိပ်ကို နှိပ်ဖွင့်ပါ
            </button>
          ) : (
            <button
              onClick={() => setOpened(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full diorama-glass text-[#9E334B] hover:bg-white text-xs font-semibold transition cursor-pointer"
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
        {/* Left: 8 Tactile 3D Objects Grid */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5 relative">
          {TABLE_OBJECTS.map((obj) => {
            const isSelected = obj.id === selectedId;
            return (
              <button
                key={obj.id}
                onClick={() => setSelectedId(obj.id)}
                className={`p-4 rounded-[1.5rem] border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2 hover:-translate-y-1 ${
                  isSelected
                    ? "diorama-3d-card text-[#3A2324] border-[#9E334B] ring-2 ring-[#9E334B]/20 scale-[1.03]"
                    : "diorama-glass text-[#5C3D42] border-white/80 hover:bg-white/80"
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFF0F3] to-[#F6D5DC] border border-white flex items-center justify-center text-2xl shadow-sm">
                  {obj.icon}
                </div>
                <span className="font-bold text-xs leading-snug">
                  {obj.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: 3D Ceramic Description Card */}
        <div className="lg:col-span-5 diorama-3d-card rounded-[2rem] p-7 border-2 border-white text-[#3A2324] relative overflow-hidden">
          <div className="inline-flex items-center gap-1.5 text-[11px] text-[#9E334B] font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>3D လက်ဆောင်ထဲတွင် ပါဝင်သောအရာ</span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFF0F3] to-[#F6D5DC] border border-white flex items-center justify-center text-3xl shadow-sm mb-3">
            {current.icon}
          </div>
          <h3 className="text-xl font-bold text-[#3A2324] mb-2 leading-snug">
            {current.title}
          </h3>
          <p className="text-sm text-[#5C3D42] leading-relaxed">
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
            className="diorama-3d-card rounded-[1.4rem] border-2 border-white overflow-hidden"
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
            >
              <span className="font-bold text-sm text-[#3A2324] leading-snug">
                {item.q}
              </span>
              <span className="w-6 h-6 rounded-full bg-[#9E334B]/10 text-[#9E334B] flex items-center justify-center shrink-0">
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-xs md:text-sm text-[#5C3D42] leading-relaxed border-t border-[#F0E1DD] pt-3">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
