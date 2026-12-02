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
    url: "/api/music/romantic-piano",
  },
  {
    id: "heartwarming",
    name: "🤍 နွေးထွေးသော အချစ်သံစဉ် (Heartwarming)",
    mood: "နှစ်ပတ်လည် / Valentine",
    url: "/api/music/heartwarming",
  },
  {
    id: "carefree-happy",
    name: "🎂 ပျော်ရွှင်ဖွယ် ဂစ်တာသံစဉ် (Happy Ukulele)",
    mood: "မွေးနေ့ / သူငယ်ချင်း",
    url: "/api/music/carefree-happy",
  },
  {
    id: "clean-soul",
    name: "🌙 အေးချမ်းသော ညနေခင်း (Calm Soul Piano)",
    mood: "တောင်းပန်စာ / အေးချမ်း",
    url: "/api/music/clean-soul",
  },
  {
    id: "winter-reflections",
    name: "✨ ကြယ်စုံည အိပ်မက်သံစဉ် (Dreamy Reflections)",
    mood: "ဘွဲ့နှင်းသဘင် / ကြယ်စုံည",
    url: "/api/music/winter-reflections",
  },
];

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
