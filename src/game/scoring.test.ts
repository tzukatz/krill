import { describe, expect, it } from 'vitest';
import { scoreAnswer } from './scoring';

const valid = ['france', 'poland', 'austria'];

describe('scoreAnswer', () => {
  it('gives 0 for invalid answers', () => {
    expect(scoreAnswer('spain', valid, {})).toBe(0);
  });

  it('scores rarer answers higher', () => {
    const counts = { france: 80, poland: 15, austria: 5 };
    expect(scoreAnswer('Austria', valid, counts)).toBeGreaterThan(
      scoreAnswer('france', valid, counts),
    );
  });
});
