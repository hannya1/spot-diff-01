// Scene 3 — Harbor at Dawn: boats, a lighthouse and ten differences.
import { rr, fillRR, circ, ell, poly, line, text, vGrad, glow, star, seeded } from './draw-kit.js';

export const harborScene = {
  id: 'harbor',
  name: 'Harbor at Dawn',
  sub: 'Scene 3 of 3 · sharp eyes',
  seconds: 130,
  diffs: [
    { id: 'sail', x: 204, y: 296, r: 46, label: 'the big sail lost its stripe' },
    { id: 'flag', x: 442, y: 228, r: 40, label: 'the little boat changed its flag' },
    { id: 'lighthouse', x: 522, y: 220, r: 44, label: 'the lighthouse bands changed colour' },
    { id: 'birds', x: 330, y: 92, r: 44, label: 'a gull joined the flock' },
    { id: 'buoy', x: 96, y: 404, r: 40, label: 'the buoy changed colour' },
    { id: 'sun', x: 104, y: 96, r: 44, label: 'the sun lost its rays' },
    { id: 'window', x: 342, y: 284, r: 38, label: 'a harbour house window lit up' },
    { id: 'barrels', x: 470, y: 452, r: 42, label: 'a barrel went missing' },
    { id: 'fishsign', x: 392, y: 356, r: 42, label: 'the fish sign flipped direction' },
    { id: 'cloud', x: 472, y: 72, r: 44, label: 'a cloud grew a bump' },
  ],
  paint(ctx, alt) {
    const has = (id) => alt.has(id);
    vGrad(ctx, 0, 0, 600, 520, [[0, '#f7c8a0'], [0.42, '#f9dcb8'], [0.62, '#bfe0e8'], [1, '#7fb8c9']]);
    paintSun(ctx, has);
    paintClouds(ctx, has);
    paintBirds(ctx, has);
    // far headland
    poly(ctx, [[0, 330], [0, 292], [90, 268], [190, 292], [260, 330]], '#7a9e8e');
    poly(ctx, [[600, 330], [600, 300], [520, 282], [450, 306], [420, 330]], '#6d9484');
    // sea
    vGrad(ctx, 0, 326, 600, 194, [[0, '#5ea8bd'], [1, '#2e6f8e']]);
    const rnd = seeded(53);
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 34; i++) {
      const x = rnd() * 580, y = 340 + rnd() * 160, w = 16 + rnd() * 26;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y); ctx.stroke();
    }
    // sun glitter path
    for (let i = 0; i < 12; i++) {
      ell(ctx, 92 + (rnd() - 0.5) * 60, 344 + i * 14, 20 - i, 3.4, 'rgba(255,214,130,0.55)');
    }
    paintHouses(ctx, has);
    paintLighthouse(ctx, has);
    paintBigBoat(ctx, has);
    paintSmallBoat(ctx, has);
    paintBuoy(ctx, has);
    paintDock(ctx, has);
  },
};

function paintSun(ctx, has) {
  glow(ctx, 104, 96, 92, 'rgba(255,190,110,0.65)');
  if (!has('sun')) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.26;
      line(ctx, 104 + Math.cos(a) * 44, 96 + Math.sin(a) * 44,
        104 + Math.cos(a) * 62, 96 + Math.sin(a) * 62, '#f4a259', 6);
    }
  }
  circ(ctx, 104, 96, 38, '#ffd166');
  circ(ctx, 104, 96, 32, '#ffdf8e');
  circ(ctx, 92, 90, 4, '#8a5a1e'); circ(ctx, 116, 90, 4, '#8a5a1e');
  ctx.strokeStyle = '#8a5a1e'; ctx.lineWidth = 3.4; ctx.beginPath();
  ctx.arc(104, 100, 12, 0.25, Math.PI - 0.25); ctx.stroke();
  circ(ctx, 82, 104, 6, 'rgba(244,140,110,0.7)'); circ(ctx, 126, 104, 6, 'rgba(244,140,110,0.7)');
}

function cloud(ctx, x, y, s, color) {
  ell(ctx, x, y, 44 * s, 19 * s, color);
  ell(ctx, x - 26 * s, y + 5 * s, 30 * s, 15 * s, color);
  ell(ctx, x + 28 * s, y + 5 * s, 32 * s, 16 * s, color);
  ell(ctx, x + 2 * s, y - 13 * s, 30 * s, 18 * s, color);
}

