// Scene 1 — The Reading Nook: a warm room at dusk, eight differences.
import { rr, fillRR, circ, ring, ell, poly, line, text, vGrad, glow, star, seeded } from './draw-kit.js';

export const nookScene = {
  id: 'nook',
  name: 'The Reading Nook',
  sub: 'Scene 1 of 4 · warm-up',
  seconds: 150,
  diffs: [
    { id: 'moon', x: 128, y: 108, r: 42, label: 'the moon changed phase' },
    { id: 'clock', x: 306, y: 104, r: 40, label: 'the clock tells another time' },
    { id: 'shade', x: 398, y: 238, r: 44, label: 'the lamp shade changed colour' },
    { id: 'mug', x: 196, y: 386, r: 38, label: 'a mug vanished from the table' },
    { id: 'book', x: 486, y: 150, r: 40, label: 'one tall book changed colour' },
    { id: 'tail', x: 476, y: 492, r: 40, label: 'the cat lost its white tail tip' },
    { id: 'picture', x: 278, y: 196, r: 42, label: 'the picture turned to night' },
    { id: 'yarn', x: 262, y: 492, r: 38, label: 'the yarn ball changed colour' },
  ],
  paint(ctx, alt) {
    const has = (id) => alt.has(id);
    vGrad(ctx, 0, 0, 600, 520, [[0, '#f3d9b8'], [0.62, '#eec39a'], [1, '#dfa878']]);
    // wallpaper sprigs
    const rnd = seeded(7);
    ctx.fillStyle = 'rgba(180,120,70,0.16)';
    for (let i = 0; i < 46; i++) { const x = rnd() * 600, y = rnd() * 360; ell(ctx, x, y, 3, 6, 'rgba(180,120,70,0.16)', 0.6); }
    // floor
    vGrad(ctx, 0, 428, 600, 92, [[0, '#9a5f38'], [1, '#7c4726']]);
    for (let i = 0; i < 7; i++) line(ctx, 0, 442 + i * 13, 600, 442 + i * 13, 'rgba(60,32,14,0.35)', 2);
    for (let i = 0; i < 9; i++) line(ctx, i * 74 + 20, 428, i * 74 - 14, 520, 'rgba(60,32,14,0.25)', 2);
    fillRR(ctx, 0, 420, 600, 10, 2, '#c98d5a');
    // string lights
    ctx.strokeStyle = 'rgba(90,55,30,0.7)'; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(8, 26); ctx.quadraticCurveTo(300, 74, 592, 22); ctx.stroke();
    const bulbCols = ['#ffd166', '#ff8fa3', '#8ecae6', '#b7e4a8', '#ffb703'];
    for (let i = 0; i < 13; i++) {
      const t = i / 12, x = 16 + t * 568, y = 28 + Math.sin(t * Math.PI) * 34 - t * 4;
      line(ctx, x, y - 6, x, y + 3, '#6b4423', 2);
      glow(ctx, x, y + 10, 20, 'rgba(255,214,130,0.55)');
      circ(ctx, x, y + 10, 6, bulbCols[i % bulbCols.length]);
    }
    paintWindow(ctx, has);
    paintPicture(ctx, has);
    paintClock(ctx, has);
    paintShelf(ctx, has);
    paintLamp(ctx, has);
    // rug
    ell(ctx, 300, 486, 205, 34, '#a63d4f');
    ell(ctx, 300, 486, 172, 26, '#c65b6d');
    ell(ctx, 300, 486, 128, 18, '#e8b4a0');
    for (let i = 0; i < 11; i++) circ(ctx, 150 + i * 30, 486, 4, '#f3d9b8');
    paintChair(ctx);
    paintTable(ctx, has);
    paintPlant(ctx);
    paintCat(ctx, has);
    // yarn ball + strand
    const yarn = has('yarn') ? '#4a7fb5' : '#e56b9a';
    circ(ctx, 262, 492, 17, yarn);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
    for (const a of [-0.7, -0.25, 0.25, 0.7]) {
      ctx.beginPath(); ctx.arc(262, 492, 13, a, a + 2.2); ctx.stroke();
    }
    ctx.strokeStyle = yarn; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(276, 500); ctx.quadraticCurveTo(310, 512, 338, 498); ctx.stroke();
    // slippers
    ell(ctx, 196, 506, 22, 8, '#5b7a99'); ell(ctx, 240, 510, 22, 8, '#5b7a99');
    circ(ctx, 184, 501, 7, '#f3d9b8'); circ(ctx, 228, 505, 7, '#f3d9b8');
  },
};

