import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond, Great_Vibes, Noto_Sans_Myanmar } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoMyanmar = Noto_Sans_Myanmar({
  variable: "--font-myanmar",
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "CupidYoon — လက်ဆောင်တစ်ခုလို ဖွင့်ကြည့်ရမယ့် အချစ်စာလွှာ ✨",
  description:
    "ချစ်ရသူအတွက် ဖယောင်းတံဆိပ်ခတ်ထားသော စာအိတ်၊ မွေးနေ့ကိတ်၊ နှင်းဆီပန်းစည်း၊ အမှတ်တရ ဓာတ်ပုံနှင့် သီချင်းများ ပါဝင်သည့် ဒစ်ဂျစ်တယ် လက်ဆောင်",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "CupidYoon",
  },
  openGraph: {
    title: "CupidYoon — လက်ဆောင်တစ်ခုလို ဖွင့်ကြည့်ရမယ့် အချစ်စာလွှာ ✨",
    description: "ချစ်ရသူအတွက် တစ်သက်မမေ့နိုင်မယ့် အထူးလက်ဆောင်",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAF7F2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="my"
      className={`${inter.variable} ${notoMyanmar.variable} ${cormorant.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans selection:bg-[#7A1E2E] selection:text-[#FAF7F2]">
        {children}
      </body>
    </html>
  );
}
