// Misteri Pasar Malam — main.js
// The entry point: owns the game state, the animation loop, and every screen
// the player sees — title, the market itself, the dialogue box, the win
// screen. It composes the modules: scene paints, characters act, dialogue
// speaks, inventory holds, puzzles judge, input listens, audio sings.

import { CANVAS_WIDTH, CANVAS_HEIGHT, GROUND_Y, HOTSPOTS, OBJECTIVE_STEPS } from './config.js';
import {
  drawSky, drawDistantRoofs, drawGapura, drawStallDarno, drawStallSari,
  drawStallWayang, drawBecak, drawGround, drawFireflies, drawHotspotHints,
} from './scene.js';
import { drawLaras, drawDarno, drawSari, drawBudi } from './characters.js';
import { drawInventoryStrip, STRIP } from './inventory.js';
import { freshState, openDialogue, objectiveText, playTimeSeconds } from './puzzles.js';
import { hintLine } from './dialogue.js';
import { handleHover, handleClick, handleKey, updateWalk } from './input.js';
import { stageShot } from './shots.js';
import { ensureAudio, setMuted, playClick, playPickup, playCoin, playWin } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

let state = freshState();
let fixedTime = null;
let lastTick = performance.now();
let lastInventorySig = state.inventory.join(',');

const params = new URLSearchParams(window.location.search);
const staged = stageShot(state, params);
if (staged) fixedTime = staged.fixedTime;

function startGame() {
  state.screen = 'play';
  state.startedAt = Date.now();
  ensureAudio();
  playClick();
}

function restart() {
  const muted = state.muted;
  state = freshState();
  state.muted = muted;
  setMuted(muted);
  fixedTime = null;
  lastInventorySig = state.inventory.join(',');
}

function toggleMute() {
  state.muted = !state.muted;
  setMuted(state.muted);
}

function showHint() {
  if (state.screen !== 'play') return;
  openDialogue(state, [{ speaker: 'Laras (pikiran)', text: hintLine(state) }]);
}

const callbacks = { startGame, restart, toggleMute, showHint };

