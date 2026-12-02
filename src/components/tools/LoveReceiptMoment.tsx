"use client";

import React, { useState } from "react";
import { Printer, RotateCcw } from "lucide-react";

interface LoveReceiptMomentProps {
  recipientName: string;
  senderName: string;
  eventType?: string;
}

export default function LoveReceiptMoment({
  recipientName,
  senderName,
  eventType = "love-letter",
}: LoveReceiptMomentProps) {
  const [printed, setPrinted] = useState(false);

  const isApology = eventType === "apology";

  const items = isApology
    ? [
        { name: "၀၁. ရင်ထဲက တောင်းပန်စကား", qty: "100%" },
        { name: "၀၂. နောက်မဖြစ်စေရ ကတိ", qty: "∞" },
        { name: "၀၃. ပိုပြီး ဂရုစိုက်မှု", qty: "999+" },
        { name: "၀၄. စိတ်ပြေစေမယ့် အပြုံး", qty: "FREE" },
      ]
    : [
        { name: "၀၁. နွေးထွေးသော အပြုံးများ", qty: "∞" },
        { name: "၀၂. ဂရုစိုက် ကြင်နာမှုများ", qty: "100%" },
        { name: "၀၃. စိတ်ရှည် သည်းခံပေးမှု", qty: "999+" },
        { name: "၀၄. ထာဝရ ချစ်ခြင်းမေတ္တာ", qty: "PRICELESS" },
      ];

  return (
    <div className="w-full max-w-sm mx-auto px-3 select-none text-center">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9E334B]/10 text-[#9E334B] text-[11px] font-semibold mb-2">
        <Printer className="w-3.5 h-3.5" />
        <span>🧾 {isApology ? "တောင်းပန် ဘောက်ချာ" : "အချစ် ဘောက်ချာ ပရင်တာ"}</span>
      </div>

      {/* Cute Mini Thermal Printer Header */}
      <div className="w-64 mx-auto rounded-t-3xl rounded-b-xl diorama-3d-card border-2 border-white p-4 relative z-20">
        <div className="flex items-center justify-between mb-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#DFA495]" />
          </div>
          <span className="text-[10px] font-mono font-bold text-[#8E6F73]">
            CUPID-POS 3000
          </span>
        </div>

        {/* Printer Paper Slot */}
        <div className="w-full h-3 rounded-full bg-[#3A2324] shadow-inner" />

        {!printed && (
          <button
            onClick={() => setPrinted(true)}
            className="mt-4 w-full py-2.5 rounded-full text-white text-xs font-bold shadow-md active:scale-95 transition cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
            }}
          >
            ဘောက်ချာ Print ထုတ်မည် 🧾
          </button>
        )}
      </div>

      {/* Printed Thermal Paper Receipt */}
      {printed && (
        <div className="w-60 mx-auto -mt-2 bg-[#FFFDF8] text-[#2C1E19] p-5 pt-6 shadow-2xl border-x border-b border-dashed border-[#D8C9B8] font-mono text-left animate-in slide-in-from-top duration-700 relative z-10">
          <div className="text-center border-b border-dashed border-[#C9B79C] pb-3 mb-3">
            <div className="font-bold text-sm tracking-widest">
              ★ CUPIDYOON RECEIPT ★
            </div>
            <div className="text-[10px] text-[#7D6366] mt-0.5">
              TO: {recipientName} • FROM: {senderName}
            </div>
          </div>

          <div className="space-y-2 text-[11px] border-b border-dashed border-[#C9B79C] pb-3 mb-3">
            {items.map((item, i) => (
              <div key={i} className="flex justify-between gap-2">
                <span className="font-sans font-medium">{item.name}</span>
                <span className="font-bold text-[#9E334B] shrink-0">{item.qty}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-xs font-bold mb-4">
            <span className="font-sans">စုစုပေါင်း:</span>
            <span className="text-[#9E334B] font-sans">
              {isApology ? "စိတ်ဆိုးပြေပါနော် 🤍" : "တစ်သက်လုံး ချစ်မယ် 💖"}
            </span>
          </div>

          {/* Faux Barcode */}
          <div className="flex justify-center gap-[2px] h-8 opacity-75 mb-2">
            {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1, 2, 2, 1].map((w, i) => (
              <div key={i} className="bg-[#2C1E19] h-full" style={{ width: `${w * 2}px` }} />
            ))}
          </div>
          <div className="text-center text-[9px] text-[#7D6366] tracking-widest">
            NO RETURNS • FOREVER VALID
          </div>

          <button
            onClick={() => setPrinted(false)}
            className="mt-3 w-full inline-flex items-center justify-center gap-1 text-[10px] font-sans text-[#9E334B] font-bold cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>ပြန်ထုတ်ကြည့်မည်</span>
          </button>
        </div>
      )}
    </div>
  );
}
