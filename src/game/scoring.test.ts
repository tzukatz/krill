import { describe, expect, it } from 'vitest';
import { scoreAnswer, tierFor } from './scoring';
import type { Prompt } from './types';

const prompt: Prompt = {
  id: 'p1',
  text: 'Name a country that borders Germany',
  answers: { france: 'shallows', 'east germany': 'redHerring', luxembourg: 'abyss' },
};

describe('scoring', () => {
  it('gives 0 for answers not on the list', () => {
    expect(scoreAnswer('spain', prompt)).toBe(0);
    expect(tierFor('spain', prompt)).toBeNull();
  });

  it('uses the predetermined tier points', () => {
    expect(scoreAnswer('France', prompt)).toBe(10);
    expect(scoreAnswer('  east germany ', prompt)).toBe(15);
    expect(scoreAnswer('Luxembourg', prompt)).toBe(85);
  });
});