function paintClouds(ctx, has) {
  cloud(ctx, 250, 66, 0.85, 'rgba(255,244,230,0.95)');
  cloud(ctx, 448, 84, 1.0, 'rgba(255,238,224,0.97)');
  if (has('cloud')) ell(ctx, 486, 58, 24, 17, 'rgba(255,238,224,0.97)');
  cloud(ctx, 150, 168, 0.62, 'rgba(255,244,230,0.85)');
  cloud(ctx, 540, 158, 0.58, 'rgba(255,244,230,0.85)');
}

function gull(ctx, x, y, s) {
  ctx.strokeStyle = '#33566b'; ctx.lineWidth = 3.4 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x - 11 * s, y, 11 * s, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 11 * s, y, 11 * s, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
}

function paintBirds(ctx, has) {
  gull(ctx, 300, 84, 1); gull(ctx, 344, 66, 0.8); gull(ctx, 366, 104, 0.9); gull(ctx, 282, 118, 0.7);
  if (has('birds')) gull(ctx, 330, 96, 1.05);
}

function paintHouses(ctx, has) {
  const houses = [
    { x: 238, w: 62, h: 58, wall: '#fdf0dc', roof: '#c65b4e' },
    { x: 304, w: 56, h: 72, wall: '#f7dfba', roof: '#38648f' },
    { x: 364, w: 60, h: 52, wall: '#eaf3e2', roof: '#b84a5e' },
  ];
  for (const hse of houses) {
    const base = 332;
    fillRR(ctx, hse.x, base - hse.h, hse.w, hse.h, 3, hse.wall);
    poly(ctx, [[hse.x - 6, base - hse.h], [hse.x + hse.w / 2, base - hse.h - 30], [hse.x + hse.w + 6, base - hse.h]], hse.roof);
    fillRR(ctx, hse.x + hse.w / 2 - 9, base - 30, 18, 30, 4, '#7c4a2d');
    circ(ctx, hse.x + hse.w / 2 + 5, base - 15, 2.6, '#e9b44c');
    for (const dx of [10, hse.w - 26]) {
      let lit = dx === 10;
      if (hse.x === 304 && dx !== 10) lit = has('window');
      fillRR(ctx, hse.x + dx, base - hse.h + 14, 16, 20, 3, lit ? '#ffd166' : '#33566b');
      line(ctx, hse.x + dx + 8, base - hse.h + 14, hse.x + dx + 8, base - hse.h + 34, 'rgba(60,40,20,0.5)', 2);
    }
    // chimney + smoke
    fillRR(ctx, hse.x + hse.w - 18, base - hse.h - 26, 12, 22, 2, '#a8574a');
    circ(ctx, hse.x + hse.w - 12, base - hse.h - 36, 7, 'rgba(255,255,255,0.75)');
    circ(ctx, hse.x + hse.w - 6, base - hse.h - 50, 9, 'rgba(255,255,255,0.55)');
  }
  // fish sign on a post by the houses (diff: flips)
  line(ctx, 392, 332, 392, 386, '#5d3a22', 6);
  fillRR(ctx, 356, 338, 72, 36, 7, '#fdf6e3');
  ctx.strokeStyle = '#38648f'; ctx.lineWidth = 3.4; rr(ctx, 356, 338, 72, 36, 7); ctx.stroke();
  const dir = has('fishsign') ? -1 : 1;
  ell(ctx, 392, 356, 22, 11, '#38648f');
  poly(ctx, [[392 - dir * 20, 356], [392 - dir * 34, 344], [392 - dir * 34, 368]], '#2c5276');
  circ(ctx, 392 + dir * 13, 352, 3.4, '#ffffff');
  ctx.strokeStyle = '#bfe0e8'; ctx.lineWidth = 2.6; ctx.beginPath();
  ctx.arc(392 + dir * 2, 356, 9, -1.1, 1.1, dir < 0); ctx.stroke();
}

