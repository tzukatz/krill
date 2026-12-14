/** Answer tiers, from most common to most special. Points are fixed per tier. */
export const TIERS = {
  /** The obvious answer most people give. */
  shallows: { name: 'Shallows', points: 10 },
  /** Correct, but trying to trick the system, or only technically correct. */
  redHerring: { name: 'Red Herring', points: 15 },
  /** A solid, fairly common answer. */
  reef: { name: 'Reef', points: 30 },
  /** Uncommon. */
  twilight: { name: 'Twilight', points: 60 },
  /** A deep cut. */
  abyss: { name: 'Abyss', points: 85 },
  /** A deep cut with something extra special about it. */
  pearl: { name: 'Pearl', points: 100 },
} as const;

export type TierId = keyof typeof TIERS;
