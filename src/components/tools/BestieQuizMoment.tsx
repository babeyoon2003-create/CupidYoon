"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { CheckCircle, XCircle, Trophy, RotateCcw } from "lucide-react";

interface QuizItem {
  question: string;
  options: string[];
  answerIndex: number;
}

interface BestieQuizMomentProps {
  questions?: QuizItem[];
  recipientName: string;
}

const DEFAULT_QUIZ: QuizItem[] = [
  {
    question: "တို့နှစ်ယောက် အစောဆုံး သူငယ်ချင်း စဖြစ်ခဲ့တဲ့ နေရာက ဘယ်မှာလဲ?",
    options: ["စာသင်ခန်းထဲမှာ", "ကော်ဖီဆိုင်မှာ", "မုန့်ဆိုင်တန်းမှာ", "Online မှာ"],
    answerIndex: 0,
  },
  {
    question: "အားလပ်ရက်တိုင်း အတူသွားစားဖြစ်ဆုံး အစားအစာက ဘာလဲ?",
    options: ["မာလာရှမ်းကော", "မုန့်ဟင်းခါး", "ကြက်ကြော်", "ဟော့ပေါ့"],
    answerIndex: 0,
  },
  {
    question: "စိတ်ညစ်တိုင်း ပထမဆုံး ဖုန်းဆက်ဖြစ်တဲ့သူက ဘယ်သူလဲ?",
    options: ["အမြဲတမ်း Bestie ကြီးပေါ့", "အိမ်ကလူ", "ဘယ်သူမှမဟုတ်", "တခြားတစ်ယောက်"],
    answerIndex: 0,
  },
];

export default function BestieQuizMoment({
  questions = DEFAULT_QUIZ,
  recipientName,
}: BestieQuizMomentProps) {
  const list = questions && questions.length > 0 ? questions : DEFAULT_QUIZ;
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const currentQ = list[idx];

  const handlePick = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === currentQ.answerIndex) {
      setScore((s) => s + 1);
      try {
        confetti({ particleCount: 35, spread: 50, origin: { y: 0.65 } });
      } catch {}
    }
  };

  const handleNext = () => {
    if (idx + 1 < list.length) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      setDone(true);
      try {
        confetti({ particleCount: 70, spread: 75, origin: { y: 0.55 } });
      } catch {}
    }
  };

  const reset = () => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  return (
    <div className="w-full max-w-md mx-auto px-3 select-none">
      <div className="text-center mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2D6A4F]/10 text-[#2D6A4F] text-[11px] font-semibold mb-1">
          🏆 Bestie ဉာဏ်စမ်းဂိမ်း
        </span>
        <h2 className="text-xl font-bold text-[#3A2324]">
          တို့နှစ်ယောက် ဘယ်လောက်သိကြလဲ? 🤝
        </h2>
      </div>

      <div className="diorama-3d-card rounded-[2rem] p-6 border-2 border-white text-[#3A2324]">
        {!done ? (
          <div>
            <div className="text-[11px] font-mono text-[#2D6A4F] font-bold mb-2">
              မေးခွန်း {idx + 1} / {list.length}
            </div>
            <h3 className="text-sm md:text-base font-bold mb-4 leading-relaxed">
              {currentQ.question}
            </h3>

            <div className="space-y-2 mb-4">
              {currentQ.options.map((opt, i) => {
                const isChosen = selected === i;
                const isRight = i === currentQ.answerIndex;
                let style = "bg-white/80 border-[#E6DCD6] hover:bg-[#F3FAF5]";
                if (selected !== null) {
                  if (isRight) style = "bg-emerald-50 border-emerald-500 text-emerald-800 font-bold";
                  else if (isChosen) style = "bg-rose-50 border-rose-400 text-rose-700";
                }
                return (
                  <button
                    key={i}
                    disabled={selected !== null}
                    onClick={() => handlePick(i)}
                    className={`w-full p-3 rounded-2xl border text-xs md:text-sm text-left flex items-center justify-between transition cursor-pointer ${style}`}
                  >
                    <span>{opt}</span>
                    {selected !== null && isRight && <CheckCircle className="w-4 h-4 text-emerald-600" />}
                    {selected !== null && isChosen && !isRight && <XCircle className="w-4 h-4 text-rose-500" />}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <button
                onClick={handleNext}
                className="w-full py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#22523D] text-white text-xs font-bold shadow transition cursor-pointer"
              >
                {idx + 1 < list.length ? "နောက်မေးခွန်း ➡️" : "ရလဒ် ကြည့်မယ် 🏆"}
              </button>
            )}
          </div>
        ) : (
          <div className="text-center py-4">
            <Trophy className="w-12 h-12 text-[#E9C46A] mx-auto mb-2 animate-bounce" />
            <h3 className="text-lg font-bold mb-1">
              {recipientName} — Bestie ဂိမ်း ပြီးဆုံးပါပြီ! 🎉
            </h3>
            <p className="text-xs text-[#5C3D42] mb-4">
              မေးခွန်း {list.length} ခုမှာ {score} ခု မှန်အောင် ဖြေနိုင်ခဲ့ပါတယ်!
            </p>
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full diorama-glass text-[#2D6A4F] text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ပြန်ကစားမည်</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
