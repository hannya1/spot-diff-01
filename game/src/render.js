// Rendering: HUD, the twin panels, found markers, hint pulse and overlays.
import { VIEW, PANEL, RULES, TITLE, TAGLINE, KEYS_HELP } from './config.js';
import { rr, fillRR, circ, ring, ell, poly, line, text, vGrad, glow, star } from './draw-kit.js';
import { SCENES, scene, remaining, sceneStars, accuracy } from './state.js';

export const BUTTONS = {
  lens: { x: 938, y: 66, w: 62, h: 44, label: 'LENS' },
  hint: { x: 1010, y: 66, w: 118, h: 44, label: 'HINT' },
  pause: { x: 1138, y: 66, w: 52, h: 44, label: 'II' },
  restart: { x: 1198, y: 66, w: 58, h: 44, label: 'R' },
  primary: { x: 490, y: 470, w: 300, h: 62, label: '' },
};

export function draw(ctx, state, now, aim) {
  vGrad(ctx, 0, 0, VIEW.w, VIEW.h, [[0, '#241b38'], [0.6, '#322452'], [1, '#241b38']]);
  // faint backdrop sparkles
  for (let i = 0; i < 26; i++) {
    const x = (i * 173) % VIEW.w, y = (i * 97) % 120;
    star(ctx, x, y, 3, 'rgba(255,220,160,0.25)');
  }
  drawHud(ctx, state, now);
  const shake = now < state.shakeUntil ? Math.sin(now * 90) * 5 : 0;
  drawPanel(ctx, state, now, 0, PANEL.leftX + shake);
  drawPanel(ctx, state, now, 1, PANEL.rightX + shake);
  drawFooter(ctx, state, now);
  if (aim && state.mode === 'play' && state.lensOn) drawLens(ctx, state, aim, now);
  else if (aim && state.mode === 'play') drawAim(ctx, aim, now);
  if (state.mode === 'title') drawTitle(ctx, state, now);
  if (state.mode === 'paused') drawOverlay(ctx, 'Paused', 'Press P or click to keep hunting', 'RESUME');
  if (state.mode === 'clear') {
    drawOverlay(ctx, `${scene(state).name} — clear!`,
      `${'★'.repeat(sceneStars(state))}${'☆'.repeat(3 - sceneStars(state))} · score ${state.score} · accuracy ${accuracy(state)}% · next: ${SCENES[state.sceneIndex + 1].name}`, 'NEXT SCENE');
  }
  if (state.mode === 'win') {
    drawOverlay(ctx, 'Every twin found!',
      `Final score ${state.score} · accuracy ${accuracy(state)}% · best streak x${state.bestStreak} · ${state.mistakes} wrong · ${state.hintsUsed} hints`,
      'PLAY AGAIN');
  }
  if (state.mode === 'lose') {
    drawOverlay(ctx, 'Out of time',
      `${remaining(state)} still hiding in ${scene(state).name} · score ${state.score}`, 'TRY AGAIN');
  }
}

