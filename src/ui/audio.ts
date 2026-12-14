import { isMuted, setMuted } from '../game/storage';

let ctx: AudioContext | null = null;
let muted = isMuted();

function ac(): AudioContext | null {
  if (muted) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', gain = 0.08) {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  /** Sonar ping when you submit. */
  ping: () => tone(880, 0, 0.35, 'sine', 0.05),
  miss: () => tone(196, 0, 0.18, 'triangle', 0.06),
  suggest: () => { tone(523, 0, 0.12, 'sine', 0.05); tone(659, 0.08, 0.15, 'sine', 0.05); },
  tick: () => tone(1200, 0, 0.04, 'square', 0.015),
  roll: () => tone(300 + Math.random() * 400, 0, 0.05, 'triangle', 0.03),
  land: (level: number) => {
    // Lower notes for deeper tiers: you're sinking.
    const base = [784, 740, 659, 523, 392, 330][level] ?? 440;
    tone(base, 0, 0.5, 'sine', 0.08);
    tone(base * 1.5, 0.1, 0.6, 'sine', 0.04);
    if (level === 5) [0.2, 0.32, 0.44].forEach((t, i) => tone(1046 + i * 262, t, 0.5, 'sine', 0.04));
  },
  timeUp: () => { tone(330, 0, 0.25, 'sawtooth', 0.03); tone(247, 0.2, 0.4, 'sawtooth', 0.03); },
};

export function toggleMute(): boolean {
  muted = !muted;
  setMuted(muted);
  return muted;
}

export function soundMuted(): boolean {
  return muted;
}
