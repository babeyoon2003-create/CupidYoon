"use client";

import React, { useState, useMemo } from "react";
import { Gift } from "@/types/database";
import VinylPlayer from "@/components/tools/VinylPlayer";
import LoveCounter from "@/components/tools/LoveCounter";
import UnfoldingLetter from "@/components/tools/UnfoldingLetter";
import PhotoBook from "@/components/tools/PhotoBook";
import BouquetReasons from "@/components/tools/BouquetReasons";
import StoryBook from "@/components/tools/StoryBook";
import OurPlacesMap from "@/components/tools/OurPlacesMap";
import DandelionDreams from "@/components/tools/DandelionDreams";
import TurntablePlayer from "@/components/tools/TurntablePlayer";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  LayoutGrid,
  BookOpen,
  X,
  Sparkles,
} from "lucide-react";

interface FullGiftViewProps {
  gift: Gift;
}

interface MomentItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
}

export default function FullGiftView({ gift }: FullGiftViewProps) {
  const { tools_config } = gift;

  // Exact 8 Moments of 2luv Classic Bloom Letter (100% Burmese)
  const moments: MomentItem[] = useMemo(() => {
    const list: MomentItem[] = [];

    if (tools_config?.letter !== false) {
      list.push({ id: "letter", title: "မေတ္တာစာလွှာ", subtitle: "နှလုံးသားထဲက စကားလုံးများ", icon: "💌" });
    }
    if (tools_config?.reasons !== false) {
      list.push({ id: "reasons", title: "ချစ်ရတဲ့အကြောင်း", subtitle: "နှင်းဆီပန်းစည်းလေး", icon: "💐" });
    }
    if (tools_config?.ourStory !== false) {
      list.push({ id: "story", title: "တို့နှစ်ယောက်ပုံပြင်", subtitle: "အမှတ်တရ စာအုပ်", icon: "📖" });
    }
    if (tools_config?.memories !== false && gift.photos && gift.photos.length > 0) {
      list.push({ id: "photos", title: "အမှတ်တရဓာတ်ပုံ", subtitle: "စားပွဲပေါ်က Polaroid ပုံများ", icon: "📸" });
    }
    if (tools_config?.loveCounter !== false && gift.love_start_date) {
      list.push({ id: "date", title: "တို့နှစ်ယောက်နေ့ရက်", subtitle: "အတူရှိခဲ့သော နေ့ရက်များ", icon: "📅" });
    }
    if (tools_config?.ourPlaces !== false) {
      list.push({ id: "places", title: "အမှတ်တရနေရာများ", subtitle: "မြေပုံပေါ်က ခြေရာများ", icon: "🗺️" });
    }
    if (tools_config?.ourDreams !== false) {
      list.push({ id: "dreams", title: "အနာဂတ်အိပ်မက်", subtitle: "ပန်းပွင့်လေး မှုတ်ကြည့်ပါ", icon: "🌬️" });
    }
    if (tools_config?.ourSong !== false && gift.background_music_url) {
      list.push({ id: "song", title: "တို့နှစ်ယောက်သီချင်း", subtitle: "Vinyl ဓာတ်ပြားစက်", icon: "🎵" });
    }
    if (tools_config?.video && gift.video_url) {
      list.push({ id: "video", title: "အမှတ်တရဗီဒီယို", subtitle: "ဗီဒီယို ကြည့်ရှုရန်", icon: "🎬" });
    }

    return list;
  }, [gift, tools_config]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [visitedIds, setVisitedIds] = useState<Record<string, boolean>>({
    [moments[0]?.id || "letter"]: true,
  });
  const [viewMode, setViewMode] = useState<"moment" | "table">("moment");
  const [showMomentsSheet, setShowMomentsSheet] = useState(false);
  const [showReadAll, setShowReadAll] = useState(false);

  const currentMoment = moments[currentIdx] || moments[0];
  const nextMoment = moments[(currentIdx + 1) % moments.length];

  const goToMoment = (idx: number) => {
    const target = moments[idx];
    if (!target) return;
    setCurrentIdx(idx);
    setVisitedIds((prev) => ({ ...prev, [target.id]: true }));
    setViewMode("moment");
    setShowMomentsSheet(false);
  };

  const handleNext = () => {
    const nextIdx = (currentIdx + 1) % moments.length;
    goToMoment(nextIdx);
  };

  const isDarkTheme =
    gift.theme_config?.preset === "starry-night" ||
    gift.theme_config?.preset === "golden-luxury";

  const surfaceClass = isDarkTheme
    ? "bg-gradient-to-b from-[#1A110E] via-[#261814] to-[#120B09] text-[#FAF7F2]"
    : "linen-table text-[#1A110E]";

  return (
    <div
      className={`h-[100dvh] w-full flex flex-col justify-between overflow-hidden relative select-none ${surfaceClass}`}
    >
      {/* Subtle Ambient Warm Glow */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#E8A5B2]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#C9A461]/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Botanical Framing Flourishes */}
      <div className="absolute top-14 left-3 text-2xl opacity-20 pointer-events-none">🌿</div>
      <div className="absolute bottom-20 right-3 text-2xl opacity-20 pointer-events-none">🌹</div>

      {/* Floating Vinyl Music Player */}
      {gift.background_music_url && (
        <VinylPlayer musicUrl={gift.background_music_url} autoPlay={true} />
      )}

      {/* ================= TOP FLOATING HEADER ================= */}
      <header className="px-4 md:px-6 pt-4 pb-2 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode(viewMode === "table" ? "moment" : "table")}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF7F2]/90 border border-[#DFD3C3] text-[#1A110E] shadow-sm hover:bg-[#FAF7F2] active:scale-95 transition cursor-pointer"
            title="စားပွဲခုံသို့"
          >
            <span className="w-5 h-5 rounded-full bg-[#7A1E2E] text-[#FAF7F2] font-editorial italic font-bold text-[10px] flex items-center justify-center">
              CY
            </span>
            <span className="text-[11px] font-semibold">
              {viewMode === "table" ? "ပြန်ကြည့်မည်" : "စားပွဲခုံ"}
            </span>
          </button>

          <button
            onClick={() => setShowReadAll(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF7F2]/85 border border-[#DFD3C3] text-[#5C4938] text-[11px] font-semibold shadow-sm hover:bg-[#FAF7F2] active:scale-95 transition cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#7A1E2E]" />
            <span className="hidden sm:inline">စာသားအားလုံး ဖတ်မည်</span>
          </button>
        </div>

        {/* Right spacer so VinylPlayer at fixed top-4 right-4 doesn't overlap */}
        <div className="w-28" />
      </header>

      {/* ================= MAIN STAGE (THE TABLE OR ACTIVE MOMENT) ================= */}
      <main className="flex-1 flex flex-col items-center justify-center px-3 py-2 relative z-10 w-full max-w-2xl mx-auto overflow-y-auto">
        {viewMode === "table" ? (
          /* 2LUV-STYLE INTERACTIVE TABLETOP HUB */
          <div className="w-full max-w-lg mx-auto text-center py-2 animate-in fade-in zoom-in duration-300">
            <div className="text-[11px] text-[#7A1E2E] font-semibold mb-1">
              ဒီစားပွဲပေါ်က အရာအားလုံးဟာ သင့်အတွက်ပါ
            </div>
            <h2 className="text-xl md:text-2xl font-bold mb-1 leading-snug">
              စားပွဲပေါ်က ပစ္စည်းလေးများကို နှိပ်ကြည့်ပါ
            </h2>
            <p className="text-xs opacity-70 mb-5">
              စုစုပေါင်း {moments.length} ခုအနက် {Object.keys(visitedIds).length} ခု ဖွင့်ကြည့်ပြီးပါပြီ
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {moments.map((m, idx) => {
                const isVisited = !!visitedIds[m.id];
                const isActive = idx === currentIdx;
                return (
                  <button
                    key={m.id}
                    onClick={() => goToMoment(idx)}
                    className={`relative p-3.5 rounded-2xl cotton-paper border text-left transition-all active:scale-95 cursor-pointer flex flex-col justify-between min-h-[96px] ${
                      isActive
                        ? "border-[#7A1E2E] ring-2 ring-[#7A1E2E]/25 shadow-lg"
                        : "border-[#DFD3C3] hover:border-[#C9A461]"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-2xl">{m.icon}</span>
                      {isVisited && (
                        <span className="w-5 h-5 rounded-full bg-[#7A1E2E] text-[#FAF7F2] flex items-center justify-center">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <div className="mt-2">
                      <div className="font-bold text-xs text-[#1A110E] leading-snug">
                        {m.title}
                      </div>
                      <div className="text-[10px] text-[#6E5A47] truncate">
                        {m.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* ACTIVE TACTILE MOMENT */
          <div
            key={currentMoment?.id}
            className="w-full flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-400"
          >
            {currentMoment?.id === "letter" && (
              <UnfoldingLetter
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
                letterContent={gift.letter_content}
              />
            )}

            {currentMoment?.id === "reasons" && (
              <BouquetReasons
                reasons={gift.reasons_list}
                recipientName={gift.recipient_name}
              />
            )}

            {currentMoment?.id === "story" && (
              <StoryBook
                pages={gift.our_story}
                senderName={gift.sender_name}
                recipientName={gift.recipient_name}
              />
            )}

            {currentMoment?.id === "photos" && (
              <PhotoBook photos={gift.photos} title="အမှတ်တရ ဓာတ်ပုံများ 📸" />
            )}

            {currentMoment?.id === "date" && (
              <LoveCounter
                startDate={gift.love_start_date}
                senderName={gift.sender_name}
                recipientName={gift.recipient_name}
              />
            )}

            {currentMoment?.id === "places" && (
              <OurPlacesMap
                places={gift.places}
                recipientName={gift.recipient_name}
              />
            )}

            {currentMoment?.id === "dreams" && (
              <DandelionDreams
                dreams={gift.our_dreams}
                recipientName={gift.recipient_name}
              />
            )}

            {currentMoment?.id === "song" && (
              <TurntablePlayer
                musicUrl={gift.background_music_url}
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
              />
            )}

            {currentMoment?.id === "video" && gift.video_url && (
              <div className="w-full max-w-md mx-auto cotton-paper rounded-3xl p-5 border border-[#DDD0BE] text-center text-[#1A110E]">
                <div className="text-[11px] text-[#7A1E2E] font-semibold mb-1">
                  အထူး ဗီဒီယို
                </div>
                <h3 className="text-lg font-bold mb-3">
                  အမှတ်တရ ဗီဒီယို 🎬
                </h3>
                <div className="aspect-video rounded-2xl overflow-hidden shadow-lg bg-black">
                  <video
                    src={gift.video_url}
                    controls
                    playsInline
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* ================= BOTTOM PERSISTENT NAVIGATION PILL ================= */}
      <footer className="px-3 pb-4 pt-2 relative z-20 flex justify-center">
        <div className="w-full max-w-lg rounded-full bg-[#FAF7F2]/95 backdrop-blur-md border border-[#DFD3C3] shadow-[0_12px_35px_-8px_rgba(26,17,14,0.28)] px-2.5 py-2 flex items-center justify-between gap-2 text-[#1A110E]">
          <button
            onClick={() => setViewMode("table")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-[#EFE7DA] text-xs font-semibold text-[#5C4938] transition cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">စားပွဲခုံ</span>
            <LayoutGrid className="w-3.5 h-3.5 sm:hidden" />
          </button>

          <button
            onClick={() => setShowMomentsSheet(true)}
            className="flex flex-col items-center px-2 py-0.5 rounded-xl hover:bg-[#EFE7DA]/60 transition cursor-pointer min-w-0"
          >
            <span className="font-bold text-xs text-[#1A110E] truncate max-w-[140px]">
              {currentMoment?.icon} {currentMoment?.title}
            </span>
            <div className="flex items-center gap-1 mt-0.5">
              {moments.map((m, i) => (
                <span
                  key={m.id}
                  className={`w-1.5 h-1.5 rotate-45 transition-all ${
                    i === currentIdx
                      ? "bg-[#7A1E2E] scale-125"
                      : visitedIds[m.id]
                      ? "bg-[#C9A461]"
                      : "bg-[#D8C9B8]"
                  }`}
                />
              ))}
              <span className="text-[9px] font-mono text-[#8B735B] ml-1">
                {currentIdx + 1}/{moments.length}
              </span>
            </div>
          </button>

          <button
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold shadow-md active:scale-95 transition cursor-pointer shrink-0"
          >
            <span className="hidden sm:inline max-w-[105px] truncate">
              ရှေ့သို့ · {nextMoment?.title}
            </span>
            <span className="sm:hidden">ရှေ့သို့</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>

      {/* ================= MOMENTS OF THE LETTER BOTTOM SHEET ================= */}
      {showMomentsSheet && (
        <div
          onClick={() => setShowMomentsSheet(false)}
          className="fixed inset-0 z-50 bg-[#1A110E]/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg cotton-paper rounded-3xl p-6 border border-[#DDD0BE] text-[#1A110E] shadow-2xl max-h-[82vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4 border-b border-[#E6DAC8] pb-3">
              <div>
                <div className="text-[11px] text-[#7A1E2E] font-semibold">
                  စာလွှာထဲမှ အမှတ်တရ အဆင့်များ
                </div>
                <h3 className="text-lg font-bold text-[#1A110E]">
                  {moments.length} ခုအနက် {Object.keys(visitedIds).length} ခု ဖွင့်ပြီး
                </h3>
              </div>
              <button
                onClick={() => setShowMomentsSheet(false)}
                className="p-2 rounded-full hover:bg-[#EFE7DA] text-[#5C4938]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {moments.map((m, idx) => {
                const isVisited = !!visitedIds[m.id];
                const isActive = idx === currentIdx;
                return (
                  <button
                    key={m.id}
                    onClick={() => goToMoment(idx)}
                    className={`p-3 rounded-2xl border text-left transition flex items-center gap-2.5 cursor-pointer ${
                      isActive
                        ? "bg-[#7A1E2E]/10 border-[#7A1E2E]"
                        : "bg-[#FAF5EC] border-[#DFD3C3] hover:border-[#C9A461]"
                    }`}
                  >
                    <span className="font-mono text-xs font-bold text-[#7A1E2E] w-5 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-xs text-[#1A110E] truncate">
                        {m.icon} {m.title}
                      </div>
                      <div className="text-[10px] text-[#6E5A47] truncate">
                        {m.subtitle}
                      </div>
                    </div>
                    {isVisited && (
                      <span className="w-4 h-4 rounded-full bg-[#7A1E2E] text-[#FAF7F2] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================= READ ALL THE WORDS READER MODAL ================= */}
      {showReadAll && (
        <div
          onClick={() => setShowReadAll(false)}
          className="fixed inset-0 z-50 bg-[#1A110E]/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg cotton-paper rounded-3xl p-6 md:p-8 border border-[#DDD0BE] text-[#1A110E] shadow-2xl max-h-[85vh] overflow-y-auto relative"
          >
            <button
              onClick={() => setShowReadAll(false)}
              className="sticky top-0 float-right p-2 rounded-full bg-[#EFE7DA] hover:bg-[#E4D7C5] text-[#5C4938]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-[11px] text-[#7A1E2E] font-semibold mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>စာသားအားလုံး စုစည်းဖတ်ရှုရန်</span>
            </div>
            <h2 className="text-xl font-bold mb-6 border-b border-[#E6DAC8] pb-3">
              {gift.title}
            </h2>

            <div className="space-y-6 text-sm text-[#2C1E19] leading-relaxed">
              {gift.letter_content && (
                <section>
                  <h4 className="text-xs text-[#7A1E2E] font-bold mb-2">
                    ၀၁ · မေတ္တာစာလွှာ
                  </h4>
                  <p className="whitespace-pre-line">{gift.letter_content}</p>
                </section>
              )}

              {gift.reasons_list && gift.reasons_list.length > 0 && (
                <section className="border-t border-[#E6DAC8] pt-4">
                  <h4 className="text-xs text-[#7A1E2E] font-bold mb-2">
                    ၀၂ · ချစ်ရတဲ့ အကြောင်းပြချက်များ
                  </h4>
                  <ul className="space-y-1.5 list-disc pl-5">
                    {gift.reasons_list.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </section>
              )}

              {gift.our_story && gift.our_story.length > 0 && (
                <section className="border-t border-[#E6DAC8] pt-4">
                  <h4 className="text-xs text-[#7A1E2E] font-bold mb-2">
                    ၀၃ · တို့နှစ်ယောက်ရဲ့ ပုံပြင်
                  </h4>
                  <div className="space-y-2">
                    {gift.our_story.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </section>
              )}

              {gift.our_dreams && gift.our_dreams.length > 0 && (
                <section className="border-t border-[#E6DAC8] pt-4">
                  <h4 className="text-xs text-[#7A1E2E] font-bold mb-2">
                    ၀၄ · အနာဂတ် အိပ်မက်များ
                  </h4>
                  <ul className="space-y-1.5 list-disc pl-5">
                    {gift.our_dreams.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