function drawHud(ctx, state, now) {
  text(ctx, TITLE, 26, 38, 40, '#ffd166', 'left', 800, 'Georgia, serif');
  text(ctx, TAGLINE, 28, 72, 19, '#cbb8e8', 'left', 400, 'Georgia, serif');
  const sc = scene(state);
  text(ctx, sc.name, 430, 36, 30, '#fdf6e3', 'center', 700, 'Georgia, serif');
  text(ctx, sc.sub, 430, 68, 17, '#cbb8e8', 'center', 400, 'Verdana, sans-serif');
  // remaining counter — the number the whole game is about
  fillRR(ctx, 606, 14, 150, 62, 14, '#3d2c63');
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.4; rr(ctx, 606, 14, 150, 62, 14); ctx.stroke();
  text(ctx, `${remaining(state)} LEFT`, 681, 38, 30, '#ffd166', 'center', 800, 'Verdana, sans-serif');
  text(ctx, `${state.found.size} of ${sc.diffs.length} found`, 681, 62, 14, '#cbb8e8', 'center', 400, 'Verdana, sans-serif');
  // progress dots
  sc.diffs.forEach((d, i) => {
    const x = 622 + i * (118 / Math.max(1, sc.diffs.length - 1 || 1));
    circ(ctx, sc.diffs.length === 1 ? 681 : x, 88, 6, state.found.has(d.id) ? '#7ee2a0' : '#5a4785');
    if (state.found.has(d.id)) star(ctx, x, 88, 4.4, '#1d4d2e');
  });
  // score + streak
  text(ctx, `SCORE ${state.score}`, 832, 36, 24, '#fdf6e3', 'center', 800, 'Verdana, sans-serif');
  const streakCol = state.streak >= 3 ? '#ffb703' : '#cbb8e8';
  text(ctx, state.streak > 1 ? `STREAK x${state.streak}` : 'find one to start a streak',
    832, 68, 16, streakCol, 'center', 700, 'Verdana, sans-serif');
  if (state.streak >= 3) star(ctx, 832 + 74, 66, 11, '#ffb703');
  // timer bar
  const frac = Math.max(0, state.timeLeft / sc.seconds);
  fillRR(ctx, 24, 98, 1232, 16, 8, '#3d2c63');
  const urgent = state.timeLeft <= 15 && state.mode === 'play';
  const barCol = urgent ? (Math.floor(now * 3) % 2 ? '#e63950' : '#ff8fa3') : '#7ee2a0';
  if (frac > 0) fillRR(ctx, 24, 98, 1232 * frac, 16, 8, barCol);
  const mm = Math.floor(state.timeLeft / 60), ss = Math.floor(state.timeLeft % 60);
  fillRR(ctx, 612, 97, 56, 18, 9, 'rgba(36,27,56,0.85)');
  text(ctx, `${mm}:${String(ss).padStart(2, '0')}`, 640, 106, 15, '#fdf6e3', 'center', 800, 'Verdana, sans-serif');
  drawButtons(ctx, state, now);
}

function drawButtons(ctx, state, now) {
  const hintWait = Math.max(0, state.hintReadyAt - now);
  drawButton(ctx, BUTTONS.hint, hintWait > 0 ? `HINT ${Math.ceil(hintWait)}` : 'HINT (H)',
    hintWait > 0 ? '#4a3a6e' : '#e9b44c', hintWait > 0 ? '#9a86c4' : '#3a2a10');
  drawButton(ctx, BUTTONS.lens, 'LENS', state.lensOn ? '#ffd166' : '#4a3a6e', state.lensOn ? '#3a2a10' : '#fdf6e3');
  drawButton(ctx, BUTTONS.pause, 'II', '#4a3a6e', '#fdf6e3');
  drawButton(ctx, BUTTONS.restart, 'R', '#4a3a6e', '#fdf6e3');
  text(ctx, `−${RULES.hintScoreCost} pts`, BUTTONS.hint.x + BUTTONS.hint.w / 2, 74, 12, '#9a86c4', 'center', 400, 'Verdana, sans-serif');
}

function drawButton(ctx, b, label, bg, fg) {
  fillRR(ctx, b.x, b.y - 52, b.w, b.h, 12, bg);
  text(ctx, label, b.x + b.w / 2, b.y - 52 + b.h / 2, 19, fg, 'center', 800, 'Verdana, sans-serif');
}

function drawPanel(ctx, state, now, side, ox) {
  const sc = scene(state);
  // frame + drop shadow
  fillRR(ctx, ox - 5, PANEL.top - 3, PANEL.w + 10, PANEL.h + 10, 18, 'rgba(0,0,0,0.4)');
  fillRR(ctx, ox - 5, PANEL.top - 8, PANEL.w + 10, PANEL.h + 10, 18, side === 0 ? '#e9b44c' : '#8ecae6');
  ctx.save();
  rr(ctx, ox, PANEL.top, PANEL.w, PANEL.h, 13); ctx.clip();
  ctx.translate(ox, PANEL.top);
  sc.paint(ctx, side === 1 ? new Set(sc.diffs.map((d) => d.id)) : new Set());
  drawMarkers(ctx, state, now);
  if (state.hintPulse && now < state.hintPulse.until) drawHintPulse(ctx, state, now);
  if (state.wrongFlash && state.wrongFlash.panel === side && now < state.wrongFlash.until) {
    drawWrong(ctx, state.wrongFlash, now);
  }
  ctx.restore();
  text(ctx, side === 0 ? 'ORIGINAL' : 'TWIN', ox + PANEL.w / 2, PANEL.top + PANEL.h + 20,
    17, side === 0 ? '#e9b44c' : '#8ecae6', 'center', 800, 'Verdana, sans-serif');
}

