import { createServerClient } from "@/lib/supabase";
import { SongCard } from "@/components/ui/SongCard";
import { EmptyState } from "@/components/ui/EmptyState";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ guild?: string }>;
}) {
  const { guild } = await searchParams;
  const supabase = createServerClient();

  let query = supabase
    .from("sessions")
    .select("*")
    .eq("status", "done")
    .order("ended_at", { ascending: false })
    .limit(50);

  if (guild) {
    query = query.eq("guild_id", guild);
  }

  const { data: sessions, error } = await query;

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-white/5 bg-gray-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight">
            Squad<span className="text-brand-500">Song</span>
          </Link>
          <span className="text-sm text-gray-400">Song History</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Your Squad Songs</h1>
          <p className="mt-1 text-gray-400">
            All sessions that were turned into music
            {guild && (
              <span className="ml-2 rounded-full bg-brand-500/10 px-2 py-0.5 text-xs text-brand-400 border border-brand-500/20">
                Server: {guild}
              </span>
            )}
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            Failed to load sessions: {error.message}
          </div>
        )}

        {!error && (!sessions || sessions.length === 0) && <EmptyState />}

        {sessions && sessions.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sessions.map((session) => (
              <SongCard key={session.id} session={session} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
