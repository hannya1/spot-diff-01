// Scene 4 — Rainy Station: the final, busiest twin hunt (11 differences).
import { fillRR, circ, ell, poly, line, text, vGrad, glow, star, seeded } from './draw-kit.js';

export const stationScene = {
  id: 'station',
  name: 'The Rainy Station',
  sub: 'Scene 4 of 4 · final hunt',
  seconds: 150,
  diffs: [
    { id: 'sign', x: 132, y: 74, r: 42, label: 'the platform number changed' },
    { id: 'board', x: 330, y: 72, r: 44, label: 'the destination board changed' },
    { id: 'clock', x: 512, y: 78, r: 40, label: 'the station clock jumped' },
    { id: 'signal', x: 562, y: 190, r: 36, label: 'the signal light changed' },
    { id: 'lamp', x: 58, y: 196, r: 40, label: 'the platform lamp changed colour' },
    { id: 'stripe', x: 318, y: 292, r: 46, label: 'the train stripe changed colour' },
    { id: 'passenger', x: 196, y: 238, r: 40, label: 'a passenger gained a hat' },
    { id: 'poster', x: 522, y: 318, r: 42, label: 'the poster moon became a sun' },
    { id: 'suitcase', x: 112, y: 438, r: 42, label: 'a suitcase sticker vanished' },
    { id: 'umbrella', x: 262, y: 420, r: 44, label: 'the umbrella changed colour' },
    { id: 'cat', x: 452, y: 462, r: 42, label: 'the station cat vanished' },
  ],
  paint(ctx, alt) {
    const has = (id) => alt.has(id);
    vGrad(ctx, 0, 0, 600, 520, [[0, '#2e3a5c'], [0.45, '#54648a'], [1, '#8a7a72']]);
    paintRain(ctx);
    paintBuilding(ctx, has);
    paintTrain(ctx, has);
    paintPlatform(ctx, has);
  },
};

function paintRain(ctx) {
  const rnd = seeded(97);
  ctx.strokeStyle = 'rgba(190,220,255,0.45)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 620 - 10, y = rnd() * 500;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 18); ctx.stroke();
  }
  glow(ctx, 512, 78, 70, 'rgba(255,220,150,0.35)');
}

function paintBuilding(ctx, has) {
  fillRR(ctx, 0, 118, 600, 150, 0, '#6b5878');
  poly(ctx, [[-10, 126], [90, 62], [510, 62], [610, 126]], '#3d3358');
  for (let i = 0; i < 6; i++) {
    const x = 28 + i * 96;
    fillRR(ctx, x, 150, 62, 92, 28, i % 2 ? '#f2c879' : '#e8b06a');
    line(ctx, x + 31, 150, x + 31, 242, '#6b5878', 5);
    line(ctx, x, 196, x + 62, 196, '#6b5878', 5);
  }
  // platform sign + departure board + clock
  fillRR(ctx, 52, 48, 160, 52, 10, '#fdf6e3');
  text(ctx, has('sign') ? 'PLATFORM 3' : 'PLATFORM 2', 132, 74, 23, '#3d3358', 'center', 800, 'Verdana, sans-serif');
  fillRR(ctx, 238, 42, 184, 60, 10, '#232946');
  text(ctx, has('board') ? 'DUSK CITY  07:10' : 'DAWN CITY  07:10', 330, 64, 19, '#ffd166', 'center', 800, 'Verdana, sans-serif');
  text(ctx, 'ON TIME · TRACK 2', 330, 88, 14, '#a8dadc', 'center', 700, 'Verdana, sans-serif');
  circ(ctx, 512, 78, 36, '#fdf6e3'); circ(ctx, 512, 78, 31, '#fffaf0');
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    circ(ctx, 512 + Math.cos(a) * 25, 78 + Math.sin(a) * 25, 2.4, '#3d3358');
  }
  line(ctx, 512, 78, 512, 56, '#3d3358', 5);
  line(ctx, 512, 78, has('clock') ? 488 : 534, has('clock') ? 92 : 88, '#e63950', 4);
  circ(ctx, 512, 78, 4, '#3d3358');
  // lamp + signal
  line(ctx, 58, 150, 58, 300, '#2b2440', 7);
  glow(ctx, 58, 196, 46, has('lamp') ? 'rgba(140,220,255,0.5)' : 'rgba(255,209,102,0.55)');
  circ(ctx, 58, 196, 17, has('lamp') ? '#8ecae6' : '#ffd166');
  fillRR(ctx, 544, 150, 36, 82, 9, '#232946');
  circ(ctx, 562, 172, 11, has('signal') ? '#e63950' : '#5a3a44');
  circ(ctx, 562, 204, 11, has('signal') ? '#2e5a44' : '#2ecc71');
  line(ctx, 562, 232, 562, 310, '#2b2440', 7);
}

