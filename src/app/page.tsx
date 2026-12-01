import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import {
  InlineEnvelopeDemo,
  InteractiveTabletopShowcase,
  FaqAccordion,
} from "@/components/landing/LandingShowcase";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A110E] selection:bg-[#7A1E2E] selection:text-[#FAF7F2]">
      {/* ================= TOP STICKY NAVIGATION ================= */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E6DAC8]">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#7A1E2E] text-[#FAF7F2] font-editorial italic font-bold text-xs flex items-center justify-center shadow">
              CY
            </span>
            <div>
              <span className="font-editorial font-bold text-lg tracking-tight text-[#1A110E]">
                CupidYoon
              </span>
              <span className="block text-[9px] text-[#7A1E2E] font-semibold leading-none">
                ဒစ်ဂျစ်တယ် အမှတ်တရစာလွှာ
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#5C4938]">
            <a href="#whatis" className="hover:text-[#7A1E2E] transition">
              ပါဝင်သောအရာများ
            </a>
            <a href="#howitworks" className="hover:text-[#7A1E2E] transition">
              ဖွင့်ကြည့်ပုံ
            </a>
            <a href="#occasions" className="hover:text-[#7A1E2E] transition">
              အချိန်အခါများ
            </a>
            <a href="#faq" className="hover:text-[#7A1E2E] transition">
              မေးခွန်းများ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/may"
              className="hidden sm:inline-flex px-4 py-2 rounded-full border border-[#D8C9B8] hover:border-[#7A1E2E] text-xs font-semibold text-[#5C4938] hover:text-[#7A1E2E] transition"
            >
              နမူနာ ကြည့်မည်
            </Link>
            <Link
              href="/admin"
              className="px-4 py-2 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold shadow-md transition active:scale-95"
            >
              စီမံခန့်ခွဲသူ ဝင်ရန်
            </Link>
          </div>
        </div>
      </header>

      {/* ================= HERO SECTION (DAY PARCHMENT) ================= */}
      <section className="relative overflow-hidden linen-table py-14 md:py-22 px-5">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#E8A5B2]/25 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#C9A461]/20 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1E2E]/10 border border-[#7A1E2E]/20 text-[#7A1E2E] text-[11px] font-semibold mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>အွန်လိုင်း မေတ္တာစာလွှာ · ဒစ်ဂျစ်တယ် လက်ဆောင်</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A110E] leading-[1.3] mb-5">
              လက်ဆောင်တစ်ခုလို ဖွင့်ကြည့်ရမယ့်{" "}
              <span className="text-[#7A1E2E]">ဒစ်ဂျစ်တယ် မေတ္တာစာလွှာ</span>
            </h1>

            <p className="text-sm md:text-base text-[#5C4938] max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              ဖယောင်းတံဆိပ်ခတ်ထားသော စာအိတ်ကို ဖုန်းပေါ်မှာ ဖွင့်ပြီး စာလွှာ၊ နှင်းဆီပန်းစည်း၊
              အမှတ်တရ ပုံပြင်စာအုပ်၊ ဓာတ်ပုံများ၊ မြေပုံနှင့် သီချင်းတို့ကို အဆင့် (၈) ဆင့်ဖြင့်
              ဖွင့်ဖောက်ကြည့်ရှုနိုင်သော CupidYoon ဒစ်ဂျစ်တယ် လက်ဆောင်။
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-8">
              <Link
                href="/admin"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold tracking-wide shadow-[0_14px_30px_-8px_rgba(122,30,46,0.5)] inline-flex items-center justify-center gap-2 transition active:scale-95"
              >
                <span>စာလွှာ ဖန်တီးမည်</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/may"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-[#7A1E2E] text-[#7A1E2E] hover:bg-[#7A1E2E]/5 text-xs font-semibold inline-flex items-center justify-center gap-2 transition"
              >
                <span>နမူနာ စာလွှာ ဖွင့်ကြည့်မည် ✨</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-[11px] text-[#6E5A47] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#7A1E2E]" />
                App ဒေါင်းလုဒ်လုပ်ရန် မလိုပါ
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#7A1E2E]" />
                လင့်ခ် နှင့် QR ကုဒ် စနစ်
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#7A1E2E]" />
                ငွေမရှင်းမီ အမြည်းကြည့်နိုင်သည်
              </span>
            </div>
          </div>

          {/* Right Inline Interactive Phone Envelope Demo */}
          <div id="howitworks" className="lg:col-span-5">
            <InlineEnvelopeDemo />
          </div>
        </div>
      </section>

      {/* ================= NIGHT SECTION: WHAT GOES INSIDE (MAHOGANY TABLETOP) ================= */}
      <section id="whatis" className="bg-[#1A110E] text-[#FAF7F2] py-20 px-5 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A461]/40 to-transparent" />

        <div className="max-w-5xl mx-auto text-center mb-10">
          <div className="text-[11px] text-[#E8D5B5] font-semibold mb-2">
            လက်ဆောင်ထဲတွင် ပါဝင်သော အဆင့် (၈) ဆင့်
          </div>
          <h2 className="text-2xl md:text-4xl font-bold mb-3 leading-snug">
            ဒီစားပွဲပေါ်က အရာအားလုံးကို{" "}
            <span className="text-[#E8D5B5]">စိတ်ကြိုက် ဖန်တီးနိုင်ပါတယ်</span>
          </h2>
          <p className="text-xs md:text-sm text-[#D5C6B3]/80 max-w-lg mx-auto">
            စားပွဲပေါ်က ပစ္စည်းတစ်ခုချင်းစီကို နှိပ်ကြည့်ပြီး လက်ဆောင်ထဲမှာ ဘာတွေပါဝင်လဲဆိုတာ လေ့လာကြည့်ပါ။
          </p>
        </div>

        <InteractiveTabletopShowcase />

        <div className="text-center mt-12">
          <Link
            href="/may"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#E8D5B5] hover:bg-[#DFC69C] text-[#1A110E] text-xs font-bold shadow-lg transition active:scale-95"
          >
            <span>နမူနာ စားပွဲခုံကို အပြည့်အစုံ စမ်းကြည့်မည်</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ================= OCCASIONS SECTION ================= */}
      <section id="occasions" className="bg-[#FAF7F2] py-16 px-5 border-b border-[#E6DAC8]">
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-[11px] text-[#7A1E2E] font-semibold mb-2">
            မည်သည့် အချိန်အခါမျိုးအတွက်မဆို
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1A110E] mb-8">
            အထူးနေ့ရက်တိုင်းအတွက် သင့်တော်သော လက်ဆောင်များ
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "💌 အချစ်မေတ္တာစာလွှာ",
              "🎂 မွေးနေ့အမှတ်တရ",
              "💍 ချစ်သူသက်တမ်းပြည့်",
              "💖 ဗယ်လင်တိုင်းဒေး",
              "💐 လက်ထပ်ခွင့်တောင်းခြင်း",
              "🥺 တောင်းပန်စာ",
              "🎓 ဘွဲ့နှင်းသဘင်ဂုဏ်ပြု",
              "🤝 သူငယ်ချင်းအမှတ်တရ",
            ].map((occ) => (
              <span
                key={occ}
                className="px-4 py-2.5 rounded-full cotton-paper border border-[#DFD3C3] text-xs font-semibold text-[#5C4938]"
              >
                {occ}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section id="faq" className="linen-table py-18 px-5">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="text-[11px] text-[#7A1E2E] font-semibold mb-2">
              မေးလေ့ရှိသော မေးခွန်းများ
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1A110E] mb-3 leading-snug">
              သိလိုသမျှ အချက်အလက်များ
            </h2>
            <p className="text-xs md:text-sm text-[#5C4938] leading-relaxed">
              CupidYoon လက်ဆောင်စာလွှာ ဖန်တီးပုံ၊ ပေးပို့ပုံနှင့် သက်တမ်းသတ်မှတ်ချက်များကို ဤနေရာတွင် ဖတ်ရှုနိုင်ပါသည်။
            </p>
          </div>
          <div className="md:col-span-7">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#FAF7F2] border-t border-[#E6DAC8] py-10 px-5 text-center">
        <div className="font-script text-3xl text-[#7A1E2E] mb-1">CupidYoon</div>
        <p className="text-xs text-[#8B735B] mb-2">
          ယွန်း ကိုယ်တိုင် လက်ရာမြောက်စွာ ဖန်တီးပေးသော ဒစ်ဂျစ်တယ် လက်ဆောင်များ
        </p>
        <p className="text-[11px] text-[#6E5A47]">
          © {new Date().getFullYear()} CupidYoon Studio — မေ့မရနိုင်သော အမှတ်တရများအတွက် ✨
        </p>
      </footer>
    </div>
  );
}
