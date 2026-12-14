import type { TierId } from './tiers';

export interface SavedResult {
  answer: string | null;
  tier: TierId | null;
  points: number;
  missedWith?: string;
}

export interface SavedDive {
  date: string;
  number: number;
  results: SavedResult[];
  /** Index of a prompt that was shown but never finished (page closed mid-prompt). */
  openPrompt?: number;
  done: boolean;
}

interface Store {
  dives: Record<string, SavedDive>;
  muted?: boolean;
}

const KEY = 'fathom:v1';

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Store;
  } catch {
    /* ignore broken storage */
  }
  return { dives: {} };
}

function save(store: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* private mode etc. */
  }
}

export function getDive(date: string): SavedDive | undefined {
  return load().dives[date];
}

export function putDive(dive: SavedDive) {
  const s = load();
  s.dives[dive.date] = dive;
  save(s);
}

export function isMuted(): boolean {
  return !!load().muted;
}

export function setMuted(muted: boolean) {
  const s = load();
  s.muted = muted;
  save(s);
}

function prevDay(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d - 1));
  return t.toISOString().slice(0, 10);
}

export interface Stats {
  played: number;
  average: number;
  best: number;
  streak: number;
}

export function stats(today: string): Stats {
  const dives = Object.values(load().dives).filter((d) => d.done);
  const scores = dives.map((d) => d.results.reduce((s, r) => s + r.points, 0));
  const doneDates = new Set(dives.map((d) => d.date));
  let streak = 0;
  let day = doneDates.has(today) ? today : prevDay(today);
  while (doneDates.has(day)) {
    streak++;
    day = prevDay(day);
  }
  return {
    played: dives.length,
    average: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
    best: scores.length ? Math.max(...scores) : 0,
    streak,
  };
}
