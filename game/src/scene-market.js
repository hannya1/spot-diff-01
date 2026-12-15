// Scene 2 — Lantern Market Lane: a night market, nine differences.
import { rr, fillRR, circ, ell, poly, line, text, vGrad, glow, star, seeded } from './draw-kit.js';

export const marketScene = {
  id: 'market',
  name: 'Lantern Market Lane',
  sub: 'Scene 2 of 3 · busier',
  seconds: 140,
  diffs: [
    { id: 'lantern', x: 300, y: 84, r: 40, label: 'the middle lantern changed colour' },
    { id: 'sign', x: 128, y: 196, r: 44, label: 'the noodle sign changed its word' },
    { id: 'awning', x: 452, y: 176, r: 46, label: 'an awning lost its stripes' },
    { id: 'oranges', x: 150, y: 398, r: 42, label: 'the orange pile shrank' },
    { id: 'price', x: 470, y: 330, r: 38, label: 'a price tag changed its number' },
    { id: 'window', x: 528, y: 96, r: 40, label: 'a window went dark' },
    { id: 'umbrella', x: 316, y: 330, r: 44, label: 'the umbrella changed colour' },
    { id: 'cat', x: 520, y: 452, r: 42, label: 'a cat appeared on the crates' },
    { id: 'bulb', x: 84, y: 120, r: 38, label: 'a string bulb went out' },
  ],
  paint(ctx, alt) {
    const has = (id) => alt.has(id);
    vGrad(ctx, 0, 0, 600, 520, [[0, '#1c2340'], [0.55, '#2c2a52'], [1, '#46355e']]);
    const rnd = seeded(41);
    for (let i = 0; i < 40; i++) star(ctx, rnd() * 600, rnd() * 150, 2, '#cfd8ff');
    circ(ctx, 552, 44, 20, '#f6e7bd'); circ(ctx, 562, 38, 17, '#20264a');
    // back buildings
    paintBuilding(ctx, 0, 70, 120, 300, '#33305e', has, false);
    paintBuilding(ctx, 470, 46, 130, 330, '#3a3163', has, true);
    paintBuilding(ctx, 210, 96, 170, 260, '#2c2a52', has, false);
    // street
    vGrad(ctx, 0, 430, 600, 90, [[0, '#4a3a5e'], [1, '#33284a']]);
    for (let i = 0; i < 8; i++) ell(ctx, 40 + i * 76, 462 + (i % 2) * 26, 34, 8, 'rgba(255,214,150,0.10)');
    for (let i = 0; i < 10; i++) line(ctx, i * 66, 432, i * 66 - 30, 520, 'rgba(0,0,0,0.25)', 3);
    paintLanternStrings(ctx, has);
    paintNoodleStall(ctx, has);
    paintFruitStall(ctx, has);
    paintWalker(ctx, has);
    paintCrates(ctx, has);
    // hanging sign boards right
    fillRR(ctx, 500, 210, 76, 44, 6, '#7c4a2d');
    text(ctx, 'SPICE', 538, 232, 19, '#ffd166');
    line(ctx, 512, 210, 512, 196, '#5d3a22', 4); line(ctx, 564, 210, 564, 196, '#5d3a22', 4);
    // steam pots centre-left
    ell(ctx, 262, 442, 30, 12, '#8d99ae'); fillRR(ctx, 234, 442, 56, 30, 6, '#6c7a89');
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3.4;
    for (const dx of [-14, 0, 14]) {
      ctx.beginPath(); ctx.moveTo(262 + dx, 428);
      ctx.quadraticCurveTo(254 + dx, 412, 264 + dx, 398); ctx.stroke();
    }
  },
};

function paintBuilding(ctx, x, y, w, h, color, has, isRight) {
  fillRR(ctx, x, y, w, h, 4, color);
  poly(ctx, [[x - 6, y + 4], [x + w / 2, y - 26], [x + w + 6, y + 4]], '#241f42');
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const wx = x + 16 + col * (w - 40) / 2, wy = y + 30 + row * 62;
      if (wy > y + h - 40) continue;
      let lit = (row * 3 + col + (isRight ? 1 : 0)) % 3 !== 0;
      if (isRight && row === 0 && col === 1) lit = !has('window');
      fillRR(ctx, wx, wy, 24, 34, 3, lit ? '#ffd166' : '#1a1836');
      if (lit) { glow(ctx, wx + 12, wy + 17, 26, 'rgba(255,209,102,0.35)'); fillRR(ctx, wx, wy, 24, 34, 3, '#ffd166'); }
      line(ctx, wx + 12, wy, wx + 12, wy + 34, 'rgba(60,40,20,0.5)', 2.4);
    }
  }
}