function drawMarkers(ctx, state, now) {
  for (const d of scene(state).diffs) {
    if (!state.found.has(d.id)) continue;
    const age = now - (state.foundAt.get(d.id) ?? now);
    const pop = age < RULES.markerPopSeconds
      ? 1 + Math.sin((age / RULES.markerPopSeconds) * Math.PI) * 0.45 : 1;
    const r = Math.max(30, d.r - 4) * pop;
    ring(ctx, d.x, d.y, r, 'rgba(255,255,255,0.9)', 7);
    ring(ctx, d.x, d.y, r, '#2ecc71', 4.4);
    // check badge
    const bx = Math.max(17, Math.min(583, d.x + r * 0.72));
    const by = Math.max(17, Math.min(503, d.y - r * 0.72));
    circ(ctx, bx, by, 14, '#2ecc71');
    ring(ctx, bx, by, 14, '#ffffff', 3);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx - 7, by); ctx.lineTo(bx - 2, by + 6); ctx.lineTo(bx + 8, by - 6); ctx.stroke();
    // sparkles while the pop plays
    if (age < 0.9) {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + age * 3;
        const dist = r + 6 + age * 34;
        star(ctx, d.x + Math.cos(a) * dist, d.y + Math.sin(a) * dist,
          7 * (1 - age / 0.9), '#ffd166');
      }
    }
  }
}

function drawHintPulse(ctx, state, now) {
  const d = state.hintPulse.diff;
  const left = state.hintPulse.until - now;
  for (let i = 0; i < 3; i++) {
    const phase = ((now * 1.4 + i / 3) % 1);
    const r = 26 + phase * 64;
    const alpha = Math.max(0, (1 - phase) * Math.min(1, left));
    ring(ctx, d.x, d.y, r, `rgba(255,209,102,${alpha.toFixed(3)})`, 5);
  }
  ring(ctx, d.x, d.y, Math.max(30, d.r - 2), 'rgba(255,209,102,0.95)', 5);
  ring(ctx, d.x, d.y, Math.max(30, d.r - 2), 'rgba(255,255,255,0.85)', 2);
  star(ctx, d.x, d.y - 52, 13, '#ffd166');
  text(ctx, 'HINT', d.x, d.y - 76, 16, '#ffd166', 'center', 800, 'Verdana, sans-serif');
}

function drawWrong(ctx, flash, now) {
  const age = 0.7 - (flash.until - now);
  const s = 17 * (1 + Math.max(0, 0.25 - age) * 1.6);
  ctx.strokeStyle = '#e63950'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(flash.x - s, flash.y - s); ctx.lineTo(flash.x + s, flash.y + s);
  ctx.moveTo(flash.x + s, flash.y - s); ctx.lineTo(flash.x - s, flash.y + s);
  ctx.stroke();
  ring(ctx, flash.x, flash.y, s + 12, 'rgba(230,57,80,0.65)', 4);
}

function drawFooter(ctx, state, now) {
  if (now < state.messageUntil && state.lastFindLabel) {
    fillRR(ctx, 340, 684, 600, 32, 16, 'rgba(61,44,99,0.92)');
    text(ctx, state.lastFindLabel, 640, 700, 19, '#ffd166', 'center', 700, 'Verdana, sans-serif');
  } else {
    text(ctx, KEYS_HELP, 640, 700, 16, '#9a86c4', 'center', 400, 'Verdana, sans-serif');
  }
}

function drawAim(ctx, aim, now) {
  const ox = aim.panel === 0 ? PANEL.leftX : PANEL.rightX;
  const x = ox + aim.x, y = PANEL.top + aim.y;
  ring(ctx, x, y, 24 + Math.sin(now * 5) * 2.4, '#ffd166', 3.4);
  line(ctx, x - 34, y, x - 14, y, '#ffd166', 3.4);
  line(ctx, x + 14, y, x + 34, y, '#ffd166', 3.4);
  line(ctx, x, y - 34, x, y - 14, '#ffd166', 3.4);
  line(ctx, x, y + 14, x, y + 34, '#ffd166', 3.4);
  circ(ctx, x, y, 3.4, '#ffd166');
}

