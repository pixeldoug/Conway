"use client";

import { Database } from "@/lib/supabase";
import { useState } from "react";

type Session = Database["public"]["Tables"]["sessions"]["Row"];

export function SongCard({ session }: { session: Session }) {
  const [playing, setPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!session.song_url) return;

    if (!audio) {
      const el = new Audio(session.song_url);
      el.onended = () => setPlaying(false);
      el.play();
      setAudio(el);
      setPlaying(true);
    } else if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play();
      setPlaying(true);
    }
  };

  const date = session.ended_at
    ? new Date(session.ended_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="group rounded-2xl border border-white/5 bg-white/[0.03] p-5 hover:border-brand-500/30 transition-all">
      {/* Song title + play */}
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-white">
            {session.song_title ?? "Untitled Session"}
          </h3>
          {date && <p className="mt-0.5 text-xs text-gray-500">{date}</p>}
        </div>
        {session.song_url && (
          <button
            onClick={togglePlay}
            className="flex-shrink-0 rounded-full bg-brand-600 p-2.5 hover:bg-brand-700 transition-colors"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? (
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7L8 5z" />
              </svg>
            )}
          </button>
        )}
      </div>

      {/* Highlights */}
      {session.highlights && session.highlights.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-1.5">
          {session.highlights.slice(0, 4).map((h, i) => (
            <span
              key={i}
              className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-gray-400"
            >
              {h}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-gray-600">
        <span>Server: {session.guild_id}</span>
        {session.song_url && (
          <a
            href={session.song_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-500 hover:text-brand-400 transition-colors"
          >
            Open ↗
          </a>
        )}
      </div>
    </div>
  );
}