function lantern(ctx, x, y, r, color, rib) {
  glow(ctx, x, y, r * 2.1, 'rgba(255,190,110,0.4)');
  ell(ctx, x, y, r, r * 0.86, color);
  ctx.strokeStyle = rib; ctx.lineWidth = 2;
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.abs(f) * r + 2, r * 0.86, 0, 0, Math.PI * 2); ctx.stroke();
  }
  fillRR(ctx, x - 9, y - r * 0.86 - 6, 18, 8, 3, '#8a5a1e');
  fillRR(ctx, x - 9, y + r * 0.86 - 2, 18, 8, 3, '#8a5a1e');
  line(ctx, x, y + r * 0.86 + 6, x, y + r * 0.86 + 22, '#e9b44c', 3);
  circ(ctx, x, y + r * 0.86 + 26, 4, '#e9b44c');
}

function paintLanternStrings(ctx, has) {
  // two sagging strings of small bulbs
  for (const [y0, sag, seed] of [[58, 46, 5], [108, 40, 9]]) {
    ctx.strokeStyle = 'rgba(10,8,30,0.8)'; ctx.lineWidth = 2.4; ctx.beginPath();
    ctx.moveTo(0, y0); ctx.quadraticCurveTo(300, y0 + sag * 2, 600, y0 - 8); ctx.stroke();
    const cols = ['#ffd166', '#ff8fa3', '#8ecae6', '#b7e4a8'];
    for (let i = 0; i < 15; i++) {
      const t = (i + 0.5) / 15;
      const x = t * 600;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 8);
      const isTarget = y0 === 108 && i === 1; // bulb near x=60..100,y~120
      if (isTarget && has('bulb')) { circ(ctx, x, y + 8, 6, '#3a3a55'); continue; }
      glow(ctx, x, y + 8, 17, 'rgba(255,214,130,0.5)');
      circ(ctx, x, y + 8, 5.6, cols[(i + seed) % 4]);
    }
  }
  // three big lanterns
  line(ctx, 150, 66, 150, 92, '#14122e', 3); lantern(ctx, 150, 122, 27, '#e4572e', 'rgba(120,40,10,0.55)');
  line(ctx, 300, 40, 300, 58, '#14122e', 3);
  lantern(ctx, 300, 84, 30, has('lantern') ? '#2a9d8f' : '#e63950', 'rgba(90,20,30,0.5)');
  line(ctx, 448, 62, 448, 88, '#14122e', 3); lantern(ctx, 448, 118, 27, '#f4a259', 'rgba(140,70,20,0.55)');
}

