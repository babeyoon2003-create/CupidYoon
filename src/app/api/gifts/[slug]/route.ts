import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getServerSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";
  if (!url || !key || url.includes("placeholder")) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const normalizedSlug = slug.toLowerCase().trim();

  const sb = getServerSupabase();
  if (!sb) {
    return NextResponse.json({ gift: null }, { status: 404 });
  }

  try {
    const { data, error } = await sb
      .from("gifts")
      .select("*")
      .eq("slug", normalizedSlug)
      .maybeSingle();

    if (error || !data) {
      return NextResponse.json({ gift: null }, { status: 404 });
    }

    // Increment view count asynchronously without blocking response
    sb.from("gifts")
      .update({ views_count: (data.views_count || 0) + 1 })
      .eq("id", data.id)
      .then(() => {});

    return NextResponse.json({ gift: data });
  } catch {
    return NextResponse.json({ gift: null }, { status: 500 });
  }
}
