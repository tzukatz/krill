import type { TierId } from './tiers';

export interface Answer {
  /** Official display name, e.g. "Tel Aviv-Yafo". */
  name: string;
  tier: TierId;
  /** Other names for the same thing, accepted without confirmation, e.g. ["tel aviv", "jaffa"]. */
  aliases?: string[];
}

/** One prompt in a daily puzzle, e.g. "Name a country that borders Germany". */
export interface Prompt {
  id: string;
  text: string;
  answers: Answer[];
}

/** A day's puzzle: 7 prompts. */
export interface DailyPuzzle {
  date: string; // YYYY-MM-DD
  /** Time limit for the whole puzzle. */
  timeLimitSeconds: number;
  prompts: Prompt[];
}
