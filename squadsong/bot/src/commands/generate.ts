import { ChatInputCommandInteraction } from "discord.js";
import { stopRecording } from "../voice/recorder";
import { getActiveSession, updateSession } from "../db/sessions";
import { extractHighlights } from "../ai/highlights";
import { buildSunoPrompt } from "../ai/prompt";
import { generateSong, pollSongStatus } from "../ai/suno";
import type { BotCommand } from "../index";

export const generateCommand: BotCommand = {
  name: "generate",
  description: "Stop the session and generate your squad's song 🎵",

  async execute(interaction: ChatInputCommandInteraction) {
    const session = await getActiveSession(interaction.guildId!);

    if (!session) {
      await interaction.reply({
        content: "❌ No active recording session. Use `/join` to start one.",
        ephemeral: true,
      });
      return;
    }

    await interaction.deferReply();
    await interaction.editReply("🛑 Stopping recording...");

    const recorder = stopRecording(interaction.guildId!);
    const transcript = recorder?.getTranscript() ?? "";

    if (!transcript.trim()) {
      await updateSession(session.id, { status: "failed", ended_at: new Date().toISOString() });
      await interaction.editReply("⚠️ No speech detected during the session. Make sure your microphone was working!");
      return;
    }

    await updateSession(session.id, {
      ended_at: new Date().toISOString(),
      transcript,
      status: "processing",
    });

    await interaction.editReply("🧠 Analyzing your session highlights...");

    const highlights = await extractHighlights(transcript);

    await updateSession(session.id, { highlights: highlights.highlights });

    await interaction.editReply(
      `✨ **Session analyzed!**\n> ${highlights.summary}\n\n🎼 Generating your squad's song... This takes ~2 minutes.`
    );

    const sunoPrompt = buildSunoPrompt(highlights);
    const songs = await generateSong(sunoPrompt);

    if (!songs.length) {
      await updateSession(session.id, { status: "failed" });
      await interaction.editReply("❌ Failed to start song generation. Try again later.");
      return;
    }

    const song = await pollSongStatus(songs[0].id);

    await updateSession(session.id, {
      song_url: song.audio_url,
      song_title: song.title,
      status: "done",
    });

    const highlightList = highlights.highlights.map((h) => `• ${h}`).join("\n");

    await interaction.editReply(
      `🎵 **Your Squad Song is ready!**\n\n` +
      `**${song.title}**\n` +
      `${song.audio_url}\n\n` +
      `**Session highlights:**\n${highlightList}\n\n` +
      `_Mood: ${highlights.mood} ${highlights.mvp ? `· MVP: ${highlights.mvp}` : ""}_`
    );
  },
};
