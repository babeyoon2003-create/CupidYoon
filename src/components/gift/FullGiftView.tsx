"use client";

import React, { useState, useMemo } from "react";
import { Gift } from "@/types/database";
import VinylPlayer from "@/components/tools/VinylPlayer";
import BirthdayCake from "@/components/tools/BirthdayCake";
import LoveCounter from "@/components/tools/LoveCounter";
import ScratchCard from "@/components/tools/ScratchCard";
import VintageCassette from "@/components/tools/VintageCassette";
import UnfoldingLetter from "@/components/tools/UnfoldingLetter";
import PhotoBook from "@/components/tools/PhotoBook";
import CoupleQuiz from "@/components/tools/CoupleQuiz";
import MessageBottle from "@/components/tools/MessageBottle";
import SkyLanterns from "@/components/tools/SkyLanterns";
import PressHoldHeart from "@/components/tools/PressHoldHeart";
import BouquetReasons from "@/components/tools/BouquetReasons";
import StoryBook from "@/components/tools/StoryBook";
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

  // Build ordered list of active moments in 2luv order
  const moments: MomentItem[] = useMemo(() => {
    const list: MomentItem[] = [];

    if (tools_config?.letter !== false) {
      list.push({ id: "letter", title: "The letter", subtitle: "မေတ္တာစာလွှာ", icon: "💌" });
    }
    if (tools_config?.reasons !== false) {
      list.push({ id: "reasons", title: "What I love", subtitle: "ချစ်ရတဲ့ အကြောင်းပြချက်များ", icon: "💐" });
    }
    if (tools_config?.ourStory !== false) {
      list.push({ id: "story", title: "Our story", subtitle: "တို့နှစ်ယောက်ရဲ့ ပုံပြင်", icon: "📖" });
    }
    if (tools_config?.memories && gift.photos && gift.photos.length > 0) {
      list.push({ id: "photos", title: "Our photos", subtitle: "အမှတ်တရ ဓာတ်ပုံများ", icon: "📸" });
    }
    if (tools_config?.loveCounter && gift.love_start_date) {
      list.push({ id: "date", title: "Our date", subtitle: "အတူရှိခဲ့သော နေ့ရက်များ", icon: "📅" });
    }
    if (tools_config?.cake) {
      list.push({ id: "cake", title: "Birthday cake", subtitle: "ဖယောင်းတိုင် မီးမှုတ်ပါ", icon: "🎂" });
    }
    if (tools_config?.ourDreams !== false) {
      list.push({ id: "dreams", title: "Our dreams", subtitle: "အနာဂတ် အိပ်မက်များ", icon: "🌬️" });
    }
    if (tools_config?.scratch) {
      list.push({ id: "scratch", title: "Secret card", subtitle: "ခြစ်ပြီး ဖတ်ရန်", icon: "🪄" });
    }
    if (tools_config?.cassette) {
      list.push({ id: "cassette", title: "Voice tape", subtitle: "အသံဖိုင်လေး", icon: "📼" });
    }
    if (tools_config?.skyLanterns) {
      list.push({ id: "lanterns", title: "Sky lanterns", subtitle: "မီးပုံးပျံ လွှတ်တင်ပါ", icon: "🏮" });
    }
    if (tools_config?.bottle) {
      list.push({ id: "bottle", title: "Ocean bottle", subtitle: "ပင်လယ်ထဲက သဝဏ်လွှာ", icon: "🍾" });
    }
    if (tools_config?.quiz && gift.quiz_questions && gift.quiz_questions.length > 0) {
      list.push({ id: "quiz", title: "Couple quiz", subtitle: "အမေးအဖြေ ဂိမ်း", icon: "🏆" });
    }
    if (tools_config?.video && gift.video_url) {
      list.push({ id: "video", title: "Our video", subtitle: "အမှတ်တရ ဗီဒီယို", icon: "🎬" });
    }
    if (gift.background_music_url) {
      list.push({ id: "song", title: "Our song", subtitle: "တို့နှစ်ယောက်ရဲ့ သီချင်း", icon: "🎵" });
    }
    // Add press-hold challenge as a special keepsake moment
    list.push({ id: "hold", title: "Heart lock", subtitle: "ဖိထားပြီး ဖွင့်ပါ", icon: "🤍" });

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

  // Theme Surface Class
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
            title="The Table"
          >
            <span className="w-5 h-5 rounded-full bg-[#7A1E2E] text-[#FAF7F2] font-editorial italic font-bold text-[10px] flex items-center justify-center">
              CY
            </span>
            <span className="text-[11px] font-semibold tracking-wide">
              {viewMode === "table" ? "Back to moment" : "The table"}
            </span>
          </button>

          <button
            onClick={() => setShowReadAll(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF7F2]/85 border border-[#DFD3C3] text-[#5C4938] text-[11px] font-semibold shadow-sm hover:bg-[#FAF7F2] active:scale-95 transition cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#7A1E2E]" />
            <span className="hidden sm:inline">Read all words</span>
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
            <div className="text-[10px] uppercase tracking-[0.26em] text-[#7A1E2E] font-semibold mb-1">
              Everything on this table is yours
            </div>
            <h2 className="font-editorial text-2xl md:text-3xl font-bold mb-1">
              Touch the objects on the table
            </h2>
            <p className="text-xs opacity-70 mb-5">
              {Object.keys(visitedIds).length} of {moments.length} moments opened
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {moments.map((m, idx) => {
                const isVisited = !!visitedIds[m.id];
                const isActive = idx === currentIdx;
                return (
                  <button
                    key={m.id}
                    onClick={() => goToMoment(idx)}
                    className={`relative p-3.5 rounded-2xl cotton-paper border text-left transition-all active:scale-95 cursor-pointer flex flex-col justify-between min-h-[92px] ${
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
                      <div className="font-editorial font-bold text-sm text-[#1A110E] leading-tight">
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
              <PhotoBook photos={gift.photos} title="Our Photos 📸" />
            )}

            {currentMoment?.id === "date" && (
              <LoveCounter
                startDate={gift.love_start_date}
                senderName={gift.sender_name}
                recipientName={gift.recipient_name}
              />
            )}

            {currentMoment?.id === "cake" && (
              <div className="w-full max-w-md mx-auto cotton-paper rounded-3xl p-4 border border-[#DDD0BE] text-[#1A110E]">
                <BirthdayCake recipientName={gift.recipient_name} />
              </div>
            )}

            {currentMoment?.id === "dreams" && (
              <DandelionDreams
                dreams={gift.our_dreams}
                recipientName={gift.recipient_name}
              />
            )}

            {currentMoment?.id === "scratch" && (
              <div className="w-full max-w-md mx-auto cotton-paper rounded-3xl p-5 border border-[#DDD0BE] text-[#1A110E]">
                <ScratchCard secretText={gift.scratch_secret} />
              </div>
            )}

            {currentMoment?.id === "cassette" && (
              <VintageCassette
                audioUrl={gift.voice_note_url || gift.background_music_url}
                senderName={gift.sender_name}
              />
            )}

            {currentMoment?.id === "lanterns" && (
              <SkyLanterns
                wishes={gift.lantern_wishes}
                recipientName={gift.recipient_name}
              />
            )}

            {currentMoment?.id === "bottle" && (
              <MessageBottle
                message={gift.bottle_message}
                senderName={gift.sender_name}
              />
            )}

            {currentMoment?.id === "quiz" && (
              <CoupleQuiz questions={gift.quiz_questions} />
            )}

            {currentMoment?.id === "video" && gift.video_url && (
              <div className="w-full max-w-md mx-auto cotton-paper rounded-3xl p-5 border border-[#DDD0BE] text-center text-[#1A110E]">
                <div className="text-[10px] uppercase tracking-[0.24em] text-[#7A1E2E] font-semibold mb-1">
                  Special Video
                </div>
                <h3 className="font-editorial text-xl font-bold mb-3">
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

            {currentMoment?.id === "song" && (
              <TurntablePlayer
                musicUrl={gift.background_music_url}
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
              />
            )}

            {currentMoment?.id === "hold" && (
              <div className="w-full max-w-md mx-auto rounded-3xl bg-[#1A110E] p-7 border border-[#C9A461]/30 shadow-2xl">
                <PressHoldHeart
                  senderName={gift.sender_name}
                  recipientName={gift.recipient_name}
                  onComplete={() => setViewMode("table")}
                />
              </div>
            )}
          </div>
        )}
      </main>

      {/* ================= BOTTOM PERSISTENT NAVIGATION PILL ================= */}
      <footer className="px-3 pb-4 pt-2 relative z-20 flex justify-center">
        <div className="w-full max-w-lg rounded-full bg-[#FAF7F2]/95 backdrop-blur-md border border-[#DFD3C3] shadow-[0_12px_35px_-8px_rgba(26,17,14,0.28)] px-2.5 py-2 flex items-center justify-between gap-2 text-[#1A110E]">
          {/* Left: The table toggle */}
          <button
            onClick={() => setViewMode("table")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-[#EFE7DA] text-xs font-semibold text-[#5C4938] transition cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">The table</span>
            <LayoutGrid className="w-3.5 h-3.5 sm:hidden" />
          </button>

          {/* Center: Open all moments sheet trigger */}
          <button
            onClick={() => setShowMomentsSheet(true)}
            className="flex flex-col items-center px-2 py-0.5 rounded-xl hover:bg-[#EFE7DA]/60 transition cursor-pointer min-w-0"
          >
            <span className="font-editorial font-bold text-xs text-[#1A110E] truncate max-w-[130px]">
              {currentMoment?.icon} {currentMoment?.title}
            </span>
            <div className="flex items-center gap-1 mt-0.5">
              {moments.slice(0, 8).map((m, i) => (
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

          {/* Right: Next Moment Crimson Pill */}
          <button
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold shadow-md active:scale-95 transition cursor-pointer shrink-0"
          >
            <span className="hidden sm:inline max-w-[95px] truncate">
              NEXT {nextMoment?.title}
            </span>
            <span className="sm:hidden">NEXT</span>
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
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#7A1E2E] font-semibold">
                  Moments of the letter
                </div>
                <h3 className="font-editorial text-xl font-bold text-[#1A110E]">
                  {Object.keys(visitedIds).length} of {moments.length} opened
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
                    className={`p-3 rounded-2xl border text-left transition flex items-center gap-3 cursor-pointer ${
                      isActive
                        ? "bg-[#7A1E2E]/10 border-[#7A1E2E]"
                        : "bg-[#FAF5EC] border-[#DFD3C3] hover:border-[#C9A461]"
                    }`}
                  >
                    <span className="font-mono text-xs font-bold text-[#7A1E2E] w-5 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-editorial font-bold text-sm text-[#1A110E] truncate">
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

            <div className="text-[10px] uppercase tracking-[0.26em] text-[#7A1E2E] font-semibold mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              <span>Complete Keepsake Reader</span>
            </div>
            <h2 className="font-editorial text-2xl font-bold mb-6 border-b border-[#E6DAC8] pb-3">
              {gift.title}
            </h2>

            <div className="space-y-6 font-editorial text-base text-[#2C1E19] leading-relaxed">
              {gift.letter_content && (
                <section>
                  <h4 className="text-xs font-sans uppercase tracking-widest text-[#7A1E2E] font-bold mb-2">
                    01 · The Letter
                  </h4>
                  <p className="whitespace-pre-line">{gift.letter_content}</p>
                </section>
              )}

              {gift.reasons_list && gift.reasons_list.length > 0 && (
                <section className="border-t border-[#E6DAC8] pt-4">
                  <h4 className="text-xs font-sans uppercase tracking-widest text-[#7A1E2E] font-bold mb-2">
                    02 · What I Love About You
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
                  <h4 className="text-xs font-sans uppercase tracking-widest text-[#7A1E2E] font-bold mb-2">
                    03 · Our Story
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
                  <h4 className="text-xs font-sans uppercase tracking-widest text-[#7A1E2E] font-bold mb-2">
                    04 · Our Dreams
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
