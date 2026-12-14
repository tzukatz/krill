import type { Prompt } from './types';
import { TIERS, type TierId } from './tiers';

export function normalize(answer: string): string {
  return answer.trim().toLowerCase();
}

/** The tier an answer falls in, or null if it isn't an accepted answer. */
export function tierFor(answer: string, prompt: Prompt): TierId | null {
  return prompt.answers[normalize(answer)] ?? null;
}

/** Points for an answer: its tier's fixed value, or 0 if it's wrong. */
export function scoreAnswer(answer: string, prompt: Prompt): number {
  const tier = tierFor(answer, prompt);
  return tier ? TIERS[tier].points : 0;
}
