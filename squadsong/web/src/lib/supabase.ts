import { createClient } from "@supabase/supabase-js";

export type Database = {
  public: {
    Tables: {
      sessions: {
        Row: {
          id: string;
          guild_id: string;
          channel_id: string;
          started_by: string;
          started_at: string;
          ended_at: string | null;
          transcript: string | null;
          highlights: string[] | null;
          song_url: string | null;
          song_title: string | null;
          status: "recording" | "processing" | "done" | "failed";
        };
      };
    };
  };
};

export function createServerClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

export function createBrowserClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
