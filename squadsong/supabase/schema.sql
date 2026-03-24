-- SquadSong database schema
-- Run this in your Supabase project SQL editor

create table if not exists public.sessions (
  id            uuid primary key default gen_random_uuid(),
  guild_id      text not null,
  channel_id    text not null,
  started_by    text not null,
  started_at    timestamptz not null default now(),
  ended_at      timestamptz,
  transcript    text,
  highlights    text[],
  song_url      text,
  song_title    text,
  status        text not null default 'recording'
                check (status in ('recording', 'processing', 'done', 'failed'))
);

-- Index for dashboard queries
create index if not exists sessions_guild_status_idx
  on public.sessions (guild_id, status, ended_at desc);

-- Only done sessions are publicly readable (dashboard uses anon key for reads)
alter table public.sessions enable row level security;

create policy "Public can read done sessions"
  on public.sessions
  for select
  using (status = 'done');

-- Service role bypasses RLS (bot uses service role key)
