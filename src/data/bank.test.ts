import { describe, expect, it } from 'vitest';
import { matchGuess, normalize, singular } from '../game/matching';
import { puzzleFor } from '../game/daily';
import { PROMPTS } from './index';

describe('prompt bank', () => {
  it('has unique ids and enough prompts for several days', () => {
    const ids = PROMPTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(PROMPTS.length).toBeGreaterThanOrEqual(21);
  });

  for (const p of PROMPTS) {
    describe(p.id, () => {
      it('has exactly one pearl with a fact, and some shallows', () => {
        const pearls = p.answers.filter((a) => a.tier === 'pearl');
        expect(pearls).toHaveLength(1);
        expect(pearls[0].fact).toBeTruthy();
        expect(p.answers.some((a) => a.tier === 'shallows')).toBe(true);
      });

      it('never uses the same name or alias for two answers', () => {
        const seen = new Map<string, string>();
        const clashes: string[] = [];
        for (const a of p.answers) {
          for (const n of new Set([a.name, ...(a.aliases ?? [])].map((x) => singular(normalize(x))))) {
            if (!n) clashes.push(`empty name in ${a.name}`);
            if (seen.has(n) && seen.get(n) !== a.name) clashes.push(`${n}: ${seen.get(n)} / ${a.name}`);
            seen.set(n, a.name);
          }
        }
        expect(clashes).toEqual([]);
      });

      it('matches every answer by its own name', () => {
        const misses = p.answers.filter((a) => {
          const r = matchGuess(a.name, p.answers);
          return r.kind !== 'exact' || r.answer !== a;
        });
        expect(misses.map((a) => a.name)).toEqual([]);
      });
    });
  }
});

describe('puzzleFor', () => {
  it('is stable for a date and has 7 distinct prompts', () => {
    const a = puzzleFor('2026-12-20', PROMPTS);
    const b = puzzleFor('2026-12-20', PROMPTS);
    expect(a.prompts.map((p) => p.id)).toEqual(b.prompts.map((p) => p.id));
    expect(new Set(a.prompts.map((p) => p.id)).size).toBe(7);
  });

  it('does not repeat prompts across the days of a cycle', () => {
    const seen = new Set<string>();
    for (let d = 1; d <= 4; d++) {
      for (const p of puzzleFor(`2026-12-0${d}`, PROMPTS).prompts) {
        expect(seen.has(p.id)).toBe(false);
        seen.add(p.id);
      }
    }
  });
});