function paintNoodleStall(ctx, has) {
  // left stall: counter, awning, sign, bowls
  fillRR(ctx, 36, 330, 196, 118, 6, '#7c4a2d');
  fillRR(ctx, 36, 330, 196, 16, 6, '#9a6238');
  for (let i = 0; i < 5; i++) line(ctx, 56 + i * 42, 352, 56 + i * 42, 442, 'rgba(60,32,14,0.4)', 3);
  // awning stripes
  for (let i = 0; i < 7; i++) {
    poly(ctx, [[26 + i * 32, 238], [58 + i * 32, 238], [66 + i * 32, 206], [34 + i * 32, 206]],
      i % 2 ? '#f3e5c8' : '#c0392b');
    ell(ctx, 42 + i * 32, 240, 16, 8, i % 2 ? '#f3e5c8' : '#c0392b');
  }
  line(ctx, 48, 238, 48, 332, '#5d3a22', 7); line(ctx, 220, 238, 220, 332, '#5d3a22', 7);
  // sign
  fillRR(ctx, 62, 166, 132, 44, 8, '#fdf6e3');
  fillRR(ctx, 62, 166, 132, 44, 8, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 4; rr(ctx, 62, 166, 132, 44, 8); ctx.stroke();
  text(ctx, has('sign') ? 'SOUP' : 'NOODLE', 128, 189, has('sign') ? 27 : 25, '#c0392b', 'center', 800, 'Verdana, sans-serif');
  // cook silhouette behind counter
  circ(ctx, 92, 292, 19, '#e8b48c');
  poly(ctx, [[72, 282], [112, 282], [104, 262], [80, 262]], '#fdf6e3');
  fillRR(ctx, 70, 310, 46, 34, 10, '#38648f');
  circ(ctx, 86, 292, 2.6, '#33302e'); circ(ctx, 99, 292, 2.6, '#33302e');
  ctx.strokeStyle = '#a05a3c'; ctx.lineWidth = 2.6; ctx.beginPath();
  ctx.arc(92, 298, 6, 0.2, Math.PI - 0.2); ctx.stroke();
  // bowls + steam on counter
  for (const bx of [140, 182]) {
    poly(ctx, [[bx - 20, 318], [bx + 20, 318], [bx + 12, 334], [bx - 12, 334]], '#fdf6e3');
    ell(ctx, bx, 318, 20, 6, '#f4a259');
    line(ctx, bx + 6, 314, bx + 22, 296, '#8a5a1e', 3.4);
    line(ctx, bx + 12, 316, bx + 28, 300, '#8a5a1e', 3.4);
  }
  // stools
  for (const sx of [84, 150, 206]) { ell(ctx, sx, 466, 22, 8, '#c0392b'); line(ctx, sx, 470, sx, 494, '#5d3a22', 6); }
}

function paintFruitStall(ctx, has) {
  // right stall with striped awning (diff) + fruit crates
  for (let i = 0; i < 6; i++) {
    const col = has('awning') ? '#2a9d8f' : (i % 2 ? '#f3e5c8' : '#2a9d8f');
    poly(ctx, [[356 + i * 38, 196], [394 + i * 38, 196], [402 + i * 38, 162], [364 + i * 38, 162]], col);
    ell(ctx, 375 + i * 38, 198, 19, 9, col);
  }
  line(ctx, 372, 196, 372, 330, '#5d3a22', 7); line(ctx, 566, 196, 566, 330, '#5d3a22', 7);
  fillRR(ctx, 356, 330, 228, 20, 6, '#9a6238');
  fillRR(ctx, 356, 350, 228, 98, 6, '#7c4a2d');
  // fruit rows on counter
  fruitPile(ctx, 404, 330, '#e4572e', 4);       // apples-ish
  fruitPile(ctx, 470, 330, '#ffd166', 4);       // lemons
  fruitPile(ctx, 536, 330, '#7d5ba6', 4);       // plums
  // price tags
  for (const [tx, label] of [[404, '5'], [470, has('price') ? '9' : '3'], [536, '7']]) {
    fillRR(ctx, tx - 15, 312, 30, 26, 4, '#fdf6e3');
    text(ctx, label, tx, 326, 19, '#c0392b', 'center', 800, 'Verdana, sans-serif');
  }
  // seller
  circ(ctx, 500, 268, 18, '#c98a5e');
  ell(ctx, 500, 252, 26, 9, '#e9b44c'); fillRR(ctx, 484, 236, 32, 18, 8, '#e9b44c');
  fillRR(ctx, 478, 286, 46, 46, 10, '#b84a5e');
  circ(ctx, 494, 268, 2.6, '#33302e'); circ(ctx, 506, 268, 2.6, '#33302e');
  // orange crate front-left of market (diff pile) + greens crate
  crate(ctx, 96, 412, 108, 62);
  const oranges = has('oranges') ? 5 : 11;
  const spots = [[118, 404], [142, 398], [166, 404], [130, 386], [154, 384], [178, 390],
    [118, 420], [146, 418], [174, 420], [134, 404], [162, 402]];
  for (let i = 0; i < oranges; i++) {
    circ(ctx, spots[i][0], spots[i][1], 14, '#f28c28');
    circ(ctx, spots[i][0] - 4, spots[i][1] - 5, 4, 'rgba(255,255,255,0.5)');
    ell(ctx, spots[i][0] + 5, spots[i][1] - 13, 6, 3.4, '#4e7d4a', 0.6);
  }
  crate(ctx, 228, 420, 92, 54);
  for (let i = 0; i < 7; i++) circ(ctx, 246 + (i % 4) * 24, 414 + Math.floor(i / 4) * 18, 13, '#6fae5e');
}

function fruitPile(ctx, cx, baseY, color, rows) {
  for (let r = 0; r < rows; r++) {
    const n = rows - r;
    for (let i = 0; i < n; i++) {
      const x = cx + (i - (n - 1) / 2) * 21, y = baseY - 11 - r * 17;
      circ(ctx, x, y, 11.5, color);
      circ(ctx, x - 3.5, y - 4, 3.4, 'rgba(255,255,255,0.55)');
    }
  }
}

function crate(ctx, x, y, w, h) {
  fillRR(ctx, x, y, w, h, 5, '#9a6238');
  for (let i = 1; i < 3; i++) line(ctx, x + 4, y + (h / 3) * i, x + w - 4, y + (h / 3) * i, 'rgba(60,32,14,0.55)', 4);
  line(ctx, x + 6, y + 4, x + 6, y + h - 4, 'rgba(60,32,14,0.55)', 4);
  line(ctx, x + w - 6, y + 4, x + w - 6, y + h - 4, 'rgba(60,32,14,0.55)', 4);
}

function paintWalker(ctx, has) {
  // shopper with umbrella, centre
  const umb = has('umbrella') ? '#e9b44c' : '#e63950';
  ctx.fillStyle = umb; ctx.beginPath();
  ctx.arc(316, 330, 62, Math.PI, 0); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 6; i++) ell(ctx, 262 + i * 21.6, 331, 11, 7, umb);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3;
  for (const dx of [-40, -14, 14, 40]) { ctx.beginPath(); ctx.moveTo(316, 272); ctx.lineTo(316 + dx, 330); ctx.stroke(); }
  line(ctx, 316, 268, 316, 404, '#3a2e2e', 5);
  circ(ctx, 316, 356, 17, '#e8b48c');
  poly(ctx, [[298, 348], [334, 348], [328, 330], [304, 330]], '#33302e'); // hair cap
  fillRR(ctx, 292, 374, 50, 62, 14, '#38648f');
  fillRR(ctx, 292, 374, 50, 16, 8, '#2c5276');
  line(ctx, 296, 436, 288, 486, '#2e2a3a', 13); line(ctx, 336, 436, 346, 486, '#2e2a3a', 13);
  ell(ctx, 284, 490, 14, 6, '#fdf6e3'); ell(ctx, 350, 490, 14, 6, '#fdf6e3');
  // shopping bag
  fillRR(ctx, 252, 402, 38, 46, 5, '#e9b44c');
  ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 4; ctx.beginPath();
  ctx.arc(271, 402, 13, Math.PI, 0); ctx.stroke();
  circ(ctx, 264, 398, 9, '#6fae5e'); circ(ctx, 280, 396, 8, '#e4572e');
}

