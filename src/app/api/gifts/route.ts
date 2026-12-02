import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function getServerSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";
  if (!url || !key || url.includes("placeholder")) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

function toDbGift(raw: Record<string, any>) {
  const validId =
    typeof raw.id === "string" && UUID_REGEX.test(raw.id)
      ? raw.id
      : crypto.randomUUID();

  return {
    id: validId,
    slug: String(raw.slug || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-_]/g, "-"),
    title: String(raw.title || "CupidYoon Gift"),
    recipient_name: String(raw.recipient_name || ""),
    sender_name: String(raw.sender_name || ""),
    event_type: String(raw.event_type || "love-letter"),
    passcode: String(raw.passcode || "2024"),
    teaser_enabled: raw.teaser_enabled ?? true,
    teaser_headline: raw.teaser_headline ?? null,
    teaser_note: raw.teaser_note ?? null,
    love_start_date: raw.love_start_date || null,
    letter_content: raw.letter_content ?? null,
    background_music_url: raw.background_music_url ?? null,
    video_url: raw.video_url ?? null,
    photos: Array.isArray(raw.photos) ? raw.photos : [],
    reasons_list: Array.isArray(raw.reasons_list) ? raw.reasons_list : [],
    our_story: Array.isArray(raw.our_story) ? raw.our_story : [],
    places: Array.isArray(raw.places) ? raw.places : [],
    our_dreams: Array.isArray(raw.our_dreams) ? raw.our_dreams : [],
    tools_config: raw.tools_config || {},
    theme_config: raw.theme_config || { preset: "classic-bloom", flowerType: "roses" },
    is_active: raw.is_active ?? true,
    views_count: typeof raw.views_count === "number" ? raw.views_count : 0,
    expires_at:
      raw.expires_at ||
      new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: raw.created_at || new Date().toISOString(),
    created_by: raw.created_by || "yoon",
  };
}

export async function GET() {
  const sb = getServerSupabase();
  if (!sb) {
    return NextResponse.json(
      { gifts: [], cloudConnected: false, error: "Supabase not configured" },
      { status: 200 }
    );
  }

  try {
    const { data, error } = await sb
      .from("gifts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { gifts: [], cloudConnected: false, error: error.message },
        { status: 200 }
      );
    }

    return NextResponse.json({
      gifts: data || [],
      cloudConnected: true,
    });
  } catch (err: any) {
    return NextResponse.json(
      { gifts: [], cloudConnected: false, error: err?.message || "Fetch error" },
      { status: 200 }
    );
  }
}

export async function POST(request: NextRequest) {
  const sb = getServerSupabase();
  if (!sb) {
    return NextResponse.json(
      { success: false, cloudSaved: false, error: "Supabase not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const record = toDbGift(body);

    if (!record.slug) {
      return NextResponse.json(
        { success: false, cloudSaved: false, error: "Missing slug" },
        { status: 400 }
      );
    }

    // Check if slug already exists to keep its existing UUID cleanly
    const { data: existing } = await sb
      .from("gifts")
      .select("id")
      .eq("slug", record.slug)
      .maybeSingle();

    if (existing?.id) {
      record.id = existing.id;
    }

    const { data, error } = await sb
      .from("gifts")
      .upsert(record, { onConflict: "slug" })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, cloudSaved: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, cloudSaved: true, gift: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, cloudSaved: false, error: err?.message || "Save error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const sb = getServerSupabase();
  if (!sb) {
    return NextResponse.json({ success: false }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const slug = searchParams.get("slug");

  try {
    if (id && UUID_REGEX.test(id)) {
      await sb.from("gifts").delete().eq("id", id);
    } else if (slug) {
      await sb.from("gifts").delete().eq("slug", slug);
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message },
      { status: 500 }
    );
  }
}
