import { NextRequest, NextResponse } from "next/server";

const TRACK_SOURCES: Record<string, string> = {
  "romantic-piano":
    "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Touching%20Moments%20Two%20-%20Higher.mp3",
  heartwarming:
    "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Heartwarming.mp3",
  "carefree-happy":
    "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Carefree.mp3",
  "clean-soul":
    "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Clean%20Soul.mp3",
  "winter-reflections":
    "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Winter%20Reflections.mp3",
};

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const sourceUrl = TRACK_SOURCES[id];

  if (!sourceUrl) {
    return NextResponse.json({ error: "Track not found" }, { status: 404 });
  }

  try {
    const headers: HeadersInit = {};
    const range = request.headers.get("range");
    if (range) {
      headers["Range"] = range;
    }

    const upstream = await fetch(sourceUrl, {
      headers,
      cache: "force-cache",
    });

    if (!upstream.ok && upstream.status !== 206) {
      return NextResponse.json(
        { error: "Unable to load audio track" },
        { status: 502 }
      );
    }

    const resHeaders = new Headers();
    resHeaders.set("Content-Type", "audio/mpeg");
    resHeaders.set("Accept-Ranges", "bytes");
    resHeaders.set("Cache-Control", "public, max-age=86400");

    const contentLength = upstream.headers.get("content-length");
    if (contentLength) {
      resHeaders.set("Content-Length", contentLength);
    }
    const contentRange = upstream.headers.get("content-range");
    if (contentRange) {
      resHeaders.set("Content-Range", contentRange);
    }

    return new NextResponse(upstream.body, {
      status: upstream.status,
      headers: resHeaders,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to stream audio track" },
      { status: 500 }
    );
  }
}
