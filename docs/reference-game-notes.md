# Notes from studying the reference game (krillion.io "Daily Dive"), Dec 2026

Mechanics only, in our own words. Our game (Fathom) uses its own name, art, copy and puzzles.
Observed by playing 4 full daily rounds (Dec 14, 2026) in a headless browser plus a few partial runs.

## Flow
- Home screen: title, one-line pitch ("7 prompts, 25 seconds each, rarer answers go deeper"), a big start button, the puzzle number.
- "How to play" is six short lines: 7 prompts a day, same for everyone; 25 s to name one thing; rare answers score big; the clever-feeling pick is usually common; every point = 10 m of depth, 700 is the max; one attempt per day.
- 7 prompts, one at a time. Each starts its own 25 s countdown (shown as a ring/dial next to the input).
- The prompt sits in a card. Under it: "rarer answers sink deeper".
- HUD always visible: depth (left), score (right), 7 progress pips (done pips coloured by the tier earned), "prompt N of 7".
- A vertical depth ruler on the right edge with a "YOU" marker; background art scrolls deeper as score grows; depth facts/zone names along the ruler.

## Guessing
- Every submit goes to the server; wrong guesses are free and unlimited. Message: `"xyzzy": <not found>, try again`. Clock keeps running.
- Near-miss: server returns a correction. UI shows `"bicycel" -> corrects to "Bicycle"` and "submit again to confirm, or edit". The input text is replaced with the corrected name, so pressing Enter again accepts it. Typing anything cancels it.
- Short words get no typo help ("helo" did not correct to "Hello").
- Their fuzzy matching is loose: prefix matches long names ("llama" -> "Llamas de la Ribera"). We keep ours stricter.
- First accepted answer locks the prompt.
- Time runs out: whatever is in the box is submitted one last time (no correction preview). If nothing matches: "nothing landed", +0, "the clock beat you to it" (empty box) or "never made it" (wrong text).

## Result card (after each prompt)
- A short "slot machine" animation: the tier ladder (10/15/30/60/85/100) flashes, the guess is shown big, then it lands on the tier.
- Card: tier name, the answer's official name in quotes, "+N PTS, sink N*10 m", a one-line flavour text per tier.
- Then a "descend" button to go to the next prompt; after prompt 7 the button says "surface".

## Tiers (fixed per answer, decided in advance)
| Tier | Points | Flavour |
|---|---|---|
| Plankton | 10 | the answer everyone blurts out |
| Too clever | 15 | the "obscure" pick that everyone thinks of. Did not appear in today's puzzle |
| Schooler | 30 | solid, common |
| Rare | 60 | genuinely uncommon |
| Deep cut | 85 | the default for any valid answer outside the lists above |
| Top tier ("one in a ..."), 100 | 100 | exactly one per prompt, shown with a fun fact |

Answer lists are huge (1,500 to 16,000 per prompt). Rough per-prompt shape seen: 2 to 5 plankton, 17 to 32 schooler, 130 to 250 rare, 1 top, everything else deep cut. The prompt's own example ("like rabbit") was plankton, not too clever.

## End screen
- Big score, depth, a bell curve of today's scores with "YOU" and "better than X% of today's players".
- Dive log: one bar per prompt, deeper = rarer.
- Rank bands: 0-150, 151-250, 251-350, 351-449, 450+ (named after the tiers).
- Per-prompt recap: prompt, your answer, points, "N other players chose this". Tapping a prompt opens every valid answer: tier filter chips with counts, a search box, the top-tier answer first with its fun fact.
- Copy result: `<Name> #152`, score, and one emoji per prompt for the tier earned.
- Logbook: streak, played, average, best. Countdown to the next puzzle (resets at a fixed UTC hour).
- Server endpoints seen: today (prompts only, no answers), submit (per guess), answer-popularity (counts per answer).

## Needs a backend (we fake or skip)
- Player counts per answer, real percentile, cross-device streaks. Fathom is fully static: stats live in localStorage and the percentile is an estimate from a fixed model curve, labelled as such.
