"use client";

import React, { useState, useMemo } from "react";
import { Gift } from "@/types/database";
import { OCCASION_TEMPLATES } from "@/lib/occasions";
import VinylPlayer from "@/components/tools/VinylPlayer";
import LoveCounter from "@/components/tools/LoveCounter";
import UnfoldingLetter from "@/components/tools/UnfoldingLetter";
import PhotoBook from "@/components/tools/PhotoBook";
import BouquetReasons from "@/components/tools/BouquetReasons";
import StoryBook from "@/components/tools/StoryBook";
import OurPlacesMap from "@/components/tools/OurPlacesMap";
import DandelionDreams from "@/components/tools/DandelionDreams";
import TurntablePlayer from "@/components/tools/TurntablePlayer";
import CakeWishMoment from "@/components/tools/CakeWishMoment";
import BestieQuizMoment from "@/components/tools/BestieQuizMoment";
import ApologyForgiveMoment from "@/components/tools/ApologyForgiveMoment";
import ProposalRingMoment from "@/components/tools/ProposalRingMoment";
import GachaponMoment from "@/components/tools/GachaponMoment";
import BlindBoxMoment from "@/components/tools/BlindBoxMoment";
import PhotoBoothMoment from "@/components/tools/PhotoBoothMoment";
import YearWrappedMoment from "@/components/tools/YearWrappedMoment";
import LoveReceiptMoment from "@/components/tools/LoveReceiptMoment";
import MagazineCoverMoment from "@/components/tools/MagazineCoverMoment";
import StarMapMoment from "@/components/tools/StarMapMoment";
import RadioTunerMoment from "@/components/tools/RadioTunerMoment";
import IsometricRoomMoment from "@/components/tools/IsometricRoomMoment";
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
  const tpl =
    gift.event_type && gift.event_type !== "custom"
      ? OCCASION_TEMPLATES[gift.event_type]
      : OCCASION_TEMPLATES.anniversary;

  const moments: MomentItem[] = useMemo(() => {
    const list: MomentItem[] = [];

    // Signature Creative Experiences (shown first when enabled so each occasion feels truly unique!)
    if (tools_config?.blindBox) {
      list.push({ id: "blindBox", title: "Mystery Blind Box", subtitle: "လျှို့ဝှက်ဘူး ဖောက်ကြည့်ပါ", icon: "🎁" });
    }
    if (tools_config?.magazineCover) {
      list.push({ id: "magazineCover", title: "THE ICON မဂ္ဂဇင်း", subtitle: "အထူးမျက်နှာဖုံး စာစောင်", icon: "📰" });
    }
    if (tools_config?.photoBooth) {
      list.push({ id: "photoBooth", title: "Photo Booth", subtitle: "3-2-1 ဓာတ်ပုံ ဖလင်လိပ်", icon: "📸" });
    }
    if (tools_config?.radioTuner) {
      list.push({ id: "radioTuner", title: "FM ရေဒီယိုလှိုင်း", subtitle: "102.4 MHz ကို ညှိကြည့်ပါ", icon: "📻" });
    }
    if (tools_config?.starMap) {
      list.push({ id: "starMap", title: "ကြယ်စုံညမြေပုံ", subtitle: "ကြယ်လေးတွေ နှိပ်ဖတ်ပါ", icon: "🌌" });
    }
    if (tools_config?.yearWrapped) {
      list.push({ id: "yearWrapped", title: "Year Wrapped", subtitle: "အတူဖြတ်သန်းမှု မှတ်တမ်း", icon: "📊" });
    }
    if (tools_config?.gachapon) {
      list.push({ id: "gachapon", title: "3D Gachapon စက်", subtitle: "လှည့်ပြီး ကူပွန်လှမ်းနှိုက်ပါ", icon: "🕹️" });
    }
    if (tools_config?.virtualRoom) {
      list.push({ id: "virtualRoom", title: "3D အမှတ်တရ အခန်း", subtitle: "မီးအိမ်နဲ့ ဒိုင်ယာရီ နှိပ်ပါ", icon: "🏠" });
    }
    if (tools_config?.loveReceipt) {
      list.push({ id: "loveReceipt", title: "အမှတ်တရ ဘောက်ချာ", subtitle: "စက္ကူဘောက်ချာ ပရင့်ထုတ်ပါ", icon: "🧾" });
    }

    // Classic & Occasion 3D Diorama Moments (all preserved intact)
    if (tools_config?.letter !== false) {
      list.push({ id: "letter", title: tpl.momentLabels.letter, subtitle: "နှလုံးသားထဲက စကားလုံးများ", icon: "💌" });
    }
    if (tools_config?.cake) {
      list.push({ id: "cake", title: "3D မွေးနေ့ကိတ်", subtitle: "ဖယောင်းတိုင် မီးမှုတ်ပါ", icon: "🎂" });
    }
    if (tools_config?.proposalRing) {
      list.push({ id: "proposalRing", title: "လက်စွပ်ဘူးလေး", subtitle: "ဖွင့်ကြည့်ပေးပါ 💍", icon: "💍" });
    }
    if (tools_config?.apologyMoment) {
      list.push({ id: "apologyMoment", title: "စိတ်ပြေပေးပါနော်", subtitle: "ခွင့်လွှတ်ပေးနိုင်မလား?", icon: "🕊️" });
    }
    if (tools_config?.bestieQuiz) {
      list.push({ id: "bestieQuiz", title: "Bestie ဉာဏ်စမ်း", subtitle: "တို့နှစ်ယောက် ဂိမ်းလေး", icon: "🏆" });
    }
    if (tools_config?.reasons !== false) {
      list.push({ id: "reasons", title: tpl.momentLabels.reasons, subtitle: "3D နှင်းဆီပန်းစည်း", icon: "💐" });
    }
    if (tools_config?.ourStory !== false) {
      list.push({ id: "story", title: tpl.momentLabels.story, subtitle: "Pop-up ပုံပြင်စာအုပ်", icon: "📖" });
    }
    if (tools_config?.memories !== false && gift.photos && gift.photos.length > 0) {
      list.push({ id: "photos", title: "အမှတ်တရဓာတ်ပုံ", subtitle: "မှန်သား Polaroid ပုံများ", icon: "📸" });
    }
    if (tools_config?.loveCounter !== false && gift.love_start_date) {
      list.push({ id: "date", title: tpl.momentLabels.date, subtitle: "3D အမှတ်တရ ပြက္ခဒိန်", icon: "📅" });
    }
    if (tools_config?.ourPlaces !== false && gift.places && gift.places.length > 0) {
      list.push({ id: "places", title: "အမှတ်တရနေရာများ", subtitle: "3D မြေပုံပေါ်က ခြေရာများ", icon: "🗺️" });
    }
    if (tools_config?.ourDreams !== false) {
      list.push({ id: "dreams", title: tpl.momentLabels.dreams, subtitle: "တောက်ပသော Dandelion", icon: "🌬️" });
    }
    if (tools_config?.ourSong !== false && gift.background_music_url) {
      list.push({ id: "song", title: "အမှတ်တရသီချင်း", subtitle: "Rose-Gold ဓာတ်ပြားစက်", icon: "🎵" });
    }
    if (tools_config?.video && gift.video_url) {
      list.push({ id: "video", title: "အမှတ်တရဗီဒီယို", subtitle: "ဗီဒီယို ကြည့်ရှုရန်", icon: "🎬" });
    }

    return list;
  }, [gift, tools_config, tpl]);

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

  // Occasion-appropriate surface atmosphere
  const getSurfaceBg = () => {
    if (gift.event_type === "birthday") {
      return "bg-gradient-to-b from-[#FFF5EC] via-[#FFE9DF] to-[#FCE0D6] text-[#3A2324]";
    }
    if (gift.event_type === "graduation") {
      return "bg-gradient-to-b from-[#FAF7F0] via-[#F4ECE0] to-[#EDE1CB] text-[#1E293B]";
    }
    if (gift.event_type === "friendship") {
      return "bg-gradient-to-b from-[#F4FBF7] via-[#E8F6EE] to-[#DCF0E4] text-[#1E3A2F]";
    }
    if (gift.event_type === "apology") {
      return "bg-gradient-to-b from-[#F8F5FC] via-[#F1EAF9] to-[#E9DFF6] text-[#3B2A47]";
    }
    if (gift.theme_config?.preset === "starry-night") {
      return "bg-gradient-to-b from-[#1A162B] via-[#261D3D] to-[#120D1F] text-[#FAF7F2]";
    }
    if (gift.theme_config?.preset === "golden-luxury") {
      return "bg-gradient-to-b from-[#FBF6EE] via-[#F4E9D8] to-[#EBDBC2] text-[#3A2324]";
    }
    return "diorama-silk text-[#3A2324]";
  };

  return (
    <div
      className={`h-[100dvh] w-full flex flex-col justify-between overflow-hidden relative select-none ${getSurfaceBg()}`}
    >
      {/* Studio Soft Lighting Orbs */}
      <div className="absolute -top-28 -left-20 w-96 h-96 bg-white/45 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute -bottom-28 -right-20 w-96 h-96 bg-[#F8C8D2]/30 rounded-full blur-[110px] pointer-events-none" />

      {/* Floating Vinyl Music Player */}
      {gift.background_music_url && (
        <VinylPlayer musicUrl={gift.background_music_url} autoPlay={true} />
      )}

      {/* ================= TOP FLOATING FROSTED GLASS HEADER ================= */}
      <header className="px-4 md:px-6 pt-4 pb-2 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode(viewMode === "table" ? "moment" : "table")}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full diorama-glass text-[#3A2324] hover:bg-white/90 active:scale-95 transition cursor-pointer"
            title="စားပွဲခုံသို့"
          >
            <span className="w-5 h-5 rounded-full rose-gold-metal text-white font-editorial italic font-bold text-[10px] flex items-center justify-center">
              CY
            </span>
            <span className="text-[11px] font-semibold">
              {viewMode === "table" ? "ပြန်ကြည့်မည်" : "စားပွဲခုံ"}
            </span>
          </button>

          <button
            onClick={() => setShowReadAll(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full diorama-glass text-[#5C3D42] text-[11px] font-semibold hover:bg-white/90 active:scale-95 transition cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#9E334B]" />
            <span className="hidden sm:inline">စာသားအားလုံး ဖတ်မည်</span>
          </button>
        </div>

        <div className="w-28" />
      </header>

      {/* ================= MAIN 3D DIORAMA STAGE ================= */}
      <main className="flex-1 flex flex-col items-center justify-center px-3 py-2 relative z-10 w-full max-w-2xl mx-auto overflow-y-auto">
        {viewMode === "table" ? (
          <div className="w-full max-w-lg mx-auto text-center py-2 animate-in fade-in zoom-in duration-300">
            <div className="text-[11px] text-[#9E334B] font-semibold mb-1">
              {tpl.emoji} {tpl.label.replace(tpl.emoji, "").trim()}
            </div>
            <h2 className="text-xl md:text-2xl font-bold mb-1 leading-snug">
              ဖွင့်ကြည့်လိုသော 3D ပစ္စည်းလေးများကို နှိပ်ပါ
            </h2>
            <p className="text-xs opacity-75 mb-5">
              စုစုပေါင်း {moments.length} ခုအနက် {Object.keys(visitedIds).length} ခု ဖွင့်ကြည့်ပြီးပါပြီ
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {moments.map((m, idx) => {
                const isVisited = !!visitedIds[m.id];
                const isActive = idx === currentIdx;
                return (
                  <button
                    key={m.id}
                    onClick={() => goToMoment(idx)}
                    className={`relative p-3.5 rounded-[1.4rem] diorama-3d-card border text-left transition-all active:scale-95 cursor-pointer flex flex-col justify-between min-h-[100px] hover:-translate-y-1 ${
                      isActive
                        ? "border-[#9E334B] ring-2 ring-[#9E334B]/25"
                        : "border-white/90 hover:border-[#DFA495]"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FFF0F3] to-[#F6D5DC] flex items-center justify-center text-2xl shadow-inner border border-white">
                        {m.icon}
                      </div>
                      {isVisited && (
                        <span className="w-5 h-5 rounded-full rose-gold-metal text-white flex items-center justify-center">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <div className="mt-2.5">
                      <div className="font-bold text-xs text-[#3A2324] leading-snug">
                        {m.title}
                      </div>
                      <div className="text-[10px] text-[#7D6366] truncate">
                        {m.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            key={currentMoment?.id}
            className="w-full flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-400"
          >
            {currentMoment?.id === "blindBox" && (
              <BlindBoxMoment
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
                photoUrl={gift.photos?.[0]?.url}
              />
            )}

            {currentMoment?.id === "gachapon" && (
              <GachaponMoment recipientName={gift.recipient_name} />
            )}

            {currentMoment?.id === "photoBooth" && (
              <PhotoBoothMoment
                photos={gift.photos}
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
              />
            )}

            {currentMoment?.id === "magazineCover" && (
              <MagazineCoverMoment
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
                photoUrl={gift.photos?.[0]?.url}
                headline={gift.title}
                articleText={gift.letter_content}
              />
            )}

            {currentMoment?.id === "radioTuner" && (
              <RadioTunerMoment
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
                letterContent={gift.letter_content}
                musicUrl={gift.background_music_url}
                occasion={gift.event_type}
              />
            )}

            {currentMoment?.id === "starMap" && (
              <StarMapMoment
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
                specialDate={
                  gift.love_start_date
                    ? new Date(gift.love_start_date).toLocaleDateString("en-GB")
                    : undefined
                }
                reasons={gift.reasons_list}
              />
            )}

            {currentMoment?.id === "yearWrapped" && (
              <YearWrappedMoment
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
                startDate={gift.love_start_date}
                topPlace={gift.places?.[0]?.name}
                highlightNote={gift.our_story?.[0]}
              />
            )}

            {currentMoment?.id === "virtualRoom" && (
              <IsometricRoomMoment
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
                photos={gift.photos}
                letterContent={gift.letter_content}
                ourStory={gift.our_story}
              />
            )}

            {currentMoment?.id === "loveReceipt" && (
              <LoveReceiptMoment
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
                eventType={gift.event_type}
              />
            )}

            {currentMoment?.id === "letter" && (
              <UnfoldingLetter
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
                letterContent={gift.letter_content}
                eyebrowLabel={tpl.momentLabels.letter}
              />
            )}

            {currentMoment?.id === "cake" && (
              <CakeWishMoment recipientName={gift.recipient_name} />
            )}

            {currentMoment?.id === "proposalRing" && (
              <ProposalRingMoment
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
              />
            )}

            {currentMoment?.id === "apologyMoment" && (
              <ApologyForgiveMoment
                recipientName={gift.recipient_name}
                senderName={gift.sender_name}
              />
            )}

            {currentMoment?.id === "bestieQuiz" && (
              <BestieQuizMoment recipientName={gift.recipient_name} />
            )}

            {currentMoment?.id === "reasons" && (
              <BouquetReasons
                reasons={gift.reasons_list}
                recipientName={gift.recipient_name}
                headingLabel={tpl.momentLabels.reasons}
              />
            )}

            {currentMoment?.id === "story" && (
              <StoryBook
                pages={gift.our_story}
                senderName={gift.sender_name}
                recipientName={gift.recipient_name}
                storyTitle={tpl.momentLabels.story}
                storyEmoji={tpl.momentLabels.storyEmoji}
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
                titleLabel={tpl.momentLabels.date}
                footerQuote={tpl.momentLabels.dateFooter}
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
                headingLabel={tpl.momentLabels.dreams}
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
              <div className="w-full max-w-md mx-auto diorama-3d-card rounded-[1.8rem] p-5 border-2 border-white text-center text-[#3A2324]">
                <div className="text-[11px] text-[#9E334B] font-semibold mb-1">
                  အထူး ဗီဒီယို
                </div>
                <h3 className="text-lg font-bold mb-3">
                  အမှတ်တရ ဗီဒီယို 🎬
                </h3>
                <div className="aspect-video rounded-2xl overflow-hidden shadow-lg bg-black border-2 border-white">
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

      {/* ================= BOTTOM FROSTED-GLASS 3D NAVIGATION PILL ================= */}
      <footer className="px-3 pb-4 pt-2 relative z-20 flex justify-center">
        <div className="w-full max-w-lg rounded-full diorama-glass px-2.5 py-2 flex items-center justify-between gap-2 text-[#3A2324]">
          <button
            onClick={() => setViewMode("table")}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-white/70 text-xs font-semibold text-[#5C3D42] transition cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">စားပွဲခုံ</span>
            <LayoutGrid className="w-3.5 h-3.5 sm:hidden" />
          </button>

          <button
            onClick={() => setShowMomentsSheet(true)}
            className="flex flex-col items-center px-2 py-0.5 rounded-xl hover:bg-white/50 transition cursor-pointer min-w-0"
          >
            <span className="font-bold text-xs text-[#3A2324] truncate max-w-[140px]">
              {currentMoment?.icon} {currentMoment?.title}
            </span>
            <div className="flex items-center gap-1 mt-0.5">
              {moments.map((m, i) => (
                <span
                  key={m.id}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    i === currentIdx
                      ? "bg-[#9E334B] scale-125"
                      : visitedIds[m.id]
                      ? "bg-[#DFA495]"
                      : "bg-[#E2CFD1]"
                  }`}
                />
              ))}
              <span className="text-[9px] font-mono text-[#7D6366] ml-1">
                {currentIdx + 1}/{moments.length}
              </span>
            </div>
          </button>

          <button
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white text-xs font-bold shadow-md active:scale-95 transition cursor-pointer shrink-0"
            style={{
              background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
              boxShadow: "0 6px 16px rgba(142, 41, 64, 0.35), inset 0 1px 2px rgba(255,255,255,0.4)",
            }}
          >
            <span className="hidden sm:inline max-w-[105px] truncate">
              ရှေ့သို့ · {nextMoment?.title}
            </span>
            <span className="sm:hidden">ရှေ့သို့</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>

      {/* ================= MOMENTS BOTTOM SHEET ================= */}
      {showMomentsSheet && (
        <div
          onClick={() => setShowMomentsSheet(false)}
          className="fixed inset-0 z-50 bg-[#3A2324]/45 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg diorama-3d-card rounded-[2rem] p-6 border-2 border-white text-[#3A2324] max-h-[82vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4 border-b border-[#EFE0DC] pb-3">
              <div>
                <div className="text-[11px] text-[#9E334B] font-semibold">
                  3D စာလွှာထဲမှ အမှတ်တရ အဆင့်များ
                </div>
                <h3 className="text-lg font-bold text-[#3A2324]">
                  {moments.length} ခုအနက် {Object.keys(visitedIds).length} ခု ဖွင့်ပြီး
                </h3>
              </div>
              <button
                onClick={() => setShowMomentsSheet(false)}
                className="p-2 rounded-full hover:bg-[#F5E8E4] text-[#5C3D42]"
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
                        ? "bg-[#9E334B]/10 border-[#9E334B]"
                        : "bg-white/75 border-[#F0E1DD] hover:border-[#DFA495]"
                    }`}
                  >
                    <span className="font-mono text-xs font-bold text-[#9E334B] w-5 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-xs text-[#3A2324] truncate">
                        {m.icon} {m.title}
                      </div>
                      <div className="text-[10px] text-[#7D6366] truncate">
                        {m.subtitle}
                      </div>
                    </div>
                    {isVisited && (
                      <span className="w-4 h-4 rounded-full rose-gold-metal text-white flex items-center justify-center shrink-0">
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

      {/* ================= READ ALL WORDS READER MODAL ================= */}
      {showReadAll && (
        <div
          onClick={() => setShowReadAll(false)}
          className="fixed inset-0 z-50 bg-[#3A2324]/55 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg diorama-3d-card rounded-[2rem] p-6 md:p-8 border-2 border-white text-[#3A2324] max-h-[85vh] overflow-y-auto relative"
          >
            <button
              onClick={() => setShowReadAll(false)}
              className="sticky top-0 float-right p-2 rounded-full bg-[#F5E8E4] hover:bg-[#EBD5CF] text-[#5C3D42]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-[11px] text-[#9E334B] font-semibold mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>စာသားအားလုံး စုစည်းဖတ်ရှုရန်</span>
            </div>
            <h2 className="text-xl font-bold mb-6 border-b border-[#EFE0DC] pb-3">
              {gift.title}
            </h2>

            <div className="space-y-6 text-sm text-[#3A2324] leading-relaxed">
              {gift.letter_content && (
                <section>
                  <h4 className="text-xs text-[#9E334B] font-bold mb-2">
                    ၀၁ · {tpl.momentLabels.letter}
                  </h4>
                  <p className="whitespace-pre-line">{gift.letter_content}</p>
                </section>
              )}

              {gift.reasons_list && gift.reasons_list.length > 0 && (
                <section className="border-t border-[#EFE0DC] pt-4">
                  <h4 className="text-xs text-[#9E334B] font-bold mb-2">
                    ၀၂ · {tpl.momentLabels.reasons}
                  </h4>
                  <ul className="space-y-1.5 list-disc pl-5">
                    {gift.reasons_list.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </section>
              )}

              {gift.our_story && gift.our_story.length > 0 && (
                <section className="border-t border-[#EFE0DC] pt-4">
                  <h4 className="text-xs text-[#9E334B] font-bold mb-2">
                    ၀၃ · {tpl.momentLabels.story}
                  </h4>
                  <div className="space-y-2">
                    {gift.our_story.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </section>
              )}

              {gift.our_dreams && gift.our_dreams.length > 0 && (
                <section className="border-t border-[#EFE0DC] pt-4">
                  <h4 className="text-xs text-[#9E334B] font-bold mb-2">
                    ၀၄ · {tpl.momentLabels.dreams}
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
