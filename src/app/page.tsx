import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import {
  InlineEnvelopeDemo,
  InteractiveTabletopShowcase,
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
              <span className="block text-[9px] uppercase tracking-[0.2em] text-[#7A1E2E] font-semibold leading-none">
                Digital Stationery
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#5C4938]">
            <a href="#whatis" className="hover:text-[#7A1E2E] transition">
              What&apos;s inside
            </a>
            <a href="#howitworks" className="hover:text-[#7A1E2E] transition">
              How it works
            </a>
            <Link href="/koko" className="hover:text-[#7A1E2E] transition">
              Live Demo
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/koko"
              className="hidden sm:inline-flex px-4 py-2 rounded-full border border-[#D8C9B8] hover:border-[#7A1E2E] text-xs font-semibold text-[#5C4938] hover:text-[#7A1E2E] transition"
            >
              See Demo
            </Link>
            <Link
              href="/admin"
              className="px-4 py-2 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold shadow-md transition active:scale-95"
            >
              Admin Studio
            </Link>
          </div>
        </div>
      </header>

      {/* ================= HERO SECTION (DAY PARCHMENT) ================= */}
      <section className="relative overflow-hidden linen-table py-16 md:py-24 px-5">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#E8A5B2]/25 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#C9A461]/20 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1E2E]/10 border border-[#7A1E2E]/20 text-[#7A1E2E] text-[10px] uppercase tracking-[0.22em] font-semibold mb-5">
              <Sparkles className="w-3 h-3" />
              <span>Online Love Letter · Digital Gift</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-bold text-[#1A110E] leading-[1.08] mb-5">
              The digital love letter that{" "}
              <span className="italic text-[#7A1E2E]">opens like a gift.</span>
            </h1>

            <p className="text-sm md:text-base text-[#5C4938] max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              ဖယောင်းတံဆိပ်ခတ်ထားသော စာအိတ်ကို ဖုန်းပေါ်မှာ ဖွင့်ပြီး စာလွှာ၊ နှင်းဆီပန်းစည်း၊
              အမှတ်တရ စာအုပ်၊ ဓာတ်ပုံများ၊ မွေးနေ့ကိတ်နှင့် သီချင်းများကို အဆင့်ဆင့်
              Unwrap လုပ်ကြည့်နိုင်သော CupidYoon Digital Keepsake။
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-8">
              <Link
                href="/admin"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#7A1E2E] hover:bg-[#5B1320] text-[#FAF7F2] text-xs font-semibold tracking-wide shadow-[0_14px_30px_-8px_rgba(122,30,46,0.5)] inline-flex items-center justify-center gap-2 transition active:scale-95"
              >
                <span>Create my letter</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/koko"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-[#7A1E2E] text-[#7A1E2E] hover:bg-[#7A1E2E]/5 text-xs font-semibold inline-flex items-center justify-center gap-2 transition"
              >
                <span>Open live gift demo ✨</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-[11px] text-[#6E5A47] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#7A1E2E]" />
                No app to download
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#7A1E2E]" />
                Passcode &amp; 10-day link
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#7A1E2E]" />
                Preview before you pay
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

        <div className="max-w-5xl mx-auto text-center mb-12">
          <div className="text-[10px] uppercase tracking-[0.26em] text-[#E8D5B5] font-semibold mb-2">
            What Goes Inside
          </div>
          <h2 className="font-editorial text-3xl md:text-4xl font-bold mb-3">
            Everything on this table{" "}
            <span className="italic text-[#E8D5B5]">is yours to craft.</span>
          </h2>
          <p className="text-xs md:text-sm text-[#D5C6B3]/80 max-w-lg mx-auto">
            စားပွဲပေါ်က ပစ္စည်းတစ်ခုချင်းစီကို နှိပ်ကြည့်ပြီး လက်ဆောင်ထဲမှာ ဘာတွေပါဝင်လဲဆိုတာ လေ့လာကြည့်ပါ။
          </p>
        </div>

        <InteractiveTabletopShowcase />

        <div className="text-center mt-12">
          <Link
            href="/koko"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#E8D5B5] hover:bg-[#DFC69C] text-[#1A110E] text-xs font-bold shadow-lg transition active:scale-95"
          >
            <span>Try full tabletop experience</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#FAF7F2] border-t border-[#E6DAC8] py-10 px-5 text-center">
        <div className="font-script text-3xl text-[#7A1E2E] mb-1">CupidYoon</div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#8B735B] mb-2">
          Handcrafted Digital Keepsakes by Yoon
        </p>
        <p className="text-xs text-[#6E5A47]">
          © {new Date().getFullYear()} CupidYoon Studio. Made for unforgettable moments.
        </p>
      </footer>
    </div>
  );
}