function paintWindow(ctx, has) {
  fillRR(ctx, 52, 52, 176, 252, 14, '#7c4a2d');
  vGrad(ctx, 64, 64, 152, 228, [[0, '#1d2a52'], [0.7, '#33507e'], [1, '#5b7fa6']]);
  ctx.save(); rr(ctx, 64, 64, 152, 228, 8); ctx.clip();
  const rnd = seeded(21);
  for (let i = 0; i < 34; i++) star(ctx, 70 + rnd() * 140, 70 + rnd() * 150, 2.4, '#ffe9b0');
  // hills + rooftops
  poly(ctx, [[64, 292], [64, 238], [120, 212], [168, 240], [216, 222], [216, 292]], '#16233f');
  for (const [x, y] of [[92, 258], [140, 248], [184, 262]]) fillRR(ctx, x, y, 12, 14, 2, '#ffd166');
  if (has('moon')) {
    circ(ctx, 128, 108, 27, '#f6e7bd');
    circ(ctx, 142, 100, 24, '#24365e');
  } else {
    glow(ctx, 128, 108, 58, 'rgba(246,231,189,0.6)');
    circ(ctx, 128, 108, 28, '#f6e7bd');
    circ(ctx, 118, 100, 6, '#e3d0a2'); circ(ctx, 138, 118, 5, '#e3d0a2'); circ(ctx, 132, 96, 4, '#e3d0a2');
    circ(ctx, 114, 112, 3, '#2b2b2b'); circ(ctx, 130, 112, 3, '#2b2b2b');
    ctx.strokeStyle = '#8a6d3b'; ctx.lineWidth = 2.4; ctx.beginPath();
    ctx.arc(122, 118, 7, 0.25, Math.PI - 0.25); ctx.stroke();
  }
  ctx.restore();
  line(ctx, 140, 64, 140, 292, '#7c4a2d', 7); line(ctx, 64, 178, 216, 178, '#7c4a2d', 7);
  fillRR(ctx, 44, 300, 192, 12, 4, '#8a5732');
  // curtains
  for (const side of [0, 1]) {
    const x = side === 0 ? 40 : 196;
    poly(ctx, [[x, 44], [x + 44, 44], [x + 34, 200], [x + 40, 312], [x + 6, 312], [x + 12, 190]], '#b84a5e');
    for (let i = 0; i < 5; i++) circ(ctx, x + 14 + (i % 2) * 16, 84 + i * 44, 4.5, '#f3c6cf');
    fillRR(ctx, x + 4, 196, 38, 12, 6, '#e9b44c');
  }
  line(ctx, 32, 42, 248, 42, '#6b4423', 6);
  circ(ctx, 30, 42, 8, '#e9b44c'); circ(ctx, 250, 42, 8, '#e9b44c');
  // plant on sill
  fillRR(ctx, 178, 278, 30, 24, 4, '#c96f4a');
  for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
    ell(ctx, 193 + Math.sin(a) * 20, 262 - Math.cos(a) * 12, 7, 16, '#4e7d4a', a);
  }
}

function paintPicture(ctx, has) {
  fillRR(ctx, 238, 158, 82, 78, 6, '#7c4a2d');
  if (has('picture')) {
    vGrad(ctx, 246, 166, 66, 62, [[0, '#22355e'], [1, '#47648f']]);
    circ(ctx, 292, 184, 11, '#f6e7bd'); circ(ctx, 297, 180, 9, '#2b4370');
    star(ctx, 262, 182, 4, '#ffe9b0'); star(ctx, 272, 200, 3, '#ffe9b0');
    poly(ctx, [[246, 228], [272, 204], [292, 218], [312, 206], [312, 228]], '#1a2a47');
  } else {
    vGrad(ctx, 246, 166, 66, 62, [[0, '#aee2f5'], [1, '#e8f7e0']]);
    circ(ctx, 292, 184, 12, '#ffd166');
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(ctx, 292 + Math.cos(a) * 15, 184 + Math.sin(a) * 15, 292 + Math.cos(a) * 20, 184 + Math.sin(a) * 20, '#f4a259', 3);
    }
    ell(ctx, 266, 188, 15, 7, '#ffffff'); ell(ctx, 278, 184, 11, 6, '#ffffff');
    poly(ctx, [[246, 228], [270, 206], [290, 220], [312, 208], [312, 228]], '#6fae5e');
    circ(ctx, 262, 218, 4, '#e56b9a'); circ(ctx, 300, 222, 4, '#e56b9a');
  }
}

