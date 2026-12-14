import { describe, expect, it } from 'vitest';
import { matchGuess, normalize } from './matching';
import type { Answer } from './types';

const answers: Answer[] = [
  { name: 'Tel Aviv-Yafo', tier: 'shallows' },
  { name: 'Czech Republic', tier: 'twilight', aliases: ['Czechia'] },
  { name: 'Luxembourg', tier: 'abyss' },
  { name: 'Austria', tier: 'reef' },
  { name: 'New Zealand', tier: 'reef' },
];

const kindAndName = (g: string) => {
  const r = matchGuess(g, answers);
  return r.kind === 'none' ? 'none' : `${r.kind}:${r.answer.name}`;
};

describe('normalize', () => {
  it('ignores case, accents, punctuation and a leading "the"', () => {
    expect(normalize('  Tel-Aviv Yafo ')).toBe('tel aviv yafo');
    expect(normalize('Curaçao')).toBe('curacao');
    expect(normalize('The Netherlands')).toBe('netherlands');
  });
});

describe('matchGuess', () => {
  it('accepts official names and aliases exactly', () => {
    expect(kindAndName('tel aviv yafo')).toBe('exact:Tel Aviv-Yafo');
    expect(kindAndName('czechia')).toBe('exact:Czech Republic');
  });

  it('suggests a shortened name', () => {
    expect(kindAndName('tel aviv')).toBe('suggest:Tel Aviv-Yafo');
  });

  it('suggests corrections for typos', () => {
    expect(kindAndName('luxemborg')).toBe('suggest:Luxembourg');
    expect(kindAndName('austira')).toBe('suggest:Austria');
  });

  it('does not stretch too far', () => {
    expect(kindAndName('australia')).toBe('none');
    expect(kindAndName('new')).toBe('none');
    expect(kindAndName('spain')).toBe('none');
  });
});

describe('plurals', () => {
  const list: Answer[] = [
    { name: 'Otter', tier: 'reef' },
    { name: 'Butterfly', tier: 'reef' },
    { name: 'Peaches', tier: 'reef' },
    { name: 'Octopus', tier: 'reef' },
  ];
  it('treats singular and plural as the same answer', () => {
    expect(matchGuess('otters', list).kind).toBe('exact');
    expect(matchGuess('butterflies', list).kind).toBe('exact');
    expect(matchGuess('peach', list).kind).toBe('exact');
    expect(matchGuess('octopus', list).kind).toBe('exact');
  });
});
