import "dotenv/config";
import { Client, GatewayIntentBits, Collection } from "discord.js";
import { joinCommand } from "./commands/join";
import { leaveCommand } from "./commands/leave";
import { generateCommand } from "./commands/generate";
import { registerCommands } from "./commands/register";

export interface BotCommand {
  name: string;
  description: string;
  execute: (interaction: import("discord.js").ChatInputCommandInteraction) => Promise<void>;
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const commands = new Collection<string, BotCommand>();
commands.set(joinCommand.name, joinCommand);
commands.set(leaveCommand.name, leaveCommand);
commands.set(generateCommand.name, generateCommand);

client.once("ready", async (c) => {
  console.log(`✅ SquadSong bot online as ${c.user.tag}`);
  await registerCommands(c.user.id);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (err) {
    console.error(`Error executing /${interaction.commandName}:`, err);
    const msg = { content: "❌ Something went wrong. Try again.", ephemeral: true };
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(msg);
    } else {
      await interaction.reply(msg);
    }
  }
});

client.login(process.env.DISCORD_BOT_TOKEN);