function paintClock(ctx, has) {
  circ(ctx, 306, 104, 40, '#7c4a2d'); circ(ctx, 306, 104, 34, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(ctx, 306 + Math.sin(a) * 28, 104 - Math.cos(a) * 28, i % 3 === 0 ? 3.4 : 2, '#7c4a2d');
  }
  const [hh, mm] = has('clock') ? [9, 20] : [7, 5];
  const ha = ((hh % 12) + mm / 60) / 12 * Math.PI * 2;
  const ma = (mm / 60) * Math.PI * 2;
  line(ctx, 306, 104, 306 + Math.sin(ha) * 18, 104 - Math.cos(ha) * 18, '#33302e', 5);
  line(ctx, 306, 104, 306 + Math.sin(ma) * 26, 104 - Math.cos(ma) * 26, '#33302e', 3.5);
  circ(ctx, 306, 104, 4.5, '#b84a5e');
  // pendulum
  line(ctx, 306, 140, 306, 158, '#7c4a2d', 3); circ(ctx, 306, 163, 8, '#e9b44c');
}

function paintShelf(ctx, has) {
  fillRR(ctx, 428, 58, 156, 330, 8, '#6e452a');
  fillRR(ctx, 438, 68, 136, 310, 5, '#8a5a36');
  const cols = ['#b84a5e', '#4a7fb5', '#e9b44c', '#5e8c61', '#7d5ba6', '#d97b4f', '#3e7d7a', '#c65b6d'];
  const rnd = seeded(33);
  for (let shelf = 0; shelf < 4; shelf++) {
    const baseY = 140 + shelf * 76;
    let x = 446;
    while (x < 556) {
      const w = 13 + rnd() * 9, h = 44 + rnd() * 18;
      let col = cols[Math.floor(rnd() * cols.length)];
      if (shelf === 1 && x > 470 && x < 500) col = has('book') ? '#5e8c61' : '#c0392b';
      fillRR(ctx, x, baseY - h, w, h, 2, col);
      fillRR(ctx, x + 2, baseY - h + 7, w - 4, 3, 1, 'rgba(255,255,255,0.65)');
      fillRR(ctx, x + 2, baseY - 12, w - 4, 3, 1, 'rgba(255,255,255,0.45)');
      x += w + 3;
      if (rnd() < 0.14) x += 14;
    }
    fillRR(ctx, 438, baseY, 136, 9, 3, '#6e452a');
  }
  // globe + tiny plant on top shelf gaps
  circ(ctx, 552, 96, 17, '#7fb3d5');
  ell(ctx, 546, 90, 8, 6, '#5e8c61', 0.5); ell(ctx, 558, 104, 7, 5, '#5e8c61', -0.4);
  line(ctx, 552, 113, 552, 124, '#6e452a', 4); fillRR(ctx, 540, 124, 24, 6, 3, '#6e452a');
  fillRR(ctx, 446, 388, 140, 10, 4, '#5d3a22');
}

function paintLamp(ctx, has) {
  glow(ctx, 398, 248, 96, 'rgba(255,214,130,0.5)');
  line(ctx, 398, 262, 398, 458, '#5d3a22', 7);
  ell(ctx, 398, 464, 34, 9, '#5d3a22');
  const shade = has('shade') ? '#e2725b' : '#2e7d7b';
  poly(ctx, [[366, 262], [430, 262], [416, 206], [380, 206]], shade);
  for (let i = 0; i < 5; i++) line(ctx, 374 + i * 12, 258, 384 + i * 8, 210, 'rgba(255,255,255,0.28)', 3);
  ell(ctx, 398, 262, 32, 7, '#ffd9a0');
  circ(ctx, 398, 252, 9, '#ffe9b0');
}

function paintChair(ctx) {
  // armchair, teal velvet
  fillRR(ctx, 222, 300, 128, 122, 30, '#2e6f6e');
  fillRR(ctx, 238, 316, 96, 92, 24, '#37807e');
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) circ(ctx, 258 + i * 20, 334 + j * 26, 3, '#25605e');
  fillRR(ctx, 206, 356, 44, 92, 20, '#2e6f6e');
  fillRR(ctx, 322, 356, 44, 92, 20, '#2e6f6e');
  fillRR(ctx, 232, 398, 108, 46, 16, '#45a09b');
  // cushion + throw
  fillRR(ctx, 252, 356, 52, 52, 12, '#e9b44c');
  star(ctx, 278, 382, 13, '#b84a5e');
  poly(ctx, [[322, 356], [366, 356], [366, 448], [336, 448], [330, 400]], '#c65b6d');
  for (let i = 0; i < 4; i++) line(ctx, 330 + i * 9, 446, 330 + i * 9, 458, '#e8b4a0', 3);
  // open book on seat
  poly(ctx, [[262, 428], [288, 420], [288, 444], [262, 450]], '#fdf6e3');
  poly(ctx, [[314, 428], [288, 420], [288, 444], [314, 450]], '#f3e5c8');
  for (let i = 0; i < 3; i++) {
    line(ctx, 267, 431 + i * 5, 284, 427 + i * 5, '#b09a7a', 2);
    line(ctx, 292, 427 + i * 5, 309, 431 + i * 5, '#b09a7a', 2);
  }
  fillRR(ctx, 232, 446, 14, 26, 5, '#5d3a22'); fillRR(ctx, 326, 446, 14, 26, 5, '#5d3a22');
}

