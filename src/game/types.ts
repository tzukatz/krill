import type { TierId } from './tiers';

export interface Answer {
  /** Official display name, e.g. "Tel Aviv-Yafo". */
  name: string;
  tier: TierId;
  /** Other names for the same thing, accepted without confirmation, e.g. ["tel aviv", "jaffa"]. */
  aliases?: string[];
  /** A short fun fact, shown for the pearl. */
  fact?: string;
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
  /** Puzzle number, counting up from launch day. */
  number?: number;
  /** Time limit for each prompt. */
  secondsPerPrompt: number;
  prompts: Prompt[];
}