function paintLighthouse(ctx, has) {
  // rock
  poly(ctx, [[478, 352], [500, 316], [548, 316], [572, 352]], '#5d6d7e');
  ell(ctx, 525, 352, 52, 10, 'rgba(255,255,255,0.5)');
  const band = has('lighthouse') ? '#2a9d8f' : '#c0392b';
  // tapered tower with bands
  const bands = ['#fdf6e3', band, '#fdf6e3', band, '#fdf6e3'];
  for (let i = 0; i < 5; i++) {
    const yTop = 150 + i * 34, yBot = yTop + 34;
    const wTop = 30 + i * 3.4, wBot = 30 + (i + 1) * 3.4;
    poly(ctx, [[522 - wTop / 2, yTop], [522 + wTop / 2, yTop], [522 + wBot / 2, yBot], [522 - wBot / 2, yBot]], bands[i]);
  }
  fillRR(ctx, 514, 286, 17, 34, 7, '#5d3a22');
  circ(ctx, 522, 228, 8, '#33566b'); ringWin(ctx, 522, 228);
  circ(ctx, 522, 262, 8, '#ffd166'); ringWin(ctx, 522, 262);
  // gallery + lamp room
  fillRR(ctx, 494, 140, 57, 10, 4, '#33566b');
  for (let i = 0; i < 6; i++) line(ctx, 498 + i * 10, 140, 498 + i * 10, 126, '#33566b', 3);
  glow(ctx, 522, 118, 52, 'rgba(255,230,150,0.75)');
  fillRR(ctx, 505, 102, 34, 28, 4, '#ffe9b0');
  circ(ctx, 522, 116, 10, '#ffd166');
  poly(ctx, [[500, 102], [522, 78], [545, 102]], '#c0392b');
  circ(ctx, 522, 76, 5, '#33566b');
  // light beam
  poly(ctx, [[505, 112], [420, 84], [424, 128], [505, 124]], 'rgba(255,233,176,0.30)');
}
function ringWin(ctx, x, y) {
  ctx.strokeStyle = '#fdf6e3'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 9.5, 0, Math.PI * 2); ctx.stroke();
}

function paintBigBoat(ctx, has) {
  // hull
  poly(ctx, [[92, 356], [268, 356], [240, 398], [122, 398]], '#8a4b32');
  poly(ctx, [[92, 356], [268, 356], [260, 370], [100, 370]], '#c65b4e');
  for (let i = 0; i < 5; i++) circ(ctx, 126 + i * 28, 384, 6, '#ffd166');
  text(ctx, 'WAVE', 180, 384, 15, '#fdf6e3', 'center', 800, 'Verdana, sans-serif');
  ell(ctx, 180, 404, 96, 9, 'rgba(255,255,255,0.45)');
  // mast + sails
  line(ctx, 180, 356, 180, 168, '#5d3a22', 7);
  // main sail (right of mast) with stripe diff
  poly(ctx, [[188, 178], [188, 340], [256, 340]], '#fdf6e3');
  if (!has('sail')) poly(ctx, [[188, 252], [228, 340], [188, 340]], '#e4572e');
  ctx.strokeStyle = 'rgba(160,130,90,0.6)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(188, 178); ctx.lineTo(256, 340); ctx.stroke();
  // jib (left)
  poly(ctx, [[172, 196], [172, 340], [112, 340]], '#f7dfba');
  poly(ctx, [[172, 300], [172, 340], [134, 340]], '#38648f');
  // pennant + rigging
  poly(ctx, [[180, 168], [212, 176], [180, 186]], '#e63950');
  line(ctx, 180, 172, 100, 352, 'rgba(60,40,20,0.55)', 2.4);
  line(ctx, 180, 172, 262, 352, 'rgba(60,40,20,0.55)', 2.4);
  // sailor
  circ(ctx, 226, 322, 13, '#e8b48c');
  ell(ctx, 226, 310, 17, 6, '#ffd166');
  fillRR(ctx, 212, 334, 28, 24, 8, '#2a9d8f');
  // crates + net on deck
  fillRR(ctx, 116, 330, 34, 26, 4, '#9a6238');
  ctx.strokeStyle = 'rgba(253,246,227,0.8)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) { line(ctx, 116 + i * 11, 330, 116 + i * 11, 356, 'rgba(253,246,227,0.8)', 2); }
}

