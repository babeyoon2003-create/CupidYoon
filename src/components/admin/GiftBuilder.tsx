"use client";

import React, { useState, useRef, useEffect } from "react";
import { Gift, EventType, ThemePreset, ToolsConfig, GiftPlace } from "@/types/database";
import { saveGift, uploadMediaFile } from "@/lib/supabase";
import { compressImage, compressVideo } from "@/lib/compression";
import { OCCASION_LIST, OCCASION_TEMPLATES } from "@/lib/occasions";
import { PRESET_MUSIC, shortenGiftUrl } from "@/lib/music";
import {
  Sparkles,
  Upload,
  Check,
  Copy,
  ExternalLink,
  Music,
  ArrowRight,
  ArrowLeft,
  X,
  QrCode,
  Play,
  Square,
  Link2,
} from "lucide-react";

interface GiftBuilderProps {
  onSuccess?: (gift: Gift) => void;
  onCancel?: () => void;
  initialGift?: Gift | null;
  currentUserRole?: "admin" | "agent";
}

export default function GiftBuilder({
  onSuccess,
  onCancel,
  initialGift,
}: GiftBuilderProps) {
  // 2luv 3-Step Builder: 1 About, 2 Memories (8 Moments + Media), 3 Send
  const [step, setStep] = useState(1);

  // Step 1: About
  const [title, setTitle] = useState(initialGift?.title || "မေ့ အတွက် အထူးမေတ္တာစာလွှာ ✨");
  const [recipientName, setRecipientName] = useState(initialGift?.recipient_name || "မေ");
  const [senderName, setSenderName] = useState(initialGift?.sender_name || "ခန့်");
  const [eventType, setEventType] = useState<EventType>(initialGift?.event_type || "anniversary");
  const [loveStartDate, setLoveStartDate] = useState(
    initialGift?.love_start_date ? initialGift.love_start_date.split("T")[0] : "2022-05-18"
  );
  const [themePreset, setThemePreset] = useState<ThemePreset>(
    initialGift?.theme_config?.preset || "classic-bloom"
  );

  // Step 2: 8 Moments Toggle & Content
  const [tools, setTools] = useState<ToolsConfig>(
    initialGift?.tools_config || {
      letter: true,
      reasons: true,
      ourStory: true,
      memories: true,
      loveCounter: true,
      ourPlaces: true,
      ourDreams: true,
      ourSong: true,
      video: false,
    }
  );

  const [letterContent, setLetterContent] = useState(
    initialGift?.letter_content ||
      "ဒီစာလေးကို အထူးအမှတ်တရအနေနဲ့ စကားလုံးတစ်လုံးချင်းစီကို ဖြည်းဖြည်းချင်း ဂရုတစိုက် ရေးသားပေးထားတာပါ။\n\nအနားမှာ ရှိနေခွင့်ရတဲ့ နေ့ရက်တိုင်းဟာ ဘဝအတွက် အလှပဆုံး လက်ဆောင်ပါပဲ 🤍"
  );
  const [reasonsText, setReasonsText] = useState(
    initialGift?.reasons_list?.join("\n") ||
      "စိတ်ညစ်နေတဲ့အချိန်တိုင်း ဘေးနားကနေ နွေးနွေးထွေးထွေး အားပေးတတ်လို့ 🌹\nသေးငယ်တဲ့ အမှတ်တရလေးတွေကအစ အမြဲတန်ဖိုးထား မှတ်မိပေးတတ်လို့ ✨\nချစ်စရာကောင်းတဲ့ ရယ်မောသံလေးက တစ်နေ့တာလုံးကို လင်းလက်စေလို့ 😊"
  );
  const [storyText, setStoryText] = useState(
    initialGift?.our_story?.join("\n") ||
      "အစကတော့ လူစိမ်းတွေ ဖြစ်ခဲ့ကြပေမယ့် တိုက်ဆိုင်မှုလေးတွေကနေ စကားစမြည် ပြောဖြစ်ခဲ့ကြတယ်။\nဒီနေ့အထိ လက်တွဲမဖြုတ်ဘဲ အတူတူ ဖြတ်သန်းလာခဲ့တဲ့ နေ့ရက်တိုင်းအတွက် ကျေးဇူးတင်ပါတယ် 🤍"
  );
  const [placesText, setPlacesText] = useState(
    initialGift?.places?.map((p) => `${p.name} | ${p.note}`).join("\n") ||
      "ပထမဆုံး ဆုံတွေ့ခဲ့တဲ့ ကော်ဖီဆိုင် | မိုးရွာတဲ့ ညနေခင်းမှာ စကားတွေ အကြာကြီး ပြောဖြစ်ခဲ့ကြတဲ့ နေရာလေး ☕\nအင်းလျားကန်ဘောင် | နေဝင်ချိန်ကို အတူကြည့်ရင်း လက်တွဲခဲ့ကြတဲ့ အမှတ်တရ 🌅\nပုဂံ ရှေးဟောင်းမြေ | နှစ်ယောက်အတူ ပထမဆုံး ခရီးထွက်ခဲ့ကြတဲ့ နေ့ရက်လေး ✨"
  );
  const [dreamsText, setDreamsText] = useState(
    initialGift?.our_dreams?.join("\n") ||
      "နှစ်ယောက်အတူတူ ခရီးတွေ အများကြီး ထွက်ကြမယ် ✈️\nမနက်တိုင်း ကော်ဖီအတူသောက်ရင်း နွေးထွေးတဲ့ အိမ်လေးတစ်လုံး တည်ဆောက်မယ် ☕"
  );

  // Media
  const [photos, setPhotos] = useState<Array<{ id: string; url: string; caption?: string }>>(
    initialGift?.photos || []
  );
  const [musicUrl, setMusicUrl] = useState(
    initialGift?.background_music_url || PRESET_MUSIC[0].url
  );
  const [customMusicName, setCustomMusicName] = useState<string>("");
  const [previewPlayingUrl, setPreviewPlayingUrl] = useState<string | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const [videoUrl, setVideoUrl] = useState(initialGift?.video_url || "");

  // Step 3: Send & Passcode
  const [slug, setSlug] = useState(initialGift?.slug || `luv-${Math.random().toString(36).substring(2, 7)}`);
  const [passcode, setPasscode] = useState(initialGift?.passcode || "2024");
  const [teaserEnabled, setTeaserEnabled] = useState(initialGift?.teaser_enabled ?? true);
  const [teaserHeadline, setTeaserHeadline] = useState(
    initialGift?.teaser_headline || "အထူးအမှတ်တရ မေတ္တာစာလွှာ စီစဉ်ထားပါသည်"
  );

  // Status
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressProgress, setCompressProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [originalLink, setOriginalLink] = useState("");
  const [isShortened, setIsShortened] = useState(false);
  const [isRetryingShorten, setIsRetryingShorten] = useState(false);
  const [copied, setCopied] = useState(false);
  const [templateNotice, setTemplateNotice] = useState("");

  const stopAudioPreview = () => {
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      previewAudioRef.current.currentTime = 0;
    }
    setPreviewPlayingUrl(null);
  };

  useEffect(() => {
    return () => {
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (step !== 2) {
      stopAudioPreview();
    }
  }, [step]);

  const togglePreviewTrack = (url: string) => {
    if (!url) return;
    if (previewPlayingUrl === url) {
      stopAudioPreview();
      return;
    }
    if (!previewAudioRef.current) {
      previewAudioRef.current = new Audio();
      previewAudioRef.current.onended = () => setPreviewPlayingUrl(null);
    }
    previewAudioRef.current.pause();
    previewAudioRef.current.src = url;
    previewAudioRef.current.load();
    previewAudioRef.current.currentTime = 0;
    previewAudioRef.current
      .play()
      .then(() => setPreviewPlayingUrl(url))
      .catch(() => {
        setPreviewPlayingUrl(null);
        alert("သီချင်း ဖွင့်မရပါ — ထပ်မံနှိပ်ကြည့်ပေးပါ");
      });
  };

  // Handle Custom Music Upload (MP3 / M4A / WAV / OGG)
  const handleMusicUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 12 * 1024 * 1024) {
      alert("သီချင်းဖိုင်အရွယ်အစားသည် 12MB ထက် မကျော်ရပါခင်ဗျာ။");
      return;
    }

    stopAudioPreview();
    setIsCompressing(true);
    setStatusMessage("ကိုယ်ပိုင်သီချင်းကို Upload တင်နေပါသည်...");

    try {
      const uploadedUrl = await uploadMediaFile(file, "music");
      setMusicUrl(uploadedUrl);
      setCustomMusicName(file.name);
      setTools((prev) => ({ ...prev, ourSong: true }));
    } catch (err) {
      console.error(err);
      alert("သီချင်း Upload တင်ရာတွင် အမှားဖြစ်ပွားပါသည်");
    } finally {
      setIsCompressing(false);
      setStatusMessage("");
    }
  };

  // Auto-apply pre-format templates when switching Event type
  const handleEventChange = (newEvent: EventType) => {
    setEventType(newEvent);
    if (newEvent === "custom") return;

    const tpl = OCCASION_TEMPLATES[newEvent];
    if (!tpl) return;

    setTitle(tpl.title);
    setRecipientName(tpl.recipientName);
    setSenderName(tpl.senderName);
    setLoveStartDate(tpl.loveStartDate);
    setThemePreset(tpl.themePreset);
    setTools(tpl.toolsConfig);
    setLetterContent(tpl.letterContent);
    setReasonsText(tpl.reasonsList.join("\n"));
    setStoryText(tpl.ourStory.join("\n"));
    setPlacesText(tpl.places.map((p) => `${p.name} | ${p.note}`).join("\n"));
    setDreamsText(tpl.ourDreams.join("\n"));
    setMusicUrl(tpl.musicUrl);
    setCustomMusicName("");
    stopAudioPreview();
    setTeaserHeadline(tpl.teaserHeadline);
    setTemplateNotice(`✨ "${tpl.label}" အတွက် Pre-format စာသားများ အလိုအလျောက် ပြောင်းလဲပေးပြီးပါပြီ`);
    setTimeout(() => setTemplateNotice(""), 4000);
  };

  // Handle Photo Upload (10~15 photos, client-side WebP compression)
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (photos.length + files.length > 15) {
      alert("ဓာတ်ပုံ အများဆုံး ၁၅ ပုံအထိသာ တင်နိုင်ပါသည်ခင်ဗျာ။");
      return;
    }

    setIsCompressing(true);
    setStatusMessage("ဓာတ်ပုံများကို အရည်အသွေးမကျဘဲ Compress လုပ်နေပါသည်...");

    try {
      const newPhotos: Array<{ id: string; url: string; caption?: string }> = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const compressed = await compressImage(file, 1200, 0.82);
        const uploadedUrl = await uploadMediaFile(compressed, "photos");
        newPhotos.push({
          id: `p-${Date.now()}-${i}`,
          url: uploadedUrl,
          caption: "အတူရှိခဲ့သော အမှတ်တရလေး 🤍",
        });
      }
      setPhotos((prev) => [...prev, ...newPhotos]);
    } catch (err) {
      console.error(err);
      alert("ဓာတ်ပုံ upload ပြုလုပ်ရာတွင် အမှားဖြစ်ပွားပါသည်");
    } finally {
      setIsCompressing(false);
      setStatusMessage("");
    }
  };

  // Handle Video Upload (3 mins max, client-side compression)
  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsCompressing(true);
    setStatusMessage("ဗီဒီယိုကို Compress ပြုလုပ်နေပါသည် (အများဆုံး ၃ မိနစ်)...");

    try {
      const compressedVideo = await compressVideo(file, (pct) => {
        setCompressProgress(pct);
      });
      setStatusMessage("ဗီဒီယိုကို Cloud ပေါ်သို့ သိမ်းဆည်းနေပါသည်...");
      const uploadedUrl = await uploadMediaFile(compressedVideo, "videos");
      setVideoUrl(uploadedUrl);
      setTools((prev) => ({ ...prev, video: true }));
    } catch (err: any) {
      alert(err.message || "ဗီဒီယို တင်၍ မရပါ");
    } finally {
      setIsCompressing(false);
      setStatusMessage("");
      setCompressProgress(0);
    }
  };

  // Generate Gift Link + Automatic Short Link
  const handleGenerate = async () => {
    stopAudioPreview();
    setIsCompressing(true);
    setStatusMessage("Short Link နှင့် QR ကုဒ်ကို ထုတ်ပေးနေပါသည်...");

    const parsedPlaces: GiftPlace[] = placesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, i) => {
        const [name, note] = line.split("|").map((s) => s.trim());
        const coords = [
          { x: 28, y: 38 },
          { x: 56, y: 58 },
          { x: 74, y: 32 },
          { x: 42, y: 70 },
        ];
        const pos = coords[i % coords.length];
        return {
          id: `pl-${Date.now()}-${i}`,
          name: name || `နေရာ ${i + 1}`,
          note: note || "အမှတ်တရ နေရာလေး 🤍",
          x: pos.x,
          y: pos.y,
        };
      });

    const cleanSlug = slug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "-");
    const fullUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/${cleanSlug}`
        : `/${cleanSlug}`;

    // Automatically shorten the link so "onrender.com" is hidden
    const shortened = fullUrl.startsWith("http")
      ? await shortenGiftUrl(fullUrl)
      : { shortUrl: fullUrl, isShortened: false };

    const newGift: Gift = {
      id: initialGift?.id || `gift-${Date.now()}`,
      slug: cleanSlug,
      title,
      recipient_name: recipientName,
      sender_name: senderName,
      event_type: eventType,
      passcode: passcode.trim(),
      teaser_enabled: teaserEnabled,
      teaser_headline: teaserHeadline,
      love_start_date: new Date(loveStartDate).toISOString(),
      letter_content: letterContent,
      reasons_list: reasonsText.split("\n").map((s) => s.trim()).filter(Boolean),
      our_story: storyText.split("\n").map((s) => s.trim()).filter(Boolean),
      places: parsedPlaces,
      our_dreams: dreamsText.split("\n").map((s) => s.trim()).filter(Boolean),
      background_music_url: musicUrl,
      video_url: videoUrl,
      photos,
      tools_config: tools,
      theme_config: {
        preset: themePreset,
        flowerType: "roses",
        shortUrl: shortened.isShortened ? shortened.shortUrl : undefined,
      },
      is_active: true,
      views_count: 0,
      expires_at: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: initialGift?.created_at || new Date().toISOString(),
      created_by: "yoon",
    };

    const res = await saveGift(newGift);
    setIsCompressing(false);

    if (res.success) {
      setIsSaved(true);
      setOriginalLink(fullUrl);
      setGeneratedLink(shortened.shortUrl);
      setIsShortened(shortened.isShortened);
      onSuccess?.(newGift);
    } else {
      alert("Error saving gift: " + res.error);
    }
  };

  const handleRetryShorten = async () => {
    if (!originalLink) return;
    setIsRetryingShorten(true);
    const res = await shortenGiftUrl(originalLink);
    setGeneratedLink(res.shortUrl);
    setIsShortened(res.isShortened);
    setIsRetryingShorten(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto cotton-paper rounded-3xl shadow-2xl border border-[#DDD0BE] p-6 md:p-8 text-[#1A110E]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E6DAC8] pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-[#7A1E2E] text-[#FAF7F2] flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#1A110E]">
              CupidYoon စာလွှာ ဖန်တီးရန် 💌
            </h2>
            <p className="text-xs text-[#6E5A47]">
              Customer အတွက် အဆင့် (၃) ဆင့်ဖြင့် အမြန်ဆုံး ဖန်တီးပါ
            </p>
          </div>
        </div>
        {onCancel && (
          <button
            onClick={onCancel}
            className="p-2 rounded-full hover:bg-[#EFE7DA] text-[#6E5A47]"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* 3-Step Segmented Progress Bar (like 2-luv.com) */}
      {!isSaved && (
        <div className="grid grid-cols-3 gap-2 mb-7">
          {[
            { num: 1, label: "၁ · အကြောင်းအရာ" },
            { num: 2, label: "၂ · အမှတ်တရများ" },
            { num: 3, label: "၃ · ပေးပို့မည်" },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition border text-center cursor-pointer ${
                step === s.num
                  ? "bg-[#7A1E2E] text-[#FAF7F2] border-[#7A1E2E] shadow-md"
                  : step > s.num
                  ? "bg-[#7A1E2E]/10 text-[#7A1E2E] border-[#7A1E2E]/30"
                  : "bg-[#EFE7DA]/60 text-[#6E5A47] border-[#DFD3C3]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      {/* ================= STEP 1: ABOUT ================= */}
      {step === 1 && (
        <div className="space-y-4 animate-in fade-in">
          <div>
            <label className="block text-xs font-semibold text-[#5C4938] mb-1">
              စာလွှာ ခေါင်းစဉ်
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-sm focus:ring-2 focus:ring-[#7A1E2E] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5C4938] mb-1">
                လက်ခံမည့်သူ နာမည်
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-sm focus:ring-2 focus:ring-[#7A1E2E] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5C4938] mb-1">
                ပေးပို့သူ နာမည်
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-sm focus:ring-2 focus:ring-[#7A1E2E] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5C4938] mb-1">
                အချိန်အခါ (Event)
              </label>
              <select
                value={eventType}
                onChange={(e) => handleEventChange(e.target.value as EventType)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-sm outline-none focus:ring-2 focus:ring-[#9E334B]"
              >
                {OCCASION_LIST.map((occ) => (
                  <option key={occ.eventType} value={occ.eventType}>
                    {occ.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5C4938] mb-1">
                အမှတ်တရ စတင်ခဲ့သည့်နေ့ 📅
              </label>
              <input
                type="date"
                value={loveStartDate}
                onChange={(e) => setLoveStartDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-sm outline-none"
              />
            </div>
          </div>

          {templateNotice && (
            <div className="p-2.5 rounded-xl bg-[#9E334B]/10 border border-[#9E334B]/25 text-[#9E334B] text-[11px] font-semibold text-center animate-in fade-in">
              {templateNotice}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#5C4938] mb-1.5">
              စာလွှာ Theme ဒီဇိုင်း 🎨
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "classic-bloom", name: "3D Tactile Diorama 🧸" },
                { id: "starry-night", name: "ညကောင်းကင် 🌌" },
                { id: "golden-luxury", name: "ရွှေရောင် Luxury ✨" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemePreset(t.id as ThemePreset)}
                  className={`p-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    themePreset === t.id
                      ? "border-[#7A1E2E] bg-[#7A1E2E]/10 text-[#7A1E2E]"
                      : "border-[#DFD3C3] bg-[#FAF7F2]"
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 2: 8 MOMENTS & MEDIA ================= */}
      {step === 2 && (
        <div className="space-y-5 animate-in fade-in max-h-[60vh] overflow-y-auto pr-1">
          {/* Toggle checkboxes for Classic + New Creative moments */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-[#7A1E2E] mb-2">
                ✨ Creative အထူးဒီဇိုင်းများ (အသစ်ထပ်တိုး ၉ မျိုး)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { key: "blindBox", label: "🎁 Blind Box" },
                  { key: "gachapon", label: "🕹️ Gachapon စက်" },
                  { key: "photoBooth", label: "📸 Photo Booth" },
                  { key: "yearWrapped", label: "📊 Year Wrapped" },
                  { key: "loveReceipt", label: "🧾 ဘောက်ချာ" },
                  { key: "magazineCover", label: "📰 Magazine" },
                  { key: "starMap", label: "🌌 ကြယ်မြေပုံ" },
                  { key: "radioTuner", label: "📻 FM ရေဒီယို" },
                  { key: "virtualRoom", label: "🏠 3D အခန်း" },
                ].map((tool) => (
                  <label
                    key={tool.key}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition ${
                      (tools as any)[tool.key]
                        ? "border-[#7A1E2E] bg-[#7A1E2E]/10 text-[#7A1E2E]"
                        : "border-[#DFD3C3] bg-[#FAF7F2] text-[#3A2324]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={!!(tools as any)[tool.key]}
                      onChange={(e) =>
                        setTools((prev) => ({ ...prev, [tool.key]: e.target.checked }))
                      }
                      className="accent-[#7A1E2E]"
                    />
                    <span>{tool.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#7A1E2E] mb-2">
                💌 မူလ 3D Diorama & Event အဆင့်များ
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { key: "letter", label: "💌 စာလွှာ" },
                  { key: "reasons", label: "💐 ပန်းစည်း" },
                  { key: "ourStory", label: "📖 ပုံပြင်စာအုပ်" },
                  { key: "memories", label: "📸 ဓာတ်ပုံများ" },
                  { key: "loveCounter", label: "📅 နေ့ရက်" },
                  { key: "ourPlaces", label: "🗺️ မြေပုံ" },
                  { key: "ourDreams", label: "🌬️ အိပ်မက်" },
                  { key: "ourSong", label: "🎵 သီချင်း" },
                  { key: "cake", label: "🎂 မွေးနေ့ကိတ်" },
                  { key: "bestieQuiz", label: "🏆 Bestie ဂိမ်း" },
                  { key: "apologyMoment", label: "🕊️ တောင်းပန်ကတ်" },
                  { key: "proposalRing", label: "💍 လက်စွပ်ဘူး" },
                ].map((tool) => (
                  <label
                    key={tool.key}
                    className="flex items-center gap-2 p-2.5 rounded-xl border border-[#DFD3C3] bg-[#FAF7F2] text-xs font-semibold cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={!!(tools as any)[tool.key]}
                      onChange={(e) =>
                        setTools((prev) => ({ ...prev, [tool.key]: e.target.checked }))
                      }
                      className="accent-[#7A1E2E]"
                    />
                    <span>{tool.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5C4938] mb-1">
              ၀၁ · မေတ္တာစာလွှာ 💌
            </label>
            <textarea
              rows={3}
              value={letterContent}
              onChange={(e) => setLetterContent(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-xs outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5C4938] mb-1">
              ၀၂ · ချစ်ရတဲ့ အကြောင်းပြချက်များ (တစ်ကြောင်းလျှင် တစ်ချက်) 💐
            </label>
            <textarea
              rows={3}
              value={reasonsText}
              onChange={(e) => setReasonsText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-xs outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#5C4938] mb-1">
                ၀၃ · တို့နှစ်ယောက်ပုံပြင် (တစ်ကြောင်း = တစ်မျက်နှာ) 📖
              </label>
              <textarea
                rows={3}
                value={storyText}
                onChange={(e) => setStoryText(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-xs outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5C4938] mb-1">
                ၀၇ · အနာဂတ် အိပ်မက်များ 🌬️
              </label>
              <textarea
                rows={3}
                value={dreamsText}
                onChange={(e) => setDreamsText(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-xs outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5C4938] mb-1">
              ၀၆ · အမှတ်တရ နေရာများ (နေရာအမည် | အမှတ်တရစာသား) 🗺️
            </label>
            <textarea
              rows={3}
              value={placesText}
              onChange={(e) => setPlacesText(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-xs outline-none"
            />
          </div>

          {/* Photos Upload (10~15 Photos) */}
          <div>
            <label className="block text-xs font-bold text-[#5C4938] mb-1">
              ၀၄ · ဓာတ်ပုံများ (၁၀ မှ ၁၅ ပုံ အထိ) 📸
            </label>
            <div className="border-2 border-dashed border-[#D8C9B8] rounded-2xl p-4 text-center bg-[#FAF7F2]">
              <Upload className="w-6 h-6 text-[#7A1E2E] mx-auto mb-1" />
              <p className="text-[11px] text-[#6E5A47] mb-2">
                Upload တင်ချိန်တွင် အလိုအလျောက် Compress လုပ်ပေးပါသည်
              </p>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handlePhotoUpload}
                disabled={isCompressing}
                className="text-xs text-[#5C4938] file:mr-3 file:py-1.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#7A1E2E] file:text-[#FAF7F2]"
              />
            </div>
            {photos.length > 0 && (
              <div className="grid grid-cols-5 gap-2 mt-2">
                {photos.map((p, idx) => (
                  <div key={p.id} className="relative aspect-square rounded-lg overflow-hidden border border-[#DFD3C3]">
                    <img src={p.url} alt="" className="w-full h-full object-cover" />
                    <button
                      onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                      className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#7A1E2E] text-white text-[9px] flex items-center justify-center"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Song (5 Previews + Custom Upload) & Optional 3-min Video */}
          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl border border-[#DFD3C3] bg-[#FAF7F2] space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#7A1E2E] flex items-center gap-1.5">
                  <Music className="w-3.5 h-3.5" />
                  <span>၀၈ · နောက်ခံသီချင်း ရွေးချယ်ရန် (အသင့်သုံး ၅ ပုဒ် + နားထောင်စမ်းရန်)</span>
                </label>
              </div>

              <div className="space-y-1.5">
                {PRESET_MUSIC.map((track) => {
                  const isSelected = musicUrl === track.url;
                  const isPlaying = previewPlayingUrl === track.url;
                  return (
                    <div
                      key={track.id}
                      onClick={() => {
                        setMusicUrl(track.url);
                        setCustomMusicName("");
                      }}
                      className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border transition cursor-pointer ${
                        isSelected
                          ? "border-[#7A1E2E] bg-[#7A1E2E]/10"
                          : "border-[#E6DAC8] bg-white hover:border-[#C5A996]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "border-[#7A1E2E] bg-[#7A1E2E] text-white"
                              : "border-[#C5B4A5]"
                          }`}
                        >
                          {isSelected && <Check className="w-2.5 h-2.5" />}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#1A110E] truncate">
                            {track.name}
                          </div>
                          <div className="text-[10px] text-[#6E5A47]">{track.mood}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMusicUrl(track.url);
                          setCustomMusicName("");
                          togglePreviewTrack(track.url);
                        }}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 shrink-0 transition cursor-pointer ${
                          isPlaying
                            ? "bg-[#7A1E2E] text-white"
                            : "bg-[#EFE7DA] text-[#5C4938] hover:bg-[#E4D6C3]"
                        }`}
                      >
                        {isPlaying ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            <span>ရပ်မယ်</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            <span>နားထောင်</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Custom Audio Upload Option */}
              <div className="pt-2 border-t border-[#E6DAC8]">
                <label className="block text-[11px] font-bold text-[#5C4938] mb-1.5">
                  ⬆️ အပေါ်က ၅ ပုဒ်ထဲက မကြိုက်ရင် ကိုယ်ပိုင်သီချင်း Upload တင်မည် (MP3 / M4A / WAV)
                </label>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={handleMusicUpload}
                    disabled={isCompressing}
                    className="flex-1 text-[11px] text-[#5C4938] file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[11px] file:font-semibold file:bg-[#7A1E2E] file:text-[#FAF7F2] file:cursor-pointer"
                  />
                  {customMusicName && (
                    <button
                      type="button"
                      onClick={() => togglePreviewTrack(musicUrl)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 shrink-0 cursor-pointer ${
                        previewPlayingUrl === musicUrl
                          ? "bg-[#7A1E2E] text-white"
                          : "bg-emerald-600 text-white"
                      }`}
                    >
                      {previewPlayingUrl === musicUrl ? (
                        <>
                          <Square className="w-3 h-3 fill-current" />
                          <span>ရပ်မယ်</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 fill-current" />
                          <span>တင်ထားတဲ့သီချင်း စမ်းမယ်</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
                {customMusicName && (
                  <p className="text-[11px] text-emerald-700 font-semibold mt-1.5">
                    ✓ ကိုယ်ပိုင်သီချင်း ထည့်ပြီး: {customMusicName}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5C4938] mb-1">
                အမှတ်တရ ဗီဒီယို (၃ မိနစ်အောက် - Optional) 🎬
              </label>
              <input
                type="file"
                accept="video/*"
                onChange={handleVideoUpload}
                disabled={isCompressing}
                className="w-full text-[11px] text-[#5C4938] file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-[11px] file:font-semibold file:bg-[#7A1E2E] file:text-[#FAF7F2]"
              />
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 3: SEND & PASSCODE ================= */}
      {step === 3 && !isSaved && (
        <div className="space-y-4 animate-in fade-in">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5C4938] mb-1">
                လင့်ခ်အတိုကုဒ် (URL Slug)
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-sm font-mono outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5C4938] mb-1">
                သော့ဖွင့်ကုဒ် (Passcode) 🔒
              </label>
              <input
                type="text"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-sm font-mono outline-none"
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 p-3 rounded-xl bg-[#EFE7DA]/70 border border-[#DFD3C3] text-xs font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={teaserEnabled}
              onChange={(e) => setTeaserEnabled(e.target.checked)}
              className="accent-[#7A1E2E]"
            />
            <span>ငွေမရှင်းမီ စာအိတ်အမြည်းသာ ပြသပြီး Passcode ဖြင့် ပိတ်ထားမည်</span>
          </label>

          <div>
            <label className="block text-xs font-semibold text-[#5C4938] mb-1">
              အမြည်းစာသား (Teaser Headline)
            </label>
            <input
              type="text"
              value={teaserHeadline}
              onChange={(e) => setTeaserHeadline(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-[#D8C9B8] bg-[#FAF7F2] text-xs outline-none"
            />
          </div>

          <div className="p-4 rounded-2xl bg-[#EFE7DA]/70 border border-[#DFD3C3] text-xs space-y-1.5">
            <div><strong>လင့်ခ်အမည်:</strong> /{slug}</div>
            <div><strong>Passcode:</strong> {passcode} (ငွေရမှ Customer သို့ ပေးပါ)</div>
            <div><strong>ဓာတ်ပုံ:</strong> {photos.length} ပုံ • <strong>သက်တမ်း:</strong> ၁၀ ရက်</div>
          </div>
        </div>
      )}

      {/* ================= GENERATED LINK & QR CODE ================= */}
      {isSaved && (
        <div className="text-center py-4 animate-in zoom-in">
          <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-700 mx-auto flex items-center justify-center mb-3">
            <Check className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold mb-1">
            Short Link နှင့် QR ကုဒ် ထုတ်ပြီးပါပြီ! 🎉
          </h3>
          <p className="text-xs text-[#6E5A47] mb-3">
            ဒီ Short Link သို့မဟုတ် QR ကုဒ်ကို Customer ထံသို့ တိုက်ရိုက် ပေးပို့နိုင်ပါပြီ
          </p>

          {isShortened && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 text-[11px] font-bold mb-4">
              <Link2 className="w-3.5 h-3.5" />
              <span>Short Link အလိုအလျောက် ပြောင်းပြီး (onrender မပါပါ) ✨</span>
            </div>
          )}

          {/* QR Code Card */}
          <div className="block mb-5">
            <div className="inline-block p-4 rounded-2xl bg-white border border-[#DFD3C3] shadow-md">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=7A1E2E&data=${encodeURIComponent(
                  generatedLink
                )}`}
                alt="Gift QR Code"
                className="w-36 h-36 mx-auto"
              />
              <span className="text-[10px] text-[#6E5A47] mt-2 flex items-center justify-center gap-1">
                <QrCode className="w-3 h-3 text-[#7A1E2E]" />
                <span>စကင်န်ဖတ်ပြီး ဖွင့်ကြည့်ရန်</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 p-2 rounded-2xl bg-[#FAF7F2] border border-[#D8C9B8] max-w-md mx-auto mb-3">
            <input
              type="text"
              readOnly
              value={generatedLink}
              className="bg-transparent px-3 text-xs font-mono w-full outline-none text-[#7A1E2E] font-bold"
            />
            <button
              onClick={copyToClipboard}
              className="px-4 py-2 rounded-xl bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold flex items-center gap-1 shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "ကူးပြီး" : "Copy"}</span>
            </button>
          </div>

          {!isShortened && originalLink && !originalLink.includes("localhost") && (
            <div className="mb-3">
              <button
                type="button"
                onClick={handleRetryShorten}
                disabled={isRetryingShorten}
                className="text-[11px] font-semibold text-[#7A1E2E] underline underline-offset-2 cursor-pointer"
              >
                {isRetryingShorten ? "Short Link ထုတ်နေသည်..." : "Short Link ထပ်မံထုတ်ကြည့်မည်"}
              </button>
            </div>
          )}

          <a
            href={generatedLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#7A1E2E] text-[#7A1E2E] font-semibold text-xs hover:bg-[#7A1E2E]/5 transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>ဖွင့်စမ်းကြည့်မည်</span>
          </a>
        </div>
      )}

      {/* Loading Overlay */}
      {isCompressing && (
        <div className="p-4 rounded-2xl bg-[#7A1E2E]/10 border border-[#7A1E2E]/30 text-[#7A1E2E] text-xs font-semibold text-center my-4">
          <div className="w-5 h-5 border-2 border-[#7A1E2E] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          {statusMessage}
          {compressProgress > 0 && ` (${compressProgress}%)`}
        </div>
      )}

      {/* Navigation Buttons */}
      {!isSaved && (
        <div className="flex justify-between items-center border-t border-[#E6DAC8] pt-4 mt-6">
          {step > 1 ? (
            <button
              onClick={() => setStep((prev) => prev - 1)}
              className="px-4 py-2 rounded-full border border-[#D8C9B8] text-xs font-semibold text-[#5C4938] hover:bg-[#EFE7DA] flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>နောက်သို့</span>
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep((prev) => prev + 1)}
              className="px-6 py-2.5 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-bold flex items-center gap-1 shadow-lg active:scale-95 transition cursor-pointer"
            >
              <span>ရှေ့သို့</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={handleGenerate}
              disabled={isCompressing}
              className="px-6 py-2.5 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-bold shadow-lg active:scale-95 transition cursor-pointer"
            >
              လင့်ခ်နှင့် QR ထုတ်မည် ✨
            </button>
          )}
        </div>
      )}
    </div>
  );
}
