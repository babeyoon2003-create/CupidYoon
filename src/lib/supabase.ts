import { createClient } from "@supabase/supabase-js";
import { Gift } from "@/types/database";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes("placeholder")
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Pure 2luv-style Burmese Demo Gift
export const INITIAL_DEMO_GIFTS: Gift[] = [
  {
    id: "demo-bloom-2026",
    slug: "may",
    title: "မေ့ အတွက် အထူးမေတ္တာစာလွှာ ✨",
    recipient_name: "မေ",
    sender_name: "ခန့်",
    event_type: "anniversary",
    passcode: "2024",
    teaser_enabled: true,
    teaser_headline: "မေ့ အတွက် ခန့် ရေးသားထားသော အမှတ်တရ စာလွှာ",
    teaser_note: "ဖယောင်းတံဆိပ်ခတ်ထားသော စာအိတ်ကို နှိပ်ပြီး အဆင့် ၈ ဆင့်ကို ဖွင့်ကြည့်ပါ 💌",
    love_start_date: "2021-05-18T00:00:00.000Z",
    letter_content:
      "မေ...\n\nဒီစာလေးကို အထူးအမှတ်တရအနေနဲ့ စကားလုံးတစ်လုံးချင်းစီကို ဖြည်းဖြည်းချင်း ဂရုတစိုက် ရေးသားပေးထားတာပါ။\n\nမေ့ရဲ့ အနားမှာ ရှိနေခွင့်ရတဲ့ နေ့ရက်တိုင်းဟာ ကိုယ့်ဘဝအတွက် အလှပဆုံး လက်ဆောင်ပါပဲ။ အခက်အခဲတွေ ကြုံလာတိုင်းလည်း လက်တွဲမဖြုတ်ဘဲ အတူတူ ကျော်ဖြတ်ခဲ့ကြတဲ့ အချိန်တွေအတွက် ကျေးဇူးအများကြီး တင်ပါတယ်။\n\nနောင်နှစ်ပေါင်းများစွာတိုင်အောင် အတူတူ ရှိနေသွားကြရအောင်နော် 🤍",
    reasons_list: [
      "စိတ်ညစ်နေတဲ့အချိန်တိုင်း ဘေးနားကနေ နွေးနွေးထွေးထွေး အားပေးတတ်လို့ 🌹",
      "သေးငယ်တဲ့ အမှတ်တရလေးတွေကအစ အမြဲတန်ဖိုးထား မှတ်မိပေးတတ်လို့ ✨",
      "မေ့ရဲ့ ချစ်စရာကောင်းတဲ့ ရယ်မောသံလေးက တစ်နေ့တာလုံးကို လင်းလက်စေလို့ 😊",
      "ဘယ်လောက်ပဲ အလုပ်များများ အချိန်ပေးပြီး ဂရုစိုက်ပေးတတ်လို့ 🤍",
      "အနာဂတ်တိုင်းမှာ အတူတူ လျှောက်လှမ်းချင်တဲ့ တစ်ဦးတည်းသောသူ ဖြစ်နေလို့ 💍"
    ],
    our_story: [
      "အစကတော့ နှစ်ယောက်သား မသိကျွမ်းတဲ့ လူစိမ်းတွေ ဖြစ်ခဲ့ကြပေမယ့်... မိုးရွာတဲ့ ညနေခင်းတစ်ခုရဲ့ တိုက်ဆိုင်မှုလေးကနေ စတင်စကားပြောဖြစ်ခဲ့ကြတယ်။",
      "ညဉ့်နက်တဲ့အထိ မအိပ်ဘဲ စကားတွေ အများကြီး ပြောဖြစ်ခဲ့တဲ့ ညတွေ၊ အတူရယ်မောခဲ့ရတဲ့ အချိန်လေးတွေဟာ ဘဝမှာ အလှပဆုံး အစပြုမှုလေးပါပဲ။",
      "ဒီနေ့အထိ လက်တွဲမဖြုတ်ဘဲ အတူတူ ဖြတ်သန်းလာခဲ့တဲ့ နေ့ရက်တိုင်းဟာ ရတနာလေးတွေလို တန်ဖိုးရှိနေဆဲပါ 🤍"
    ],
    places: [
      {
        id: "pl-1",
        name: "ပထမဆုံး ဆုံတွေ့ခဲ့တဲ့ ကော်ဖီဆိုင်",
        date: "မေ ၁၈၊ ၂၀၂၁",
        note: "မိုးဖွဲဖွဲလေးရွာနေတဲ့ ညနေခင်းမှာ စကားတွေ အကြာကြီး ပြောဖြစ်ခဲ့ကြတဲ့ နေရာလေး ☕",
        x: 28,
        y: 38,
      },
      {
        id: "pl-2",
        name: "အင်းလျားကန်ဘောင် ညနေခင်း",
        date: "ဩဂုတ် ၁၂၊ ၂၀၂၂",
        note: "နေဝင်ချိန်ကို အတူကြည့်ရင်း လက်ချင်းဆက်တွဲခဲ့ကြတဲ့ အမှတ်တရ 🌅",
        x: 56,
        y: 58,
      },
      {
        id: "pl-3",
        name: "ပုဂံ ရှေးဟောင်းမြေ",
        date: "ဒီဇင်ဘာ ၂၄၊ ၂၀၂၄",
        note: "နှစ်ယောက်အတူ ပထမဆုံး ခရီးထွက်ပြီး ဘုရားဖူးခဲ့ကြတဲ့ နေ့ရက်လေး ✨",
        x: 74,
        y: 32,
      },
    ],
    our_dreams: [
      "နှစ်ယောက်အတူတူ ခရီးတွေ အများကြီး ထွက်ကြမယ် ✈️",
      "မနက်တိုင်း ကော်ဖီအတူသောက်ရင်း နွေးထွေးတဲ့ အိမ်လေးတစ်လုံး တည်ဆောက်မယ် ☕🏡",
      "ဘဝရဲ့ အသက်ကြီးတဲ့အထိ လက်တွဲပြီး အမြဲပျော်ရွှင်စွာ နေထိုင်သွားမယ် 💍✨"
    ],
    background_music_url: "https://assets.mixkit.co/music/preview/mixkit-romantic-moment-114.mp3",
    video_url: "",
    photos: [
      { id: "p1", url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80", caption: "အတူတူ စတွေ့ခဲ့တဲ့ နေ့ရက်လေး 🥰", date: "မေ ၁၈၊ ၂၀၂၁" },
      { id: "p2", url: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&auto=format&fit=crop&q=80", caption: "မေ့ရဲ့ ချစ်စရာ အပြုံးလေးတွေ 😊", date: "ဖေဖော်ဝါရီ ၁၄၊ ၂၀၂၂" },
      { id: "p3", url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80", caption: "အမှတ်တရ နေ့ရက်တိုင်းမှာ အမြဲတူတူ 🌸", date: "ဩဂုတ် ၀၈၊ ၂၀၂၄" },
      { id: "p4", url: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=800&auto=format&fit=crop&q=80", caption: "တစ်သက်လုံး လက်တွဲသွားမယ့် လူသား 🌿", date: "နိုဝင်ဘာ ၂၃၊ ၂၀၂၆" }
    ],
    tools_config: {
      letter: true,
      reasons: true,
      ourStory: true,
      memories: true,
      loveCounter: true,
      ourPlaces: true,
      ourDreams: true,
      ourSong: true,
      video: false,
    },
    theme_config: {
      preset: "classic-bloom",
      flowerType: "roses",
    },
    is_active: true,
    views_count: 28,
    expires_at: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
    created_by: "yoon"
  }
];

// Helper to get local gifts safely
export function getLocalGifts(): Gift[] {
  if (typeof window === "undefined") return INITIAL_DEMO_GIFTS;
  try {
    const raw = localStorage.getItem("cupidyoon_gifts_v2");
    if (!raw) {
      localStorage.setItem("cupidyoon_gifts_v2", JSON.stringify(INITIAL_DEMO_GIFTS));
      return INITIAL_DEMO_GIFTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_DEMO_GIFTS;
  } catch {
    return INITIAL_DEMO_GIFTS;
  }
}

// Helper to set local gifts safely
function saveLocalGifts(gifts: Gift[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("cupidyoon_gifts_v2", JSON.stringify(gifts));
  } catch (e) {
    console.error("Local storage error:", e);
  }
}

// API functions for Gifts with Strict Timeout
export async function fetchGiftBySlug(slug: string): Promise<Gift | null> {
  const normalizedSlug = slug.toLowerCase().trim();
  const demoGift = INITIAL_DEMO_GIFTS[0];

  // If Supabase is configured, try fetching with 2s strict timeout
  if (isSupabaseConfigured && supabase) {
    try {
      const fetchPromise = supabase
        .from("gifts")
        .select("*")
        .eq("slug", normalizedSlug)
        .single();

      const timeoutPromise = new Promise<{ data: null; error: any }>((resolve) =>
        setTimeout(() => resolve({ data: null, error: new Error("Supabase timeout") }), 2000)
      );

      const result = await Promise.race([fetchPromise, timeoutPromise]);
      if (result && !result.error && result.data) {
        return result.data as Gift;
      }
    } catch (err) {
      console.warn("Supabase fetch failed/timeout:", err);
    }
  }

  // Fallback to local storage
  try {
    const local = getLocalGifts().find(
      (g) => g.slug.toLowerCase() === normalizedSlug
    );
    if (local) return local;
  } catch {}

  // Alias demo slugs ('may', 'demo', 'koko') to the built-in 2luv demo gift
  if (normalizedSlug === "may" || normalizedSlug === "demo" || normalizedSlug === "koko") {
    return demoGift;
  }

  return null;
}

export async function fetchAllGifts(): Promise<Gift[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const fetchPromise = supabase
        .from("gifts")
        .select("*")
        .order("created_at", { ascending: false });

      const timeoutPromise = new Promise<{ data: null; error: any }>((resolve) =>
        setTimeout(() => resolve({ data: null, error: new Error("Timeout") }), 2500)
      );

      const { data, error } = await Promise.race([fetchPromise, timeoutPromise]);
      if (!error && data && data.length > 0) return data as Gift[];
    } catch (e) {
      console.warn(e);
    }
  }
  return getLocalGifts();
}

export async function saveGift(gift: Gift): Promise<{ success: boolean; error?: string }> {
  const localGifts = getLocalGifts();
  const existingIdx = localGifts.findIndex((g) => g.id === gift.id || g.slug === gift.slug);
  if (existingIdx >= 0) {
    localGifts[existingIdx] = gift;
  } else {
    localGifts.unshift(gift);
  }
  saveLocalGifts(localGifts);

  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.from("gifts").upsert(gift, { onConflict: "slug" });
      if (error) {
        console.error("Supabase upsert error:", error);
      }
    } catch (e) {
      console.error(e);
    }
  }

  return { success: true };
}

export async function deleteGiftById(id: string): Promise<boolean> {
  const local = getLocalGifts().filter((g) => g.id !== id);
  saveLocalGifts(local);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("gifts").delete().eq("id", id);
    } catch {}
  }
  return true;
}

// Upload Media file to Supabase Storage with local data URL fallback
export async function uploadMediaFile(
  file: File,
  folder: "photos" | "music" | "videos" = "photos"
): Promise<string> {
  if (isSupabaseConfigured && supabase) {
    try {
      const ext = file.name.split(".").pop();
      const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${ext}`;
      const { data, error } = await supabase.storage
        .from("cupidyoon-media")
        .upload(fileName, file, { cacheControl: "3600", upsert: true });

      if (error) throw error;
      const { data: publicUrlData } = supabase.storage
        .from("cupidyoon-media")
        .getPublicUrl(data.path);

      return publicUrlData.publicUrl;
    } catch (err) {
      console.warn("Supabase upload error, using object URL:", err);
    }
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}
