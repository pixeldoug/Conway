import { createClient, LiveTranscriptionEvents } from "@deepgram/sdk";
import { Readable } from "stream";

if (!process.env.DEEPGRAM_API_KEY) {
  throw new Error("Missing DEEPGRAM_API_KEY");
}

const deepgram = createClient(process.env.DEEPGRAM_API_KEY);

export class TranscriptionStream {
  private liveClient: ReturnType<typeof deepgram.listen.live> | null = null;
  private userId: string;

  constructor(
    userId: string,
    audioStream: Readable,
    onTranscript: (text: string) => void
  ) {
    this.userId = userId;
    this.init(audioStream, onTranscript);
  }

  private async init(audioStream: Readable, onTranscript: (text: string) => void) {
    this.liveClient = deepgram.listen.live({
      model: "nova-2",
      language: "pt-BR",
      encoding: "opus",
      sample_rate: 48000,
      channels: 2,
      punctuate: true,
      smart_format: true,
    });

    this.liveClient.on(LiveTranscriptionEvents.Open, () => {
      audioStream.on("data", (chunk: Buffer) => {
        this.liveClient?.send(chunk.buffer as ArrayBuffer);
      });
    });

    this.liveClient.on(LiveTranscriptionEvents.Transcript, (data) => {
      const sentence = data.channel?.alternatives?.[0]?.transcript;
      if (sentence && sentence.trim()) {
        onTranscript(sentence);
      }
    });

    this.liveClient.on(LiveTranscriptionEvents.Error, (err) => {
      console.error(`[Deepgram][${this.userId}]`, err);
    });
  }

  destroy() {
    this.liveClient?.finish();
    this.liveClient = null;
  }
}
