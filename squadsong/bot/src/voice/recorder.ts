import {
  VoiceConnection,
  EndBehaviorType,
  getVoiceConnection,
  joinVoiceChannel,
  VoiceConnectionStatus,
  entersState,
} from "@discordjs/voice";
import { VoiceChannel } from "discord.js";
import { OpusEncoder } from "@discordjs/opus";
import { TranscriptionStream } from "./transcriber";

const activeRecorders = new Map<string, SessionRecorder>();

export interface RecordingChunk {
  userId: string;
  text: string;
  timestamp: number;
}

export class SessionRecorder {
  private connection: VoiceConnection;
  private chunks: RecordingChunk[] = [];
  private transcribers = new Map<string, TranscriptionStream>();

  constructor(connection: VoiceConnection) {
    this.connection = connection;
    this.setupReceiverListeners();
  }

  private setupReceiverListeners() {
    const receiver = this.connection.receiver;

    receiver.speaking.on("start", (userId) => {
      if (this.transcribers.has(userId)) return;

      const audioStream = receiver.subscribe(userId, {
        end: { behavior: EndBehaviorType.AfterSilence, duration: 1000 },
      });

      const transcriber = new TranscriptionStream(userId, audioStream, (text) => {
        this.chunks.push({ userId, text, timestamp: Date.now() });
        console.log(`[${userId}]: ${text}`);
      });

      this.transcribers.set(userId, transcriber);

      audioStream.on("close", () => {
        this.transcribers.delete(userId);
      });
    });
  }

  getTranscript(): string {
    return this.chunks
      .sort((a, b) => a.timestamp - b.timestamp)
      .map((c) => `[${c.userId}]: ${c.text}`)
      .join("\n");
  }

  stop() {
    for (const transcriber of this.transcribers.values()) {
      transcriber.destroy();
    }
    this.transcribers.clear();
  }
}

export async function startRecording(channel: VoiceChannel): Promise<SessionRecorder> {
  const existing = getVoiceConnection(channel.guild.id);
  if (existing) existing.destroy();

  const connection = joinVoiceChannel({
    channelId: channel.id,
    guildId: channel.guild.id,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    adapterCreator: channel.guild.voiceAdapterCreator as any,
    selfDeaf: false,
    selfMute: true,
  });

  await entersState(connection, VoiceConnectionStatus.Ready, 30_000);

  const recorder = new SessionRecorder(connection);
  activeRecorders.set(channel.guild.id, recorder);
  return recorder;
}

export function stopRecording(guildId: string): SessionRecorder | undefined {
  const recorder = activeRecorders.get(guildId);
  if (!recorder) return undefined;

  recorder.stop();
  activeRecorders.delete(guildId);

  const connection = getVoiceConnection(guildId);
  connection?.destroy();

  return recorder;
}

export function getRecorder(guildId: string): SessionRecorder | undefined {
  return activeRecorders.get(guildId);
}
