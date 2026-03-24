import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

/**
 * Webhook endpoint for Suno song completion callbacks (if/when available).
 * Currently song status is polled directly by the bot.
 * This route is a placeholder for future webhook-based updates.
 */
export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-squadsong-secret");
  if (secret !== process.env.WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { session_id, song_url, song_title } = body;

  if (!session_id || !song_url) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const supabase = createServerClient();
  const { error } = await supabase
    .from("sessions")
    .update({ song_url, song_title, status: "done" })
    .eq("id", session_id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
