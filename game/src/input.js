// Pointer and keyboard input: panel clicks, buttons, aim crosshair.
import { PANEL } from './config.js';
import { BUTTONS } from './render.js';

export function panelAt(x, y) {
  if (y < PANEL.top || y > PANEL.top + PANEL.h) return null;
  if (x >= PANEL.leftX && x <= PANEL.leftX + PANEL.w) {
    return { panel: 0, x: x - PANEL.leftX, y: y - PANEL.top };
  }
  if (x >= PANEL.rightX && x <= PANEL.rightX + PANEL.w) {
    return { panel: 1, x: x - PANEL.rightX, y: y - PANEL.top };
  }
  return null;
}

function inButton(x, y, b, dy = 0) {
  return x >= b.x && x <= b.x + b.w && y >= b.y + dy && y <= b.y + dy + b.h;
}

export function buttonAt(x, y, mode) {
  if (mode !== 'play' && mode !== 'paused') {
    return inButton(x, y, BUTTONS.primary) ? 'primary' : null;
  }
  if (inButton(x, y, BUTTONS.lens, -52)) return 'lens';
  if (inButton(x, y, BUTTONS.hint, -52)) return 'hint';
  if (inButton(x, y, BUTTONS.pause, -52)) return 'pause';
  if (inButton(x, y, BUTTONS.restart, -52)) return 'restart';
  if (mode === 'paused' && inButton(x, y, BUTTONS.primary)) return 'primary';
  return null;
}

export function moveAim(aim, dx, dy) {
  aim.x = Math.max(8, Math.min(PANEL.w - 8, aim.x + dx));
  aim.y = Math.max(8, Math.min(PANEL.h - 8, aim.y + dy));
  return aim;
}

export function attachInput(canvas, handlers) {
  const toView = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  };
  canvas.addEventListener('pointerdown', (event) => {
    const p = toView(event);
    handlers.onPointer(p.x, p.y);
  });
  canvas.addEventListener('pointermove', (event) => {
    const p = toView(event);
    if (handlers.onMove) handlers.onMove(p.x, p.y);
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      event.preventDefault();
    }
    handlers.onKey(key, event.shiftKey);
  });
}
