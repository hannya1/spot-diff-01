// Pairlight entry point: canvas setup, main loop and action wiring.
import { VIEW } from './config.js';
import { newGame, startRun, loadScene, clickAt, useHint, tick, SCENES } from './state.js';
import { draw } from './render.js';
import { attachInput, panelAt, buttonAt, moveAim } from './input.js';
import { applyShot } from './shots.js';
import * as sfx from './audio.js';

const canvas = document.getElementById('game');
canvas.width = VIEW.w;
canvas.height = VIEW.h;
const ctx = canvas.getContext('2d');

const state = newGame();
const aim = { panel: 0, x: 300, y: 260 };
let aimVisible = false;
let last = performance.now() / 1000;

const shot = new URLSearchParams(location.search).get('shot');
const shotMode = applyShot(state, shot, last);
if (shot === 'hint' && state.hintPulse) {
  aim.panel = 1; aim.x = state.hintPulse.diff.x; aim.y = state.hintPulse.diff.y; aimVisible = true;
}
if (shotMode) { document.body.classList.add('shot'); last = performance.now() / 1000; }

function primaryAction(now) {
  if (state.mode === 'title' || state.mode === 'win' || state.mode === 'lose') {
    startRun(state, now);
    sfx.soundClick();
  } else if (state.mode === 'clear') {
    loadScene(state, Math.min(state.sceneIndex + 1, SCENES.length - 1), now);
    sfx.soundClick();
  } else if (state.mode === 'paused') {
    state.mode = 'play';
    sfx.soundClick();
  }
}

function doHint(now) {
  if (useHint(state, now)) sfx.soundHint();
}

function onPointer(x, y) {
  const now = performance.now() / 1000;
  const button = buttonAt(x, y, state.mode);
  if (button === 'primary') return primaryAction(now);
  if (button === 'lens') { state.lensOn = !state.lensOn; aimVisible = true; return; }
  if (button === 'hint') return doHint(now);
  if (button === 'pause') {
    if (state.mode === 'play') state.mode = 'paused';
    else if (state.mode === 'paused') state.mode = 'play';
    return;
  }
  if (button === 'restart') { startRun(state, now); return; }
  if (state.mode === 'paused') { state.mode = 'play'; return; }
  if (state.mode !== 'play') return;
  const hit = panelAt(x, y);
  if (!hit) return;
  aim.panel = hit.panel; aim.x = hit.x; aim.y = hit.y;
  resolveClick(hit, now);
}

function resolveClick(hit, now) {
  const before = state.mode;
  const result = clickAt(state, hit.x, hit.y, hit.panel, now);
  if (result === 'found') {
    if (state.mode === 'win') sfx.soundWin();
    else if (state.mode === 'clear') sfx.soundLevelClear();
    else sfx.soundFind(state.streak);
  } else if (result === 'wrong') {
    sfx.soundWrong();
    if (state.mode === 'lose' && before === 'play') sfx.soundLose();
  }
}

function onKey(key, shift) {
  const now = performance.now() / 1000;
  const step = shift ? 42 : 16;
  if (key === 'arrowleft') { aimVisible = true; moveAim(aim, -step, 0); }
  else if (key === 'arrowright') { aimVisible = true; moveAim(aim, step, 0); }
  else if (key === 'arrowup') { aimVisible = true; moveAim(aim, 0, -step); }
  else if (key === 'arrowdown') { aimVisible = true; moveAim(aim, 0, step); }
  else if (key === 'tab') { aim.panel = aim.panel === 0 ? 1 : 0; aimVisible = true; }
  else if (key === 'enter' || key === ' ') {
    if (state.mode === 'play' && aimVisible) resolveClick({ ...aim }, now);
    else primaryAction(now);
  } else if (key === 'z') { state.lensOn = !state.lensOn; aimVisible = true; }
  else if (key === 'h') doHint(now);
  else if (key === 'p') {
    if (state.mode === 'play') state.mode = 'paused';
    else if (state.mode === 'paused') state.mode = 'play';
  } else if (key === 'r') startRun(state, now);
  else if (key === 'm') sfx.setMuted(!sfx.isMuted());
}

attachInput(canvas, {
  onPointer, onKey,
  onMove(x, y) {
    const hit = panelAt(x, y);
    if (hit) { aim.panel = hit.panel; aim.x = hit.x; aim.y = hit.y; if (state.lensOn) aimVisible = true; }
  },
});

function frame() {
  const now = performance.now() / 1000;
  const dt = Math.min(0.05, now - last);
  last = now;
  if (!shotMode) {
    const event = tick(state, dt, now);
    if (event === 'tick') sfx.soundTick();
    if (event === 'lose') sfx.soundLose();
  }
  draw(ctx, state, now, aimVisible ? aim : null);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Exposed for local play-testing in a console; not used by the game itself.
window.pairlight = { state, startRun, loadScene, clickAt, useHint };
