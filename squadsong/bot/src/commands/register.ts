import { REST, Routes, SlashCommandBuilder } from "discord.js";

const commands = [
  new SlashCommandBuilder()
    .setName("join")
    .setDescription("SquadSong enters your voice channel and starts recording the session"),
  new SlashCommandBuilder()
    .setName("generate")
    .setDescription("Stop the session and generate your squad's song 🎵"),
  new SlashCommandBuilder()
    .setName("leave")
    .setDescription("Stop recording and leave the voice channel (without generating a song)"),
].map((c) => c.toJSON());

export async function registerCommands(clientId: string) {
  if (!process.env.DISCORD_BOT_TOKEN) throw new Error("Missing DISCORD_BOT_TOKEN");

  const rest = new REST().setToken(process.env.DISCORD_BOT_TOKEN);

  console.log("Registering slash commands...");
  await rest.put(Routes.applicationCommands(clientId), { body: commands });
  console.log("✅ Slash commands registered");
}
