// Deterministic screenshot setups (?shot=cover|market|hint|complete).
// Each arranges a real mid-game state so captures show the actual game.
import { startRun, loadScene, clickAt, useHint, SCENES } from './state.js';

export function applyShot(state, name, now) {
  if (!name) return false;
  startRun(state, now - 40);
  if (name === 'cover') {
    // Nook, four found, four still hiding, healthy streak.
    for (const id of ['moon', 'shade', 'picture', 'yarn']) find(state, id, now - 2);
    state.timeLeft = 96;
    state.messageUntil = now + 30;
  } else if (name === 'market') {
    loadScene(state, 1, now - 30);
    state.score = 1450;
    for (const id of ['lantern', 'sign', 'umbrella', 'bulb', 'price']) find(state, id, now - 2);
    state.timeLeft = 74;
    state.messageUntil = now + 30;
  } else if (name === 'hint') {
    loadScene(state, 2, now - 30);
    state.score = 2900;
    for (const id of ['sun', 'sail', 'buoy', 'birds']) find(state, id, now - 2);
    state.timeLeft = 41;
    state.hintReadyAt = 0;
    useHint(state, now);
    state.hintPulse.until = now + 30;
    state.messageUntil = now + 30;
  } else if (name === 'complete') {
    loadScene(state, 0, now - 60);
    state.score = 1750;
    for (const id of ['moon', 'clock', 'shade', 'mug', 'book', 'tail', 'picture']) {
      find(state, id, now - 3);
    }
    state.timeLeft = 58;
    find(state, 'yarn', now - 0.2); // final find -> clear overlay
  } else {
    return false;
  }
  return true;
}

function find(state, id, now) {
  const diff = state && diffOf(state, id);
  if (diff) clickAt(state, diff.x, diff.y, 0, now);
}

function diffOf(state, id) {
  return SCENES[state.sceneIndex].diffs.find((d) => d.id === id);
}
