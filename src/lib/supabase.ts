import { Gift } from "@/types/database";
import { OCCASION_TEMPLATES, buildDemoGiftFromTemplate, getDemoGiftBySlug } from "@/lib/occasions";

export const INITIAL_DEMO_GIFTS: Gift[] = [
  buildDemoGiftFromTemplate(OCCASION_TEMPLATES.anniversary),
];

const LOCAL_STORAGE_KEY = "cupidyoon_gifts_v2";

export function generateUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getLocalGifts(): Gift[] {
  if (typeof window === "undefined") return INITIAL_DEMO_GIFTS;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_GIFTS));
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
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(gifts));
  } catch (e) {
    console.error("Local storage error:", e);
  }
}

async function fetchWithTimeout(
  input: RequestInfo | URL,
  init?: RequestInit,
  timeoutMs = 6000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchGiftBySlug(slug: string): Promise<Gift | null> {
  const normalizedSlug = slug.toLowerCase().trim();

  // 1. Always try same-origin Server API (/api/gifts/[slug]) first (never blocked by ISP DNS!)
  try {
    const res = await fetchWithTimeout(
      `/api/gifts/${encodeURIComponent(normalizedSlug)}`,
      { cache: "no-store" },
      4500
    );
    if (res.ok) {
      const data = await res.json();
      if (data?.gift) {
        return data.gift as Gift;
      }
    }
  } catch (err) {
    console.warn("Server gift fetch failed/timeout:", err);
  }

  // 2. Fallback to local browser storage
  try {
    const local = getLocalGifts().find(
      (g) => g.slug.toLowerCase() === normalizedSlug
    );
    if (local) return local;
  } catch {}

  // 3. Fallback to built-in occasion demos (/demo-love, /demo-birthday, /may, etc.)
  return getDemoGiftBySlug(normalizedSlug);
}

export async function fetchAllGiftsWithStatus(): Promise<{
  gifts: Gift[];
  cloudConnected: boolean;
  cloudError?: string;
}> {
  const localGifts = getLocalGifts();

  try {
    const res = await fetchWithTimeout("/api/gifts", { cache: "no-store" }, 6000);
    if (res.ok) {
      const data = await res.json();
      if (data?.cloudConnected) {
        const cloudGifts: Gift[] = Array.isArray(data.gifts) ? data.gifts : [];
        // Merge any unsynced local non-demo gifts so nothing disappears before sync
        const cloudSlugs = new Set(cloudGifts.map((g) => g.slug.toLowerCase()));
        const localOnly = localGifts.filter(
          (g) => !g.id.startsWith("demo-") && !cloudSlugs.has(g.slug.toLowerCase())
        );

        const merged =
          cloudGifts.length > 0 || localOnly.length > 0
            ? [...localOnly, ...cloudGifts]
            : INITIAL_DEMO_GIFTS;

        return { gifts: merged, cloudConnected: true };
      }
      return {
        gifts: localGifts,
        cloudConnected: false,
        cloudError: data?.error || "Cloud DB disconnected",
      };
    }
  } catch (e: any) {
    console.warn("fetchAllGifts API error:", e);
  }

  return { gifts: localGifts, cloudConnected: false, cloudError: "Network error" };
}

export async function fetchAllGifts(): Promise<Gift[]> {
  const res = await fetchAllGiftsWithStatus();
  return res.gifts;
}

export async function saveGift(
  gift: Gift
): Promise<{ success: boolean; cloudSaved?: boolean; gift?: Gift; error?: string }> {
  // Always save locally first as instant backup
  const localGifts = getLocalGifts();
  const existingIdx = localGifts.findIndex(
    (g) => g.id === gift.id || g.slug === gift.slug
  );
  if (existingIdx >= 0) {
    localGifts[existingIdx] = gift;
  } else {
    localGifts.unshift(gift);
  }
  saveLocalGifts(localGifts);

  // Save to Cloud Database via same-origin Next.js Server API (/api/gifts)
  try {
    const res = await fetchWithTimeout(
      "/api/gifts",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(gift),
      },
      8000
    );
    const data = await res.json();
    if (res.ok && data?.cloudSaved && data?.gift) {
      // Update local cache with server-normalized UUID gift
      const updated = getLocalGifts().map((g) =>
        g.slug === data.gift.slug ? (data.gift as Gift) : g
      );
      saveLocalGifts(updated);
      return { success: true, cloudSaved: true, gift: data.gift as Gift };
    }
    return {
      success: true,
      cloudSaved: false,
      gift,
      error: data?.error || "Saved locally only",
    };
  } catch (e: any) {
    return {
      success: true,
      cloudSaved: false,
      gift,
      error: e?.message || "Saved locally only",
    };
  }
}

export async function syncLocalGiftsToCloud(): Promise<{
  syncedCount: number;
  failedCount: number;
}> {
  const localGifts = getLocalGifts().filter((g) => !g.id.startsWith("demo-"));
  let syncedCount = 0;
  let failedCount = 0;

  for (const g of localGifts) {
    const res = await saveGift(g);
    if (res.cloudSaved) {
      syncedCount++;
    } else {
      failedCount++;
    }
  }
  return { syncedCount, failedCount };
}

export async function deleteGiftById(id: string, slug?: string): Promise<boolean> {
  const local = getLocalGifts().filter((g) => g.id !== id && (!slug || g.slug !== slug));
  saveLocalGifts(local);

  try {
    const params = new URLSearchParams();
    if (id) params.set("id", id);
    if (slug) params.set("slug", slug);
    await fetchWithTimeout(`/api/gifts?${params.toString()}`, { method: "DELETE" }, 6000);
  } catch {}
  return true;
}

export async function uploadMediaFile(
  file: File,
  folder: "photos" | "music" | "videos" = "photos"
): Promise<string> {
  // 1. Upload via same-origin Server API (/api/upload) so Myanmar ISP DNS never blocks it
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const res = await fetchWithTimeout(
      "/api/upload",
      { method: "POST", body: formData },
      20000
    );
    if (res.ok) {
      const data = await res.json();
      if (data?.url) return data.url as string;
    }
  } catch (err) {
    console.warn("Server upload fallback to Data URL:", err);
  }

  // 2. Fallback to Data URL
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}
