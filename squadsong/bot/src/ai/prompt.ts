import { SessionHighlights } from "./highlights";

const moodStyles: Record<SessionHighlights["mood"], string> = {
  epic: "epic orchestral, cinematic, heroic, powerful drums, triumphant brass",
  chaotic: "chaotic punk rock, fast tempo, electric guitar, energetic, wild",
  hype: "hype trap, 808 bass, high energy, rap beat, stadium anthem",
  tragic: "melancholic, emotional, piano, slow tempo, bittersweet",
  funny: "quirky, comedic, upbeat, silly, fun pop",
};

export interface SunoPrompt {
  prompt: string;
  tags: string;
  title: string;
}

export function buildSunoPrompt(highlights: SessionHighlights): SunoPrompt {
  const style = moodStyles[highlights.mood];
  const game = highlights.game ?? "gaming";
  const mvpLine = highlights.mvp ? `${highlights.mvp} carrying the squad` : "the whole squad going off";
  const highlightLines = highlights.highlights.slice(0, 4).join(", ");

  const title = `${game} Session Anthem${highlights.mvp ? ` ft. ${highlights.mvp}` : ""}`;

  const prompt = `A ${highlights.mood} song about a ${game} gaming session. 
${highlights.summary}
Key moments: ${highlightLines}.
${mvpLine}.
Gaming anthem, squad energy, voice chat chaos, victory.`;

  return {
    prompt,
    tags: `${style}, gaming music, squad anthem`,
    title,
  };
}