function paintSmallBoat(ctx, has) {
  ell(ctx, 428, 330, 62, 8, 'rgba(255,255,255,0.4)');
  poly(ctx, [[378, 306], [480, 306], [458, 334], [398, 334]], '#38648f');
  poly(ctx, [[378, 306], [480, 306], [474, 317], [384, 317]], '#fdf6e3');
  line(ctx, 428, 306, 428, 216, '#5d3a22', 6);
  poly(ctx, [[435, 226], [435, 298], [474, 298]], '#fdf6e3');
  poly(ctx, [[421, 240], [421, 298], [390, 298]], '#f7dfba');
  // flag diff: triangle vs swallowtail / colour
  if (has('flag')) {
    poly(ctx, [[428, 216], [458, 222], [448, 228], [458, 234], [428, 238]], '#2a9d8f');
  } else {
    poly(ctx, [[428, 216], [460, 226], [428, 238]], '#e63950');
  }
  circ(ctx, 406, 290, 11, '#c98a5e');
  fillRR(ctx, 394, 300, 24, 14, 6, '#e9b44c');
  // fishing rod + line
  line(ctx, 400, 296, 356, 258, '#5d3a22', 3.4);
  line(ctx, 356, 258, 356, 322, 'rgba(255,255,255,0.8)', 2);
  circ(ctx, 356, 326, 4.5, '#e63950');
}

function paintBuoy(ctx, has) {
  ell(ctx, 96, 428, 40, 8, 'rgba(255,255,255,0.5)');
  const col = has('buoy') ? '#f4a259' : '#e63950';
  poly(ctx, [[78, 424], [114, 424], [106, 388], [86, 388]], col);
  fillRR(ctx, 82, 402, 28, 10, 3, '#fdf6e3');
  line(ctx, 96, 388, 96, 372, '#5d3a22', 5);
  circ(ctx, 96, 366, 8, '#ffd166');
  glow(ctx, 96, 366, 26, 'rgba(255,214,130,0.6)');
}

function paintDock(ctx, has) {
  // foreground dock planks bottom-right
  poly(ctx, [[330, 520], [392, 452], [600, 452], [600, 520]], '#8a5a36');
  for (let i = 0; i < 6; i++) line(ctx, 368 + i * 42, 452, 344 + i * 48, 520, 'rgba(60,32,14,0.45)', 4);
  line(ctx, 392, 452, 600, 452, '#6e452a', 7);
  for (const px of [420, 520, 584]) { fillRR(ctx, px, 440, 16, 42, 5, '#6e452a'); }
  // coiled rope
  ctx.strokeStyle = '#d9b380'; ctx.lineWidth = 6;
  for (const r of [22, 15, 8]) { ctx.beginPath(); ctx.ellipse(566, 492, r, r * 0.55, 0, 0, Math.PI * 2); ctx.stroke(); }
  // barrels (diff: one missing)
  barrel(ctx, 438, 452);
  if (!has('barrels')) barrel(ctx, 478, 452);
  barrel(ctx, 438, 404);
  // crate of fish
  fillRR(ctx, 512, 462, 56, 40, 5, '#9a6238');
  for (const [fx, fy] of [[528, 458], [548, 454], [538, 466]]) {
    ell(ctx, fx, fy, 15, 7, '#8ecae6');
    poly(ctx, [[fx - 14, fy], [fx - 24, fy - 7], [fx - 24, fy + 7]], '#5ea8bd');
    circ(ctx, fx + 8, fy - 2, 2.4, '#1d2a52');
  }
  // gull standing on post
  ell(ctx, 428, 428, 17, 11, '#fdf6e3');
  circ(ctx, 442, 418, 8.5, '#fdf6e3');
  poly(ctx, [[449, 418], [462, 421], [449, 425]], '#f4a259');
  circ(ctx, 444, 416, 2.2, '#1d2a52');
  poly(ctx, [[414, 424], [398, 416], [402, 432]], '#cfd8dc');
  line(ctx, 426, 438, 426, 448, '#f4a259', 3); line(ctx, 434, 438, 434, 448, '#f4a259', 3);
}

function barrel(ctx, x, y) {
  fillRR(ctx, x - 19, y - 46, 38, 48, 12, '#a06a3c');
  ell(ctx, x, y - 46, 19, 6, '#b97f4a');
  line(ctx, x - 19, y - 34, x + 19, y - 34, '#5d3a22', 5);
  line(ctx, x - 19, y - 12, x + 19, y - 12, '#5d3a22', 5);
}
