/** Answer tiers, from most common to most special. Points are fixed per tier. */
export const TIERS = {
  /** The obvious answer most people give. */
  shallows: {
    name: 'Shallows',
    points: 10,
    color: '#f2c86b',
    emoji: '🏖️',
    line: "Everyone's splashing around up here.",
  },
  /** The "obscure" pick everyone thinks of, or a technically-correct dodge. */
  redHerring: {
    name: 'Red Herring',
    points: 15,
    color: '#ff6b5e',
    emoji: '🎣',
    line: 'Felt sneaky. Half the boat had the same idea.',
  },
  /** A solid, fairly common answer. */
  reef: { name: 'Reef', points: 30, color: '#3fd6c4', emoji: '🐠', line: 'Good honest answer. Plenty of company.' },
  /** Uncommon. */
  twilight: { name: 'Twilight', points: 60, color: '#9d7cff', emoji: '🪼', line: 'Not many divers make it this far.' },
  /** A deep cut. */
  abyss: { name: 'Abyss', points: 85, color: '#5b8cff', emoji: '🐙', line: 'Hardly anyone comes down here.' },
  /** One per prompt: a deep cut with something extra special about it. */
  pearl: { name: 'Pearl', points: 100, color: '#fff4dc', emoji: '🦪', line: 'You found the pearl.' },
} as const;

export type TierId = keyof typeof TIERS;

export const TIER_ORDER: TierId[] = ['shallows', 'redHerring', 'reef', 'twilight', 'abyss', 'pearl'];

/** End-of-dive rank bands by total score (max 700). */
export const RANKS = [
  { min: 0, name: 'Snorkeler', line: 'Still got your head above water.' },
  { min: 151, name: 'Reef Diver', line: 'Cruising with the crowd.' },
  { min: 251, name: 'Twilight Diver', line: 'The light is getting thin. Nice.' },
  { min: 351, name: 'Abyss Diver', line: 'Pitch black down here. Seriously deep.' },
  { min: 450, name: 'Pearl Hunter', line: 'Trench-floor territory. Ridiculous.' },
] as const;

export function rankFor(score: number) {
  let r: (typeof RANKS)[number] = RANKS[0];
  for (const x of RANKS) if (score >= x.min) r = x;
  return r;
}
