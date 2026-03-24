import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  throw new Error("Missing OPENAI_API_KEY");
}

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface SessionHighlights {
  summary: string;
  highlights: string[];
  mood: "epic" | "chaotic" | "hype" | "tragic" | "funny";
  game?: string;
  mvp?: string;
}

export async function extractHighlights(transcript: string): Promise<SessionHighlights> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "system",
        content: `You are an AI that analyzes gaming session transcripts from Discord voice channels.
Extract the most exciting moments and create a structured summary.
Respond with valid JSON only, no markdown.`,
      },
      {
        role: "user",
        content: `Analyze this gaming session transcript and extract highlights:

${transcript}

Return JSON with:
- summary: 2-3 sentence summary of the session
- highlights: array of 3-6 key moments (short phrases, like "clutch 1v4", "epic comeback", "team wipe on B site")
- mood: one of "epic" | "chaotic" | "hype" | "tragic" | "funny"  
- game: detected game if mentioned (e.g. "CS2", "Valorant", "COD")
- mvp: player username who had the best plays, if identifiable`,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
  });

  const content = response.choices[0].message.content;
  if (!content) throw new Error("Empty response from GPT-4o");

  return JSON.parse(content) as SessionHighlights;
}
