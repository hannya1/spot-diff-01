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
    state.lensOn = true;
    state.hintPulse.until = now + 30;
    state.messageUntil = now + 30;
  } else if (name === 'complete') {
    loadScene(state, 3, now - 90);
    state.score = 6400;
    state.totalFound = 27;
    for (const id of ['sign', 'board', 'clock', 'signal', 'lamp', 'stripe',
      'passenger', 'poster', 'suitcase', 'umbrella']) {
      find(state, id, now - 3);
    }
    state.timeLeft = 47;
    find(state, 'cat', now - 0.2); // final find -> win overlay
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
