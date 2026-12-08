import type { AnswerCounts } from './types';

export const MAX_POINTS = 100;

export function normalize(answer: string): string {
  return answer.trim().toLowerCase();
}

/**
 * Rarer answers score higher. Placeholder formula: the share of players
 * who did NOT give this answer, scaled to MAX_POINTS. Invalid answers score 0.
 */
export function scoreAnswer(
  answer: string,
  validAnswers: string[],
  counts: AnswerCounts,
): number {
  const a = normalize(answer);
  if (!validAnswers.includes(a)) return 0;
  const total = Object.values(counts).reduce((s, n) => s + n, 0);
  if (total === 0) return MAX_POINTS;
  const share = (counts[a] ?? 0) / total;
  return Math.round((1 - share) * MAX_POINTS);
}
