import { createClient } from "@supabase/supabase-js";
import { Gift } from "@/types/database";
import { OCCASION_TEMPLATES, buildDemoGiftFromTemplate, getDemoGiftBySlug } from "@/lib/occasions";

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

export const INITIAL_DEMO_GIFTS: Gift[] = [
  buildDemoGiftFromTemplate(OCCASION_TEMPLATES.anniversary),
];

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

function saveLocalGifts(gifts: Gift[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("cupidyoon_gifts_v2", JSON.stringify(gifts));
  } catch (e) {
    console.error("Local storage error:", e);
  }
}

export async function fetchGiftBySlug(slug: string): Promise<Gift | null> {
  const normalizedSlug = slug.toLowerCase().trim();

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

  try {
    const local = getLocalGifts().find(
      (g) => g.slug.toLowerCase() === normalizedSlug
    );
    if (local) return local;
  } catch {}

  return getDemoGiftBySlug(normalizedSlug);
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
