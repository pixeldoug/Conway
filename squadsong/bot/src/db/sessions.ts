import { supabase } from "./client";

export interface Session {
  id: string;
  guild_id: string;
  channel_id: string;
  started_by: string;
  started_at: string;
  ended_at?: string;
  transcript?: string;
  highlights?: string[];
  song_url?: string;
  song_title?: string;
  status: "recording" | "processing" | "done" | "failed";
}

export async function createSession(data: {
  guild_id: string;
  channel_id: string;
  started_by: string;
}): Promise<Session> {
  const { data: session, error } = await supabase
    .from("sessions")
    .insert({ ...data, status: "recording", started_at: new Date().toISOString() })
    .select()
    .single();

  if (error) throw new Error(`Failed to create session: ${error.message}`);
  return session;
}

export async function updateSession(id: string, updates: Partial<Session>): Promise<void> {
  const { error } = await supabase.from("sessions").update(updates).eq("id", id);
  if (error) throw new Error(`Failed to update session: ${error.message}`);
}

export async function getActiveSession(guild_id: string): Promise<Session | null> {
  const { data } = await supabase
    .from("sessions")
    .select()
    .eq("guild_id", guild_id)
    .eq("status", "recording")
    .maybeSingle();

  return data ?? null;
}
