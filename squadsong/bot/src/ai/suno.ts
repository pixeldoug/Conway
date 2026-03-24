import { SunoPrompt } from "./prompt";

/**
 * Suno does not have an official public API yet.
 * This module wraps the unofficial self-hosted Suno API proxy:
 * https://github.com/gcui-art/suno-api
 *
 * Deploy that project and point SUNO_API_URL to your instance.
 * Once Suno releases an official API, swap the implementation here.
 */

if (!process.env.SUNO_API_URL) {
  throw new Error("Missing SUNO_API_URL — deploy the suno-api proxy and set this env var");
}

export interface SunoSong {
  id: string;
  title: string;
  audio_url: string;
  image_url: string;
  video_url?: string;
  status: "pending" | "streaming" | "complete" | "error";
}

export async function generateSong(sunoPrompt: SunoPrompt): Promise<SunoSong[]> {
  const response = await fetch(`${process.env.SUNO_API_URL}/api/custom_generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt: sunoPrompt.prompt,
      tags: sunoPrompt.tags,
      title: sunoPrompt.title,
      make_instrumental: false,
      wait_audio: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`Suno API error: ${response.status} ${await response.text()}`);
  }

  return response.json() as Promise<SunoSong[]>;
}

export async function pollSongStatus(songId: string): Promise<SunoSong> {
  const maxAttempts = 60;
  const intervalMs = 5000;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const response = await fetch(
      `${process.env.SUNO_API_URL}/api/get?ids=${songId}`
    );

    if (!response.ok) throw new Error(`Suno poll error: ${response.status}`);

    const songs = (await response.json()) as SunoSong[];
    const song = songs[0];

    if (song.status === "complete") return song;
    if (song.status === "error") throw new Error("Suno generation failed");

    await new Promise((r) => setTimeout(r, intervalMs));
  }

  throw new Error("Suno generation timed out after 5 minutes");
}
