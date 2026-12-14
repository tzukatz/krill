import './style.css';
import { PROMPTS } from './data/index';
import { localDateKey, practicePuzzle, puzzleFor } from './game/daily';
import { GameSession } from './game/session';
import { getDive, putDive, stats, type SavedDive, type SavedResult } from './game/storage';
import { RANKS, rankFor, TIER_ORDER, TIERS, type TierId } from './game/tiers';
import type { Answer, DailyPuzzle, Prompt } from './game/types';
import { sfx, soundMuted, toggleMute } from './ui/audio';

const MAX_SCORE = 700;
const app = document.querySelector<HTMLDivElement>('#app')!;

// ---------- small helpers ----------

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function fmt(n: number): string {
  return n.toLocaleString('en-US');
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function tierOf(r: SavedResult): TierId | null {
  return r.tier;
}

// ---------- the ocean (background, depth gauge, HUD) ----------

const ZONES: { at: number; label: string }[] = [
  { at: 0, label: 'surface' },
  { at: 22, label: 'most scuba divers stop here' },
  { at: 55, label: 'seagrass and kelp give up' },
  { at: 109, label: 'twilight zone begins' },
  { at: 180, label: 'whale falls feed whole ecosystems' },
  { at: 300, label: 'lanternfish rise from here at night' },
  { at: 420, label: 'eyes the size of dinner plates' },
  { at: 547, label: 'midnight zone: no sunlight at all' },
  { at: 640, label: 'pressure over 100 times the surface' },
  { at: 700, label: 'the floor. a perfect dive.' },
];

// Colour stops for the water, from surface to floor.
const WATER = [
  [0, [26, 120, 160]],
  [110, [12, 70, 110]],
  [300, [8, 36, 70]],
  [550, [5, 14, 34]],
  [700, [2, 5, 14]],
] as const;

function waterColor(depth: number): string {
  for (let i = 1; i < WATER.length; i++) {
    const [d1, c1] = WATER[i];
    const [d0, c0] = WATER[i - 1];
    if (depth <= d1) {
      const t = (depth - d0) / (d1 - d0);
      const c = c0.map((v, k) => Math.round(v + (c1[k] - v) * t));
      return `rgb(${c.join(',')})`;
    }
  }
  return 'rgb(2,5,14)';
}

let shownDepth = 0;

function setDepth(depth: number, animate = true) {
  const from = shownDepth;
  shownDepth = depth;
  const root = document.documentElement;
  root.style.setProperty('--water', waterColor(depth));
  root.style.setProperty('--water-deep', waterColor(Math.min(700, depth + 160)));
  root.style.setProperty('--sub-y', `${(depth / MAX_SCORE) * 100}%`);
  const el = document.querySelector<HTMLElement>('#hud-depth');
  const sc = document.querySelector<HTMLElement>('#hud-score');
  if (!el || !sc) return;
  if (!animate || from === depth) {
    el.textContent = fmt(depth);
    sc.textContent = fmt(depth);
    return;
  }
  const start = performance.now();
  const dur = 900;
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / dur);
    const v = Math.round(from + (depth - from) * (1 - Math.pow(1 - t, 3)));
    el.textContent = fmt(v);
    sc.textContent = fmt(v);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function shell() {
  const snow = Array.from({ length: 36 }, () => {
    const x = Math.random() * 100;
    const s = 1 + Math.random() * 2.5;
    const d = 12 + Math.random() * 20;
    const delay = -Math.random() * d;
    return `<i style="left:${x}%;width:${s}px;height:${s}px;animation-duration:${d}s;animation-delay:${delay}s"></i>`;
  }).join('');
  const ticks = ZONES.map(
    (z) => `<div class="zone" style="top:${(z.at / MAX_SCORE) * 100}%"><span>${z.at} fm</span><em>${esc(z.label)}</em></div>`,
  ).join('');
  app.innerHTML = `
    <div class="ocean"><div class="rays"></div><div class="snow">${snow}</div></div>
    <aside class="gauge" aria-hidden="true">
      <div class="gauge-line"></div>
      ${ticks}
      <div class="sub" title="you"><svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="13" fill="#ffb36b"/><circle cx="20" cy="22" r="6" fill="#0b2236" stroke="#7cf3ff" stroke-width="2"/><rect x="16" y="5" width="8" height="5" rx="1.5" fill="#ffb36b"/></svg><b>you</b></div>
    </aside>
    <header class="hud">
      <div class="readout"><small>depth</small><span><b id="hud-depth">0</b> fm</span></div>
      <div class="pips" id="pips"></div>
      <div class="readout right"><small>score</small><b id="hud-score">0</b></div>
      <button class="mute" id="mute" aria-label="Toggle sound">${soundMuted() ? '🔇' : '🔊'}</button>
    </header>
    <main id="stage"></main>
  `;
  document.querySelector('#mute')!.addEventListener('click', (e) => {
    const m = toggleMute();
    (e.currentTarget as HTMLElement).textContent = m ? '🔇' : '🔊';
  });
}

function renderPips(results: SavedResult[], current: number | null, total = 7) {
  const el = document.querySelector('#pips');
  if (!el) return;
  el.innerHTML =
    Array.from({ length: total }, (_, i) => {
      const r = results[i];
      const t = r ? tierOf(r) : null;
      const style = t ? `style="--c:${TIERS[t].color}"` : '';
      const cls = r ? (t ? 'pip done' : 'pip miss') : i === current ? 'pip now' : 'pip';
      return `<span class="${cls}" ${style}></span>`;
    }).join('') + `<small>${current === null ? 'surfaced' : `prompt ${current + 1} of ${total}`}</small>`;
}

const stage = () => document.querySelector<HTMLElement>('#stage')!;

// ---------- game state ----------

interface Run {
  puzzle: DailyPuzzle;
  session: GameSession;
  practice: boolean;
  saved: SavedResult[];
}

let run: Run | null = null;
let timerRaf = 0;

function toSaved(answer: Answer | null, points: number, missedWith?: string): SavedResult {
  const r: SavedResult = { answer: answer?.name ?? null, tier: answer?.tier ?? null, points };
  if (missedWith) r.missedWith = missedWith;
  return r;
}

function persist(openPrompt?: number) {
  if (!run || run.practice) return;
  const dive: SavedDive = {
    date: run.puzzle.date,
    number: run.puzzle.number ?? 0,
    results: run.saved,
    done: run.saved.length >= run.puzzle.prompts.length,
  };
  if (openPrompt !== undefined) dive.openPrompt = openPrompt;
  putDive(dive);
}

// ---------- home ----------

function home() {
  const today = localDateKey();
  const puzzle = puzzleFor(today, PROMPTS);
  const saved = getDive(today);
  setDepth(saved ? saved.results.reduce((s, r) => s + r.points, 0) : 0, false);
  renderPips(saved?.results ?? [], saved?.done ? null : 0);
  const inProgress = saved && !saved.done;
  stage().innerHTML = `
    <section class="home">
      <div class="logo">
        <div class="sonar"><span></span><span></span><span></span></div>
        <h1>FATHOM</h1>
        <p class="tag">a daily dive for rare answers</p>
      </div>
      <p class="pitch">Seven prompts. Twenty-five seconds each.<br/>The rarer your answer, the deeper you sink.</p>
      <button class="big" id="go">${saved?.done ? "See today's dive log" : inProgress ? 'Resume the dive' : 'Start the dive'}</button>
      <p class="dive-no">Dive #${puzzle.number} · ${new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}</p>
      <details class="howto">
        <summary>How to play</summary>
        <ol>
          <li>Everyone gets the same 7 prompts today, like <i>“Name a type of tree”</i>.</li>
          <li>Type one thing that fits. Wrong guesses are free, so keep trying until the clock runs out.</li>
          <li>Every answer has a fixed rarity. Obvious ones float (10). Rare ones sink deep (up to 100).</li>
          <li>The “clever” pick everyone reaches for is a <b style="color:${TIERS.redHerring.color}">Red Herring</b>: just 15.</li>
          <li>Each prompt hides one <b style="color:${TIERS.pearl.color}">Pearl</b>, worth 100. 1 point = 1 fathom. 700 is the floor.</li>
          <li>One dive a day. Close calls get a “did you mean”. Press Enter again to accept.</li>
        </ol>
        <div class="tier-key">${TIER_ORDER.map((t) => `<span style="--c:${TIERS[t].color}">${TIERS[t].name} <b>${TIERS[t].points}</b></span>`).join('')}</div>
      </details>
    </section>`;
  document.querySelector('#go')!.addEventListener('click', () => {
    if (saved?.done) return endScreen(puzzle, saved.results, false);
    startRun(puzzle, false, saved);
  });
}

// ---------- the dive ----------

function startRun(puzzle: DailyPuzzle, practice: boolean, resume?: SavedDive) {
  const session = new GameSession(puzzle);
  run = { puzzle, session, practice, saved: [] };
  if (resume) {
    // Replay saved results into the session. A prompt that was open when the
    // page closed counts as a miss, so refreshing can't buy extra time.
    for (const r of resume.results) {
      session.results.push({ answer: puzzle.prompts[session.index].answers.find((a) => a.name === r.answer) ?? null, points: r.points });
      run.saved.push(r);
    }
    if (resume.openPrompt !== undefined && resume.openPrompt === session.index) {
      session.results.push({ answer: null, points: 0 });
      run.saved.push({ answer: null, tier: null, points: 0 });
    }
    persist();
  }
  setDepth(session.totalScore, false);
  if (session.isFinished) return endScreen(puzzle, run.saved, practice);
  promptScreen();
}

function promptScreen() {
  if (!run) return;
  const { session, puzzle } = run;
  const prompt = puzzle.prompts[session.index];
  renderPips(run.saved, session.index, puzzle.prompts.length);
  stage().innerHTML = `
    <section class="prompt">
      <div class="card prompt-card">
        <small>${run.practice ? 'practice · ' : ''}prompt ${session.index + 1} of ${puzzle.prompts.length}</small>
        <h2>${esc(prompt.text)}</h2>
        <p class="hint">the rarer the answer, the deeper you go</p>
      </div>
      <div class="feedback" id="feedback" aria-live="polite"></div>
      <form class="guess" id="guess" autocomplete="off">
        <div class="timer" id="timer">
          <svg viewBox="0 0 44 44"><circle class="track" cx="22" cy="22" r="19"/><circle class="arc" id="arc" cx="22" cy="22" r="19"/></svg>
          <b id="secs">${puzzle.secondsPerPrompt}</b>
        </div>
        <input id="answer" type="text" placeholder="Type an answer…" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60" />
        <button type="submit" class="ping">Ping</button>
      </form>
    </section>`;
  const input = document.querySelector<HTMLInputElement>('#answer')!;
  const feedback = document.querySelector<HTMLElement>('#feedback')!;
  const form = document.querySelector<HTMLFormElement>('#guess')!;
  input.focus();
  session.startPrompt();
  persist(session.index);

  input.addEventListener('input', () => {
    if (session.pending) {
      session.pending = null;
      feedback.innerHTML = '';
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value;
    if (!text.trim()) return;
    const res = session.guess(text);
    if (res.kind === 'correct') return finishPrompt(res.answer, res.points);
    if (res.kind === 'timeUp') return finishPrompt(null, 0, text);
    if (res.kind === 'confirm') {
      sfx.suggest();
      feedback.innerHTML = `<span class="typed">“${esc(text)}”</span> → <b>“${esc(res.suggestion.name)}”</b>?<small>press Enter to lock it in, or keep typing</small>`;
      input.value = res.suggestion.name;
      return;
    }
    if (res.kind === 'wrong') {
      sfx.miss();
      feedback.innerHTML = `<span class="typed">“${esc(text)}”</span> no contact. keep pinging.`;
      feedback.classList.remove('shake');
      void feedback.offsetWidth;
      feedback.classList.add('shake');
      input.select();
    }
  });

  const arc = document.querySelector<SVGCircleElement>('#arc')!;
  const secs = document.querySelector<HTMLElement>('#secs')!;
  const timer = document.querySelector<HTMLElement>('#timer')!;
  const circ = 2 * Math.PI * 19;
  arc.style.strokeDasharray = `${circ}`;
  let lastWhole = puzzle.secondsPerPrompt;
  cancelAnimationFrame(timerRaf);
  const tick = () => {
    if (!run || run.session !== session) return;
    const left = session.secondsLeft();
    arc.style.strokeDashoffset = `${circ * (1 - left / puzzle.secondsPerPrompt)}`;
    const whole = Math.ceil(left);
    if (whole !== lastWhole) {
      lastWhole = whole;
      secs.textContent = String(whole);
      if (whole <= 5 && whole > 0) {
        timer.classList.add('low');
        sfx.tick();
      }
    }
    if (left <= 0) {
      const leftover = input.value;
      const res = session.expire(leftover);
      if (res.kind === 'correct') return finishPrompt(res.answer, res.points);
      return finishPrompt(null, 0, leftover.trim() || undefined);
    }
    timerRaf = requestAnimationFrame(tick);
  };
  timerRaf = requestAnimationFrame(tick);
}

async function finishPrompt(answer: Answer | null, points: number, missedWith?: string) {
  if (!run) return;
  cancelAnimationFrame(timerRaf);
  const { session, puzzle } = run;
  const idx = run.saved.length;
  run.saved.push(toSaved(answer, points, missedWith));
  persist();
  const last = session.isFinished;
  renderPips(run.saved, last ? null : session.index, puzzle.prompts.length);

  if (!answer) {
    sfx.timeUp();
    stage().innerHTML = `
      <section class="result miss">
        <div class="card">
          <small>prompt ${idx + 1} · time's up</small>
          <h3 class="tier-name">Nothing landed</h3>
          <p class="said">${missedWith ? `“${esc(missedWith)}”` : '—'}</p>
          <p class="pts">+0</p>
          <p class="line">${missedWith ? "That one wasn't on the chart." : 'The clock got there first.'}</p>
        </div>
        ${nextButton(last)}
      </section>`;
    return wireNext(last);
  }

  sfx.ping();
  const level = TIER_ORDER.indexOf(answer.tier);
  stage().innerHTML = `
    <section class="result">
      <ol class="ladder" id="ladder">${TIER_ORDER.map((t) => `<li style="--c:${TIERS[t].color}"><span>${TIERS[t].name}</span><b>${TIERS[t].points}</b></li>`).join('')}</ol>
      <p class="big-guess">“${esc(answer.name)}”</p>
      <div class="card reveal hidden" id="reveal" style="--c:${TIERS[answer.tier].color}">
        <small>prompt ${idx + 1}</small>
        <h3 class="tier-name">${TIERS[answer.tier].name}</h3>
        <p class="pts">+${points} <span>· sink ${points} fathoms</span></p>
        <p class="line">${TIERS[answer.tier].line}</p>
        ${answer.fact ? `<p class="fact">${esc(answer.fact)}</p>` : ''}
      </div>
      <div class="next-wrap hidden" id="next-wrap">${nextButton(last)}</div>
    </section>`;

  // Slot-machine roll down the ladder that slows and lands on the tier.
  const items = [...document.querySelectorAll<HTMLElement>('#ladder li')];
  const steps = 12 + level;
  let pos = 0;
  for (let i = 0; i <= steps; i++) {
    pos = i === steps ? level : i % TIER_ORDER.length;
    items.forEach((li, k) => li.classList.toggle('lit', k === pos));
    if (i < steps) sfx.roll();
    await sleep(40 + i * i * 1.6);
    if (!run) return;
  }
  items[level].classList.add('landed');
  sfx.land(level);
  document.querySelector('#reveal')!.classList.remove('hidden');
  if (answer.tier === 'pearl') document.querySelector('.result')!.classList.add('pearl');
  setDepth(session.totalScore);
  await sleep(350);
  document.querySelector('#next-wrap')?.classList.remove('hidden');
  wireNext(last);
}

function nextButton(last: boolean): string {
  return `<button class="big" id="next">${last ? 'Surface ▲' : 'Descend ▼'}</button>`;
}

function wireNext(last: boolean) {
  const btn = document.querySelector<HTMLButtonElement>('#next');
  if (!btn) return;
  btn.focus();
  btn.addEventListener('click', () => {
    if (!run) return;
    if (last) endScreen(run.puzzle, run.saved, run.practice);
    else promptScreen();
  });
}

// ---------- end screen ----------

/** Rough model of how scores spread, since there's no server to count real players. */
function estPercentile(score: number): number {
  const mean = 250;
  const sd = 85;
  const z = (score - mean) / sd;
  // Abramowitz-Stegun approximation of the normal CDF.
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  if (z > 0) p = 1 - p;
  return Math.max(1, Math.min(99, Math.round(p * 100)));
}

function curveSvg(score: number): string {
  const W = 300;
  const H = 70;
  const pts: string[] = [];
  for (let x = 0; x <= MAX_SCORE; x += 10) {
    const y = Math.exp(-Math.pow((x - 250) / 85, 2) / 2);
    pts.push(`${((x / MAX_SCORE) * W).toFixed(1)},${(H - y * (H - 6)).toFixed(1)}`);
  }
  const sx = (Math.min(score, MAX_SCORE) / MAX_SCORE) * W;
  return `<svg viewBox="0 0 ${W} ${H + 14}" class="curve">
    <polyline points="0,${H} ${pts.join(' ')} ${W},${H}" />
    <line x1="${sx}" x2="${sx}" y1="0" y2="${H}" />
    <circle cx="${sx}" cy="${H}" r="3.5" />
    <text x="0" y="${H + 12}">0</text><text x="${W / 2}" y="${H + 12}" text-anchor="middle">350</text><text x="${W}" y="${H + 12}" text-anchor="end">700</text>
  </svg>`;
}

function shareText(puzzle: DailyPuzzle, results: SavedResult[], practice: boolean): string {
  const score = results.reduce((s, r) => s + r.points, 0);
  const row = results.map((r) => (r.tier ? TIERS[r.tier].emoji : '▫️')).join('');
  return `Fathom ${practice ? 'practice' : `#${puzzle.number}`} · ${score}/${MAX_SCORE} fathoms\n${row}`;
}

function answerBrowser(prompt: Prompt, mine: string | null): string {
  const counts = TIER_ORDER.map((t) => [t, prompt.answers.filter((a) => a.tier === t).length] as const);
  const sorted = [...prompt.answers].sort(
    (a, b) => TIERS[b.tier].points - TIERS[a.tier].points || a.name.localeCompare(b.name),
  );
  return `
    <div class="browser">
      <div class="chips">
        <button class="chip on" data-t="all">All <b>${prompt.answers.length}</b></button>
        ${[...counts].reverse().filter(([, n]) => n).map(([t, n]) => `<button class="chip" data-t="${t}" style="--c:${TIERS[t].color}">${TIERS[t].name} <b>${n}</b></button>`).join('')}
      </div>
      <input class="search" type="search" placeholder="Search all answers…" />
      <ul class="answers">
        ${sorted.map((a) => `<li data-t="${a.tier}" data-n="${esc([a.name, ...(a.aliases ?? [])].join(' ').toLowerCase())}" class="${a.name === mine ? 'mine' : ''}" style="--c:${TIERS[a.tier].color}">
          <span>${esc(a.name)}${a.fact ? `<small>${esc(a.fact)}</small>` : ''}</span><b>+${TIERS[a.tier].points}</b></li>`).join('')}
      </ul>
    </div>`;
}

function wireBrowser(root: HTMLElement) {
  const list = root.querySelectorAll<HTMLElement>('.answers li');
  const search = root.querySelector<HTMLInputElement>('.search')!;
  let tier = 'all';
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    list.forEach((li) => {
      const ok = (tier === 'all' || li.dataset.t === tier) && (!q || li.dataset.n!.includes(q));
      li.style.display = ok ? '' : 'none';
    });
  };
  root.querySelectorAll<HTMLButtonElement>('.chip').forEach((c) =>
    c.addEventListener('click', () => {
      tier = c.dataset.t!;
      root.querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x === c));
      apply();
    }),
  );
  search.addEventListener('input', apply);
}

