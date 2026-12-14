import { describe, expect, it } from 'vitest';
import { GameSession } from './session';
import type { DailyPuzzle } from './types';

const puzzle: DailyPuzzle = {
  date: '2026-12-14',
  timeLimitSeconds: 60,
  prompts: [
    { id: 'p1', text: 'A country bordering Germany', answers: [
      { name: 'France', tier: 'shallows' },
      { name: 'Luxembourg', tier: 'abyss' },
    ] },
    { id: 'p2', text: 'A city in Israel', answers: [{ name: 'Tel Aviv-Yafo', tier: 'reef' }] },
  ],
};

function setup() {
  let t = 0;
  const session = new GameSession(puzzle, () => t);
  return { session, advance: (s: number) => (t += s * 1000) };
}

describe('GameSession', () => {
  it('allows unlimited wrong guesses, then locks the first correct one', () => {
    const { session } = setup();
    expect(session.guess('p1', 'spain').kind).toBe('wrong');
    expect(session.guess('p1', 'italy').kind).toBe('wrong');
    expect(session.guess('p1', 'france')).toMatchObject({ kind: 'correct', points: 10 });
    expect(session.guess('p1', 'luxembourg').kind).toBe('alreadyLocked');
    expect(session.totalScore()).toBe(10);
  });

  it('asks to confirm fuzzy matches; declining leaves the prompt open', () => {
    const { session } = setup();
    expect(session.guess('p2', 'tel aviv')).toMatchObject({ kind: 'confirm' });
    expect(session.confirm('p2', false).kind).toBe('wrong');
    expect(session.guess('p2', 'tel aviv').kind).toBe('confirm');
    expect(session.confirm('p2', true)).toMatchObject({ kind: 'correct', points: 30 });
  });

  it('stops accepting guesses when time runs out', () => {
    const { session, advance } = setup();
    advance(61);
    expect(session.guess('p1', 'france').kind).toBe('timeUp');
    expect(session.isOver()).toBe(true);
  });
});
