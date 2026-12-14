import type { TierId } from './tiers';
import type { Answer, Prompt } from './types';

/**
 * Compact way to write a prompt. Each tier is a list of answers separated by
 * ";" (newlines are fine too). An answer's aliases follow its name, split by "|":
 * "Czech Republic|Czechia". Anything valid that isn't common goes in abyss.
 */
export interface PromptDef {
  id: string;
  text: string;
  /** [answer, fun fact]. Exactly one per prompt. */
  pearl: [string, string];
  shallows: string;
  redHerring?: string;
  reef?: string;
  twilight?: string;
  abyss?: string;
}

function parseList(list: string | undefined, tier: TierId): Answer[] {
  if (!list) return [];
  return list
    .split(/[;\n]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((entry) => {
      const [name, ...aliases] = entry.split('|').map((s) => s.trim());
      return aliases.length ? { name, tier, aliases } : { name, tier };
    });
}

export function buildPrompt(def: PromptDef): Prompt {
  const [pearlEntry, fact] = def.pearl;
  const pearl = parseList(pearlEntry, 'pearl')[0];
  return {
    id: def.id,
    text: def.text,
    answers: [
      { ...pearl, fact },
      ...parseList(def.shallows, 'shallows'),
      ...parseList(def.redHerring, 'redHerring'),
      ...parseList(def.reef, 'reef'),
      ...parseList(def.twilight, 'twilight'),
      ...parseList(def.abyss, 'abyss'),
    ],
  };
}