function msUntilMidnight(): number {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return next.getTime() - now.getTime();
}

function endScreen(puzzle: DailyPuzzle, results: SavedResult[], practice: boolean) {
  cancelAnimationFrame(timerRaf);
  run = null;
  const score = results.reduce((s, r) => s + r.points, 0);
  setDepth(score, false);
  renderPips(results, null, puzzle.prompts.length);
  const rank = rankFor(score);
  const st = stats(localDateKey());
  const pct = estPercentile(score);
  stage().innerHTML = `
    <section class="end">
      <div class="card score-card">
        <small>${practice ? 'practice dive · not saved' : `dive #${puzzle.number} complete`}</small>
        <div class="final"><b>${score}</b><span>fathoms down</span></div>
        <p class="rank">${rank.name}. <span>${rank.line}</span></p>
        ${curveSvg(score)}
        <p class="pct">Deeper than about <b>${pct}%</b> of divers <small>(estimate)</small></p>
        <div class="share-row">
          <button class="big" id="share">Copy result</button>
        </div>
      </div>

      <div class="card">
        <h4>Dive log <small>taller = rarer</small></h4>
        <div class="log">
          ${results.map((r, i) => `<div class="bar" style="--h:${r.points}%;--c:${r.tier ? TIERS[r.tier].color : '#33465a'}"><i></i><span>${i + 1}</span></div>`).join('')}
        </div>
      </div>

      <div class="card">
        <h4>Your catch <small>tap a prompt to see every answer</small></h4>
        <div class="recap">
          ${results.map((r, i) => {
            const p = puzzle.prompts[i];
            return `<details class="round" style="--c:${r.tier ? TIERS[r.tier].color : '#5d6f80'}">
              <summary>
                <span class="n">${i + 1}</span>
                <span class="q">${esc(p.text)}<b>${r.answer ? esc(r.answer) : r.missedWith ? `<s>${esc(r.missedWith)}</s> nothing landed` : 'nothing landed'}</b></span>
                <span class="p">${r.tier ? TIERS[r.tier].name : '—'}<b>+${r.points}</b></span>
              </summary>
              ${answerBrowser(p, r.answer)}
            </details>`;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <h4>Depth ranks</h4>
        <ul class="ranks">
          ${RANKS.map((x, i) => {
            const hi = RANKS[i + 1] ? RANKS[i + 1].min - 1 : MAX_SCORE;
            return `<li class="${x === rank ? 'me' : ''}"><span>${x.min}–${hi}</span><b>${x.name}</b><em>${x.line}</em></li>`;
          }).join('')}
        </ul>
      </div>

      <div class="card logbook">
        <div><b>${st.streak}</b><small>streak</small></div>
        <div><b>${st.played}</b><small>played</small></div>
        <div><b>${st.average}</b><small>average</small></div>
        <div><b>${st.best}</b><small>best</small></div>
      </div>

      <p class="countdown">Next dive in <b id="countdown"></b></p>
      <div class="end-actions">
        <button class="ghost" id="practice">Practice dive <small>(doesn't count)</small></button>
        <button class="ghost" id="home">Back to the surface</button>
      </div>
    </section>`;

  document.querySelectorAll<HTMLElement>('.round').forEach((r) => wireBrowser(r));
  const shareBtn = document.querySelector<HTMLButtonElement>('#share')!;
  shareBtn.addEventListener('click', async () => {
    const text = shareText(puzzle, results, practice);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    shareBtn.textContent = 'Copied!';
    setTimeout(() => (shareBtn.textContent = 'Copy result'), 1600);
  });
  document.querySelector('#practice')!.addEventListener('click', () => startRun(practicePuzzle(PROMPTS), true));
  document.querySelector('#home')!.addEventListener('click', home);
  const cd = document.querySelector<HTMLElement>('#countdown')!;
  const upd = () => {
    if (!document.body.contains(cd)) return clearInterval(iv);
    const ms = msUntilMidnight();
    const h = Math.floor(ms / 3.6e6);
    const m = Math.floor((ms % 3.6e6) / 6e4);
    const s = Math.floor((ms % 6e4) / 1000);
    cd.textContent = [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
  };
  const iv = setInterval(upd, 1000);
  upd();
  window.scrollTo({ top: 0 });
}

// Enter on the result card moves on, so you can play keyboard-only.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const next = document.querySelector<HTMLButtonElement>('#next');
  if (next && document.activeElement !== next && !next.closest('.hidden')) {
    e.preventDefault();
    next.click();
  }
});

shell();
const params = new URLSearchParams(location.search);
if (params.has('practice')) startRun(practicePuzzle(PROMPTS), true);
else home();
