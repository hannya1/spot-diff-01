// Game state machine: scenes, timer, score, streak, hints, win and lose.
import { RULES } from './config.js';
import { nookScene } from './scene-nook.js';
import { marketScene } from './scene-market.js';
import { harborScene } from './scene-harbor.js';
import { stationScene } from './scene-station.js';

export const SCENES = [nookScene, marketScene, harborScene, stationScene];

export function newGame() {
  return {
    mode: 'title', // title | play | paused | clear | win | lose
    sceneIndex: 0,
    found: new Set(),
    foundAt: new Map(),
    score: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    hintsUsed: 0,
    timeLeft: SCENES[0].seconds,
    hintReadyAt: 0,
    hintPulse: null, // {diff, until}
    wrongFlash: null, // {x, y, panel, until}
    shakeUntil: 0,
    lastFindLabel: '',
    messageUntil: 0,
    startedAt: 0,
    elapsed: 0,
    totalFound: 0,
    lensOn: false,
    sceneMistakes: 0,
    sceneHints: 0,
  };
}

export function scene(state) { return SCENES[state.sceneIndex]; }
export function remaining(state) { return scene(state).diffs.length - state.found.size; }

export function startRun(state, now) {
  Object.assign(state, newGame());
  state.mode = 'play';
  state.startedAt = now;
  state.timeLeft = scene(state).seconds;
  return state;
}

export function loadScene(state, index, now) {
  state.sceneIndex = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.timeLeft = scene(state).seconds;
  state.hintPulse = null;
  state.wrongFlash = null;
  state.hintReadyAt = now + 4;
  state.sceneMistakes = 0;
  state.sceneHints = 0;
  state.mode = 'play';
}

// A click in panel-local coordinates. Returns 'found' | 'wrong' | 'again'.
export function clickAt(state, x, y, panel, now) {
  if (state.mode !== 'play') return 'again';
  const diff = scene(state).diffs.find(
    (d) => Math.hypot(d.x - x, d.y - y) <= d.r);
  if (diff && !state.found.has(diff.id)) {
    state.found.add(diff.id);
    state.foundAt.set(diff.id, now);
    state.totalFound += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = RULES.findBaseScore + (state.streak - 1) * RULES.streakBonusPerStep;
    state.score += gained;
    state.lastFindLabel = `+${gained} · ${diff.label}`;
    state.messageUntil = now + 2.4;
    if (state.hintPulse && state.hintPulse.diff.id === diff.id) state.hintPulse = null;
    if (remaining(state) === 0) {
      const bonus = Math.ceil(state.timeLeft) * RULES.timeBonusPerSecond;
      state.score += bonus;
      state.lastFindLabel = `Scene clear! Time bonus +${bonus}`;
      state.mode = state.sceneIndex === SCENES.length - 1 ? 'win' : 'clear';
    }
    return 'found';
  }
  if (diff) return 'again'; // already marked: no penalty
  state.mistakes += 1;
  state.sceneMistakes += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - RULES.wrongScorePenalty);
  state.timeLeft = Math.max(0, state.timeLeft - RULES.wrongPenaltySeconds);
  state.wrongFlash = { x, y, panel, until: now + 0.7 };
  state.shakeUntil = now + 0.32;
  state.lastFindLabel = `Not there · −${RULES.wrongPenaltySeconds}s`;
  state.messageUntil = now + 1.6;
  if (state.timeLeft <= 0) state.mode = 'lose';
  return 'wrong';
}

export function useHint(state, now) {
  if (state.mode !== 'play' || now < state.hintReadyAt) return null;
  const open = scene(state).diffs.filter((d) => !state.found.has(d.id));
  if (!open.length) return null;
  // Deterministic pick: the unfound difference nearest the panel centre.
  const diff = open.slice().sort((a, b) =>
    Math.hypot(a.x - 300, a.y - 260) - Math.hypot(b.x - 300, b.y - 260))[0];
  state.hintsUsed += 1;
  state.sceneHints += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - RULES.hintScoreCost);
  state.hintReadyAt = now + RULES.hintCooldownSeconds;
  state.hintPulse = { diff, until: now + RULES.hintPulseSeconds };
  state.lastFindLabel = `Hint · −${RULES.hintScoreCost} · watch the pulsing ring`;
  state.messageUntil = now + 2.2;
  return diff;
}

// Advance timers. Returns 'tick' when a whole second passes under 11s.
export function tick(state, dt, now) {
  if (state.mode !== 'play') return null;
  const before = Math.ceil(state.timeLeft);
  state.timeLeft = Math.max(0, state.timeLeft - dt);
  state.elapsed += dt;
  if (state.timeLeft <= 0) { state.mode = 'lose'; return 'lose'; }
  const after = Math.ceil(state.timeLeft);
  if (after !== before && after <= 10) return 'tick';
  return null;
}

// Star rating for a cleared scene: clean eyes earn three.
export function sceneStars(state) {
  if (state.sceneMistakes <= 2 && state.sceneHints === 0) return 3;
  if (state.sceneMistakes <= 5 && state.sceneHints <= 1) return 2;
  return 1;
}
export function accuracy(state) {
  const tries = state.totalFound + state.mistakes;
  return tries ? Math.round((state.totalFound / tries) * 100) : 100;
}
