import { ChatInputCommandInteraction } from "discord.js";
import { stopRecording } from "../voice/recorder";
import { getActiveSession, updateSession } from "../db/sessions";
import type { BotCommand } from "../index";

export const leaveCommand: BotCommand = {
  name: "leave",
  description: "Stop recording and leave the voice channel (without generating a song)",

  async execute(interaction: ChatInputCommandInteraction) {
    const session = await getActiveSession(interaction.guildId!);

    if (!session) {
      await interaction.reply({
        content: "❌ No active recording session in this server.",
        ephemeral: true,
      });
      return;
    }

    const recorder = stopRecording(interaction.guildId!);
    const transcript = recorder?.getTranscript() ?? "";

    await updateSession(session.id, {
      ended_at: new Date().toISOString(),
      transcript,
      status: "failed",
    });

    await interaction.reply("👋 Stopped recording and left the voice channel. Use `/join` to start a new session.");
  },
};