function paintTrain(ctx, has) {
  fillRR(ctx, 92, 202, 416, 128, 26, '#3a7ca5');
  fillRR(ctx, 92, 202, 416, 34, 16, '#2e6390');
  fillRR(ctx, 92, 278, 416, 28, 8, has('stripe') ? '#e63950' : '#ffd166');
  for (let i = 0; i < 5; i++) {
    const x = 116 + i * 78;
    fillRR(ctx, x, 216, 58, 48, 10, '#ffe8b3');
    // passengers: heads, one gains a hat in the twin
    circ(ctx, x + 29, 246, 13, ['#f2c19b', '#c98a5e', '#f2c19b', '#8a5a3b', '#f2c19b'][i]);
    ell(ctx, x + 29, 234, 14, 7, ['#3d3358', '#6b4226', '#232946', '#111111', '#7a4a2b'][i]);
    if (i === 1 && has('passenger')) {
      fillRR(ctx, x + 8, 220, 42, 8, 4, '#e63950');
      fillRR(ctx, x + 17, 204, 24, 18, 5, '#e63950');
    }
    circ(ctx, x + 24, 246, 2.2, '#333333'); circ(ctx, x + 34, 246, 2.2, '#333333');
  }
  fillRR(ctx, 452, 216, 42, 96, 10, '#2e6390');
  circ(ctx, 473, 264, 7, '#ffd166');
  for (const x of [150, 240, 360, 450]) {
    circ(ctx, x, 338, 20, '#232946'); circ(ctx, x, 338, 9, '#8a8fa8');
  }
  line(ctx, 40, 360, 560, 360, '#3a3a4a', 6);
  for (let x = 52; x < 560; x += 36) line(ctx, x, 352, x - 8, 368, '#6b5878', 7);
  // poster on the wall, right of the train
  fillRR(ctx, 488, 272, 68, 92, 6, '#fdf6e3');
  if (has('poster')) { circ(ctx, 522, 306, 19, '#ffd166'); star(ctx, 522, 306, 26, 'rgba(244,162,89,0.55)'); }
  else {
    circ(ctx, 522, 306, 19, '#3d5a99'); circ(ctx, 531, 300, 16, '#fdf6e3');
    star(ctx, 500, 286, 5, '#ffd166'); star(ctx, 544, 330, 5, '#ffd166');
  }
  text(ctx, 'RIDE', 522, 348, 15, '#3d3358', 'center', 800, 'Verdana, sans-serif');
}

function paintPlatform(ctx, has) {
  vGrad(ctx, 0, 368, 600, 152, [[0, '#7a6a72'], [1, '#574a5e']]);
  for (let i = 0; i < 8; i++) ell(ctx, 50 + i * 74, 486 + (i % 3) * 10, 30, 6, 'rgba(190,220,255,0.35)');
  // bench + waiting traveller with umbrella
  fillRR(ctx, 196, 448, 150, 14, 6, '#6b4226');
  fillRR(ctx, 206, 462, 12, 34, 4, '#4a2e1a'); fillRR(ctx, 324, 462, 12, 34, 4, '#4a2e1a');
  circ(ctx, 262, 404, 16, '#f2c19b');
  fillRR(ctx, 240, 418, 44, 40, 12, '#4361ee');
  poly(ctx, [[198, 420], [262, 372], [326, 420], [296, 406], [262, 420], [228, 406]],
    has('umbrella') ? '#2a9d8f' : '#e63950');
  line(ctx, 262, 372, 262, 448, '#333333', 4);
  // suitcases
  fillRR(ctx, 66, 408, 92, 62, 12, '#b5651d');
  line(ctx, 92, 408, 92, 470, '#7a4310', 6); line(ctx, 132, 408, 132, 470, '#7a4310', 6);
  if (!has('suitcase')) { star(ctx, 112, 438, 15, '#ffd166'); circ(ctx, 112, 438, 6, '#e63950'); }
  fillRR(ctx, 84, 386, 56, 24, 8, '#2a9d8f');
  // cat on a crate (missing in twin)
  fillRR(ctx, 408, 468, 92, 40, 6, '#8a6a45');
  line(ctx, 408, 488, 500, 488, '#6b4e2e', 5);
  if (!has('cat')) {
    ell(ctx, 452, 458, 30, 17, '#2b2440');
    circ(ctx, 428, 444, 15, '#2b2440');
    poly(ctx, [[418, 434], [422, 420], [430, 432]], '#2b2440');
    poly(ctx, [[432, 432], [440, 420], [442, 434]], '#2b2440');
    circ(ctx, 423, 444, 2.6, '#ffd166'); circ(ctx, 433, 444, 2.6, '#ffd166');
    ctx.strokeStyle = '#2b2440'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(480, 458); ctx.quadraticCurveTo(502, 436, 492, 420); ctx.stroke();
  }
  // pigeons
  for (const [x, y] of [[352, 486], [384, 498], [560, 478]]) {
    ell(ctx, x, y, 13, 9, '#9aa5b8'); circ(ctx, x + 11, y - 7, 6, '#7a8699');
    poly(ctx, [[x + 16, y - 7], [x + 23, y - 5], [x + 16, y - 3]], '#e9b44c');
  }
}
