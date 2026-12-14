import { matchGuess } from './matching';
import { TIERS } from './tiers';
import type { Answer, DailyPuzzle } from './types';

export interface PromptResult {
  /** Null if time ran out before a correct answer. */
  answer: Answer | null;
  points: number;
  /** What was in the box when time ran out, if nothing landed. */
  missedWith?: string;
}

export type GuessResult =
  | { kind: 'correct'; answer: Answer; points: number }
  | { kind: 'confirm'; suggestion: Answer }
  | { kind: 'wrong' }
  | { kind: 'timeUp' }
  | { kind: 'finished' };

/**
 * One player's run through a daily puzzle. Prompts are played one at a time,
 * each with its own timer. Wrong guesses are free; the first correct answer
 * locks the prompt. Call startPrompt() when the next prompt is shown.
 */
export class GameSession {
  readonly puzzle: DailyPuzzle;
  readonly results: PromptResult[] = [];
  /** A fuzzy match waiting for "Did you mean X?". */
  pending: Answer | null = null;
  private readonly now: () => number;
  private promptStartedAt: number | null = null;

  constructor(puzzle: DailyPuzzle, now: () => number = Date.now) {
    this.puzzle = puzzle;
    this.now = now;
  }

  /** Index of the prompt being played, or of the next one if between prompts. */
  get index(): number {
    return this.results.length;
  }

  get isFinished(): boolean {
    return this.index >= this.puzzle.prompts.length;
  }

  get totalScore(): number {
    return this.results.reduce((s, r) => s + r.points, 0);
  }

  /** Starts the clock on the current prompt. */
  startPrompt(): void {
    if (this.isFinished) return;
    this.promptStartedAt = this.now();
    this.pending = null;
  }

  secondsLeft(): number {
    if (this.promptStartedAt === null) return this.puzzle.secondsPerPrompt;
    const elapsed = (this.now() - this.promptStartedAt) / 1000;
    return Math.max(0, this.puzzle.secondsPerPrompt - elapsed);
  }

  /** Ends the prompt with 0 points if its time is up. Returns true if it did. */
  checkTimeout(): boolean {
    if (this.promptStartedAt === null || this.secondsLeft() > 0) return false;
    this.finishPrompt(null);
    return true;
  }

  /**
   * Time ran out: whatever is still in the box gets one last look, and a
   * close-enough match is accepted without asking. Otherwise 0 points.
   */
  expire(boxText: string): GuessResult {
    if (this.isFinished) return { kind: 'finished' };
    const match = boxText.trim() ? matchGuess(boxText, this.puzzle.prompts[this.index].answers) : { kind: 'none' as const };
    if (match.kind !== 'none') return this.finishPrompt(match.answer);
    this.finishPrompt(null, boxText.trim() || undefined);
    return { kind: 'timeUp' };
  }

  guess(text: string): GuessResult {
    if (this.isFinished) return { kind: 'finished' };
    if (this.promptStartedAt === null) this.startPrompt();
    if (this.checkTimeout()) return { kind: 'timeUp' };

    // Submitting the same suggestion again confirms it.
    if (this.pending && matchGuess(text, [this.pending]).kind !== 'none') {
      return this.finishPrompt(this.pending);
    }
    this.pending = null;

    const match = matchGuess(text, this.puzzle.prompts[this.index].answers);
    if (match.kind === 'exact') return this.finishPrompt(match.answer);
    if (match.kind === 'suggest') {
      this.pending = match.answer;
      return { kind: 'confirm', suggestion: match.answer };
    }
    return { kind: 'wrong' };
  }

  private finishPrompt(answer: Answer | null, missedWith?: string): GuessResult {
    const points = answer ? TIERS[answer.tier].points : 0;
    this.results.push(missedWith ? { answer, points, missedWith } : { answer, points });
    this.promptStartedAt = null;
    this.pending = null;
    return answer ? { kind: 'correct', answer, points } : { kind: 'timeUp' };
  }
}
