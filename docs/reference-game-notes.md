# Notes from studying the reference game (krillion.io), Dec 2026

Mechanics only. Our game uses its own name, art, text and puzzles.

## Core loop
- One daily puzzle, same for everyone, numbered. One attempt per day.
- 7 prompts, shown one at a time. Each has its own 25-second timer.
- Prompts are open-ended categories ("name a job where you wear gloves").
- Wrong/unknown guesses cost nothing: "not found, try again" and the clock keeps running.
- First accepted answer locks the prompt and shows a result card (answer, tier, points). Then a button moves to the next prompt.
- Time running out = 0 points for that prompt.

## Autocorrect
- Close-but-not-exact guesses show "X corrects to Y". Submitting again confirms; editing the text cancels.
- Aliases are matched too (different names for the same thing).
- Theirs is very generous and produces odd matches ("paris" -> "Garbage collector", "canoe" -> a small French town). Ours is deliberately stricter.

## Scoring
- Fixed tiers per answer, decided ahead of time (their FAQ: word-frequency data for some prompts, LLM help plus manual review for others).
- The top tier isn't purely the rarest answer. It's a rare answer that's also satisfying to land on, so some players actually find it.
- The "too clever" tier is the go-to "obscure" pick that everyone thinks of.
- Max score is 700 (7 x 100). Score is shown as a depth (1 point = 10 m), so the whole theme is diving deeper.
- Total score maps to a rank label in bands (roughly 0-150, 151-250, 251-350, 351-449, 450+).

## End screen
- Total score, percentile vs. today's players ("better than X%").
- Per-prompt recap: your answer, points, and how many players chose it. Tapping a prompt shows the full answer list.
- Copyable/shareable result, streak, games played, average, best. Countdown to the next puzzle.

## Extra modes (later, maybe)
- Unlimited practice, archive of past days, themed packs, a live multiplayer hot-potato mode.

## Needs a backend (everything else can be static)
- "N players chose this", percentile, cross-device streaks.
