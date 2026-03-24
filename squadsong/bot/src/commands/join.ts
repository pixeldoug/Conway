import { ChatInputCommandInteraction, GuildMember, VoiceChannel } from "discord.js";
import { startRecording } from "../voice/recorder";
import { createSession, getActiveSession } from "../db/sessions";
import type { BotCommand } from "../index";

export const joinCommand: BotCommand = {
  name: "join",
  description: "SquadSong enters your voice channel and starts recording the session",

  async execute(interaction: ChatInputCommandInteraction) {
    const member = interaction.member as GuildMember;
    const voiceChannel = member.voice.channel as VoiceChannel | null;

    if (!voiceChannel) {
      await interaction.reply({
        content: "❌ You need to be in a voice channel first.",
        ephemeral: true,
      });
      return;
    }

    const existing = await getActiveSession(interaction.guildId!);
    if (existing) {
      await interaction.reply({
        content: "⚠️ A session is already being recorded in this server. Use `/leave` to stop it first.",
        ephemeral: true,
      });
      return;
    }

    await interaction.deferReply();

    await startRecording(voiceChannel);

    await createSession({
      guild_id: interaction.guildId!,
      channel_id: voiceChannel.id,
      started_by: interaction.user.id,
    });

    await interaction.editReply(
      `🎙️ **Recording started** in **${voiceChannel.name}**.\nPlay your game and when you're done, use \`/generate\` to turn this session into a song!`
    );
  },
};