function paintCrates(ctx, has) {
  crate(ctx, 452, 452, 64, 48); crate(ctx, 516, 452, 64, 48); crate(ctx, 484, 406, 64, 48);
  for (let i = 0; i < 5; i++) circ(ctx, 498 + i * 13, 402, 10, '#c65b6d');
  if (has('cat')) {
    // black cat sitting on the top crate
    ell(ctx, 520, 438, 20, 24, '#23202e');
    circ(ctx, 520, 408, 15, '#23202e');
    poly(ctx, [[508, 400], [506, 384], [518, 394]], '#23202e');
    poly(ctx, [[522, 394], [534, 384], [532, 400]], '#23202e');
    circ(ctx, 514, 408, 2.8, '#ffd166'); circ(ctx, 526, 408, 2.8, '#ffd166');
    ctx.strokeStyle = '#23202e'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(538, 452); ctx.quadraticCurveTo(562, 440, 556, 414); ctx.stroke();
  } else {
    // stacked bowls where the cat would sit
    for (let i = 0; i < 3; i++) {
      poly(ctx, [[500, 448 - i * 13], [540, 448 - i * 13], [532, 460 - i * 13], [508, 460 - i * 13]], i % 2 ? '#8ecae6' : '#fdf6e3');
    }
  }
  // barrels far right bottom
  fillRR(ctx, 566, 462, 30, 44, 8, '#7c4a2d');
  line(ctx, 566, 476, 596, 476, '#5d3a22', 4); line(ctx, 566, 494, 596, 494, '#5d3a22', 4);
}
