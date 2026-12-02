import { NextRequest, NextResponse } from "next/server";

const ALLOWED_TRACKS = new Set([
  "romantic-piano",
  "heartwarming",
  "carefree-happy",
  "clean-soul",
  "winter-reflections",
]);

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!ALLOWED_TRACKS.has(id)) {
    return NextResponse.json({ error: "Track not found" }, { status: 404 });
  }

  return NextResponse.redirect(new URL(`/audio/${id}.mp3`, request.url), 307);
}
