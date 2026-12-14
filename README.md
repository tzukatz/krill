# Fathom

A daily rarity game. Seven category prompts a day ("Name a type of tree"), 25 seconds each. Name anything that fits: wrong guesses are free, and the first accepted answer locks in. Every answer has a fixed rarity tier, and rarer answers sink your diver deeper. 1 point = 1 fathom, and 700 is the sea floor.

| Tier | Points | Meaning |
|---|---|---|
| Shallows | 10 | The obvious answer |
| Red Herring | 15 | The "clever" pick everyone reaches for, or a technically-correct dodge |
| Reef | 30 | Solid, fairly common |
| Twilight | 60 | Uncommon |
| Abyss | 85 | A deep cut (any valid answer outside the common lists) |
| Pearl | 100 | Exactly one per prompt, with a fun fact |

## Play

- `npm install && npm run dev`, then open the printed URL.
- Or `npm run build` and open `dist/fathom.html` straight from disk: it's one self-contained file.
- `?practice` in the URL starts a random practice dive that isn't saved.

## How it works

- **Daily puzzle:** `src/game/daily.ts` deals 7 prompts per day from the bank with a seeded shuffle, so everyone gets the same set on the same local date and nothing repeats until the bank runs out (28 prompts = 4 days, then it reshuffles).
- **Matching:** `src/game/matching.ts` ignores case, accents, punctuation, a leading "the" and plurals. Close typos and long-name prefixes get a "did you mean" that you accept by pressing Enter again; typing cancels it. Short words get no typo help.
- **Timer:** when the 25 s run out, whatever is still in the box gets one last check, and a close match is accepted without asking.
- **No backend:** results, streaks and stats live in localStorage. Closing the page mid-prompt counts that prompt as a miss. The "deeper than X%" figure is an estimate from a fixed curve, since there is no server to count real players.

## Adding prompts

Prompts live in `src/data/prompts-*.ts`. Each tier is a `;`-separated list, and aliases follow a name with `|`:

```ts
{
  id: 'tree',
  text: 'Name a type of tree',
  pearl: ['Wollemi pine', 'Known only from fossils until 1994...'],
  shallows: 'Oak; Pine; Maple; Palm|palm tree',
  redHerring: 'Christmas tree; Banana|banana tree',
  reef: 'Birch; Willow|weeping willow; ...',
  twilight: '...',
  abyss: '...',
}
```

`npm test` checks every prompt: one pearl with a fact, no name or alias used twice, every answer reachable by its own name.

## Layout

- `src/main.ts`: UI (home, prompt, reveal, end screen)
- `src/style.css`: look and feel
- `src/ui/audio.ts`: small WebAudio sound effects, no audio files
- `src/game/`: tiers, matching, session (timer and guesses), daily rotation, storage
- `src/data/`: the prompt bank
- `docs/reference-game-notes.md`: mechanics notes from studying the reference game
- `scripts/single-file.mjs`: inlines the build into `dist/fathom.html`
