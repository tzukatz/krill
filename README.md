# krill

A daily word/trivia game: 7 prompts a day. Every accepted answer has a predetermined tier, and rarer tiers score more.

| Tier | Points | Meaning |
|---|---|---|
| Shallows | 10 | The obvious answer |
| Red Herring | 15 | Correct, but gaming the system or only technically right |
| Reef | 30 | Solid, fairly common |
| Twilight | 60 | Uncommon |
| Abyss | 85 | A deep cut |
| Pearl | 100 | A deep cut with something extra special |

## Develop

```bash
npm install
npm run dev     # local dev server
npm test        # run tests
npm run build   # type-check and build to dist/
```

## Layout

- `src/main.ts`: entry point / UI
- `src/game/tiers.ts`: tier names and point values
- `src/game/types.ts`: puzzle and prompt types
- `src/game/scoring.ts`: looks up an answer's tier and points
- `data/sample-puzzle.json`: example puzzle format
