import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import {
  InlineEnvelopeDemo,
  InteractiveTabletopShowcase,
  FaqAccordion,
} from "@/components/landing/LandingShowcase";
import { OCCASION_LIST } from "@/lib/occasions";

export default function Home() {
  return (
    <div className="min-h-screen diorama-silk text-[#3A2324] selection:bg-[#9E334B] selection:text-white">
      {/* ================= TOP STICKY FROSTED GLASS NAVIGATION ================= */}
      <header className="sticky top-0 z-40 bg-[#FBF6F0]/80 backdrop-blur-xl border-b border-white/80">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full rose-gold-metal text-white font-editorial italic font-bold text-xs flex items-center justify-center">
              CY
            </span>
            <div>
              <span className="font-editorial font-bold text-lg tracking-tight text-[#3A2324]">
                CupidYoon
              </span>
              <span className="block text-[9px] text-[#9E334B] font-semibold leading-none">
                3D ဒစ်ဂျစ်တယ် လက်ဆောင်
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#5C3D42]">
            <a href="#whatis" className="hover:text-[#9E334B] transition">
              ပါဝင်သော 3D ပစ္စည်းများ
            </a>
            <a href="#howitworks" className="hover:text-[#9E334B] transition">
              စမ်းသပ်ကြည့်ရန်
            </a>
            <a href="#occasions" className="hover:text-[#9E334B] transition">
              အချိန်အခါများ
            </a>
            <a href="#faq" className="hover:text-[#9E334B] transition">
              မေးခွန်းများ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/may"
              className="hidden sm:inline-flex px-4 py-2 rounded-full diorama-glass text-xs font-semibold text-[#5C3D42] hover:text-[#9E334B] transition"
            >
              နမူနာ ကြည့်မည်
            </Link>
            <Link
              href="/admin"
              className="px-4 py-2 rounded-full text-white text-xs font-semibold shadow-md transition active:scale-95"
              style={{
                background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
              }}
            >
              စီမံခန့်ခွဲသူ ဝင်ရန်
            </Link>
          </div>
        </div>
      </header>

      {/* ================= HERO SECTION (3D TACTILE DIORAMA SHOWCASE) ================= */}
      <section className="relative overflow-hidden py-14 md:py-20 px-5">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#F8C8D2]/35 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#F7DFD6]/50 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full diorama-glass text-[#9E334B] text-[11px] font-semibold mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>3D Tactile Diorama · ဒစ်ဂျစ်တယ် အမှတ်တရလက်ဆောင်</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#3A2324] leading-[1.3] mb-5">
              3D လက်ဆောင်လေးလို ဖွင့်ကြည့်ရမယ့်{" "}
              <span className="text-[#9E334B]">ဒစ်ဂျစ်တယ် မေတ္တာစာလွှာ</span>
            </h1>

            <p className="text-sm md:text-base text-[#5C3D42] max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              ဖောင်းကြွ 3D စာအိတ်လေးကို ဖုန်းပေါ်မှာ ဖွင့်ပြီး 3D နှင်းဆီပန်းစည်း၊
              Pop-up ပုံပြင်စာအုပ်၊ မှန်သား Polaroid ဓာတ်ပုံဘောင်များ၊ 3D မြေပုံနှင့်
              Rose-Gold ဓာတ်ပြားစက်တို့ကို အဆင့် (၈) ဆင့်ဖြင့် ဖွင့်ဖောက်ကြည့်ရှုနိုင်ပါပြီ။
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-8">
              <Link
                href="/admin"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full text-white text-xs font-bold shadow-[0_14px_30px_-8px_rgba(142,41,64,0.45)] inline-flex items-center justify-center gap-2 transition active:scale-95"
                style={{
                  background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
                }}
              >
                <span>စာလွှာ ဖန်တီးမည်</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/may"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full diorama-glass text-[#9E334B] hover:bg-white text-xs font-bold inline-flex items-center justify-center gap-2 transition"
              >
                <span>3D နမူနာ ဖွင့်ကြည့်မည် ✨</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-[11px] text-[#6E5A5B] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#9E334B]" />
                App ဒေါင်းလုဒ်လုပ်ရန် မလိုပါ
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#9E334B]" />
                လင့်ခ် နှင့် QR ကုဒ် စနစ်
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#9E334B]" />
                ငွေမရှင်းမီ အမြည်းကြည့်နိုင်သည်
              </span>
            </div>
          </div>

          {/* Right: 3D Diorama Visual Artwork Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] diorama-glass p-3 rounded-[2.2rem] animate-float-gentle">
              <img
                src="/images/diorama-hero.jpg"
                alt="CupidYoon 3D Tactile Diorama"
                className="w-full rounded-[1.7rem] object-cover shadow-lg"
              />
              <div className="absolute bottom-6 inset-x-6 diorama-glass rounded-2xl px-4 py-2.5 text-center">
                <span className="text-[11px] font-bold text-[#9E334B] block">
                  ✨ 3D Tactile Diorama Experience
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT GOES INSIDE (3D OBJECTS SHOWCASE) ================= */}
      <section id="whatis" className="py-18 px-5 border-y border-white/80 bg-[#F7EDE5]/70">
        <div className="max-w-5xl mx-auto text-center mb-10">
          <div className="text-[11px] text-[#9E334B] font-semibold mb-2">
            လက်ဆောင်ထဲတွင် ပါဝင်သော 3D အဆင့် (၈) ဆင့်
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#3A2324] mb-3 leading-snug">
            ဒီစားပွဲပေါ်က 3D ပစ္စည်းအားလုံးကို{" "}
            <span className="text-[#9E334B]">စိတ်ကြိုက် ဖန်တီးနိုင်ပါတယ်</span>
          </h2>
          <p className="text-xs md:text-sm text-[#6E5A5B] max-w-lg mx-auto">
            ပစ္စည်းတစ်ခုချင်းစီကို နှိပ်ကြည့်ပြီး လက်ဆောင်ထဲမှာ ဘာတွေပါဝင်လဲဆိုတာ လေ့လာကြည့်ပါ။
          </p>
        </div>

        <InteractiveTabletopShowcase />

        <div className="text-center mt-12">
          <Link
            href="/may"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-white text-xs font-bold shadow-lg transition active:scale-95"
            style={{
              background: "linear-gradient(135deg, #B84A62 0%, #8E2940 100%)",
            }}
          >
            <span>3D နမူနာ စားပွဲခုံကို အပြည့်အစုံ စမ်းကြည့်မည်</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ================= HOW IT WORKS (INTERACTIVE 3D ENVELOPE DEMO) ================= */}
      <section id="howitworks" className="py-18 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-6 text-center md:text-left">
            <div className="text-[11px] text-[#9E334B] font-semibold mb-2">
              ဖုန်းပေါ်တွင် ဖွင့်ကြည့်ပုံ
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#3A2324] mb-3 leading-snug">
              ဖယောင်းတံဆိပ်လေးကို နှိပ်ပြီး စာအိတ်ဖွင့်ကြည့်ပါ 💌
            </h2>
            <p className="text-xs md:text-sm text-[#5C3D42] leading-relaxed mb-6">
              လက်ခံမည့်သူက ဖုန်းထဲမှ လင့်ခ်ကို ဖွင့်လိုက်သည်နှင့် ဖောင်းကြွနေသော 3D စာအိတ်လေးကို မြင်တွေ့ရမည်ဖြစ်ပြီး၊
              တံဆိပ်ကို နှိပ်ဖွင့်လိုက်သည်နှင့် အထဲမှ စာလွှာနှင့် အမှတ်တရ (၈) ဆင့် ပွင့်ထွက်လာပါမည်။
            </p>
            <Link
              href="/may"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full diorama-glass text-[#9E334B] hover:bg-white text-xs font-bold transition"
            >
              <span>နမူနာ အပြည့်အစုံ ကြည့်ရန်</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="md:col-span-6">
            <InlineEnvelopeDemo />
          </div>
        </div>
      </section>

      {/* ================= OCCASIONS SECTION ================= */}
      <section id="occasions" className="py-16 px-5 border-y border-white/80 bg-[#F7EDE5]/60">
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-[11px] text-[#9E334B] font-semibold mb-2">
            မည်သည့် အချိန်အခါမျိုးအတွက်မဆို
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#3A2324] mb-3">
            အထူးနေ့ရက်တိုင်းအတွက် သင့်တော်သော လက်ဆောင်များ
          </h2>
          <p className="text-xs md:text-sm text-[#6E5A5B] mb-8">
            ကြိုက်နှစ်သက်ရာ ခေါင်းစဉ်ကို နှိပ်ပြီး သက်ဆိုင်ရာ နမူနာ စာလွှာကို တိုက်ရိုက် စမ်းကြည့်နိုင်ပါသည် ✨
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {OCCASION_LIST.map((occ) => (
              <Link
                key={occ.eventType}
                href={`/${occ.demoSlug}`}
                className="group p-4 rounded-[1.5rem] diorama-3d-card border border-white hover:border-[#9E334B] transition-all hover:-translate-y-1 flex flex-col items-center justify-between text-center gap-2"
              >
                <span className="text-3xl">{occ.emoji}</span>
                <div>
                  <div className="text-xs font-bold text-[#3A2324] group-hover:text-[#9E334B] transition">
                    {occ.label.replace(occ.emoji, "").trim()}
                  </div>
                  <div className="mt-1 inline-block px-2 py-0.5 rounded-full bg-[#9E334B]/8 text-[#9E334B] text-[9.5px] font-semibold">
                    {occ.signatureBadge}
                  </div>
                  <div className="text-[10px] text-[#8E6F73] mt-1.5 inline-flex items-center gap-1">
                    <span>နမူနာ ကြည့်ရန်</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section id="faq" className="py-18 px-5">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="text-[11px] text-[#9E334B] font-semibold mb-2">
              မေးလေ့ရှိသော မေးခွန်းများ
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#3A2324] mb-3 leading-snug">
              သိလိုသမျှ အချက်အလက်များ
            </h2>
            <p className="text-xs md:text-sm text-[#5C3D42] leading-relaxed">
              CupidYoon 3D လက်ဆောင်စာလွှာ ဖန်တီးပုံ၊ ပေးပို့ပုံနှင့် သက်တမ်းသတ်မှတ်ချက်များကို ဤနေရာတွင် ဖတ်ရှုနိုင်ပါသည်။
            </p>
          </div>
          <div className="md:col-span-7">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#FAF4EE] border-t border-white py-10 px-5 text-center">
        <div className="font-script text-3xl text-[#9E334B] mb-1">CupidYoon</div>
        <p className="text-xs text-[#7D6366] mb-2">
          ယွန်း ကိုယ်တိုင် လက်ရာမြောက်စွာ ဖန်တီးပေးသော 3D ဒစ်ဂျစ်တယ် လက်ဆောင်များ
        </p>
        <p className="text-[11px] text-[#8E6F73]">
          © {new Date().getFullYear()} CupidYoon Studio — မေ့မရနိုင်သော အမှတ်တရများအတွက် ✨
        </p>
      </footer>
    </div>
  );
}
