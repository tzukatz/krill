import { describe, expect, it } from 'vitest';
import { GameSession } from './session';
import type { DailyPuzzle } from './types';

const puzzle: DailyPuzzle = {
  date: '2026-12-14',
  secondsPerPrompt: 25,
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
  it('allows unlimited wrong guesses; the first correct one locks and moves on', () => {
    const { session } = setup();
    session.startPrompt();
    expect(session.guess('spain').kind).toBe('wrong');
    expect(session.guess('italy').kind).toBe('wrong');
    expect(session.guess('france')).toMatchObject({ kind: 'correct', points: 10 });
    expect(session.index).toBe(1);
    expect(session.totalScore).toBe(10);
  });

  it('asks to confirm fuzzy matches by submitting again, or lets you edit', () => {
    const { session } = setup();
    session.startPrompt();
    expect(session.guess('luxemborg')).toMatchObject({ kind: 'confirm' });
    expect(session.guess('france').kind).toBe('correct'); // edited instead
    session.startPrompt();
    expect(session.guess('tel aviv').kind).toBe('confirm');
    expect(session.guess('tel aviv')).toMatchObject({ kind: 'correct', points: 30 });
    expect(session.isFinished).toBe(true);
  });

  it('gives 0 when a prompt runs out of time, with a fresh clock for the next', () => {
    const { session, advance } = setup();
    session.startPrompt();
    advance(26);
    expect(session.guess('france').kind).toBe('timeUp');
    expect(session.results[0]).toEqual({ answer: null, points: 0 });
    session.startPrompt();
    advance(20);
    expect(session.guess('tel aviv yafo').kind).toBe('correct');
  });
});

describe('GameSession.expire', () => {
  it('accepts a close match left in the box when time runs out', () => {
    const { session } = setup();
    session.startPrompt();
    expect(session.expire('luxemborg')).toMatchObject({ kind: 'correct', points: 85 });
  });

  it('records the leftover text when nothing lands', () => {
    const { session } = setup();
    session.startPrompt();
    expect(session.expire('narnia').kind).toBe('timeUp');
    expect(session.results[0]).toEqual({ answer: null, points: 0, missedWith: 'narnia' });
  });
});
