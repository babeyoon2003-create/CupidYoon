import { NextRequest, NextResponse } from "next/server";

async function fetchWithTimeout(url: string, timeoutMs = 6000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: "GET",
      signal: controller.signal,
      cache: "no-store",
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawUrl = typeof body?.url === "string" ? body.url.trim() : "";

    if (!rawUrl || (!rawUrl.startsWith("http://") && !rawUrl.startsWith("https://"))) {
      return NextResponse.json(
        { error: "Invalid URL provided" },
        { status: 400 }
      );
    }

    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return NextResponse.json({ error: "Malformed URL" }, { status: 400 });
    }

    // Local development URLs cannot be shortened by public services
    if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
      return NextResponse.json({
        shortUrl: rawUrl,
        provider: "local",
        isLocal: true,
      });
    }

    // 1. Primary: TinyURL (clean, widely trusted, rarely blocked)
    try {
      const tinyRes = await fetchWithTimeout(
        `https://tinyurl.com/api-create.php?url=${encodeURIComponent(rawUrl)}`,
        6000
      );
      if (tinyRes.ok) {
        const text = (await tinyRes.text()).trim();
        if (text.startsWith("https://") || text.startsWith("http://")) {
          return NextResponse.json({ shortUrl: text, provider: "tinyurl" });
        }
      }
    } catch {
      // Fallback to is.gd
    }

    // 2. Fallback: is.gd
    try {
      const isgdRes = await fetchWithTimeout(
        `https://is.gd/create.php?format=simple&url=${encodeURIComponent(rawUrl)}`,
        6000
      );
      if (isgdRes.ok) {
        const text = (await isgdRes.text()).trim();
        if (text.startsWith("https://") || text.startsWith("http://")) {
          return NextResponse.json({ shortUrl: text, provider: "is.gd" });
        }
      }
    } catch {
      // Return original URL gracefully
    }

    return NextResponse.json({
      shortUrl: rawUrl,
      provider: "fallback",
      fallback: true,
    });
  } catch {
    return NextResponse.json({ error: "Failed to shorten URL" }, { status: 500 });
  }
}
