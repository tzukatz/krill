import type { TierId } from './tiers';

/** One prompt in a daily puzzle, e.g. "Name a country that borders Germany". */
export interface Prompt {
  id: string;
  text: string;
  /** Accepted answers (normalized: lowercase, trimmed) mapped to their predetermined tier. */
  answers: Record<string, TierId>;
}

/** A day's puzzle: 7 prompts. */
export interface DailyPuzzle {
  date: string; // YYYY-MM-DD
  prompts: Prompt[];
}
