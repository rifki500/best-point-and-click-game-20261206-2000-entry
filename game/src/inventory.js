// Misteri Pasar Malam — inventory.js
// The strip at the bottom of the screen: Laras's tas. It draws each item's
// icon, highlights the selected one, and tells the game which slot a click
// landed on. Icons are drawn with canvas paths, matching the scene's art.

import { CANVAS_WIDTH, CANVAS_HEIGHT, ITEMS } from './config.js';

export const STRIP = { x: 0, y: CANVAS_HEIGHT - 52, w: CANVAS_WIDTH, h: 52 };
export const SLOT = { w: 150, h: 40, gap: 10 };

export function slotRect(index) {
  const startX = 122;
  return {
    x: startX + index * (SLOT.w + SLOT.gap),
    y: STRIP.y + 6,
    w: SLOT.w,
    h: SLOT.h,
  };
}

export function slotAt(px, py, count) {
  for (let i = 0; i < count; i++) {
    const r = slotRect(i);
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return i;
  }
  return -1;
}

// One item's little picture: a coin, a framed photo, a cup of es doger,
// or a folded batik cloth. Each reads at 28 pixels tall.
export function drawItemIcon(ctx, itemId, x, y) {
  const item = ITEMS[itemId];
  if (!item) return;
  ctx.save();
  ctx.translate(x, y);
  if (itemId === 'koin') {
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = item.colorDark;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = item.colorDark;
    ctx.font = 'bold 11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('500', 0, 4);
  } else if (itemId === 'foto') {
    ctx.fillStyle = '#8a6d4b';
    ctx.fillRect(-12, -14, 24, 28);
    ctx.fillStyle = '#fdf3d8';
    ctx.fillRect(-9, -11, 18, 22);
    ctx.fillStyle = '#7a2e6d';
    ctx.beginPath();
    ctx.arc(-2, -3, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(-9, 4, 18, 7);
  } else if (itemId === 'es') {
    ctx.fillStyle = '#f6e3c5';
    ctx.beginPath();
    ctx.moveTo(-10, -12);
    ctx.lineTo(10, -12);
    ctx.lineTo(7, 12);
    ctx.lineTo(-7, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = item.color;
    ctx.fillRect(-9, -12, 18, 8);
    ctx.fillStyle = '#3d7a3a';
    ctx.beginPath();
    ctx.arc(0, 4, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c0392b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(4, -12);
    ctx.lineTo(10, -20);
    ctx.stroke();
  } else if (itemId === 'selendang') {
    ctx.fillStyle = item.color;
    ctx.fillRect(-14, -10, 28, 20);
    ctx.strokeStyle = '#f0b429';
    ctx.lineWidth = 1.5;
    for (let i = -12; i < 14; i += 7) {
      ctx.beginPath();
      ctx.moveTo(i, -10);
      ctx.lineTo(i + 5, 10);
      ctx.stroke();
    }
    ctx.fillStyle = '#f0b429';
    ctx.beginPath();
    ctx.arc(-8, -4, 1.8, 0, Math.PI * 2);
    ctx.arc(4, 4, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = 'rgba(20, 12, 24, 0.92)';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = '#f0b429';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 2);
  ctx.fillStyle = '#f6e3c5';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('TAS LARAS', 24, STRIP.y + 18 - 6 + 4);
  const items = state.inventory;
  for (let i = 0; i < items.length; i++) {
    const r = slotRect(i);
    const selected = state.selected === items[i];
    ctx.fillStyle = selected ? '#f0b429' : 'rgba(246, 227, 197, 0.14)';
    ctx.strokeStyle = selected ? '#ffe98a' : 'rgba(246, 227, 197, 0.45)';
    ctx.lineWidth = selected ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.stroke();
    drawItemIcon(ctx, items[i], r.x + 24, r.y + r.h / 2);
    ctx.fillStyle = selected ? '#241a20' : '#f6e3c5';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(ITEMS[items[i]].name, r.x + 44, r.y + 25);
  }
  // Right side: what the selected item is, or the hint to click one.
  ctx.fillStyle = '#cbb8a8';
  ctx.font = 'italic 12px Georgia, serif';
  ctx.textAlign = 'right';
  const blurb = state.selected
    ? ITEMS[state.selected].blurb + ' — klik sebuah kios untuk menggunakannya.'
    : 'Klik benda di tas untuk memilihnya, lalu klik kios atau orang.';
  ctx.fillText(blurb, CANVAS_WIDTH - 24, STRIP.y + 30);
}
