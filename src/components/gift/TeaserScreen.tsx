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
    // If teaser is disabled, unwrap immediately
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
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#7A1E2E", "#E8A5B2", "#C9A461", "#FAF7F2"],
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
    return (
      <div className="min-h-screen flex items-center justify-center p-4 linen-table text-[#1A110E]">
        <div className="max-w-md w-full cotton-paper p-8 rounded-3xl text-center border border-[#DDD0BE]">
          <Clock className="w-14 h-14 text-[#7A1E2E] mx-auto mb-4 animate-pulse" />
          <h2 className="text-2xl font-editorial font-bold mb-2">
            လက်ဆောင်လင့်ခ် သက်တမ်း ကုန်ဆုံးသွားပါပြီ ⏳
          </h2>
          <p className="text-xs text-[#6E5A47] mb-6 leading-relaxed">
            ဤလက်ဆောင်လင့်ခ်သည် ၁၀ ရက်ပြည့်မြောက်သွားပြီ ဖြစ်သဖြင့် သက်တမ်းကုန်ဆုံးသွားပါပြီ။
            ဆက်လက်ကြည့်ရှုလိုပါက လက်ဆောင်ဖန်တီးသူထံသို့ ဆက်သွယ်ပေးပါခင်ဗျာ။
          </p>
          <div className="inline-block px-4 py-1.5 rounded-full bg-[#7A1E2E]/10 text-[#7A1E2E] text-xs font-semibold">
            CupidYoon Digital Keepsakes
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] w-full linen-table flex flex-col items-center justify-between p-5 relative overflow-hidden select-none">
      {/* Subtle Warm Radial Blush Glows */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#E8A5B2]/25 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#C9A461]/20 rounded-full blur-[90px] pointer-events-none" />

      {/* Corner Botanical Accents */}
      <div className="absolute top-4 left-4 text-3xl opacity-30 pointer-events-none rotate-[-20deg]">
        🌿
      </div>
      <div className="absolute top-4 right-4 text-3xl opacity-30 pointer-events-none rotate-[20deg]">
        🌹
      </div>
      <div className="absolute bottom-4 left-4 text-3xl opacity-25 pointer-events-none rotate-[15deg]">
        🌸
      </div>
      <div className="absolute bottom-4 right-4 text-3xl opacity-25 pointer-events-none rotate-[-15deg]">
        🌿
      </div>

      {/* Top Minimal Brand Pill */}
      <header className="relative z-10 pt-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF7F2]/90 border border-[#DFD3C3] shadow-sm">
          <span className="w-5 h-5 rounded-full bg-[#7A1E2E] text-[#FAF7F2] font-editorial italic font-bold text-[10px] flex items-center justify-center">
            CY
          </span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E5A47] font-semibold">
            CupidYoon · Digital Keepsake
          </span>
        </div>
      </header>

      {/* Center: Tactile Sealed Cotton-Paper Envelope */}
      <main className="relative z-10 w-full max-w-md flex flex-col items-center my-auto py-4">
        <div
          onClick={handleOpenClick}
          className="relative w-full max-w-[360px] aspect-[4/3] cursor-pointer group perspective-[1000px]"
        >
          {/* Envelope Back / Interior */}
          <div className="absolute inset-0 rounded-2xl envelope-liner-stripes border border-[#D8C9B8] shadow-[0_28px_55px_-15px_rgba(26,17,14,0.32)] overflow-hidden">
            {/* Sliding Letter Card Preview (Glides Up When Unwrapping) */}
            <div
              className={`absolute inset-x-5 bottom-3 h-4/5 cotton-paper rounded-xl border border-[#DDD0BE] p-4 flex flex-col items-center justify-center text-center transition-all duration-700 ease-out ${
                isUnwrapping ? "-translate-y-24 shadow-2xl opacity-100" : "translate-y-4 opacity-95"
              }`}
            >
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#7A1E2E] font-semibold mb-1">
                A Letter For You
              </span>
              <p className="font-script text-2xl text-[#1A110E]">{gift.recipient_name},</p>
              <p className="font-editorial italic text-xs text-[#6E5A47] mt-1 line-clamp-2">
                {gift.teaser_headline || "အမှတ်တရ လက်ဆောင်များ စီစဉ်ထားပါသည်"}
              </p>
            </div>
          </div>

          {/* Envelope Front Pocket (Cotton Paper) */}
          <div
            className="absolute inset-x-0 bottom-0 h-[62%] cotton-paper rounded-b-2xl border-x border-b border-[#DDD0BE] z-10 flex flex-col items-center justify-end pb-5 px-6 text-center"
            style={{
              clipPath: "polygon(0 0, 50% 28%, 100% 0, 100% 100%, 0 100%)",
            }}
          >
            <span className="text-[9px] uppercase tracking-[0.26em] text-[#7A1E2E] font-semibold mb-0.5">
              A Letter For
            </span>
            <h1 className="font-editorial text-2xl md:text-3xl font-bold text-[#1A110E] leading-tight">
              {gift.recipient_name}
            </h1>
            <p className="font-script text-xl text-[#7A1E2E] mt-0.5">
              with love, {gift.sender_name}
            </p>
          </div>

          {/* Top Triangular Envelope Flap (Flips Open on Unwrap) */}
          <div
            className={`absolute inset-x-0 top-0 h-[56%] origin-top transition-transform duration-700 ease-in-out z-20 ${
              isUnwrapping ? "[transform:rotateX(175deg)] opacity-75" : "[transform:rotateX(0deg)]"
            }`}
          >
            <div
              className="w-full h-full cotton-paper rounded-t-2xl border-t border-x border-[#DDD0BE] shadow-md"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />
          </div>

          {/* Realistic 3D Crimson Floral Wax Seal */}
          <div
            className={`absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-500 ${
              isUnwrapping
                ? "scale-0 opacity-0"
                : "group-hover:scale-110 active:scale-95"
            }`}
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#A61C34] via-[#7A1E2E] to-[#4D0E19] p-1 shadow-[0_10px_24px_rgba(122,30,46,0.5)] border-2 border-[#C43E54]/50 flex items-center justify-center animate-pulse-glow">
              <div className="w-full h-full rounded-full border border-[#E8A5B2]/40 flex flex-col items-center justify-center text-[#FAF7F2]">
                <span className="text-sm leading-none">🌹</span>
                <span className="font-editorial italic text-[9px] font-bold tracking-wider mt-0.5">
                  CY
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Open Letter Pill CTA */}
        <button
          onClick={handleOpenClick}
          disabled={isUnwrapping}
          className="mt-8 px-7 py-3 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold tracking-wide shadow-[0_12px_28px_-6px_rgba(122,30,46,0.5)] active:scale-95 transition flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E8D5B5]" />
          <span>{isUnwrapping ? "Opening your keepsake..." : "Open the letter"}</span>
        </button>

        <p className="text-[11px] font-editorial italic text-[#6E5A47] mt-3 text-center max-w-xs">
          {gift.teaser_note || "Tap the crimson wax seal to unwrap your moments ✨"}
        </p>
      </main>

      {/* Bottom Subtle Footer */}
      <footer className="relative z-10 pb-2 text-[10px] uppercase tracking-[0.2em] text-[#8B735B]">
        Crafted with CupidYoon
      </footer>

      {/* ================= PASSCODE UNLOCK MODAL (TEASER GATE) ================= */}
      {showPasscodeModal && (
        <div className="fixed inset-0 z-50 bg-[#1A110E]/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="relative w-full max-w-sm cotton-paper rounded-3xl p-6 border border-[#DDD0BE] text-center text-[#1A110E] shadow-2xl">
            <button
              onClick={() => setShowPasscodeModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#EFE7DA] text-[#6E5A47] transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-full bg-[#7A1E2E]/10 text-[#7A1E2E] mx-auto flex items-center justify-center mb-3">
              <Lock className="w-5 h-5" />
            </div>

            <div className="text-[10px] uppercase tracking-[0.22em] text-[#7A1E2E] font-semibold mb-1">
              Private Keepsake
            </div>
            <h3 className="font-editorial text-xl font-bold mb-1">
              Passcode ရိုက်ထည့်ပါ
            </h3>
            <p className="text-[11px] text-[#6E5A47] mb-4">
              {gift.teaser_headline || "ဖယောင်းတံဆိပ်ခတ်ထားသော စာအိတ်ကို ဖွင့်ရန် Passcode ထည့်ပါ"}
            </p>

            {/* PIN Slots */}
            <div className="flex justify-center gap-2.5 mb-3">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`w-11 h-12 rounded-xl border flex items-center justify-center text-lg font-mono font-bold transition-all ${
                    passcode.length > idx
                      ? "bg-[#7A1E2E]/10 border-[#7A1E2E] text-[#7A1E2E]"
                      : "bg-[#EFE7DA]/60 border-[#D4C4B0] text-[#8B735B]"
                  }`}
                >
                  {passcode[idx] ? "●" : ""}
                </div>
              ))}
            </div>

            {errorMsg && (
              <p className="text-[11px] text-[#7A1E2E] flex items-center justify-center gap-1 mb-3 font-medium">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errorMsg}</span>
              </p>
            )}

            {/* Virtual Keypad */}
            <div className="grid grid-cols-3 gap-2 max-w-[240px] mx-auto mb-4">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"].map((key) => (
                <button
                  key={key}
                  onClick={() => {
                    if (key === "C") handleClear();
                    else if (key === "⌫") handleDelete();
                    else handleKeyPress(key);
                  }}
                  className="h-10 rounded-xl bg-[#EFE7DA] hover:bg-[#E4D7C5] active:scale-95 border border-[#D8C9B8] text-sm font-semibold text-[#1A110E] transition flex items-center justify-center cursor-pointer"
                >
                  {key}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleSubmit()}
              disabled={isVerifying || passcode.length === 0}
              className="w-full py-3 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-bold shadow-lg flex items-center justify-center gap-2 active:scale-95 transition disabled:opacity-50 cursor-pointer"
            >
              {isVerifying ? (
                <div className="w-4 h-4 border-2 border-[#FAF7F2] border-t-transparent rounded-full animate-spin" />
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
