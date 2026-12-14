import type { Answer } from './types';

/** Lowercase, strip accents and punctuation, collapse spaces, drop a leading "the". */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^the /, '');
}

/** Edit distance counting insertions, deletions, substitutions and swaps of adjacent letters. */
export function editDistance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

/** How many typos to tolerate for a word of this length. Short words get none. */
function allowedTypos(length: number): number {
  if (length < 4) return 0;
  if (length < 8) return 1;
  return 2;
}

/**
 * "tel aviv" -> "tel aviv yafo": the guess is the first whole words of the name
 * and covers at least half of it. Stops "new" from suggesting "New Zealand".
 */
function isWordPrefix(guess: string, name: string): boolean {
  return name.startsWith(guess + ' ') && guess.length >= 5 && guess.length * 2 >= name.length;
}

/** Crude singular form of each word, so "geese"-style irregulars aside, "otters" matches "otter". */
export function singular(text: string): string {
  return text
    .split(' ')
    .map((w) => {
      if (w.length <= 3) return w;
      if (w.endsWith('ies') && w.length > 4) return w.slice(0, -3) + 'y';
      if (/(ches|shes|sses|xes|zes|oes)$/.test(w)) return w.slice(0, -2);
      if (w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us') && !w.endsWith('is')) return w.slice(0, -1);
      return w;
    })
    .join(' ');
}

export type MatchResult =
  | { kind: 'exact'; answer: Answer }
  | { kind: 'suggest'; answer: Answer }
  | { kind: 'none' };

export function matchGuess(guess: string, answers: Answer[]): MatchResult {
  const g = normalize(guess);
  if (!g) return { kind: 'none' };

  const names = (a: Answer) => [a.name, ...(a.aliases ?? [])].map(normalize);

  for (const a of answers) {
    if (names(a).includes(g)) return { kind: 'exact', answer: a };
  }
  // Plural/singular differences count as exact ("otters" = "Otter").
  const gs = singular(g);
  for (const a of answers) {
    if (names(a).some((n) => singular(n) === gs)) return { kind: 'exact', answer: a };
  }

  // Closest fuzzy candidate per answer; only suggest if it's a clear winner.
  const scored: { answer: Answer; score: number }[] = [];
  for (const a of answers) {
    let best = Infinity;
    for (const n of names(a)) {
      if (isWordPrefix(g, n)) best = Math.min(best, 0.5);
      const dist = editDistance(g, n);
      if (dist <= allowedTypos(Math.min(g.length, n.length))) best = Math.min(best, dist);
    }
    if (best < Infinity) scored.push({ answer: a, score: best });
  }
  scored.sort((x, y) => x.score - y.score);
  if (scored.length === 0) return { kind: 'none' };
  if (scored.length > 1 && scored[1].score === scored[0].score) return { kind: 'none' };
  return { kind: 'suggest', answer: scored[0].answer };
}
