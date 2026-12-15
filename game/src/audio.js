// Generated WebAudio sounds — no audio files, everything synthesized.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16, slideTo = null) {
  const ac = ensure(); if (!ac || muted) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export function soundFind(streak) {
  const base = 620 + Math.min(streak, 8) * 45;
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.1);
}
export function soundWrong() {
  tone(190, 0, 0.22, 'square', 0.07, 130);
  tone(140, 0.05, 0.26, 'triangle', 0.12, 95);
}
export function soundHint() {
  tone(880, 0, 0.35, 'sine', 0.1, 1320);
  tone(1320, 0.18, 0.4, 'sine', 0.07, 1760);
}
export function soundTick() { tone(1050, 0, 0.07, 'square', 0.045); }
export function soundLevelClear() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.15));
}
export function soundWin() {
  [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.15));
}
export function soundLose() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.17, 0.4, 'triangle', 0.13));
}
export function soundClick() { tone(720, 0, 0.08, 'sine', 0.08); }