function paintTable(ctx, has) {
  ell(ctx, 168, 398, 72, 14, '#8a5a36');
  line(ctx, 128, 404, 118, 470, '#6e452a', 8); line(ctx, 208, 404, 218, 470, '#6e452a', 8);
  line(ctx, 168, 406, 168, 466, '#6e452a', 8);
  // teapot
  ell(ctx, 146, 378, 30, 22, '#4a7fb5');
  poly(ctx, [[120, 372], [102, 360], [118, 386]], '#4a7fb5');
  ctx.strokeStyle = '#38648f'; ctx.lineWidth = 6; ctx.beginPath();
  ctx.arc(178, 376, 13, -1.1, 1.1); ctx.stroke();
  circ(ctx, 146, 354, 7, '#38648f');
  circ(ctx, 138, 374, 4, '#ffffff'); circ(ctx, 154, 384, 4, '#ffffff');
  // steam
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3;
  for (const dx of [-8, 6]) {
    ctx.beginPath(); ctx.moveTo(146 + dx, 344);
    ctx.quadraticCurveTo(140 + dx, 330, 148 + dx, 318); ctx.stroke();
  }
  if (!has('mug')) {
    fillRR(ctx, 186, 372, 22, 24, 4, '#e56b9a');
    ctx.strokeStyle = '#c24a7c'; ctx.lineWidth = 4; ctx.beginPath();
    ctx.arc(211, 384, 8, -1.2, 1.2); ctx.stroke();
    ell(ctx, 197, 373, 11, 4, '#6b4423');
    star(ctx, 197, 386, 6, '#ffffff');
  }
  // stacked books under table top edge
  fillRR(ctx, 104, 384, 40, 10, 3, '#7d5ba6'); fillRR(ctx, 108, 374, 34, 10, 3, '#5e8c61');
}

function paintPlant(ctx) {
  poly(ctx, [[34, 452], [86, 452], [78, 502], [42, 502]], '#c96f4a');
  fillRR(ctx, 30, 442, 60, 14, 5, '#b45a38');
  for (let i = 0; i < 7; i++) {
    const a = -1.1 + i * 0.36;
    ell(ctx, 60 + Math.sin(a) * 34, 408 - Math.cos(a) * 26, 11, 30, i % 2 ? '#4e7d4a' : '#5e9c58', a);
  }
  circ(ctx, 44, 396, 6, '#e56b9a'); circ(ctx, 78, 388, 6, '#ffd166');
}

function paintCat(ctx, has) {
  // sleeping ginger cat, curled
  ell(ctx, 430, 484, 52, 24, '#e08a3c');
  ell(ctx, 430, 478, 44, 20, '#eda453');
  for (let i = 0; i < 4; i++) line(ctx, 404 + i * 16, 464, 408 + i * 16, 478, '#c46a24', 5);
  circ(ctx, 390, 474, 21, '#eda453');
  poly(ctx, [[374, 462], [372, 442], [388, 454]], '#e08a3c');
  poly(ctx, [[396, 454], [408, 442], [410, 462]], '#e08a3c');
  poly(ctx, [[377, 458], [376, 448], [384, 454]], '#f3c6cf');
  ctx.strokeStyle = '#7c4a2d'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(382, 474, 5, 0.15, Math.PI - 0.15); ctx.stroke();
  ctx.beginPath(); ctx.arc(398, 474, 5, 0.15, Math.PI - 0.15); ctx.stroke();
  circ(ctx, 390, 482, 3, '#c24a7c');
  // tail wrapping round, white tip unless altered
  ctx.strokeStyle = '#e08a3c'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(412, 502);
  ctx.quadraticCurveTo(474, 514, 480, 486); ctx.stroke();
  ctx.strokeStyle = has('tail') ? '#e08a3c' : '#fdf6e3'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(476, 496);
  ctx.quadraticCurveTo(480, 490, 480, 484); ctx.stroke();
  text(ctx, 'z', 364, 442, 20, '#8a6d9e', 'center', 700, 'Georgia, serif');
  text(ctx, 'z', 350, 424, 15, '#a58bb8', 'center', 700, 'Georgia, serif');
}
