import type { DailyPuzzle, Prompt } from './types';

export const PROMPTS_PER_DAY = 7;
export const SECONDS_PER_PROMPT = 25;
/** Dive #1. */
export const LAUNCH_DATE = '2026-12-01';

/** Local calendar date as YYYY-MM-DD. */
export function localDateKey(d: Date = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function daysBetween(a: string, b: string): number {
  const [ay, am, ad] = a.split('-').map(Number);
  const [by, bm, bd] = b.split('-').map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86_400_000);
}

export function dayNumber(date: string): number {
  return daysBetween(LAUNCH_DATE, date) + 1;
}

/** Small deterministic PRNG so every player gets the same puzzle for a date. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: T[], seed: number): T[] {
  const rand = mulberry32(seed);
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * The bank is shuffled once per "cycle" and dealt out 7 prompts a day, so no
 * prompt repeats within a cycle. A new shuffle starts when the bank runs out.
 */
export function puzzleFor(date: string, bank: Prompt[]): DailyPuzzle {
  const n = Math.max(1, dayNumber(date));
  const perCycle = Math.max(1, Math.floor(bank.length / PROMPTS_PER_DAY));
  const cycle = Math.floor((n - 1) / perCycle);
  const slot = (n - 1) % perCycle;
  const deck = shuffled(bank, 0x5eed + cycle * 7919);
  return {
    date,
    number: n,
    secondsPerPrompt: SECONDS_PER_PROMPT,
    prompts: deck.slice(slot * PROMPTS_PER_DAY, (slot + 1) * PROMPTS_PER_DAY),
  };
}

/** A random practice set that doesn't touch the daily record. */
export function practicePuzzle(bank: Prompt[], seed = Date.now()): DailyPuzzle {
  return {
    date: 'practice',
    secondsPerPrompt: SECONDS_PER_PROMPT,
    prompts: shuffled(bank, seed).slice(0, PROMPTS_PER_DAY),
  };
}