canvas.addEventListener('mousemove', (e) => handleHover(state, canvas, e));
canvas.addEventListener('click', (e) => {
  ensureAudio();
  const before = state.inventory.length;
  handleClick(state, canvas, e, callbacks);
  if (state.inventory.length > before) playPickup();
});
window.addEventListener('keydown', (e) => handleKey(state, e, callbacks));

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function drawTopBar(ctx, t) {
  // Objective pill, top-left.
  ctx.fillStyle = 'rgba(20, 12, 24, 0.78)';
  ctx.beginPath();
  ctx.roundRect(16, 12, 560, 34, 17);
  ctx.fill();
  ctx.fillStyle = '#ffe98a';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(`★  ${objectiveText(state)}`, 32, 34);
  // Step dots.
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i < state.stepsDone ? '#f0b429' : 'rgba(246, 227, 197, 0.35)';
    ctx.beginPath();
    ctx.arc(548 - (3 - i) * 18, 29, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Hint, mute, restart buttons, top-right.
  const buttons = [
    { id: 'hint', label: '?' },
    { id: 'mute', label: state.muted ? '✕' : '♪' },
    { id: 'restart', label: '↺' },
  ];
  buttons.forEach((b, i) => {
    const x = CANVAS_WIDTH - 116 + i * 40;
    ctx.fillStyle = 'rgba(20, 12, 24, 0.78)';
    ctx.beginPath();
    ctx.roundRect(x, 12, 32, 32, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(246, 227, 197, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#f6e3c5';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, x + 16, 34);
  });
}

function drawHoverLabel(ctx) {
  if (!state.hoverId || state.dialogue) return;
  const hot = HOTSPOTS[state.hoverId];
  const text = `${hot.verb}: ${hot.label}`;
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(text).width + 24;
  const x = Math.max(12, Math.min(CANVAS_WIDTH - w - 12, hot.x + hot.w / 2 - w / 2));
  const y = hot.y - 34;
  ctx.fillStyle = 'rgba(20, 12, 24, 0.9)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 28, 8);
  ctx.fill();
  ctx.fillStyle = '#ffe98a';
  ctx.textAlign = 'center';
  ctx.fillText(text, x + w / 2, y + 19);
}

function drawDialogue(ctx) {
  if (!state.dialogue) return;
  const line = state.dialogue.lines[state.dialogue.index];
  const box = { x: 140, y: 512, w: 1000, h: 148 };
  ctx.fillStyle = 'rgba(20, 12, 24, 0.94)';
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, 14);
  ctx.fill();
  ctx.strokeStyle = '#f0b429';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Speaker name tab.
  ctx.fillStyle = '#f0b429';
  ctx.beginPath();
  ctx.roundRect(box.x + 18, box.y - 16, 190, 30, 8);
  ctx.fill();
  ctx.fillStyle = '#241a20';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(line.speaker, box.x + 32, box.y + 5);
  // The line itself, wrapped.
  ctx.fillStyle = '#fff6e0';
  ctx.font = '17px Georgia, serif';
  const words = line.text.split(' ');
  let row = '';
  let y = box.y + 44;
  for (const word of words) {
    const test = row ? `${row} ${word}` : word;
    if (ctx.measureText(test).width > box.w - 56 && row) {
      ctx.fillText(row, box.x + 28, y);
      row = word;
      y += 26;
    } else {
      row = test;
    }
  }
  ctx.fillText(row, box.x + 28, y);
  ctx.fillStyle = '#cbb8a8';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'right';
  const more = state.dialogue.index < state.dialogue.lines.length - 1 ? 'klik untuk lanjut ▼' : 'klik untuk tutup ✕';
  ctx.fillText(more, box.x + box.w - 20, box.y + box.h - 12);
}

function drawToast(ctx) {
  if (!state.toast) return;
  if (Date.now() > state.toast.until) {
    state.toast = null;
    return;
  }
  ctx.font = 'italic 15px Georgia, serif';
  const w = ctx.measureText(state.toast.text).width + 28;
  ctx.fillStyle = 'rgba(20, 12, 24, 0.9)';
  ctx.beginPath();
  ctx.roundRect((CANVAS_WIDTH - w) / 2, 470, w, 32, 10);
  ctx.fill();
  ctx.fillStyle = '#ffe98a';
  ctx.textAlign = 'center';
  ctx.fillText(state.toast.text, CANVAS_WIDTH / 2, 491);
}

function drawTitle(ctx, t) {
  drawSky(ctx, t);
  drawDistantRoofs(ctx);
  drawGapura(ctx, t, false);
  drawGround(ctx, t);
  drawStallDarno(ctx, t);
  drawStallSari(ctx, t);
  drawStallWayang(ctx, t);
  drawBecak(ctx, t);
  drawFireflies(ctx, t);
  ctx.fillStyle = 'rgba(16, 8, 28, 0.62)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f0b429';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('✦  SEBUAH MISTERI DI PASAR MALAM  ✦', CANVAS_WIDTH / 2, 168);
  ctx.fillStyle = '#fff6e0';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('MISTERI', CANVAS_WIDTH / 2, 248);
  ctx.fillText('PASAR MALAM', CANVAS_WIDTH / 2, 318);
  ctx.fillStyle = '#ff8fb3';
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('Selendang batik Nenek hilang — dan hanya kamu yang bisa menemukannya.', CANVAS_WIDTH / 2, 366);
  ctx.fillStyle = '#f6e3c5';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Point & click: klik kios dan orang untuk bicara, memeriksa, dan memakai benda di tasmu.', CANVAS_WIDTH / 2, 420);
  ctx.fillText('Tunjukkan foto, beli es doger, tukar dengan Budi — lalu bawa selendang itu pulang.', CANVAS_WIDTH / 2, 446);
  const pulse = 0.85 + 0.15 * Math.sin(t * 3);
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#f0b429';
  ctx.beginPath();
  ctx.roundRect(CANVAS_WIDTH / 2 - 170, 486, 340, 56, 12);
  ctx.fill();
  ctx.fillStyle = '#241a20';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('▶  MULAI BERMAIN', CANVAS_WIDTH / 2, 522);
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#cbb8a8';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('Suara: M untuk bisu  •  Petunjuk: H  •  Mulai ulang: R  •  Sebuah game orisinal — semua gambar digambar dengan kode.', CANVAS_WIDTH / 2, 580);
}

function drawWin(ctx, t) {
  drawSky(ctx, t);
  drawDistantRoofs(ctx);
  drawGapura(ctx, t, true);
  drawGround(ctx, t);
  drawStallDarno(ctx, t);
  drawStallSari(ctx, t);
  drawStallWayang(ctx, t);
  drawBecak(ctx, t);
  drawFireflies(ctx, t);
  drawLaras(ctx, 640, GROUND_Y, false, t, -1);
  ctx.fillStyle = 'rgba(16, 8, 28, 0.45)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  // One opaque card holds the whole ending, so no line ever sits on a stall.
  const card = { x: 230, y: 84, w: 820, h: 360 };
  ctx.fillStyle = 'rgba(24, 14, 30, 0.97)';
  ctx.beginPath();
  ctx.roundRect(card.x, card.y, card.w, card.h, 18);
  ctx.fill();
  ctx.strokeStyle = '#f0b429';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe98a';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('✦  MISTERI TERPECAHKAN  ✦', CANVAS_WIDTH / 2, card.y + 52);
  ctx.fillStyle = '#fff6e0';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('Selendang Nenek Kembali!', CANVAS_WIDTH / 2, card.y + 118);
  ctx.fillStyle = '#ff8fb3';
  ctx.font = 'italic 19px Georgia, serif';
  ctx.fillText('“Terima kasih, Laras. Nenek tahu kamu pasti menemukannya.” — Nenek Ratna', CANVAS_WIDTH / 2, card.y + 160);
  ctx.fillStyle = '#f6e3c5';
  ctx.font = '16px Georgia, serif';
  const seconds = playTimeSeconds(state);
  ctx.fillText(`Waktu: ${formatTime(seconds)}   •   Langkah: ${state.moves}`, CANVAS_WIDTH / 2, card.y + 200);
  ctx.fillText('Petunjuk dari Pak Darno, es dari Mbak Sari, dan kejujuran Budi.', CANVAS_WIDTH / 2, card.y + 228);
  ctx.fillText('Pasar malam kembali ramai. Lampion menyala, sate mengepul, wayang menari lagi.', CANVAS_WIDTH / 2, card.y + 256);
  const pulse = 0.85 + 0.15 * Math.sin(t * 3);
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#f0b429';
  ctx.beginPath();
  ctx.roundRect(CANVAS_WIDTH / 2 - 150, card.y + 282, 300, 54, 12);
  ctx.fill();
  ctx.fillStyle = '#241a20';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('↺  MAIN LAGI', CANVAS_WIDTH / 2, card.y + 316);
  ctx.globalAlpha = 1;
}

function drawPlay(ctx, t) {
  drawSky(ctx, t);
  drawDistantRoofs(ctx);
  drawGapura(ctx, t, state.flags.lampionLit);
  drawGround(ctx, t);
  drawStallDarno(ctx, t);
  drawStallSari(ctx, t);
  drawStallWayang(ctx, t);
  drawBecak(ctx, t);
  drawFireflies(ctx, t);
  drawDarno(ctx, 220, 470, t);
  drawSari(ctx, 672, 468, t);
  drawBudi(ctx, 1062, 520, t, state.flags.scarfGot);
  drawLaras(ctx, state.laras.x, GROUND_Y, state.laras.walking, state.laras.phase, state.laras.facing);
  if (!state.dialogue) drawHotspotHints(ctx, t, state.hoverId);
  drawTopBar(ctx, t);
  drawHoverLabel(ctx);
  drawToast(ctx);
  drawDialogue(ctx);
  drawInventoryStrip(ctx, state);
  // Screen-reader status line, kept in sync with the visible game.
  const current = state.dialogue
    ? `${state.dialogue.lines[state.dialogue.index].speaker}: ${state.dialogue.lines[state.dialogue.index].text}`
    : objectiveText(state);
  if (statusEl.textContent !== current) statusEl.textContent = current;
}

function tick(now) {
  const dt = Math.min(0.05, (now - lastTick) / 1000);
  lastTick = now;
  const t = fixedTime !== null ? fixedTime : now / 1000;
  if (state.screen === 'play' && !state.dialogue) updateWalk(state, dt);
  const invSig = state.inventory.join(',');
  if (invSig !== lastInventorySig) {
    if (state.inventory.includes('koin') && !lastInventorySig.split(',').includes('koin')) playCoin();
    else playPickup();
  }
  lastInventorySig = invSig;
  if (state.screen === 'win' && !tick.winPlayed) {
    tick.winPlayed = true;
    playWin();
  }
  if (state.screen !== 'win') tick.winPlayed = false;
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  if (state.screen === 'title') drawTitle(ctx, t);
  else if (state.screen === 'win') drawWin(ctx, t);
  else drawPlay(ctx, t);
  requestAnimationFrame(tick);
}

canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;
// A tiny read-only handle for play-testing (used by the automated play-test;
// it changes nothing about the game).
window.__pasar = { getState: () => state };
requestAnimationFrame(tick);
