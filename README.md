# krill

A daily word/trivia game: 7 prompts a day, and less common valid answers score more points.

## Develop

```bash
npm install
npm run dev     # local dev server
npm test        # run tests
npm run build   # type-check and build to dist/
```

## Layout

- `src/main.ts`: entry point / UI
- `src/game/types.ts`: puzzle, prompt and answer-count types
- `src/game/scoring.ts`: rarity scoring (placeholder formula)
- `data/sample-puzzle.json`: example puzzle format