function drawTitle(ctx, state, now) {
  ctx.fillStyle = 'rgba(24,16,44,0.72)'; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  glow(ctx, 640, 250, 330, 'rgba(255,209,102,0.35)');
  text(ctx, TITLE, 640, 196, 92, '#ffd166', 'center', 800, 'Georgia, serif');
  text(ctx, TAGLINE, 640, 262, 34, '#fdf6e3', 'center', 400, 'Georgia, serif');
  text(ctx, 'Two pictures, almost twins. Click every difference before the bar runs out.',
    640, 322, 22, '#cbb8e8', 'center', 400, 'Verdana, sans-serif');
  const cards = [
    ['The Reading Nook', '8 differences'],
    ['Lantern Market Lane', '9 differences'],
    ['Harbor at Dawn', '10 differences'],
    ['The Rainy Station', '11 differences'],
  ];
  cards.forEach(([name, sub], i) => {
    const x = 66 + i * 294;
    fillRR(ctx, x, 356, 272, 84, 16, '#3d2c63');
    ctx.strokeStyle = ['#e9b44c', '#ff8fa3', '#8ecae6', '#a8dadc'][i]; ctx.lineWidth = 2.6;
    rr(ctx, x, 356, 272, 84, 16); ctx.stroke();
    text(ctx, name, x + 136, 388, 20, '#fdf6e3', 'center', 700, 'Georgia, serif');
    text(ctx, sub, x + 136, 416, 16, '#cbb8e8', 'center', 400, 'Verdana, sans-serif');
  });
  drawPrimary(ctx, 'START HUNTING', now);
  text(ctx, KEYS_HELP, 640, 580, 17, '#9a86c4', 'center', 400, 'Verdana, sans-serif');
  text(ctx, 'Wrong clicks cost 5 seconds · hints cost 150 points · streaks pay extra',
    640, 612, 17, '#9a86c4', 'center', 400, 'Verdana, sans-serif');
}

function drawOverlay(ctx, heading, sub, buttonLabel) {
  ctx.fillStyle = 'rgba(24,16,44,0.66)'; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  fillRR(ctx, 330, 220, 620, 330, 24, '#322452');
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; rr(ctx, 330, 220, 620, 330, 24); ctx.stroke();
  star(ctx, 640, 288, 30, '#ffd166');
  text(ctx, heading, 640, 356, 44, '#fdf6e3', 'center', 800, 'Georgia, serif');
  // wrap the sub line by hand at ~58 chars
  const words = sub.split(' '); const lines = [''];
  for (const w of words) {
    if ((lines[lines.length - 1] + ' ' + w).trim().length > 56) lines.push(w);
    else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim();
  }
  lines.forEach((ln, i) => text(ctx, ln, 640, 404 + i * 28, 20, '#cbb8e8', 'center', 400, 'Verdana, sans-serif'));
  drawPrimary(ctx, buttonLabel, 0);
}

function drawPrimary(ctx, label, now) {
  const b = BUTTONS.primary;
  const pulse = now ? 1 + Math.sin(now * 4) * 0.02 : 1;
  ctx.save(); ctx.translate(b.x + b.w / 2, b.y + b.h / 2); ctx.scale(pulse, pulse);
  fillRR(ctx, -b.w / 2, -b.h / 2, b.w, b.h, 18, '#e9b44c');
  text(ctx, label, 0, 2, 27, '#3a2a10', 'center', 800, 'Verdana, sans-serif');
  ctx.restore();
}

// Twin Lens: a 2.1x magnifier that follows the pointer / aim, so subtle
// differences stay fair on small screens without giving the answer away.
function drawLens(ctx, state, aim, now) {
  const sc = scene(state);
  const ox = aim.panel === 0 ? PANEL.leftX : PANEL.rightX;
  const cx = ox + aim.x, cy = PANEL.top + aim.y, R = 94, zoom = 2.1;
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  ctx.translate(cx, cy); ctx.scale(zoom, zoom); ctx.translate(-aim.x, -aim.y);
  sc.paint(ctx, aim.panel === 1 ? new Set(sc.diffs.map((d) => d.id)) : new Set());
  drawMarkers(ctx, state, now);
  ctx.restore();
  ring(ctx, cx, cy, R, 'rgba(255,255,255,0.9)', 8);
  ring(ctx, cx, cy, R, '#ffd166', 4.5);
  line(ctx, cx + R * 0.72, cy + R * 0.72, cx + R * 1.25, cy + R * 1.25, '#ffd166', 13);
  circ(ctx, cx, cy, 3.5, '#e63950');
  fillRR(ctx, cx - 52, cy - R - 30, 104, 24, 12, 'rgba(36,27,56,0.92)');
  text(ctx, 'TWIN LENS 2.1x', cx, cy - R - 18, 13, '#ffd166', 'center', 800, 'Verdana, sans-serif');
}
