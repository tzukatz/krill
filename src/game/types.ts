/** One prompt in a daily puzzle, e.g. "Name a country that borders Germany". */
export interface Prompt {
  id: string;
  text: string;
  /** Accepted answers, normalized (lowercase, trimmed). */
  validAnswers: string[];
}

/** A day's puzzle: 7 prompts. */
export interface DailyPuzzle {
  date: string; // YYYY-MM-DD
  prompts: Prompt[];
}

/** How many players gave each answer to a prompt. Drives rarity scoring. */
export type AnswerCounts = Record<string, number>;
