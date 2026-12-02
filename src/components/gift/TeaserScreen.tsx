"use client";

import React, { useState } from "react";
import { Gift } from "@/types/database";
import { Lock, Unlock, AlertCircle, Clock, X, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

interface TeaserScreenProps {
  gift: Gift;
  onUnlock: () => void;
  isExpired: boolean;
}

export default function TeaserScreen({ gift, onUnlock, isExpired }: TeaserScreenProps) {
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isUnwrapping, setIsUnwrapping] = useState(false);

  const handleKeyPress = (num: string) => {
    if (passcode.length < 8) {
      setPasscode((prev) => prev + num);
      setErrorMsg("");
    }
  };

  const handleDelete = () => {
    setPasscode((prev) => prev.slice(0, -1));
    setErrorMsg("");
  };

  const handleClear = () => {
    setPasscode("");
    setErrorMsg("");
  };

  const handleOpenClick = () => {
    if (!gift.teaser_enabled) {
      triggerUnwrapAnimation();
      return;
    }
    setShowPasscodeModal(true);
  };

  const triggerUnwrapAnimation = () => {
    setShowPasscodeModal(false);
    setIsUnwrapping(true);
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ["#9E334B", "#F5C7CF", "#DFA495", "#FDE68A"],
      });
    } catch {}
    setTimeout(() => {
      onUnlock();
    }, 1150);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!passcode) return;

    setIsVerifying(true);
    setTimeout(() => {
      if (passcode.trim() === gift.passcode.trim()) {
        triggerUnwrapAnimation();
      } else {
        setErrorMsg("လျှို့ဝှက်ကုဒ် မှားယွင်းနေပါသည် 🥺 ထပ်စမ်းကြည့်ပါဦး");
        setPasscode("");
      }
      setIsVerifying(false);
    }, 350);
  };

  if (isExpired) {
    const getSealEmoji = () => {
    switch (gift.event_type) {
      case "birthday":
        return "🎂";
      case "graduation":
        return "🎓";
      case "friendship":
        return "🤝";
      case "apology":
        return "🕊️";
      case "proposal":
        return "💍";
      default:
        return "♥";
    }
  };

  const getEnvelopePalette = () => {
    switch (gift.event_type) {
      case "birthday":
        return {
          bg: "linear-gradient(150deg, #FFEBD9 0%, #FFD0B8 55%, #F8B097 100%)",
          flap: "linear-gradient(170deg, #FFF3E8 0%, #FFD6C2 65%, #F7BA9F 100%)",
          seal: "radial-gradient(circle at 32% 28%, #F97316 0%, #C2410C 60%, #9A3412 100%)",
        };
      case "graduation":
        return {
          bg: "linear-gradient(150deg, #F6EFE0 0%, #E7D8B6 55%, #D4BC88 100%)",
          flap: "linear-gradient(170deg, #FFFDF7 0%, #EDE0C4 65%, #DBC696 100%)",
          seal: "radial-gradient(circle at 32% 28%, #334155 0%, #1E293B 60%, #0F172A 100%)",
        };
      case "friendship":
        return {
          bg: "linear-gradient(150deg, #E2F4EA 0%, #BCE3CD 55%, #96CFB0 100%)",
          flap: "linear-gradient(170deg, #F2FBF6 0%, #CAEBD8 65%, #A6D7BC 100%)",
          seal: "radial-gradient(circle at 32% 28%, #34D399 0%, #059669 60%, #065F46 100%)",
        };
      case "apology":
        return {
          bg: "linear-gradient(150deg, #EFE8FA 0%, #DACBF2 55%, #C3ACE8 100%)",
          flap: "linear-gradient(170deg, #F8F4FF 0%, #E3D6F7 65%, #CEBAED 100%)",
          seal: "radial-gradient(circle at 32% 28%, #A78BFA 0%, #6D4C7D 60%, #4C3359 100%)",
        };
      default:
        return {
          bg: "linear-gradient(150deg, #FCE3E7 0%, #F5C7CF 55%, #EBACB7 100%)",
          flap: "linear-gradient(170deg, #FFEBF0 0%, #F7CDD6 65%, #EEB5C2 100%)",
          seal: "radial-gradient(circle at 32% 28%, #E57A93 0%, #B8425E 58%, #83223A 100%)",
        };
    }
  };

  const envPalette = getEnvelopePalette();

  return (
      <div className="min-h-screen flex items-center justify-center p-4 diorama-silk text-[#3A2324]">
        <div className="max-w-md w-full diorama-glass p-8 rounded-[2rem] text-center">
          <Clock className="w-14 h-14 text-[#9E334B] mx-auto mb-4 animate-pulse" />
          <h2 className="text-xl font-bold mb-2 leading-snug">
            လက်ဆောင်လင့်ခ် သက်တမ်း ကုန်ဆုံးသွားပါပြီ ⏳
          </h2>
          <p className="text-xs text-[#6E5A5B] mb-6 leading-relaxed">
            ဤလက်ဆောင်လင့်ခ်သည် ၁၀ ရက်ပြည့်မြောက်သွားပြီ ဖြစ်သဖြင့် သက်တမ်းကုန်ဆုံးသွားပါပြီ။
            ဆက်လက်ကြည့်ရှုလိုပါက လက်ဆောင်ဖန်တီးသူထံသို့ ဆက်သွယ်ပေးပါခင်ဗျာ။
          </p>
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#9E334B]/10 text-[#9E334B] text-xs font-semibold">
            CupidYoon 3D ဒစ်ဂျစ်တယ် လက်ဆောင်
          </div>
        </div>
      </div>
    );
  }

  const getSealEmoji = () => {
    switch (gift.event_type) {
      case "birthday":
        return "🎂";
      case "graduation":
        return "🎓";
      case "friendship":
        return "🤝";
      case "apology":
        return "🕊️";
      case "proposal":
        return "💍";
      default:
        return "♥";
    }
  };

  const getEnvelopePalette = () => {
    switch (gift.event_type) {
      case "birthday":
        return {
          bg: "linear-gradient(150deg, #FFEBD9 0%, #FFD0B8 55%, #F8B097 100%)",
          flap: "linear-gradient(170deg, #FFF3E8 0%, #FFD6C2 65%, #F7BA9F 100%)",
          seal: "radial-gradient(circle at 32% 28%, #F97316 0%, #C2410C 60%, #9A3412 100%)",
        };
      case "graduation":
        return {
          bg: "linear-gradient(150deg, #F6EFE0 0%, #E7D8B6 55%, #D4BC88 100%)",
          flap: "linear-gradient(170deg, #FFFDF7 0%, #EDE0C4 65%, #DBC696 100%)",
          seal: "radial-gradient(circle at 32% 28%, #334155 0%, #1E293B 60%, #0F172A 100%)",
        };
      case "friendship":
        return {
          bg: "linear-gradient(150deg, #E2F4EA 0%, #BCE3CD 55%, #96CFB0 100%)",
          flap: "linear-gradient(170deg, #F2FBF6 0%, #CAEBD8 65%, #A6D7BC 100%)",
          seal: "radial-gradient(circle at 32% 28%, #34D399 0%, #059669 60%, #065F46 100%)",
        };
      case "apology":
        return {
          bg: "linear-gradient(150deg, #EFE8FA 0%, #DACBF2 55%, #C3ACE8 100%)",
          flap: "linear-gradient(170deg, #F8F4FF 0%, #E3D6F7 65%, #CEBAED 100%)",
          seal: "radial-gradient(circle at 32% 28%, #A78BFA 0%, #6D4C7D 60%, #4C3359 100%)",
        };
      default:
        return {
          bg: "linear-gradient(150deg, #FCE3E7 0%, #F5C7CF 55%, #EBACB7 100%)",
          flap: "linear-gradient(170deg, #FFEBF0 0%, #F7CDD6 65%, #EEB5C2 100%)",
          seal: "radial-gradient(circle at 32% 28%, #E57A93 0%, #B8425E 58%, #83223A 100%)",
        };
    }
  };

  const envPalette = getEnvelopePalette();

  return (
    <div className="min-h-[100dvh] w-full diorama-silk flex flex-col items-center justify-between p-5 relative overflow-hidden select-none">
      {/* Studio Soft Lighting Orbs */}
      <div className="absolute -top-28 -left-20 w-96 h-96 bg-[#F8C8D2]/40 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute -bottom-28 -right-20 w-96 h-96 bg-[#F7DFD6]/50 rounded-full blur-[110px] pointer-events-none" />

      {/* Top Frosted Glass Pill */}
      <header className="relative z-10 pt-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full diorama-glass shadow-sm">
          <span className="w-5 h-5 rounded-full rose-gold-metal text-white font-editorial italic font-bold text-[10px] flex items-center justify-center">
            CY
          </span>
          <span className="text-[11px] text-[#5C3D42] font-semibold">
            CupidYoon · 3D အထူးမေတ္တာစာလွှာ
          </span>
        </div>
      </header>

      {/* Center: Plump 3D Sculpted Blush Clay Envelope */}
      <main className="relative z-10 w-full max-w-md flex flex-col items-center my-auto py-4">
        <div
          onClick={handleOpenClick}
          className="relative w-full max-w-[350px] aspect-[4/3] cursor-pointer group perspective-[1200px] animate-float-gentle"
        >
          {/* Floating Ambient Shadow Beneath 3D Envelope */}
          <div className="absolute -bottom-7 inset-x-8 h-8 bg-[#8C4654]/25 rounded-full blur-xl pointer-events-none transition-transform group-hover:scale-105" />

          {/* Envelope Body & Sliding Frosted Card */}
          <div
            className="absolute inset-0 rounded-[1.8rem] border-2 border-white/75 overflow-hidden shadow-[0_26px_50px_-12px_rgba(110,65,68,0.28)]"
            style={{ background: envPalette.bg }}
          >
            {/* Inner Striped Liner Visible When Flap Opens */}
            <div
              className={`absolute inset-0 envelope-liner-stripes transition-opacity duration-500 ${
                isUnwrapping ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Sliding Frosted-Glass Letter Preview */}
            <div
              className={`absolute inset-x-4 bottom-3 h-[84%] diorama-3d-card rounded-[1.4rem] p-4 flex flex-col items-center justify-center text-center transition-all duration-700 ease-out z-10 ${
                isUnwrapping ? "-translate-y-24 scale-105 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              <span className="text-[10px] text-[#9E334B] font-semibold mb-1">
                သင့်အတွက် မေတ္တာစာလွှာ
              </span>
              <p className="text-xl font-bold text-[#3A2324]">{gift.recipient_name}</p>
              <p className="text-xs text-[#6E5A5B] mt-1 line-clamp-2 leading-relaxed">
                {gift.teaser_headline || "အမှတ်တရ လက်ဆောင်များ စီစဉ်ထားပါသည်"}
              </p>
            </div>
          </div>

          {/* 3D Front Cushion Pocket */}
          <div
            className="absolute inset-x-0 bottom-0 h-[66%] rounded-b-[1.8rem] border-x-2 border-b-2 border-white/70 z-20 flex flex-col items-center justify-end pb-5 px-6 text-center"
            style={{
              background: envPalette.bg,
              clipPath: "polygon(0 0, 50% 34%, 100% 0, 100% 100%, 0 100%)",
            }}
          >
            <span className="text-[10px] text-[#8E354A] font-semibold mb-0.5">
              အထူးပေးပို့သော စာလွှာ
            </span>
            <h1 className="text-xl md:text-2xl font-bold text-[#3A2324] leading-snug drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
              {gift.recipient_name} အတွက်
            </h1>
            <p className="text-xs font-semibold text-[#9E334B] mt-0.5">
              ချစ်ခြင်းများစွာဖြင့် — {gift.sender_name}
            </p>
          </div>

          {/* 3D Top Rounded Flap */}
          <div
            className={`absolute inset-x-0 top-0 h-[58%] origin-top transition-transform duration-700 ease-in-out z-30 ${
              isUnwrapping ? "[transform:rotateX(175deg)] opacity-70" : "[transform:rotateX(0deg)]"
            }`}
          >
            <div
              className="w-full h-full rounded-t-[1.8rem] border-t-2 border-x-2 border-white/80"
              style={{
                background: envPalette.flap,
                boxShadow: "0 10px 24px rgba(110, 65, 68, 0.22)",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />
          </div>

          {/* 3D Sculpted Wax Seal */}
          <div
            className={`absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-40 transition-all duration-500 ${
              isUnwrapping ? "scale-0 opacity-0" : "group-hover:scale-110 active:scale-95"
            }`}
          >
            <div className="w-[74px] h-[74px] rounded-full p-1 animate-pulse-glow flex items-center justify-center relative"
              style={{
                background: envPalette.seal,
                boxShadow: "0 14px 28px rgba(85, 35, 50, 0.38), inset 0 3px 6px rgba(255,255,255,0.6), inset 0 -4px 8px rgba(45,15,25,0.4)",
              }}
            >
              <div className="w-12 h-12 rounded-full border-2 border-white/45 flex items-center justify-center shadow-inner text-2xl text-white">
                {getSealEmoji()}
              </div>
            </div>
          </div>
        </div>

        {/* 3D Pill CTA */}
        <button
          onClick={handleOpenClick}
          disabled={isUnwrapping}
          className="mt-10 px-8 py-3.5 rounded-full text-white text-xs font-bold active:scale-95 transition flex items-center gap-2 cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
            boxShadow: "0 14px 30px -6px rgba(142, 41, 64, 0.48), inset 0 2px 4px rgba(255,255,255,0.4)",
          }}
        >
          <Sparkles className="w-4 h-4 text-[#FDE68A]" />
          <span>{isUnwrapping ? "စာအိတ်ကို ဖွင့်လှစ်နေပါသည်..." : "စာအိတ်ကို ဖွင့်ကြည့်မည် 💌"}</span>
        </button>

        <p className="text-xs text-[#6E5A5B] mt-3 text-center max-w-xs leading-relaxed">
          {gift.teaser_note || "3D ဖယောင်းတံဆိပ်လေးကို နှိပ်ပြီး အမှတ်တရများကို ဖွင့်ကြည့်ပါ ✨"}
        </p>
      </main>

      <footer className="relative z-10 pb-2 text-[11px] text-[#8E6F73]">
        CupidYoon 3D Diorama ဖြင့် ဖန်တီးထားပါသည်
      </footer>

      {/* ================= PASSCODE UNLOCK MODAL ================= */}
      {showPasscodeModal && (
        <div className="fixed inset-0 z-50 bg-[#3A2324]/45 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="relative w-full max-w-sm diorama-3d-card rounded-[2rem] p-6 border-2 border-white text-center text-[#3A2324]">
            <button
              onClick={() => setShowPasscodeModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#F5E8E4] text-[#6E5A5B] transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl rose-gold-metal text-white mx-auto flex items-center justify-center mb-3">
              <Lock className="w-5 h-5" />
            </div>

            <div className="text-[11px] text-[#9E334B] font-semibold mb-1">
              လျှို့ဝှက် 3D စာအိတ်
            </div>
            <h3 className="text-lg font-bold mb-1">
              လျှို့ဝှက်ကုဒ် ရိုက်ထည့်ပါ
            </h3>
            <p className="text-[11px] text-[#6E5A5B] mb-4 leading-relaxed">
              {gift.teaser_headline || "စာအိတ်ကို ဖွင့်ကြည့်ရန် Passcode ထည့်ပါ"}
              {gift.id.startsWith("demo-") && (
                <span className="block mt-1 text-[#9E334B] font-semibold">
                  (နမူနာ စမ်းသပ်ရန် Passcode: {gift.passcode})
                </span>
              )}
            </p>

            {/* 3D Glass PIN Slots */}
            <div className="flex justify-center gap-2.5 mb-3">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`w-11 h-12 rounded-2xl border flex items-center justify-center text-lg font-mono font-bold transition-all ${
                    passcode.length > idx
                      ? "bg-[#9E334B]/12 border-[#9E334B] text-[#9E334B] shadow-inner"
                      : "bg-white/70 border-[#E8D7D2] text-[#8E6F73]"
                  }`}
                >
                  {passcode[idx] ? "●" : ""}
                </div>
              ))}
            </div>

            {errorMsg && (
              <p className="text-[11px] text-[#9E334B] flex items-center justify-center gap-1 mb-3 font-medium">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errorMsg}</span>
              </p>
            )}

            {/* 3D Tactile Keypad */}
            <div className="grid grid-cols-3 gap-2 max-w-[240px] mx-auto mb-4">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"].map((key) => (
                <button
                  key={key}
                  onClick={() => {
                    if (key === "C") handleClear();
                    else if (key === "⌫") handleDelete();
                    else handleKeyPress(key);
                  }}
                  className="h-10 rounded-2xl diorama-glass hover:bg-white active:scale-95 text-sm font-semibold text-[#3A2324] transition flex items-center justify-center cursor-pointer"
                >
                  {key === "C" ? "ဖျက်" : key}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleSubmit()}
              disabled={isVerifying || passcode.length === 0}
              className="w-full py-3 rounded-full text-white text-xs font-bold shadow-lg flex items-center justify-center gap-2 active:scale-95 transition disabled:opacity-50 cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
              }}
            >
              {isVerifying ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5" />
                  <span>စာအိတ်ကို ဖွင့်မည် ✨</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
