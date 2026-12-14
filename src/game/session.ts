import { matchGuess } from './matching';
import { TIERS } from './tiers';
import type { Answer, DailyPuzzle } from './types';

export interface PromptState {
  locked?: Answer;
  wrongGuesses: string[];
  /** A fuzzy match waiting for the player to confirm. */
  pending?: Answer;
}

export type GuessResult =
  | { kind: 'correct'; answer: Answer; points: number }
  | { kind: 'confirm'; suggestion: Answer }
  | { kind: 'wrong' }
  | { kind: 'alreadyLocked' }
  | { kind: 'timeUp' };

/**
 * One player's run through a daily puzzle. Unlimited guesses per prompt;
 * the first correct answer locks it. One timer for the whole puzzle.
 */
export class GameSession {
  readonly states = new Map<string, PromptState>();
  readonly puzzle: DailyPuzzle;
  private readonly now: () => number;
  private readonly startedAt: number;

  constructor(puzzle: DailyPuzzle, now: () => number = Date.now) {
    this.puzzle = puzzle;
    this.now = now;
    this.startedAt = now();
    for (const p of puzzle.prompts) this.states.set(p.id, { wrongGuesses: [] });
  }

  secondsLeft(): number {
    const elapsed = (this.now() - this.startedAt) / 1000;
    return Math.max(0, this.puzzle.timeLimitSeconds - elapsed);
  }

  isOver(): boolean {
    return this.secondsLeft() === 0 || [...this.states.values()].every((s) => s.locked);
  }

  guess(promptId: string, text: string): GuessResult {
    const state = this.state(promptId);
    if (this.secondsLeft() === 0) return { kind: 'timeUp' };
    if (state.locked) return { kind: 'alreadyLocked' };
    state.pending = undefined;

    const prompt = this.puzzle.prompts.find((p) => p.id === promptId)!;
    const match = matchGuess(text, prompt.answers);
    if (match.kind === 'exact') return this.lock(state, match.answer);
    if (match.kind === 'suggest') {
      state.pending = match.answer;
      return { kind: 'confirm', suggestion: match.answer };
    }
    state.wrongGuesses.push(text);
    return { kind: 'wrong' };
  }

  /** Player's answer to "Did you mean X?". Saying no doesn't count against them. */
  confirm(promptId: string, accepted: boolean): GuessResult {
    const state = this.state(promptId);
    if (this.secondsLeft() === 0) return { kind: 'timeUp' };
    const pending = state.pending;
    state.pending = undefined;
    if (!pending || state.locked) return { kind: 'alreadyLocked' };
    return accepted ? this.lock(state, pending) : { kind: 'wrong' };
  }

  totalScore(): number {
    let total = 0;
    for (const s of this.states.values()) if (s.locked) total += TIERS[s.locked.tier].points;
    return total;
  }

  private lock(state: PromptState, answer: Answer): GuessResult {
    state.locked = answer;
    return { kind: 'correct', answer, points: TIERS[answer.tier].points };
  }

  private state(promptId: string): PromptState {
    const s = this.states.get(promptId);
    if (!s) throw new Error(`Unknown prompt: ${promptId}`);
    return s;
  }
}
