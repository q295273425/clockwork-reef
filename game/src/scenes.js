// Clockwork Reef — six dives of the brass submersible Nautilus Minor.
// Each painter receives the set of active differences: the port picture is
// painted with none, the starboard twin with all of them. A difference is a
// small, deliberate change of colour, count, presence or position.
import { wash, glow, blob, hill, flower, stars, grain, rng, INK, text, roundRect } from './paint.js';

function rays(ctx, color = 'rgba(190,255,240,0.10)') {
  ctx.fillStyle = color;
  for (const [x, w] of [[90, 70], [250, 110], [470, 80], [640, 120]]) {
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + w, 0); ctx.lineTo(x + w + 150, 600); ctx.lineTo(x + 40, 600);
    ctx.closePath(); ctx.fill();
  }
}
function bubbles(ctx, seed, n = 46, maxY = 560) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = 20 + r() * 760, y = 30 + r() * maxY, s = 2 + r() * 7;
    ctx.strokeStyle = 'rgba(220,255,250,' + (0.25 + r() * 0.5) + ')'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath(); ctx.arc(x - s * 0.35, y - s * 0.35, Math.max(1, s * 0.22), 0, Math.PI * 2); ctx.fill();
  }
}
// Foreground silhouettes and light-play that sit in front of a scene.
// Painted identically for both twins — depth, never a difference.
function foreground(ctx, color, seed = 9) {
  const r = rng(seed);
  ctx.fillStyle = color;
  for (const side of [0, 1]) {
    const baseX = side ? 800 : 0, dir = side ? -1 : 1;
    ctx.beginPath();
    ctx.moveTo(baseX, 600);
    ctx.quadraticCurveTo(baseX + dir * (52 + r() * 30), 556, baseX + dir * (20 + r() * 22), 516 + r() * 30);
    ctx.quadraticCurveTo(baseX + dir * (70 + r() * 26), 566, baseX + dir * (108 + r() * 30), 600);
    ctx.closePath(); ctx.fill();
  }
}
function caustics(ctx, y, seed = 13, alpha = 0.16) {
  const r = rng(seed);
  ctx.strokeStyle = 'rgba(220,255,248,' + alpha + ')';
  ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = r() * 760, yy = y + r() * (588 - y), w = 26 + r() * 58;
    ctx.lineWidth = 2 + r() * 2.6;
    ctx.beginPath();
    ctx.moveTo(x, yy);
    ctx.quadraticCurveTo(x + w / 2, yy - 7 - r() * 6, x + w, yy);
    ctx.stroke();
  }
}
function sparkleDust(ctx, seed = 19, n = 70, color = 'rgba(230,255,250,') {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * 800, y = r() * 580, s = 0.9 + r() * 2.1;
    ctx.fillStyle = color + (0.25 + r() * 0.55) + ')';
    ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
    if (s > 2.4) {
      ctx.strokeStyle = color + '0.45)'; ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x - 7, y); ctx.lineTo(x + 7, y);
      ctx.moveTo(x, y - 7); ctx.lineTo(x, y + 7);
      ctx.stroke();
    }
  }
}
function sand(ctx, y, top, bottom, seed = 5) {
  wash(ctx, 0, y, 800, 600 - y, [[0, top], [1, bottom]]);
  const r = rng(seed);
  ctx.fillStyle = 'rgba(255,255,255,0.20)';
  for (let i = 0; i < 90; i++) { ctx.beginPath(); ctx.arc(r() * 800, y + 6 + r() * (590 - y), 1.4 + r() * 2.4, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = 'rgba(0,40,50,0.18)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const yy = y + 22 + i * 13;
    ctx.beginPath(); ctx.moveTo(-10, yy);
    for (let x = 0; x <= 800; x += 100) ctx.quadraticCurveTo(x + 50, yy - 9, x + 100, yy);
    ctx.stroke();
  }
}
function fish(ctx, x, y, s, body, stripe, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s);
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-54, -20); ctx.quadraticCurveTo(-46, 0, -54, 20); ctx.closePath(); ctx.fill();
  ctx.fillStyle = stripe;
  ctx.beginPath(); ctx.ellipse(6, 0, 9, 19, 0.15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-14, 0, 6, 16, 0.15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.ellipse(2, -13, 18, 6, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10222e'; ctx.beginPath(); ctx.arc(20, -5, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(21.2, -6.2, 1.3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(16,34,46,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(28, 4, 5, 0.2, 1.6); ctx.stroke();
  ctx.restore();
}
function jelly(ctx, x, y, s, color, glowColor) {
  glow(ctx, x, y, 74 * s, glowColor, 0.55);
  ctx.strokeStyle = color; ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    ctx.lineWidth = (i % 2 ? 3.4 : 5) * s;
    ctx.beginPath(); ctx.moveTo(x + i * 13 * s, y + 12 * s);
    ctx.bezierCurveTo(x + i * 18 * s, y + 46 * s, x + i * 7 * s, y + 70 * s, x + i * 15 * s, y + 104 * s);
    ctx.stroke();
  }
  const g = ctx.createLinearGradient(x, y - 44 * s, x, y + 22 * s);
  g.addColorStop(0, 'rgba(255,255,255,0.92)'); g.addColorStop(0.35, color); g.addColorStop(1, color);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y + 8 * s, 46 * s, Math.PI, 0);
  for (let i = 0; i < 6; i++) ctx.quadraticCurveTo(x + (38 - i * 15) * s, y + 26 * s, x + (30 - i * 15) * s, y + 10 * s);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,30,60,0.35)'; ctx.lineWidth = 2 * s; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath(); ctx.ellipse(x - 18 * s, y - 22 * s, 15 * s, 8 * s, -0.5, 0, Math.PI * 2); ctx.fill();
}
function coral(ctx, x, y, s, color, seed = 3) {
  const r = rng(seed);
  ctx.strokeStyle = color; ctx.lineCap = 'round';
  const branch = (bx, by, len, ang, w, depth) => {
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + Math.cos(ang) * len * 0.5 + (r() - 0.5) * 10, by + Math.sin(ang) * len * 0.5, ex, ey);
    ctx.stroke();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(ex, ey, w * 0.62, 0, Math.PI * 2); ctx.fill();
    if (depth <= 0) return;
    branch(ex, ey, len * 0.72, ang - 0.45 - r() * 0.3, w * 0.72, depth - 1);
    branch(ex, ey, len * 0.68, ang + 0.4 + r() * 0.3, w * 0.7, depth - 1);
  };
  branch(x, y, 62 * s, -Math.PI / 2, 13 * s, 3);
}
function kelp(ctx, x, y, h, color, seed = 8) {
  const r = rng(seed);
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - 26, y - h * 0.35, x + 30, y - h * 0.65, x - 8, y - h);
  ctx.stroke();
  ctx.fillStyle = color;
  for (let i = 1; i <= 6; i++) {
    const yy = y - (h / 7) * i, side = i % 2 ? 1 : -1;
    ctx.beginPath();
    ctx.ellipse(x + side * 24 + (r() - 0.5) * 8, yy, 26, 8, side * -0.55, 0, Math.PI * 2);
    ctx.fill();
  }
}
function starfish(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2, rad = (i % 2 === 0 ? 30 : 14) * s;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.quadraticCurveTo(x + Math.cos(a - 0.31) * rad * 0.9, y + Math.sin(a - 0.31) * rad * 0.9, px, py);
  }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,30,20,0.45)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (const [dx, dy] of [[0, -16], [-14, 6], [14, 6], [-7, -4], [8, -5], [0, 13]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, 2.6 * s, 0, Math.PI * 2); ctx.fill();
  }
}
function turtle(ctx, x, y, s, shell, spot) {
  ctx.fillStyle = '#3f9a7a';
  for (const [dx, dy, rot] of [[-38, 22, 0.7], [36, 24, -0.7], [-30, -26, -0.6], [34, -24, 0.6]]) {
    ctx.beginPath(); ctx.ellipse(x + dx * s, y + dy * s, 24 * s, 11 * s, rot, 0, Math.PI * 2); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(x + 66 * s, y - 8 * s, 17 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10222e'; ctx.beginPath(); ctx.arc(x + 72 * s, y - 13 * s, 3.2 * s, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(16,34,46,0.6)'; ctx.lineWidth = 2 * s;
  ctx.beginPath(); ctx.arc(x + 76 * s, y - 2 * s, 6 * s, 0.3, 1.7); ctx.stroke();
  const g = ctx.createRadialGradient(x - 16 * s, y - 22 * s, 8, x, y, 66 * s);
  g.addColorStop(0, '#8fe0b8'); g.addColorStop(0.55, shell); g.addColorStop(1, '#1e6a52');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(x, y, 62 * s, 44 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(10,50,40,0.55)'; ctx.lineWidth = 2.6 * s; ctx.stroke();
  ctx.fillStyle = spot;
  for (const [dx, dy, r] of [[-30, -14, 13], [2, -24, 15], [32, -10, 12], [-14, 14, 14], [20, 16, 12], [-42, 12, 9]]) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      const px = x + (dx + Math.cos(a) * r) * s, py = y + (dy + Math.sin(a) * r * 0.78) * s;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  }
}
function seahorse(ctx, x, y, s, color, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s);
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(6, -52);
  ctx.bezierCurveTo(30, -20, 26, 18, 2, 40);
  ctx.bezierCurveTo(-20, 60, 14, 78, 26, 58);
  ctx.stroke();
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(8, -50); ctx.quadraticCurveTo(30, -66, 52, -60); ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(-2, -78); ctx.lineTo(8, -58); ctx.lineTo(20, -76); ctx.lineTo(26, -56); ctx.lineTo(38, -70); ctx.lineTo(34, -50); ctx.lineTo(2, -50); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 0.75;
  ctx.beginPath(); ctx.ellipse(-16, -6, 22, 10, -0.7, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(80,40,10,0.5)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(2 + i * 2, -38 + i * 15); ctx.quadraticCurveTo(20, -32 + i * 15, 26 - i * 2, -24 + i * 14); ctx.stroke(); }
  ctx.fillStyle = '#10222e'; ctx.beginPath(); ctx.arc(30, -62, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function crab(ctx, x, y, s, color, clawUp = false) {
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 6 * s;
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(x + side * 30 * s, y + (4 + i * 6) * s);
    ctx.quadraticCurveTo(x + side * 58 * s, y + (i * 8 - 4) * s, x + side * 72 * s, y + (18 + i * 7) * s);
    ctx.stroke();
  }
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, 42 * s, 27 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath(); ctx.ellipse(x - 12 * s, y - 12 * s, 20 * s, 8 * s, -0.25, 0, Math.PI * 2); ctx.fill();
  for (const side of [-1, 1]) {
    const up = clawUp && side === 1;
    const cx = x + side * 58 * s, cy = y - (up ? 58 : 30) * s;
    ctx.strokeStyle = color; ctx.lineWidth = 9 * s;
    ctx.beginPath(); ctx.moveTo(x + side * 34 * s, y - 12 * s); ctx.quadraticCurveTo(x + side * 52 * s, y - 24 * s, cx, cy + 12 * s); ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(cx, cy, 20 * s, 15 * s, side * 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + side * 13 * s, cy - 10 * s, 14 * s, 8 * s, side * -0.7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = color; ctx.lineWidth = 4 * s;
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + side * 12 * s, y - 22 * s); ctx.lineTo(x + side * 15 * s, y - 40 * s); ctx.stroke(); }
  ctx.fillStyle = '#fff';
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.arc(x + side * 15 * s, y - 43 * s, 7 * s, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#10222e';
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.arc(x + side * 15 * s, y - 43 * s, 3.2 * s, 0, Math.PI * 2); ctx.fill(); }
}
function octopus(ctx, x, y, s, color) {
  ctx.strokeStyle = color; ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    ctx.lineWidth = 11 * s;
    ctx.beginPath(); ctx.moveTo(x + i * 13 * s, y + 26 * s);
    ctx.bezierCurveTo(x + i * 24 * s, y + 52 * s, x + i * 10 * s, y + 68 * s, x + (i * 20 + (i % 2 ? 12 : -12)) * s, y + 82 * s);
    ctx.stroke();
  }
  const g = ctx.createRadialGradient(x - 16 * s, y - 30 * s, 8, x, y, 62 * s);
  g.addColorStop(0, 'rgba(255,255,255,0.85)'); g.addColorStop(0.3, color); g.addColorStop(1, color);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y + 18 * s, 48 * s, Math.PI, 0);
  ctx.quadraticCurveTo(x + 48 * s, y + 38 * s, x, y + 38 * s);
  ctx.quadraticCurveTo(x - 48 * s, y + 38 * s, x - 48 * s, y + 18 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  for (const [dx, dy, r] of [[-24, -18, 7], [14, -30, 9], [30, -6, 6]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#fff';
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.arc(x + side * 17 * s, y + 6 * s, 9 * s, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#10222e';
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.arc(x + side * 17 * s, y + 7 * s, 4.2 * s, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = 'rgba(16,34,46,0.65)'; ctx.lineWidth = 2.6 * s;
  ctx.beginPath(); ctx.arc(x, y + 18 * s, 10 * s, 0.25, Math.PI - 0.25); ctx.stroke();
  ctx.fillStyle = 'rgba(255,140,160,0.55)';
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.ellipse(x + side * 32 * s, y + 18 * s, 8 * s, 5 * s, 0, 0, Math.PI * 2); ctx.fill(); }
}
function lantern(ctx, x, y, s, lit, hue = '#ffd98a') {
  ctx.strokeStyle = '#2c3e4a'; ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.moveTo(x, y - 42 * s); ctx.lineTo(x, y - 18 * s); ctx.stroke();
  if (lit) glow(ctx, x, y, 62 * s, 'rgba(255,214,130,0.9)', 0.85);
  ctx.fillStyle = '#8a6238';
  ctx.beginPath(); ctx.moveTo(x - 20 * s, y - 18 * s); ctx.lineTo(x, y - 34 * s); ctx.lineTo(x + 20 * s, y - 18 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lit ? hue : '#54626e';
  roundRect(ctx, x - 15 * s, y - 18 * s, 30 * s, 38 * s, 7 * s); ctx.fill();
  ctx.strokeStyle = '#5d4020'; ctx.lineWidth = 2.6 * s; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 18 * s); ctx.lineTo(x, y + 20 * s); ctx.stroke();
  ctx.fillStyle = '#8a6238'; ctx.fillRect(x - 17 * s, y + 20 * s, 34 * s, 6 * s);
}

/* 1 — The Coral Gate */
function paintGate(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 600, [[0, '#7fe3d8'], [0.42, '#2fa8b8'], [1, '#146a86']]);
  rays(ctx);
  hill(ctx, 470, 90, 'rgba(18,90,110,0.55)', 21);
  hill(ctx, 510, 60, 'rgba(14,74,96,0.7)', 31);
  sand(ctx, 478, '#f2dfae', '#c9a86a', 41);
  // a great brass gear turning far behind the gate — the clockwork reef
  // showing through the arch, identical in both views
  ctx.save();
  ctx.translate(400, 348);
  ctx.strokeStyle = 'rgba(201,163,92,0.42)'; ctx.lineWidth = 17;
  ctx.beginPath(); ctx.arc(0, 0, 104, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(201,163,92,0.30)'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, 0, 76, 0, Math.PI * 2); ctx.stroke();
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.26;
    ctx.strokeStyle = 'rgba(201,163,92,0.42)'; ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 104, Math.sin(a) * 104);
    ctx.lineTo(Math.cos(a) * 126, Math.sin(a) * 126);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(201,163,92,0.26)'; ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 22, Math.sin(a) * 22);
    ctx.lineTo(Math.cos(a) * 76, Math.sin(a) * 76);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(232,200,119,0.45)';
  ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // coral arch gate
  coral(ctx, 268, 500, 1.9, '#ff7a6b', 51);
  coral(ctx, 532, 500, 1.9, '#ff8a5c', 61);
  ctx.strokeStyle = '#ff7a6b'; ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(400, 392, 138, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
  ctx.strokeStyle = '#ffa07a'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.arc(400, 392, 138, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    blob(ctx, 400 + Math.cos(a) * 138, 392 + Math.sin(a) * 138, 17, 14, i % 2 ? '#ff9a8a' : '#ffc46b', 0.25, 70 + i);
  }
  // pearl string-lights draped inside the arch, same pearls both views
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI + (i / 14) * Math.PI;
    const px = 400 + Math.cos(a) * 116, py = 392 + Math.sin(a) * 116;
    glow(ctx, px, py, 17, 'rgba(255,240,210,0.85)', 0.75);
    ctx.fillStyle = i % 2 ? '#fff6fa' : '#ffe9ad';
    ctx.beginPath(); ctx.arc(px, py, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,180,220,0.8)';
    ctx.beginPath(); ctx.arc(px - 1.8, py - 1.8, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  lantern(ctx, 400, 300, 1.15, !has('lantern'));
  // sign on the arch
  ctx.fillStyle = '#6e4a2c'; roundRect(ctx, 338, 196, 124, 40, 8); ctx.fill();
  ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2.6; roundRect(ctx, 338, 196, 124, 40, 8); ctx.stroke();
  text(ctx, has('sign') ? 'REEF · 9' : 'REEF · 7', 400, 217, 25, '#ffe9ad', 'center', 800, 'Verdana, sans-serif');
  for (const [fx, fy, fs] of [[292, 92, 0.5], [352, 70, 0.42], [452, 96, 0.46], [96, 84, 0.44], [700, 392, 0.5]]) {
    fish(ctx, fx, fy, fs, 'rgba(20,110,140,0.55)', 'rgba(220,255,250,0.6)');
  }
  turtle(ctx, 618, 140, 1.05, '#2e9a72', has('turtle') ? '#ffd166' : 'rgba(16,80,60,0.55)');
  fish(ctx, 168, 158, 1.25, '#ffb84d', has('fish') ? '#7a4ae8' : '#e84a6b');
  fish(ctx, 96, 268, 0.72, '#4dc9e8', '#fff3d6', -1);
  fish(ctx, 700, 300, 0.8, '#ff8ab0', '#7a2a5e', -1);
  fish(ctx, 560, 392, 0.62, '#ffe066', '#e86a2a');
  seahorse(ctx, 300, 392, 0.95, has('seahorse') ? '#4dc9e8' : '#ffb84d', has('seahorse') ? -1 : 1);
  // treasure chest, lid open or shut
  ctx.fillStyle = '#7a4a2c'; roundRect(ctx, 430, 500, 104, 58, 8); ctx.fill();
  ctx.strokeStyle = '#4a2c18'; ctx.lineWidth = 3; roundRect(ctx, 430, 500, 104, 58, 8); ctx.stroke();
  ctx.fillStyle = '#c9a35c'; ctx.fillRect(474, 500, 16, 58);
  if (has('chest')) {
    ctx.save(); ctx.translate(430, 500); ctx.rotate(-0.62);
    ctx.fillStyle = '#8a5a34'; roundRect(ctx, 0, -34, 104, 36, 14); ctx.fill();
    ctx.strokeStyle = '#4a2c18'; ctx.stroke(); ctx.restore();
    glow(ctx, 482, 492, 66, 'rgba(255,220,130,0.9)', 0.8);
    ctx.fillStyle = '#ffd166';
    for (const [dx, dy] of [[-34, -6], [-12, -14], [12, -10], [34, -4], [0, -2]]) { ctx.beginPath(); ctx.arc(482 + dx, 500 + dy, 9, 0, Math.PI * 2); ctx.fill(); }
  } else {
    ctx.fillStyle = '#8a5a34'; roundRect(ctx, 430, 468, 104, 36, 14); ctx.fill();
    ctx.strokeStyle = '#4a2c18'; ctx.stroke();
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(482, 504, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7a4a1c'; ctx.fillRect(479, 500, 6, 11);
  }
  // clam with pearl
  ctx.fillStyle = '#b07ae8';
  ctx.beginPath(); ctx.ellipse(668, 522, 52, 26, 0, 0, Math.PI); ctx.fill();
  ctx.beginPath(); ctx.ellipse(668, has('clam') ? 492 : 500, 52, 26, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = 'rgba(60,30,90,0.55)'; ctx.lineWidth = 2.6;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(668, 522); ctx.lineTo(668 + i * 15, 500 + Math.abs(i) * 5); ctx.stroke(); }
  if (!has('clam')) {
    glow(ctx, 668, 506, 44, 'rgba(255,240,250,0.95)', 0.85);
    ctx.fillStyle = '#fff6fa'; ctx.beginPath(); ctx.arc(668, 506, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,180,220,0.7)'; ctx.beginPath(); ctx.arc(662, 500, 5, 0, Math.PI * 2); ctx.fill();
  }
  starfish(ctx, 128, 516, 1.15, has('starfish') ? '#4dc9e8' : '#ff7a4d');
  starfish(ctx, 238, 552, 0.7, '#ff9ab0');
  coral(ctx, 56, 570, 1.0, '#e85a8a', 81);
  coral(ctx, 756, 576, 1.1, '#ff7a6b', 91);
  kelp(ctx, 196, 580, 150, 'rgba(30,140,100,0.85)', 101);
  kelp(ctx, 612, 584, 120, 'rgba(30,140,100,0.8)', 111);
  caustics(ctx, 490, 123, 0.20);
  foreground(ctx, 'rgba(8,64,84,0.55)', 125);
  sparkleDust(ctx, 127, 56);
  bubbles(ctx, 121, 42);
  grain(ctx, 131, 0.04);
}

/* 2 — The Sunken Library */
function shelf(ctx, x, y, w, seed, gapAt = -1) {
  ctx.fillStyle = '#4a3220'; ctx.fillRect(x - 8, y - 8, w + 16, 132);
  ctx.fillStyle = '#2e1e12'; ctx.fillRect(x, y, w, 116);
  const cols = ['#c24b3f', '#3f8a8a', '#e8c877', '#5d4a9d', '#4a9d5d', '#e87ab0', '#4a7ae8'];
  const r = rng(seed);
  for (let row = 0; row < 2; row++) {
    let bx = x + 6;
    const by = y + 8 + row * 58;
    let idx = 0;
    while (bx < x + w - 18) {
      const bw = 13 + r() * 10, bh = 40 + r() * 10;
      const bookColor = cols[Math.floor(r() * cols.length)]; // always consume rng: no cascade
      if (row === 0 && idx === gapAt) {
        ctx.fillStyle = 'rgba(255,240,210,0.16)';
        ctx.fillRect(bx, by + 48 - bh, bw, bh); // clean empty slot, neighbours unmoved
      } else {
        ctx.fillStyle = bookColor;
        ctx.fillRect(bx, by + 48 - bh, bw, bh);
        ctx.fillStyle = 'rgba(255,240,210,0.75)'; ctx.fillRect(bx + 2, by + 54 - bh, bw - 4, 3);
      }
      bx += bw + 3; idx++;
    }
    ctx.fillStyle = '#6e4a2c'; ctx.fillRect(x - 4, by + 48, w + 8, 8);
  }
}
function paintLibrary(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 600, [[0, '#2a3560'], [0.6, '#1e2a4e'], [1, '#141e38']]);
  // riveted brass wall panels
  ctx.strokeStyle = 'rgba(201,163,92,0.28)'; ctx.lineWidth = 3;
  for (const x of [0, 200, 400, 600]) ctx.strokeRect(x + 6, 6, 188, 470);
  ctx.fillStyle = '#c9a35c';
  for (let x = 24; x < 800; x += 48) for (const y of [22, 458]) { ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill(); }
  wash(ctx, 0, 478, 800, 122, [[0, '#5d4028'], [1, '#33241a']]);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3;
  for (let x = 40; x < 800; x += 92) { ctx.beginPath(); ctx.moveTo(x, 478); ctx.lineTo(x - 26, 600); ctx.stroke(); }
  blob(ctx, 400, 552, 250, 40, 'rgba(122,42,62,0.85)', 0.08, 141);
  blob(ctx, 400, 552, 205, 30, 'rgba(160,64,84,0.8)', 0.08, 143);
  // woven rug border: gold rings and a dotted braid, same in both views
  ctx.strokeStyle = 'rgba(232,200,119,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(400, 552, 228, 34, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(232,200,119,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(400, 552, 178, 24, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(255,233,173,0.8)';
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(400 + Math.cos(a) * 203, 552 + Math.sin(a) * 29, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  // porthole with the sea outside
  glow(ctx, 400, 128, 130, 'rgba(120,220,230,0.7)', 0.6);
  ctx.fillStyle = '#8a6238'; ctx.beginPath(); ctx.arc(400, 128, 92, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(400, 128, 78, 0, Math.PI * 2); ctx.clip();
  wash(ctx, 322, 50, 156, 156, [[0, '#5fd8e8'], [1, '#146a86']]);
  if (has('porthole')) { fish(ctx, 400, 128, 1.0, '#ff7a4d', '#7a2a1c'); fish(ctx, 356, 92, 0.55, '#ffe066', '#e86a2a'); }
  else { jelly(ctx, 400, 104, 0.85, 'rgba(255,154,208,0.92)', 'rgba(255,154,208,0.8)'); }
  bubbles(ctx, 151, 16, 180);
  ctx.restore();
  ctx.strokeStyle = '#5d4020'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(400, 128, 92, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; ctx.beginPath(); ctx.arc(400 + Math.cos(a) * 85, 128 + Math.sin(a) * 85, 4.4, 0, Math.PI * 2); ctx.fill(); }
  shelf(ctx, 36, 238, 216, 161);
  shelf(ctx, 548, 238, 216, 171, has('book') ? 4 : -1);
  // compass on the wall
  ctx.fillStyle = '#8a6238'; ctx.beginPath(); ctx.arc(128, 128, 56, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f6ead2'; ctx.beginPath(); ctx.arc(128, 128, 47, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.strokeStyle = '#4a3650'; ctx.lineWidth = i % 2 ? 2 : 3.6;
    ctx.beginPath(); ctx.moveTo(128 + Math.sin(a) * 36, 128 - Math.cos(a) * 36); ctx.lineTo(128 + Math.sin(a) * 44, 128 - Math.cos(a) * 44); ctx.stroke();
  }
  const na = has('compass') ? 2.4 : -0.7;
  ctx.fillStyle = '#c24b3f';
  ctx.beginPath(); ctx.moveTo(128 + Math.sin(na) * 40, 128 - Math.cos(na) * 40);
  ctx.lineTo(128 + Math.cos(na) * 8, 128 + Math.sin(na) * 8); ctx.lineTo(128 - Math.cos(na) * 8, 128 - Math.sin(na) * 8);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#33243e'; ctx.beginPath(); ctx.arc(128, 128, 6, 0, Math.PI * 2); ctx.fill();
  text(ctx, 'N', 128, 92, 19, '#7a2a1c', 'center', 800, 'Verdana, sans-serif');
  // candelabra
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(660, 196); ctx.lineTo(660, 132); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(624, 158); ctx.quadraticCurveTo(660, 132, 696, 158); ctx.stroke();
  const candleXs = has('candles') ? [624, 696] : [624, 660, 696];
  for (const cx of candleXs) {
    const cy = cx === 660 ? 104 : 130;
    ctx.fillStyle = '#f6ead2'; ctx.fillRect(cx - 7, cy, 14, 30);
    glow(ctx, cx, cy - 12, 38, 'rgba(255,205,110,0.9)', 0.8);
    ctx.fillStyle = '#ffb84d'; ctx.beginPath(); ctx.ellipse(cx, cy - 11, 6, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.ellipse(cx, cy - 8, 3, 6, 0, 0, Math.PI * 2); ctx.fill();
  }
  // octopus librarian with a book
  octopus(ctx, 152, 436, 1.15, '#e87ab0');
  // twin: a bigger teal tome, tilted the other way, gold moon on the cover
  ctx.save(); ctx.translate(152, 492); ctx.rotate(has('octobook') ? 0.13 : -0.06);
  if (has('octobook')) glow(ctx, 0, 10, 78, 'rgba(94,234,212,0.55)', 0.65);
  ctx.fillStyle = has('octobook') ? '#1f7a7a' : '#c24b3f';
  const bw = has('octobook') ? 112 : 92, bh = has('octobook') ? 62 : 52;
  roundRect(ctx, -bw / 2, -bh / 2 + 10, bw, bh, 7); ctx.fill();
  ctx.strokeStyle = has('octobook') ? '#ffd98a' : 'rgba(70,30,24,0.6)';
  ctx.lineWidth = has('octobook') ? 3.4 : 2.2;
  roundRect(ctx, -bw / 2, -bh / 2 + 10, bw, bh, 7); ctx.stroke();
  ctx.fillStyle = has('octobook') ? '#e2f4ec' : '#f6ead2';
  roundRect(ctx, -36, -8, 72, 36, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(74,54,80,0.6)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-32, -2 + i * 9); ctx.lineTo(-6, -2 + i * 9); ctx.moveTo(6, -2 + i * 9); ctx.lineTo(32, -2 + i * 9); ctx.stroke(); }
  if (has('octobook')) {
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.arc(0, 34, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1f7a7a';
    ctx.beginPath(); ctx.arc(4.5, 31, 7.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // globe
  ctx.strokeStyle = '#8a6238'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(656, 470); ctx.lineTo(656, 512); ctx.moveTo(618, 516); ctx.lineTo(694, 516); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(656, 414, 54, 0, Math.PI * 2); ctx.clip();
  wash(ctx, 602, 360, 108, 108, [[0, '#7fd8e8'], [1, '#2a7ab8']]);
  blob(ctx, 632, 396, 30, 22, has('globe') ? '#e8a35c' : '#4a9d5d', 0.3, 181);
  blob(ctx, 682, 436, 24, 18, has('globe') ? '#e8a35c' : '#4a9d5d', 0.3, 183);
  blob(ctx, 668, 384, 16, 11, '#4a9d5d', 0.3, 185);
  ctx.restore();
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(656, 414, 54, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(201,163,92,0.8)'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.ellipse(656, 414, 54, 20, 0.5, 0, Math.PI * 2); ctx.stroke();
  // treasure map on the rug table
  ctx.fillStyle = '#6e4a2c'; roundRect(ctx, 322, 442, 156, 16, 5); ctx.fill();
  ctx.fillRect(338, 458, 12, 52); ctx.fillRect(450, 458, 12, 52);
  ctx.fillStyle = '#e8d5a8'; roundRect(ctx, 330, 396, 140, 48, 5); ctx.fill();
  ctx.strokeStyle = '#a87f4a'; ctx.lineWidth = 2.6; roundRect(ctx, 330, 396, 140, 48, 5); ctx.stroke();
  ctx.strokeStyle = 'rgba(122,90,50,0.75)'; ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(348, 432); ctx.quadraticCurveTo(388, 404, 420, 424); ctx.stroke(); ctx.setLineDash([]);
  const mx = has('map') ? 362 : 442, my = has('map') ? 410 : 414;
  ctx.strokeStyle = '#c24b3f'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(mx - 10, my - 10); ctx.lineTo(mx + 10, my + 10); ctx.moveTo(mx + 10, my - 10); ctx.lineTo(mx - 10, my + 10); ctx.stroke();
  lantern(ctx, 268, 128, 0.95, true);
  lantern(ctx, 532, 128, 0.95, true);
  // warm lamplight pooling on the rug and floorboards
  glow(ctx, 268, 500, 150, 'rgba(255,205,130,0.35)', 0.5);
  glow(ctx, 532, 500, 150, 'rgba(255,205,130,0.35)', 0.5);
  glow(ctx, 400, 540, 210, 'rgba(120,220,230,0.28)', 0.45);
  // teetering book stacks flanking the map table, identical both views
  for (const [sx, cols] of [[272, ['#3f8a8a', '#c24b3f', '#e8c877', '#5d4a9d']], [528, ['#e87ab0', '#4a7ae8', '#4a9d5d', '#c24b3f']]]) {
    cols.forEach((c, i) => {
      const bw = 62 - i * 7, by = 540 - i * 17;
      ctx.fillStyle = c;
      roundRect(ctx, sx - bw / 2 + (i % 2 ? 4 : -3), by - 15, bw, 15, 3); ctx.fill();
      ctx.fillStyle = 'rgba(246,234,210,0.85)';
      ctx.fillRect(sx - bw / 2 + (i % 2 ? 4 : -3) + 5, by - 10, bw - 14, 3);
    });
    glow(ctx, sx, 468, 30, 'rgba(255,220,150,0.55)', 0.6);
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.arc(sx, 468, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6238'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sx, 474); ctx.lineTo(sx, 486); ctx.stroke();
  }
  sparkleDust(ctx, 193, 44, 'rgba(255,230,190,');
  grain(ctx, 191, 0.045);
}

/* 3 — The Kelp Cathedral */
function paintKelp(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 600, [[0, '#9fe8c8'], [0.45, '#2a9a7a'], [1, '#0e4a44']]);
  rays(ctx, 'rgba(230,255,220,0.14)');
  // cathedral arch of stone and stained glass
  ctx.fillStyle = 'rgba(20,80,72,0.75)';
  ctx.beginPath(); ctx.moveTo(268, 560); ctx.lineTo(268, 300); ctx.quadraticCurveTo(268, 130, 400, 84);
  ctx.quadraticCurveTo(532, 130, 532, 300); ctx.lineTo(532, 560); ctx.lineTo(478, 560);
  ctx.lineTo(478, 310); ctx.quadraticCurveTo(478, 176, 400, 138);
  ctx.quadraticCurveTo(322, 176, 322, 310); ctx.lineTo(322, 560); ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.moveTo(322, 470); ctx.lineTo(322, 310); ctx.quadraticCurveTo(322, 176, 400, 138);
  ctx.quadraticCurveTo(478, 176, 478, 310); ctx.lineTo(478, 470); ctx.closePath(); ctx.clip();
  const panes = has('glass')
    ? ['#e84a6b', '#ffb84d', '#7a4ae8', '#4dc9e8', '#ff8ab0', '#ffe066']
    : ['#4dc9e8', '#7fe3a8', '#ffe066', '#4a7ae8', '#7fe3d8', '#ffb84d'];
  panes.forEach((c, i) => { ctx.fillStyle = c; ctx.globalAlpha = 0.82; ctx.fillRect(322 + (i % 3) * 52, 138 + Math.floor(i / 3) * 166, 52, 166); });
  ctx.globalAlpha = 1;
  glow(ctx, 400, 300, 170, 'rgba(255,240,190,0.8)', 0.55);
  ctx.strokeStyle = 'rgba(20,50,50,0.7)'; ctx.lineWidth = 5;
  for (const x of [374, 426]) { ctx.beginPath(); ctx.moveTo(x, 130); ctx.lineTo(x, 470); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(318, 304); ctx.lineTo(482, 304); ctx.stroke();
  ctx.restore();
  sand(ctx, 512, '#d8e8b0', '#8aa86a', 201);
  // manta ray gliding over the arch
  ctx.save(); ctx.translate(400, 118);
  ctx.fillStyle = '#2a4a6e';
  ctx.beginPath(); ctx.moveTo(-150, 6); ctx.quadraticCurveTo(-70, -44, 0, -30);
  ctx.quadraticCurveTo(70, -44, 150, 6); ctx.quadraticCurveTo(70, 34, 0, 40);
  ctx.quadraticCurveTo(-70, 34, -150, 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(240,250,255,0.9)';
  ctx.beginPath(); ctx.ellipse(0, 16, 62, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2a4a6e'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, 38); ctx.quadraticCurveTo(-30, 84, -58, 108); ctx.stroke();
  // twin: the spots swell into glowing gold coins, unmissable at a glance
  if (has('manta')) {
    for (const [dx, dy] of [[-96, -8], [-58, -20], [62, -18], [102, -4], [-30, -26], [34, -27]]) {
      glow(ctx, dx, dy, 30, 'rgba(255,209,102,0.9)', 0.85);
    }
  }
  ctx.fillStyle = has('manta') ? '#ffd166' : 'rgba(255,255,255,0.85)';
  for (const [dx, dy, r] of [[-96, -8, 8], [-58, -20, 6], [62, -18, 7], [102, -4, 8], [-30, -26, 5], [34, -27, 5]]) {
    const rr = has('manta') ? r * 1.65 : r;
    ctx.beginPath(); ctx.arc(dx, dy, rr, 0, Math.PI * 2); ctx.fill();
    if (has('manta')) {
      ctx.strokeStyle = '#a87a1c'; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.fillStyle = '#fff3c9';
      ctx.beginPath(); ctx.arc(dx - rr * 0.3, dy - rr * 0.3, rr * 0.28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd166';
    }
  }
  ctx.fillStyle = '#10222e'; ctx.beginPath(); ctx.arc(38, 2, 4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // diver with brass helmet
  ctx.strokeStyle = '#2a3a4a'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(150, 356); ctx.quadraticCurveTo(128, 402, 108, 438); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(158, 356); ctx.quadraticCurveTo(182, 396, 206, 424); ctx.stroke();
  ctx.fillStyle = '#3a5a6e'; roundRect(ctx, 122, 292, 58, 76, 18); ctx.fill();
  ctx.fillStyle = '#c9a35c'; ctx.fillRect(122, 330, 58, 12);
  ctx.strokeStyle = '#8a6238'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(176, 312); ctx.quadraticCurveTo(224, 330, 238, 378); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(126, 314); ctx.quadraticCurveTo(88, 338, 84, 382); ctx.stroke();
  const hg = ctx.createRadialGradient(138, 248, 8, 151, 264, 46);
  hg.addColorStop(0, '#ffe9ad'); hg.addColorStop(0.6, '#c9a35c'); hg.addColorStop(1, '#7a5a28');
  ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(151, 264, 42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#bfeaf2'; ctx.beginPath(); ctx.arc(151, 264, 27, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5d4020'; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(151, 237); ctx.lineTo(151, 291); ctx.moveTo(124, 264); ctx.lineTo(178, 264); ctx.stroke();
  ctx.fillStyle = '#f2c49b'; ctx.beginPath(); ctx.arc(151, 270, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10222e';
  for (const dx of [-6, 6]) { ctx.beginPath(); ctx.arc(151 + dx, 266, 2.4, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = 'rgba(16,34,46,0.7)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(151, 274, 6, 0.3, Math.PI - 0.3); ctx.stroke();
  if (!has('diverlamp')) {
    glow(ctx, 240, 384, 58, 'rgba(255,220,140,0.95)', 0.85);
    ctx.fillStyle = 'rgba(255,230,160,0.30)';
    ctx.beginPath(); ctx.moveTo(240, 384); ctx.lineTo(356, 340); ctx.lineTo(356, 438); ctx.closePath(); ctx.fill();
  }
  lantern(ctx, 240, 384, 0.9, !has('diverlamp'));
  jelly(ctx, 656, 196, 1.0, has('jelly') ? 'rgba(120,220,255,0.92)' : 'rgba(255,154,208,0.92)',
    has('jelly') ? 'rgba(120,220,255,0.8)' : 'rgba(255,154,208,0.8)');
  jelly(ctx, 92, 128, 0.62, 'rgba(255,209,102,0.92)', 'rgba(255,209,102,0.8)');
  // school of fish, one rebel
  const school = [[214, 452], [268, 430], [322, 456], [246, 486], [306, 492], [362, 482]];
  school.forEach(([x, y], i) => {
    const rebel = has('school') && i === 2;
    fish(ctx, x, y, 0.58, rebel ? '#e84a3f' : '#4dc9e8', rebel ? '#fff3d6' : '#146a86', rebel ? -1 : 1);
  });
  // anchor
  if (!has('anchor')) {
    ctx.strokeStyle = '#3a3f4a'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(640, 428); ctx.lineTo(640, 540); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(596, 462); ctx.lineTo(684, 462); ctx.stroke();
    ctx.beginPath(); ctx.arc(640, 410, 19, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(566, 500); ctx.quadraticCurveTo(580, 556, 640, 552);
    ctx.quadraticCurveTo(700, 556, 714, 500); ctx.stroke();
    ctx.fillStyle = '#3a3f4a';
    for (const [x, flip] of [[566, -1], [714, 1]]) {
      ctx.beginPath(); ctx.moveTo(x, 478); ctx.lineTo(x + flip * 30, 508); ctx.lineTo(x - flip * 6, 516); ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(90,100,110,0.8)'; ctx.lineWidth = 5;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(640 + (i % 2 ? 9 : -9), 384 - i * 22, 10, 0, Math.PI * 2); ctx.stroke(); }
  } else {
    blob(ctx, 640, 548, 92, 30, 'rgba(20,80,72,0.55)', 0.2, 211);
    coral(ctx, 612, 566, 0.9, '#ff8a5c', 213);
    coral(ctx, 682, 570, 0.75, '#e85a8a', 215);
  }
  crab(ctx, 128, 534, 0.95, '#e86a4a', has('crab'));
  kelp(ctx, 44, 596, 330, 'rgba(16,110,80,0.9)', 221);
  kelp(ctx, 756, 596, 360, 'rgba(16,110,80,0.9)', 231);
  kelp(ctx, 700, 596, 240, 'rgba(24,130,92,0.85)', 241);
  kelp(ctx, 104, 596, 210, 'rgba(24,130,92,0.8)', 251);
  caustics(ctx, 522, 263, 0.16);
  foreground(ctx, 'rgba(6,52,46,0.60)', 265);
  sparkleDust(ctx, 267, 62, 'rgba(220,255,225,');
  bubbles(ctx, 261, 40);
  grain(ctx, 271, 0.04);
}

/* 4 — The Jellyfish Ballroom */
function paintBallroom(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 600, [[0, '#3a2a6e'], [0.55, '#2a1e56'], [1, '#1a1238']]);
  stars(ctx, 70, 281, 420, 'rgba(220,210,255,');
  // arched windows with the dark sea beyond
  for (const wx of [92, 648]) {
    ctx.fillStyle = '#120e2e';
    ctx.beginPath(); ctx.moveTo(wx, 420); ctx.lineTo(wx, 180); ctx.quadraticCurveTo(wx, 84, wx + 60, 70);
    ctx.quadraticCurveTo(wx + 120, 84, wx + 120, 180); ctx.lineTo(wx + 120, 420); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx + 60, 72); ctx.lineTo(wx + 60, 420); ctx.moveTo(wx, 250); ctx.lineTo(wx + 120, 250); ctx.stroke();
  }
  fish(ctx, 152, 320, 0.7, 'rgba(120,180,240,0.8)', 'rgba(20,40,80,0.8)');
  // mirror fish in the right window changes direction and colour
  fish(ctx, 708, 196, 0.85, has('mirror') ? '#ffb84d' : 'rgba(120,180,240,0.85)',
    has('mirror') ? '#7a2a1c' : 'rgba(20,40,80,0.8)', has('mirror') ? -1 : 1);
  // curtains
  for (const [cx, flip] of [[238, 1], [562, -1]]) {
    ctx.fillStyle = has('curtain') && flip === 1 ? '#146a86' : '#7a2a4e';
    ctx.beginPath(); ctx.moveTo(cx, 40);
    ctx.quadraticCurveTo(cx + flip * 64, 200, cx + flip * 30, 430);
    ctx.lineTo(cx - flip * 26, 430); ctx.quadraticCurveTo(cx - flip * 10, 200, cx - flip * 30, 40);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.30)'; ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(cx - flip * 18 + flip * i * 16, 52);
      ctx.quadraticCurveTo(cx + flip * (8 + i * 10), 230, cx - flip * 12 + flip * i * 13, 424); ctx.stroke();
    }
    ctx.fillStyle = '#c9a35c'; ctx.beginPath(); ctx.arc(cx + flip * 22, 330, 10, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#8a6238'; ctx.fillRect(196, 28, 408, 14);
  // chandelier of crystals
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(400, 0); ctx.lineTo(400, 66); ctx.stroke();
  glow(ctx, 400, 128, 150, 'rgba(255,220,160,0.75)', 0.65);
  for (const [ry, rw, n] of [[92, 66, 7], [128, 104, 9], [162, 74, 7]]) {
    ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(400, ry, rw, 17, 0, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < n; i++) {
      const a = (i / (n - 1)) * Math.PI;
      const cx = 400 + Math.cos(a) * rw, cy = ry + Math.sin(a) * 17;
      const gem = has('chandelier') && ry === 128 && i === 4;
      ctx.fillStyle = gem ? '#e84a3f' : '#bfeaf2';
      ctx.beginPath(); ctx.moveTo(cx, cy + 4); ctx.lineTo(cx - (gem ? 11 : 7), cy + 20);
      ctx.lineTo(cx, cy + (gem ? 40 : 30)); ctx.lineTo(cx + (gem ? 11 : 7), cy + 20);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.6; ctx.stroke();
    }
  }
  // dance floor
  wash(ctx, 0, 478, 800, 122, [[0, '#4a3670'], [1, '#241842']]);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) {
    const cx = 62 + i * 98, cy = 502 + j * 38;
    const lit = (i + j) % 2 === 0;
    const centre = i === 3 && j === 1;
    ctx.fillStyle = centre && has('floor') ? '#ffd166' : lit ? 'rgba(190,160,255,0.30)' : 'rgba(20,14,48,0.45)';
    ctx.beginPath(); ctx.moveTo(cx, cy - 17); ctx.lineTo(cx + 46, cy); ctx.lineTo(cx, cy + 17); ctx.lineTo(cx - 46, cy);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(201,163,92,0.5)'; ctx.lineWidth = 2; ctx.stroke();
  }
  // grand piano
  ctx.fillStyle = '#1c1630';
  ctx.beginPath(); ctx.moveTo(520, 452); ctx.lineTo(706, 452);
  ctx.quadraticCurveTo(748, 452, 736, 486); ctx.quadraticCurveTo(640, 512, 520, 492);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 3; ctx.stroke();
  if (has('piano')) {
    // propped lid with its warm wooden underside catching the light,
    // sheet music on the stand — impossible to confuse with the shut twin
    glow(ctx, 618, 408, 110, 'rgba(255,205,130,0.55)', 0.6);
    const lid = ctx.createLinearGradient(536, 452, 700, 372);
    lid.addColorStop(0, '#6e3a22'); lid.addColorStop(0.55, '#a85a2c'); lid.addColorStop(1, '#c9862c');
    ctx.fillStyle = lid;
    ctx.beginPath(); ctx.moveTo(536, 450); ctx.lineTo(668, 372); ctx.lineTo(700, 392); ctx.lineTo(584, 452); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = '#e8c877'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(640, 452); ctx.lineTo(664, 400); ctx.stroke();
    ctx.save(); ctx.translate(572, 428); ctx.rotate(-0.18);
    ctx.fillStyle = '#f6ead2'; roundRect(ctx, -26, -20, 52, 38, 3); ctx.fill();
    ctx.strokeStyle = 'rgba(74,54,80,0.75)'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-20, -12 + i * 8); ctx.lineTo(20, -12 + i * 8); ctx.stroke(); }
    ctx.fillStyle = '#33243e';
    for (const [nx, ny] of [[-12, -8], [2, -14], [13, -4], [-4, 4], [10, 10]]) {
      ctx.beginPath(); ctx.ellipse(nx, ny, 3.6, 2.7, -0.35, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  ctx.fillStyle = '#f6ead2'; ctx.fillRect(520, 452, 96, 17);
  ctx.fillStyle = '#1c1630';
  for (let i = 0; i < 13; i++) if (i % 7 !== 2 && i % 7 !== 6) ctx.fillRect(526 + i * 7, 452, 4, 10);
  ctx.strokeStyle = '#1c1630'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (const lx of [542, 700]) { ctx.beginPath(); ctx.moveTo(lx, 492); ctx.lineTo(lx, 532); ctx.stroke(); }
  // octopus violinist on the piano bench side
  octopus(ctx, 628, 330, 0.92, '#7a6ae8');
  ctx.save(); ctx.translate(584, 344); ctx.rotate(-0.5);
  ctx.fillStyle = has('violin') ? '#3f8a8a' : '#a85a2c';
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-24, 4, 20, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5d3418'; ctx.fillRect(24, -4, 52, 8);
  ctx.strokeStyle = 'rgba(30,16,8,0.7)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(72, 0); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = '#e8d5a8'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(540, 292); ctx.lineTo(636, 392); ctx.stroke();
  // dancing jellies
  jelly(ctx, 172, 238, 1.25, 'rgba(255,138,176,0.94)', 'rgba(255,138,176,0.85)');
  if (has('crown')) {
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.moveTo(140, 168); ctx.lineTo(150, 138); ctx.lineTo(166, 160); ctx.lineTo(178, 132);
    ctx.lineTo(190, 160); ctx.lineTo(204, 140); ctx.lineTo(208, 170); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#a87a1c'; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.fillStyle = '#e84a6b'; ctx.beginPath(); ctx.arc(174, 158, 6, 0, Math.PI * 2); ctx.fill();
  }
  jelly(ctx, 330, 330, 0.78, 'rgba(127,227,216,0.92)', 'rgba(127,227,216,0.8)');
  jelly(ctx, 472, 300, 0.66, 'rgba(255,209,102,0.92)', 'rgba(255,209,102,0.8)');
  // bubble champagne tower
  ctx.fillStyle = '#6e4a2c'; roundRect(ctx, 66, 470, 132, 14, 5); ctx.fill();
  ctx.fillRect(82, 484, 11, 48); ctx.fillRect(172, 484, 11, 48);
  const tower = has('tower') ? [[132, 448], [108, 448], [156, 448], [120, 420], [144, 420]]
    : [[132, 448], [108, 448], [156, 448], [120, 420], [144, 420], [132, 392]];
  for (const [gx, gy] of tower) {
    ctx.strokeStyle = 'rgba(220,240,255,0.9)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(gx - 13, gy - 16); ctx.quadraticCurveTo(gx - 12, gy + 8, gx, gy + 10);
    ctx.quadraticCurveTo(gx + 12, gy + 8, gx + 13, gy - 16); ctx.stroke();
    ctx.fillStyle = 'rgba(255,214,130,0.75)';
    ctx.beginPath(); ctx.moveTo(gx - 11, gy - 8); ctx.quadraticCurveTo(gx, gy + 6, gx + 11, gy - 8); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(gx, gy + 10); ctx.lineTo(gx, gy + 20); ctx.moveTo(gx - 9, gy + 21); ctx.lineTo(gx + 9, gy + 21); ctx.stroke();
  }
  // jellyfish light reflecting on the dance floor
  for (const [rx, rc] of [[172, 'rgba(255,138,176,0.30)'], [330, 'rgba(127,227,216,0.26)'], [472, 'rgba(255,209,102,0.26)']]) {
    ctx.fillStyle = rc;
    ctx.beginPath(); ctx.ellipse(rx, 540, 62, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(rx, 566, 42, 9, 0, 0, Math.PI * 2); ctx.fill();
  }
  sparkleDust(ctx, 293, 76, 'rgba(235,225,255,');
  bubbles(ctx, 291, 34);
  grain(ctx, 301, 0.045);
}

/* 5 — The Vent Garden */
function smoker(ctx, x, y, h, plume, seed) {
  ctx.fillStyle = '#241c20';
  ctx.beginPath(); ctx.moveTo(x - 44, y); ctx.quadraticCurveTo(x - 26, y - h * 0.6, x - 13, y - h);
  ctx.lineTo(x + 15, y - h); ctx.quadraticCurveTo(x + 30, y - h * 0.55, x + 48, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,140,70,0.35)';
  ctx.beginPath(); ctx.ellipse(x + 1, y - h, 15, 6, 0, 0, Math.PI * 2); ctx.fill();
  const r = rng(seed);
  for (let i = 0; i < 16; i++) {
    const t = i / 15, px = x + Math.sin(t * 5 + seed) * 22 * t + (r() - 0.5) * 16;
    const py = y - h - 12 - t * 150, rad = 13 + t * 34;
    ctx.globalAlpha = 0.5 - t * 0.32;
    blob(ctx, px, py, rad, rad * 0.78, plume, 0.3, seed + i * 7);
  }
  ctx.globalAlpha = 1;
}
function paintVent(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 600, [[0, '#101820'], [0.6, '#16222c'], [1, '#0c1218']]);
  stars(ctx, 90, 311, 500, 'rgba(200,230,240,');
  hill(ctx, 500, 110, '#1c2a30', 321);
  sand(ctx, 500, '#3a3430', '#1e1a18', 331);
  glow(ctx, 200, 470, 190, 'rgba(255,120,50,0.55)', 0.6);
  glow(ctx, 620, 480, 170, 'rgba(255,120,50,0.45)', 0.55);
  smoker(ctx, 196, 540, 238, has('plume') ? '#e8e4da' : '#2c2c30', 341);
  smoker(ctx, 622, 546, 196, '#2c2c30', 351);
  smoker(ctx, 742, 552, 128, '#34343a', 361);
  // submersible with searchlight
  ctx.save(); ctx.translate(400, 150);
  const beam = has('sublight') ? 'rgba(255,120,90,0.20)' : 'rgba(255,240,190,0.22)';
  ctx.fillStyle = beam;
  ctx.beginPath(); ctx.moveTo(52, 22); ctx.lineTo(210, 210); ctx.lineTo(70, 250); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9862c';
  ctx.beginPath(); ctx.ellipse(0, 0, 92, 46, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a86a1e'; ctx.beginPath(); ctx.ellipse(0, 24, 88, 24, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#8a5a34'; roundRect(ctx, -30, -72, 60, 34, 12); ctx.fill();
  ctx.fillStyle = '#bfeaf2';
  for (const px of [-52, -8, 38]) { ctx.beginPath(); ctx.arc(px, -4, 17, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = '#5d4020'; ctx.lineWidth = 5;
  for (const px of [-52, -8, 38]) { ctx.beginPath(); ctx.arc(px, -4, 17, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = '#f2c49b'; ctx.beginPath(); ctx.arc(-8, 0, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10222e';
  for (const dx of [-4, 4]) { ctx.beginPath(); ctx.arc(-8 + dx, -3, 1.8, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = '#5d4020'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-92, 0); ctx.lineTo(-128, -34); ctx.moveTo(-92, 0); ctx.lineTo(-128, 34); ctx.stroke();
  ctx.fillStyle = '#7a4a1c'; ctx.beginPath(); ctx.ellipse(-132, 0, 10, 40, 0, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 66, 26, 52, has('sublight') ? 'rgba(255,120,90,0.95)' : 'rgba(255,240,190,0.95)', 0.9);
  ctx.fillStyle = has('sublight') ? '#ff8a6b' : '#fff3c9';
  ctx.beginPath(); ctx.arc(66, 26, 11, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5d4020'; ctx.lineWidth = 3.4; ctx.stroke();
  text(ctx, 'N-7', -58, 34, 19, '#fff3d6', 'center', 800, 'Verdana, sans-serif');
  ctx.restore();
  // anglerfish
  ctx.save(); ctx.translate(664, 168); ctx.scale(-1, 1);
  ctx.fillStyle = '#3a4a6e';
  ctx.beginPath(); ctx.ellipse(0, 0, 62, 44, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-56, 0); ctx.lineTo(-96, -30); ctx.quadraticCurveTo(-84, 0, -96, 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f6ead2';
  for (let i = 0; i < 7; i++) {
    const tx = 18 + i * 7;
    ctx.beginPath(); ctx.moveTo(tx, 16); ctx.lineTo(tx + 4, 34); ctx.lineTo(tx + 8, 16); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(tx, -14); ctx.lineTo(tx + 4, -30); ctx.lineTo(tx + 8, -14); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#ffe9ad'; ctx.beginPath(); ctx.arc(26, -18, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10222e'; ctx.beginPath(); ctx.arc(28, -18, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3a4a6e'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(6, -40); ctx.quadraticCurveTo(44, -84, 84, -72); ctx.stroke();
  ctx.restore();
  if (!has('angler')) glow(ctx, 580, 96, 56, 'rgba(160,255,230,0.95)', 0.9);
  ctx.fillStyle = has('angler') ? '#54626e' : '#c9ffe9';
  ctx.beginPath(); ctx.arc(580, 96, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2a3a4a'; ctx.lineWidth = 3; ctx.stroke();
  // tube worm gardens
  const worms = (cx, cy, color, n, seed) => {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const x = cx + (r() - 0.5) * 110, h = 34 + r() * 44;
      ctx.strokeStyle = '#e8e0d0'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, cy); ctx.quadraticCurveTo(x + (r() - 0.5) * 18, cy - h * 0.6, x + (r() - 0.5) * 12, cy - h); ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.ellipse(x, cy - h - 4, 10, 7, 0, 0, Math.PI * 2); ctx.fill();
    }
  };
  worms(120, 556, has('worms') ? '#4dc9e8' : '#e84a3f', 13, 371);
  worms(716, 566, '#e84a3f', 9, 381);
  worms(330, 574, '#ff8a5c', 8, 391);
  // crystal cluster
  const crystals = has('crystals') ? [[-44, 52], [-16, 84], [14, 64], [42, 44]]
    : [[-44, 52], [-16, 84], [14, 64], [42, 44], [0, 112]];
  for (const [dx, h] of crystals) {
    const cx = 446 + dx;
    glow(ctx, cx, 556 - h / 2, 46, 'rgba(150,220,255,0.7)', 0.5);
    ctx.fillStyle = '#9fe0f2';
    ctx.beginPath(); ctx.moveTo(cx - 15, 560); ctx.lineTo(cx - 6, 560 - h); ctx.lineTo(cx + 4, 560 - h - 16);
    ctx.lineTo(cx + 15, 560); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath(); ctx.moveTo(cx - 6, 560 - h); ctx.lineTo(cx + 4, 560 - h - 16); ctx.lineTo(cx + 6, 560); ctx.lineTo(cx - 2, 560); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(40,90,120,0.6)'; ctx.lineWidth = 2.2; ctx.stroke();
  }
  // snail with spiral shell
  ctx.fillStyle = '#c9b8a8';
  ctx.beginPath(); ctx.ellipse(292, 404, 52, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(342, 388, 18, 13, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9b8a8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const dx of [330, 348]) { ctx.beginPath(); ctx.moveTo(dx, 378); ctx.lineTo(dx + 4, 356); ctx.stroke(); }
  ctx.fillStyle = '#10222e';
  for (const dx of [334, 352]) { ctx.beginPath(); ctx.arc(dx, 354, 4, 0, Math.PI * 2); ctx.fill(); }
  const shellG = ctx.createRadialGradient(272, 348, 8, 286, 368, 52);
  shellG.addColorStop(0, '#ffe9ad'); shellG.addColorStop(1, has('snail') ? '#7a4ae8' : '#e87a3f');
  ctx.fillStyle = shellG; ctx.beginPath(); ctx.arc(286, 368, 48, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(70,36,16,0.65)'; ctx.lineWidth = 4;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 5.4; a += 0.22) {
    const rad = 4 + a * 2.55, px = 286 + Math.cos(a) * rad, py = 368 + Math.sin(a) * rad;
    if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  crab(ctx, 612, 500, 1.0, '#e8e0d0', has('crab'));
  fish(ctx, 120, 150, 0.72, '#8ab8d8', '#2a4a6e');
  fish(ctx, 232, 236, 0.58, '#d8a8c8', '#6e2a4e', -1);
  foreground(ctx, 'rgba(4,10,14,0.72)', 403);
  sparkleDust(ctx, 405, 58, 'rgba(255,205,160,');
  bubbles(ctx, 401, 30);
  grain(ctx, 411, 0.05);
}

/* 6 — The Whale Song Finale */
function whale(ctx, x, y, s, body, belly, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(-240, 6);
  ctx.quadraticCurveTo(-160, -86, 30, -92);
  ctx.quadraticCurveTo(196, -88, 248, -18);
  ctx.quadraticCurveTo(262, 26, 196, 52);
  ctx.quadraticCurveTo(40, 96, -140, 62);
  ctx.quadraticCurveTo(-226, 44, -240, 6);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-238, 2); ctx.quadraticCurveTo(-310, -52, -338, -78);
  ctx.quadraticCurveTo(-300, -8, -322, 44); ctx.quadraticCurveTo(-282, 30, -240, 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = belly;
  ctx.beginPath(); ctx.moveTo(-150, 58); ctx.quadraticCurveTo(40, 96, 196, 52);
  ctx.quadraticCurveTo(150, 20, 20, 26); ctx.quadraticCurveTo(-110, 30, -150, 58); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,40,70,0.45)'; ctx.lineWidth = 3.4;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(-110 + i * 46, 34 + Math.sin(i) * 5);
    ctx.quadraticCurveTo(-96 + i * 46, 62, -70 + i * 44, 66 - i * 3); ctx.stroke();
  }
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(66, 74, 62, 19, 0.55, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.30)';
  ctx.beginPath(); ctx.ellipse(-30, -62, 130, 22, -0.08, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#0c1c2e'; ctx.beginPath(); ctx.arc(196, 2, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(198.6, -1, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(12,28,46,0.75)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(214, 26, 26, 0.25, 1.75); ctx.stroke();
  ctx.restore();
}
function paintWhale(ctx, alt) {
  const has = (id) => alt.has(id);
  wash(ctx, 0, 0, 800, 600, [[0, '#1c3a6e'], [0.5, '#142c56'], [1, '#0a1a38']]);
  stars(ctx, 110, 421, 460, 'rgba(210,235,255,');
  // moon through the surface far above
  glow(ctx, 700, 84, 110, 'rgba(240,248,255,0.85)', 0.75);
  ctx.fillStyle = '#f2f8ff'; ctx.beginPath(); ctx.arc(700, 84, 42, 0, Math.PI * 2); ctx.fill();
  if (has('moon')) { ctx.fillStyle = '#1c3a6e'; ctx.beginPath(); ctx.arc(722, 72, 36, 0, Math.PI * 2); ctx.fill(); }
  else {
    ctx.fillStyle = 'rgba(160,190,220,0.55)';
    for (const [dx, dy, r] of [[-14, -8, 8], [12, 14, 6], [18, -18, 5]]) { ctx.beginPath(); ctx.arc(700 + dx, 84 + dy, r, 0, Math.PI * 2); ctx.fill(); }
  }
  rays(ctx, 'rgba(190,225,255,0.08)');
  // constellation of bubble-stars, one missing in the twin
  const cons = [[86, 78], [140, 118], [196, 84], [248, 132], [300, 96]];
  ctx.strokeStyle = 'rgba(190,225,255,0.55)'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  cons.forEach(([x, y], i) => { if (has('constellation') && i === 2) return; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.stroke();
  cons.forEach(([x, y], i) => {
    if (has('constellation') && i === 2) return;
    glow(ctx, x, y, 30, 'rgba(190,225,255,0.9)', 0.8);
    ctx.fillStyle = '#eaf6ff'; ctx.beginPath(); ctx.arc(x, y, 6.5, 0, Math.PI * 2); ctx.fill();
  });
  // music notes rising from the whale
  const notes = has('notes') ? [[318, 150], [362, 116]] : [[318, 150], [362, 116], [408, 142]];
  ctx.fillStyle = '#ffd98a';
  for (const [nx, ny] of notes) {
    ctx.beginPath(); ctx.ellipse(nx, ny, 11, 8, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(nx + 9, ny - 38, 4.4, 38);
    ctx.beginPath(); ctx.moveTo(nx + 9, ny - 38); ctx.quadraticCurveTo(nx + 30, ny - 30, nx + 24, ny - 12);
    ctx.quadraticCurveTo(nx + 18, ny - 24, nx + 13, ny - 26); ctx.closePath(); ctx.fill();
  }
  whale(ctx, 396, 286, 1.02, '#3a6ea8', has('whale') ? '#ff9ec4' : '#cfe4f2');
  if (has('whale')) {
    // a proper blush: two warm cheeks of colour along the belly
    glow(ctx, 316, 338, 74, 'rgba(255,120,170,0.75)', 0.7);
    glow(ctx, 486, 334, 74, 'rgba(255,120,170,0.75)', 0.7);
  }
  whale(ctx, 622, 150, 0.34, has('baby') ? '#e87ab0' : '#5a8ec4', '#dceef8', -1);
  sand(ctx, 508, '#2a4a6e', '#12263e', 431);
  // coral city towers with lit windows
  const tower = (x, h, w, color, litCount, seed) => {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(x - w / 2, 560); ctx.lineTo(x - w / 2 + 8, 560 - h);
    ctx.quadraticCurveTo(x, 560 - h - 34, x + w / 2 - 8, 560 - h);
    ctx.lineTo(x + w / 2, 560); ctx.closePath(); ctx.fill();
    const r = rng(seed);
    for (let i = 0; i < 12; i++) {
      const wx = x - w / 2 + 16 + r() * (w - 32), wy = 560 - h + 26 + r() * (h - 52);
      ctx.fillStyle = i < litCount ? '#ffd98a' : 'rgba(16,32,54,0.85)';
      if (i < litCount) glow(ctx, wx, wy, 22, 'rgba(255,217,138,0.8)', 0.6);
      roundRect(ctx, wx - 6, wy - 8, 12, 16, 5); ctx.fill();
    }
  };
  tower(96, 168, 96, '#7a4a6e', 7, 441);
  tower(196, 118, 76, '#5d4a8a', 5, 451);
  tower(656, 188, 104, '#6e3a5e', has('tower') ? 3 : 9, 461);
  tower(752, 128, 72, '#4a3a72', 5, 471);
  // little submarine with a flag
  ctx.save(); ctx.translate(188, 448);
  ctx.fillStyle = '#e8a35c'; ctx.beginPath(); ctx.ellipse(0, 0, 66, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#bfeaf2';
  for (const px of [-34, 2, 36]) { ctx.beginPath(); ctx.arc(px, -4, 13, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = '#7a4a1c'; ctx.lineWidth = 4;
  for (const px of [-34, 2, 36]) { ctx.beginPath(); ctx.arc(px, -4, 13, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = '#8a5a34'; roundRect(ctx, -20, -56, 42, 28, 9); ctx.fill();
  ctx.strokeStyle = '#5d4020'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -56); ctx.lineTo(0, -92); ctx.stroke();
  ctx.fillStyle = has('flag') ? '#3f9a7a' : '#e84a3f';
  ctx.beginPath(); ctx.moveTo(0, -92); ctx.quadraticCurveTo(30, -86, 44, -76);
  ctx.quadraticCurveTo(24, -70, 0, -66); ctx.closePath(); ctx.fill();
  glow(ctx, 58, 14, 42, 'rgba(255,240,190,0.9)', 0.8);
  ctx.fillStyle = '#fff3c9'; ctx.beginPath(); ctx.arc(58, 14, 8.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // pearl gate arch in the foreground
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 17; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(452, 584, 104, Math.PI * 1.04, Math.PI * 1.96); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    const gx = 452 + Math.cos(a) * 104, gy = 584 + Math.sin(a) * 104;
    const gem = i === 3;
    if (gem) glow(ctx, gx, gy, 48, has('gate') ? 'rgba(120,255,190,0.95)' : 'rgba(255,150,190,0.95)', 0.85);
    ctx.fillStyle = gem ? (has('gate') ? '#3fe8a8' : '#ff7ab0') : '#fff6fa';
    ctx.beginPath(); ctx.arc(gx, gy, gem ? 17 : 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(90,60,20,0.6)'; ctx.lineWidth = 2.4; ctx.stroke();
  }
  coral(ctx, 316, 586, 0.95, '#ff7a6b', 481);
  coral(ctx, 592, 590, 0.85, '#e85a8a', 491);
  starfish(ctx, 356, 560, 0.72, '#ffb84d');
  foreground(ctx, 'rgba(5,18,40,0.66)', 503);
  sparkleDust(ctx, 505, 72, 'rgba(205,235,255,');
  bubbles(ctx, 501, 44);
  grain(ctx, 511, 0.045);
}

export const LEVELS = [
  {
    id: 'gate', name: 'The Coral Gate', sub: 'First dive — the reef is showing off',
    time: 150, hints: 3, sonar: 2, paint: paintGate,
    diffs: [
      { id: 'fish', x: 168, y: 158, r: 52, label: 'the angelfish changed its stripes' },
      { id: 'turtle', x: 618, y: 140, r: 62, label: 'the turtle shell turned to gold spots' },
      { id: 'lantern', x: 400, y: 300, r: 42, label: 'the gate lantern went dark' },
      { id: 'sign', x: 400, y: 216, r: 46, label: 'the gate sign now reads REEF 9' },
      { id: 'seahorse', x: 300, y: 392, r: 52, label: 'the seahorse turned blue and faced away' },
      { id: 'chest', x: 482, y: 500, r: 56, label: 'the treasure chest lid is open' },
      { id: 'starfish', x: 128, y: 516, r: 44, label: 'the starfish turned blue' },
      { id: 'clam', x: 668, y: 508, r: 50, label: 'the clam pearl is gone' },
    ],
  },
  {
    id: 'library', name: 'The Sunken Library', sub: 'The librarian has eight arms and no patience',
    time: 150, hints: 3, sonar: 2, paint: paintLibrary,
    diffs: [
      { id: 'compass', x: 128, y: 128, r: 52, label: 'the compass needle swung south-west' },
      { id: 'porthole', x: 400, y: 128, r: 62, label: 'a fish replaced the jellyfish outside' },
      { id: 'candles', x: 660, y: 128, r: 52, label: 'the middle candle is missing' },
      { id: 'book', x: 640, y: 290, r: 50, label: 'a book is missing from the shelf', spots: [[600, 290], [680, 290]] },
      { id: 'octobook', x: 152, y: 492, r: 52, label: 'the librarian swapped to a teal book' },
      { id: 'map', x: 402, y: 418, r: 56, label: 'the treasure X moved across the map', spots: [[362, 410], [442, 414]] },
      { id: 'globe', x: 656, y: 414, r: 56, label: 'the continents turned to desert' },
    ],
  },
  {
    id: 'kelp', name: 'The Kelp Cathedral', sub: 'Mind the manta — she is the organist',
    time: 165, hints: 3, sonar: 2, paint: paintKelp,
    diffs: [
      { id: 'manta', x: 400, y: 104, r: 66, label: 'the manta spots turned gold', spots: [[304, 110], [496, 110]] },
      { id: 'jelly', x: 656, y: 216, r: 56, label: 'the pink jellyfish turned blue' },
      { id: 'diverlamp', x: 240, y: 384, r: 46, label: 'the diver lantern went out' },
      { id: 'glass', x: 400, y: 304, r: 62, label: 'the stained glass changed its colours', spots: [[348, 220], [452, 388]] },
      { id: 'school', x: 322, y: 456, r: 48, label: 'one fish rebelled and turned red' },
      { id: 'anchor', x: 640, y: 486, r: 62, label: 'the great anchor vanished' },
      { id: 'crab', x: 128, y: 520, r: 54, label: 'the crab raised one claw', spots: [[183, 479]] },
    ],
  },
  {
    id: 'ballroom', name: 'The Jellyfish Ballroom', sub: 'The waltz starts when the crystals chime',
    time: 165, hints: 3, sonar: 2, paint: paintBallroom,
    diffs: [
      { id: 'chandelier', x: 400, y: 146, r: 50, label: 'one chandelier crystal turned ruby' },
      { id: 'crown', x: 174, y: 176, r: 52, label: 'the lead jellyfish grew a crown' },
      { id: 'mirror', x: 708, y: 196, r: 52, label: 'the window fish turned gold and fled' },
      { id: 'curtain', x: 252, y: 280, r: 56, label: 'the left curtain turned teal', spots: [[252, 160], [252, 400]] },
      { id: 'violin', x: 584, y: 344, r: 54, label: 'the violin turned teal' },
      { id: 'tower', x: 132, y: 424, r: 50, label: 'the top bubble glass is missing' },
      { id: 'floor', x: 356, y: 540, r: 50, label: 'one dance-floor tile lit gold' },
      { id: 'piano', x: 620, y: 420, r: 60, label: 'the piano lid is propped open' },
    ],
  },
  {
    id: 'vent', name: 'The Vent Garden', sub: 'Two kilometres down, the garden smokes',
    time: 180, hints: 3, sonar: 2, paint: paintVent,
    diffs: [
      { id: 'angler', x: 580, y: 96, r: 46, label: 'the anglerfish lure went dark' },
      { id: 'sublight', x: 466, y: 176, r: 50, label: 'the submersible lamp turned red' },
      { id: 'plume', x: 196, y: 230, r: 62, label: 'the black smoker turned white', spots: [[196, 160], [210, 300]] },
      { id: 'snail', x: 286, y: 368, r: 54, label: 'the snail shell turned violet' },
      { id: 'worms', x: 120, y: 520, r: 56, label: 'the tube worms turned blue' },
      { id: 'crystals', x: 446, y: 500, r: 58, label: 'the tallest crystal is gone', spots: [[446, 436]] },
      { id: 'crab', x: 612, y: 486, r: 58, label: 'the yeti crab raised one claw', spots: [[670, 442]] },
    ],
  },
  {
    id: 'whale', name: 'The Whale Song Finale', sub: 'She sings the reef to sleep — almost',
    time: 180, hints: 3, sonar: 2, paint: paintWhale,
    diffs: [
      { id: 'constellation', x: 196, y: 84, r: 48, label: 'a constellation star went out', spots: [[86, 78], [300, 96]] },
      { id: 'notes', x: 408, y: 130, r: 48, label: 'one music note drifted away' },
      { id: 'baby', x: 622, y: 150, r: 54, label: 'the baby whale turned pink' },
      { id: 'moon', x: 700, y: 84, r: 52, label: 'the moon became a crescent' },
      { id: 'whale', x: 396, y: 330, r: 66, label: 'the whale belly blushed pink', spots: [[280, 320], [520, 320]] },
      { id: 'flag', x: 206, y: 372, r: 48, label: 'the submarine flag turned green' },
      { id: 'tower', x: 656, y: 452, r: 62, label: 'most tower windows went dark', spots: [[656, 390], [656, 510]] },
      { id: 'gate', x: 452, y: 480, r: 50, label: 'the pearl gate gem turned emerald' },
    ],
  },
];
