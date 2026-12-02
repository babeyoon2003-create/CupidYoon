export interface PresetTrack {
  id: string;
  name: string;
  mood: string;
  url: string;
}

export const PRESET_MUSIC: PresetTrack[] = [
  {
    id: "romantic-piano",
    name: "🎹 နူးညံ့သော စန္ဒယား (Romantic Piano)",
    mood: "အချစ်စာလွှာ / လက်ထပ်ခွင့်",
    url: "/audio/romantic-piano.mp3",
  },
  {
    id: "heartwarming",
    name: "🤍 နွေးထွေးသော အချစ်သံစဉ် (Heartwarming)",
    mood: "နှစ်ပတ်လည် / Valentine",
    url: "/audio/heartwarming.mp3",
  },
  {
    id: "carefree-happy",
    name: "🎂 ပျော်ရွှင်ဖွယ် ဂစ်တာသံစဉ် (Happy Ukulele)",
    mood: "မွေးနေ့ / သူငယ်ချင်း",
    url: "/audio/carefree-happy.mp3",
  },
  {
    id: "clean-soul",
    name: "🌙 အေးချမ်းသော ညနေခင်း (Calm Soul Piano)",
    mood: "တောင်းပန်စာ / အေးချမ်း",
    url: "/audio/clean-soul.mp3",
  },
  {
    id: "winter-reflections",
    name: "✨ ကြယ်စုံည အိပ်မက်သံစဉ် (Dreamy Reflections)",
    mood: "ဘွဲ့နှင်းသဘင် / ကြယ်စုံည",
    url: "/audio/winter-reflections.mp3",
  },
];

export function normalizeMusicUrl(url?: string): string {
  if (!url || !url.trim()) return "/audio/romantic-piano.mp3";
  if (url.includes("assets.mixkit.co")) {
    if (url.includes("117")) return "/audio/carefree-happy.mp3";
    if (url.includes("443")) return "/audio/clean-soul.mp3";
    return "/audio/romantic-piano.mp3";
  }
  if (url.startsWith("/api/music/")) {
    const id = url.replace("/api/music/", "").trim();
    return `/audio/${id}.mp3`;
  }
  return url;
}

export async function shortenGiftUrl(longUrl: string): Promise<{
  shortUrl: string;
  isShortened: boolean;
}> {
  try {
    const res = await fetch("/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: longUrl }),
    });
    if (!res.ok) {
      return { shortUrl: longUrl, isShortened: false };
    }
    const data = await res.json();
    const shortUrl = typeof data?.shortUrl === "string" ? data.shortUrl : longUrl;
    return {
      shortUrl,
      isShortened: shortUrl !== longUrl && !data?.fallback && !data?.isLocal,
    };
  } catch {
    return { shortUrl: longUrl, isShortened: false };
  }
}
