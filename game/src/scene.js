// Misteri Pasar Malam — scene.js
// Paints the one night-market scene: sky, distant roofs, string lights,
// three stalls with batik bands, the old becak, the lantern arch, smoke and
// fireflies. Everything is drawn with canvas paths and gradients — no image
// files — so the scene is the game's own art and loads with no network.

import { CANVAS_WIDTH, CANVAS_HEIGHT, GROUND_Y, PALETTE } from './config.js';

// Seeded pseudo-random so the stars and fireflies sit in the same place
// every run; the game stays deterministic for screenshots.
export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const STARS = (() => {
  const rand = seededRandom(20261206);
  const out = [];
  for (let i = 0; i < 90; i++) {
    out.push({ x: rand() * CANVAS_WIDTH, y: rand() * 260, r: 0.6 + rand() * 1.4, tw: rand() * Math.PI * 2 });
  }
  return out;
})();

const FIREFLIES = (() => {
  const rand = seededRandom(77);
  const out = [];
  for (let i = 0; i < 14; i++) {
    out.push({ x: 80 + rand() * 1120, y: 420 + rand() * 180, p: rand() * Math.PI * 2, s: 0.4 + rand() * 0.7 });
  }
  return out;
})();

export function drawSky(ctx, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(0.85, PALETTE.skyLow);
  sky.addColorStop(1, PALETTE.horizonGlow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 430);

  // Stars, gently twinkling.
  for (const s of STARS) {
    const a = 0.35 + 0.45 * Math.abs(Math.sin(t * 0.7 + s.tw));
    ctx.globalAlpha = a;
    ctx.fillStyle = '#ffeec2';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Low moon with a warm halo.
  const halo = ctx.createRadialGradient(1120, 92, 8, 1120, 92, 110);
  halo.addColorStop(0, 'rgba(255, 236, 180, 0.85)');
  halo.addColorStop(0.35, 'rgba(255, 220, 140, 0.25)');
  halo.addColorStop(1, 'rgba(255, 220, 140, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(1000, -20, 240, 230);
  ctx.fillStyle = '#ffedbe';
  ctx.beginPath();
  ctx.arc(1120, 92, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214, 178, 110, 0.35)';
  ctx.beginPath();
  ctx.arc(1106, 100, 5, 0, Math.PI * 2);
  ctx.arc(1134, 84, 3.5, 0, Math.PI * 2);
  ctx.arc(1120, 108, 3, 0, Math.PI * 2);
  ctx.fill();
}

export function drawDistantRoofs(ctx) {
  ctx.fillStyle = '#241335';
  ctx.beginPath();
  ctx.moveTo(0, 430);
  ctx.lineTo(0, 372);
  ctx.lineTo(70, 372);
  ctx.lineTo(110, 340);
  ctx.lineTo(150, 372);
  ctx.lineTo(230, 372);
  ctx.lineTo(230, 430);
  ctx.closePath();
  ctx.fill();
  // A tiled joglo roof, far away, with one lit window.
  ctx.fillStyle = '#2e1a44';
  ctx.beginPath();
  ctx.moveTo(980, 430);
  ctx.lineTo(980, 380);
  ctx.lineTo(1040, 344);
  ctx.lineTo(1100, 380);
  ctx.lineTo(1100, 430);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 190, 90, 0.9)';
  ctx.fillRect(1058, 392, 16, 22);
  ctx.fillStyle = '#1c1030';
  ctx.fillRect(1058, 392, 16, 4);
  ctx.fillRect(1064, 392, 3, 22);
}

export function drawGapura(ctx, t, lit) {
  // The bentar gate arch framing the market entrance, mid-background.
  ctx.save();
  ctx.translate(640, 0);
  ctx.fillStyle = '#3a2140';
  ctx.fillRect(-150, 96, 26, 210);
  ctx.fillRect(124, 96, 26, 210);
  ctx.fillStyle = '#4a2a52';
  ctx.beginPath();
  ctx.moveTo(-158, 104);
  ctx.lineTo(0, 44);
  ctx.lineTo(158, 104);
  ctx.lineTo(132, 104);
  ctx.lineTo(0, 66);
  ctx.lineTo(-132, 104);
  ctx.closePath();
  ctx.fill();
  // Paper lanterns hanging from the arch.
  for (let i = -2; i <= 2; i++) {
    const x = i * 56;
    const sway = Math.sin(t * 0.9 + i) * 2;
    drawPaperLantern(ctx, x + sway, 128, lit);
  }
  ctx.restore();
}

export function drawPaperLantern(ctx, x, y, lit) {
  const glow = lit ? 0.95 : 0.45;
  if (lit) {
    const g = ctx.createRadialGradient(x, y, 4, x, y, 46);
    g.addColorStop(0, 'rgba(255, 170, 60, 0.55)');
    g.addColorStop(1, 'rgba(255, 170, 60, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 46, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = glow;
  ctx.fillStyle = '#ff5a3c';
  ctx.beginPath();
  ctx.ellipse(x, y, 16, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd23e';
  ctx.fillRect(x - 16, y - 4, 32, 3);
  ctx.fillRect(x - 16, y + 4, 32, 3);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(x - 5, y - 24, 10, 5);
  ctx.fillRect(x - 5, y + 19, 10, 5);
  ctx.globalAlpha = 1;
}

// A batik kawung band: rows of overlapping four-petal circles with dots —
// the motif repeated across a stall front or a cloth. Drawn, not an image.
export function drawBatikBand(ctx, x, y, w, h, ink, paper) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = paper;
  ctx.fillRect(x, y, w, h);
  ctx.globalAlpha = 0.75;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  const r = 11;
  for (let row = -1; row * 16 < h + r; row++) {
    for (let col = -1; col * 22 < w + r; col++) {
      const cx = x + col * 22 + (row % 2 === 0 ? 0 : 11);
      const cy = y + row * 16 + 8;
      for (const [dx, dy] of [[-r / 2, 0], [r / 2, 0], [0, -r / 2], [0, r / 2]]) {
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, r / 2, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = ink;
  for (let i = 11; i < w; i += 22) {
    for (let j = 8; j < h; j += 16) {
      ctx.beginPath();
      ctx.arc(x + i, y + j, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// One stall subtitle on a dark pill, so it reads over sky, screen or glow.
export function drawStallCaption(ctx, text, cx, y) {
  ctx.font = '13px Georgia, serif';
  const w = ctx.measureText(text).width + 22;
  ctx.fillStyle = 'rgba(20, 12, 24, 0.78)';
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, y - 15, w, 22, 11);
  ctx.fill();
  ctx.fillStyle = '#f6e3c5';
  ctx.textAlign = 'center';
  ctx.fillText(text, cx, y + 1);
}

function drawAwning(ctx, x, y, w, colorA, colorB) {
  const stripes = 8;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y);
    ctx.lineTo(x + (i + 1) * sw, y);
    ctx.lineTo(x + (i + 1) * sw + 6, y + 34);
    ctx.lineTo(x + i * sw + 6, y + 34);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(x, y + 30, w + 6, 5);
}

function drawStallFrame(ctx, x, y, w, h) {
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x - 8, y, 10, h);
  ctx.fillRect(x + w - 2, y, 10, h);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 10, y + h - 14, w + 20, 16);
}

export function drawStallDarno(ctx, t) {
  const x = 52, y = 268, w = 336, h = 250;
  drawStallFrame(ctx, x, y + 30, w, h - 30);
  drawAwning(ctx, x - 6, y, w + 12, PALETTE.stallRed, PALETTE.stallCream);
  // Warm counter glow and the satay grill with smoke.
  const glow = ctx.createRadialGradient(220, 470, 10, 220, 470, 150);
  glow.addColorStop(0, 'rgba(255, 150, 50, 0.5)');
  glow.addColorStop(1, 'rgba(255, 150, 50, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(60, 320, 320, 220);
  ctx.fillStyle = '#3d2417';
  ctx.fillRect(x + 20, 452, 150, 26);
  ctx.fillStyle = '#e07840';
  for (let i = 0; i < 5; i++) {
    const flick = 0.6 + 0.4 * Math.sin(t * 6 + i * 1.7);
    ctx.globalAlpha = flick;
    ctx.beginPath();
    ctx.arc(x + 40 + i * 26, 452, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Satay skewers fanned on the grill.
  ctx.strokeStyle = '#d9a05b';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const sx = x + 30 + i * 22;
    ctx.beginPath();
    ctx.moveTo(sx, 448);
    ctx.lineTo(sx + 8, 428);
    ctx.stroke();
    ctx.fillStyle = '#8a4b2a';
    ctx.beginPath();
    ctx.arc(sx + 9, 426, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  drawSmoke(ctx, t, x + 90, 420);
  // Sign board + batik band on the counter front.
  ctx.fillStyle = PALETTE.stallGold;
  ctx.fillRect(x + 180, y + 52, 140, 34);
  ctx.fillStyle = PALETTE.textInk;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('SATE AYAM', x + 250, y + 75);
  drawBatikBand(ctx, x + 20, 478, 296, 40, PALETTE.batikInk, '#e8b4d8');
  drawStallCaption(ctx, 'Pak Darno  •  sejak 1987', x + 168, y + 108);
}

export function drawStallSari(ctx, t) {
  const x = 516, y = 282, w = 312, h = 236;
  drawStallFrame(ctx, x, y + 30, w, h - 30);
  drawAwning(ctx, x - 6, y, w + 12, PALETTE.stallGreen, PALETTE.stallCream);
  const glow = ctx.createRadialGradient(672, 470, 10, 672, 470, 140);
  glow.addColorStop(0, 'rgba(255, 120, 180, 0.35)');
  glow.addColorStop(1, 'rgba(255, 120, 180, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(520, 330, 320, 200);
  // The es doger cart: glass jars of pink syrup and ketan.
  ctx.fillStyle = '#7ec8e3';
  ctx.fillRect(x + 30, 420, 250, 58);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(x + 30, 420, 250, 10);
  const jars = ['#ff8fb3', '#7a2e6d', '#3d7a3a', '#f0b429'];
  for (let i = 0; i < 4; i++) {
    const jx = x + 66 + i * 56;
    ctx.fillStyle = '#8a6d4b';
    ctx.fillRect(jx - 13, 424, 26, 6);
    ctx.fillStyle = jars[i];
    ctx.beginPath();
    ctx.ellipse(jx, 450, 14, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.ellipse(jx - 5, 442, 4, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Cart wheels and a striped umbrella pole.
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.arc(x + 60, 500, 20, 0, Math.PI * 2);
  ctx.arc(x + 250, 500, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.stallCream;
  ctx.beginPath();
  ctx.arc(x + 60, 500, 8, 0, Math.PI * 2);
  ctx.arc(x + 250, 500, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.stallGold;
  ctx.fillRect(x + 90, y + 52, 130, 34);
  ctx.fillStyle = PALETTE.textInk;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('ES DOGER', x + 155, y + 75);
  drawBatikBand(ctx, x + 30, 478, 250, 40, '#123f2a', '#bfe3c6');
  drawStallCaption(ctx, 'Mbak Sari', x + 60, y + 108);
}

export function drawStallWayang(ctx, t) {
  const x = 896, y = 262, w = 336, h = 256;
  drawStallFrame(ctx, x, y + 30, w, h - 30);
  drawAwning(ctx, x - 6, y, w + 12, PALETTE.stallPurple, PALETTE.stallGold);
  const glow = ctx.createRadialGradient(1064, 470, 10, 1064, 470, 150);
  glow.addColorStop(0, 'rgba(190, 120, 255, 0.35)');
  glow.addColorStop(1, 'rgba(190, 120, 255, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(900, 320, 330, 220);
  // The wayang screen: backlit white cloth with puppet silhouettes.
  ctx.fillStyle = '#fdf3d8';
  ctx.fillRect(x + 24, y + 96, 288, 150);
  ctx.fillStyle = 'rgba(255, 200, 90, 0.25)';
  ctx.fillRect(x + 24, y + 96, 288, 150);
  drawWayangPuppet(ctx, x + 100, y + 210, 1);
  drawWayangPuppet(ctx, x + 210, y + 205, -1);
  ctx.strokeStyle = '#6b4226';
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 24, y + 96, 288, 150);
  // Hanging masks and a small kite on the stall side.
  ctx.fillStyle = '#e07840';
  ctx.beginPath();
  ctx.ellipse(x + 316, y + 150, 12, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e7a4c';
  ctx.beginPath();
  ctx.ellipse(x + 316, y + 190, 12, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.stallGold;
  ctx.fillRect(x + 96, y + 52, 144, 34);
  ctx.fillStyle = PALETTE.textInk;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WAYANG', x + 168, y + 75);
  drawBatikBand(ctx, x + 24, 478, 288, 40, '#3a1a5e', '#d9b8f0');
  drawStallCaption(ctx, 'Kios Wayang  •  dalang cilik Budi', x + 168, y + 108);
}

function drawWayangPuppet(ctx, x, y, facing) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  ctx.fillStyle = '#2b1a4d';
  // Long-nosed profile, tall crown, one raised arm — a wayang silhouette.
  ctx.beginPath();
  ctx.moveTo(0, -58);
  ctx.lineTo(14, -52);
  ctx.lineTo(10, -30);
  ctx.lineTo(26, -24);
  ctx.lineTo(8, -18);
  ctx.lineTo(6, 0);
  ctx.lineTo(-6, 0);
  ctx.lineTo(-8, -34);
  ctx.lineTo(-16, -44);
  ctx.lineTo(-4, -48);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(6, -52);
  ctx.lineTo(34, -58);
  ctx.lineTo(30, -48);
  ctx.lineTo(8, -44);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawBecak(ctx, t) {
  const x = 392, y = 516;
  ctx.save();
  ctx.translate(x, y);
  // Old becak parked at the market edge, seat and canopy in shadow.
  ctx.fillStyle = '#1d1420';
  ctx.beginPath();
  ctx.ellipse(64, 62, 58, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#33202c';
  ctx.fillRect(14, 18, 100, 34);
  ctx.beginPath();
  ctx.moveTo(10, 20);
  ctx.quadraticCurveTo(64, -26, 118, 20);
  ctx.closePath();
  ctx.fill();
  // Warm rim light from the stalls along the canopy's top edge.
  ctx.strokeStyle = 'rgba(255, 170, 80, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(12, 18);
  ctx.quadraticCurveTo(64, -26, 116, 18);
  ctx.stroke();
  ctx.fillStyle = '#1d1420';
  ctx.beginPath();
  ctx.arc(22, 78, 20, 0, Math.PI * 2);
  ctx.arc(106, 78, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4a3444';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(22, 78, 12, 0, Math.PI * 2);
  ctx.arc(106, 78, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(114, 40);
  ctx.lineTo(150, 10);
  ctx.stroke();
  // A glint under the becak: the dropped coin, visible once the player looks.
  const glint = 0.5 + 0.5 * Math.sin(t * 3);
  ctx.globalAlpha = 0.35 + 0.45 * glint;
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath();
  ctx.arc(58, 96, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.restore();
}

export function drawSmoke(ctx, t, x, y) {
  for (let i = 0; i < 4; i++) {
    const p = ((t * 0.22 + i / 4) % 1);
    const sy = y - p * 80;
    const sx = x + Math.sin(t + i * 2) * 6 * p + p * 12;
    ctx.globalAlpha = 0.16 * (1 - p);
    ctx.fillStyle = '#d8c8b8';
    ctx.beginPath();
    ctx.arc(sx, sy, 4 + p * 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawGround(ctx, t) {
  const g = ctx.createLinearGradient(0, 430, 0, CANVAS_HEIGHT);
  g.addColorStop(0, PALETTE.groundWarm);
  g.addColorStop(1, PALETTE.ground);
  ctx.fillStyle = g;
  ctx.fillRect(0, 430, CANVAS_WIDTH, CANVAS_HEIGHT - 430);
  // Warm pools of stall light on the packed-earth ground.
  for (const [cx, r, a] of [[220, 190, 0.20], [672, 180, 0.16], [1064, 190, 0.18], [640, 260, 0.08]]) {
    const pool = ctx.createRadialGradient(cx, GROUND_Y + 40, 10, cx, GROUND_Y + 40, r);
    pool.addColorStop(0, `rgba(255, 170, 80, ${a})`);
    pool.addColorStop(1, 'rgba(255, 170, 80, 0)');
    ctx.fillStyle = pool;
    ctx.fillRect(cx - r, GROUND_Y - 60, r * 2, 220);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(0, 428, CANVAS_WIDTH, 4);
}

export function drawFireflies(ctx, t) {
  for (const f of FIREFLIES) {
    const x = f.x + Math.sin(t * f.s + f.p) * 26;
    const y = f.y + Math.cos(t * f.s * 0.8 + f.p) * 14;
    const a = 0.25 + 0.55 * Math.abs(Math.sin(t * 1.4 + f.p * 3));
    ctx.globalAlpha = a;
    ctx.fillStyle = '#ffe98a';
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// Pulsing ring markers that tell the player "this can be used".
export function drawHotspotHints(ctx, t, hoverId) {
  const spots = [
    { id: 'darno', x: 220, y: 330 },
    { id: 'sari', x: 672, y: 340 },
    { id: 'wayang', x: 1064, y: 330 },
    { id: 'becak', x: 456, y: 560 },
    { id: 'lampion', x: 640, y: 100 },
  ];
  for (const s of spots) {
    const pulse = 0.45 + 0.35 * Math.sin(t * 2.4);
    ctx.globalAlpha = s.id === hoverId ? 0.95 : pulse;
    ctx.strokeStyle = '#ffe98a';
    ctx.lineWidth = s.id === hoverId ? 3 : 2;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.id === hoverId ? 15 : 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffe98a';
    ctx.beginPath();
    ctx.arc(s.x, s.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
