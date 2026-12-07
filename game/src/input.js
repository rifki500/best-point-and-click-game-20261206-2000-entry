// Misteri Pasar Malam — input.js
// Mouse and keyboard: hover a hotspot and the cursor says what will answer
// (a label and a verb); click to walk there and use it; click the tas to
// pick an item; click a dialogue line to hear the next one. Keys: 1-4 pick
// an item, H asks for a hint, M mutes, R restarts, Esc closes a dialogue.

import { CANVAS_WIDTH, CANVAS_HEIGHT, HOTSPOTS, WALK_SPEED } from './config.js';
import { slotAt, STRIP } from './inventory.js';
import { advanceDialogue, resolveHotspot, showToast } from './puzzles.js';
import { playClick, playStep } from './audio.js';

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
  };
}

export function hotspotAt(px, py) {
  for (const key of Object.keys(HOTSPOTS)) {
    const h = HOTSPOTS[key];
    if (px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) return h;
  }
  return null;
}

export function topButtonAt(px, py) {
  // Hint (?) and mute buttons, top-right corner.
  if (py >= 12 && py <= 44) {
    if (px >= CANVAS_WIDTH - 116 && px <= CANVAS_WIDTH - 84) return 'hint';
    if (px >= CANVAS_WIDTH - 76 && px <= CANVAS_WIDTH - 44) return 'mute';
    if (px >= CANVAS_WIDTH - 36 && px <= CANVAS_WIDTH - 12) return 'restart';
  }
  return null;
}

export function handleHover(state, canvas, event) {
  const p = canvasPoint(canvas, event);
  const hot = hotspotAt(p.x, p.y);
  state.hoverId = hot ? hot.id : null;
  const overStrip = p.y >= STRIP.y;
  const overButton = topButtonAt(p.x, p.y);
  canvas.style.cursor = hot || overStrip || overButton ? 'pointer' : 'default';
  return p;
}

export function handleClick(state, canvas, event, callbacks) {
  const p = canvasPoint(canvas, event);
  if (state.screen === 'title') {
    callbacks.startGame();
    return;
  }
  if (state.screen === 'win') {
    callbacks.restart();
    return;
  }
  // A dialogue is open: any click advances it (except the top buttons).
  if (state.dialogue) {
    if (!topButtonAt(p.x, p.y)) {
      playClick();
      advanceDialogue(state);
    }
    return;
  }
  const button = topButtonAt(p.x, p.y);
  if (button === 'hint') {
    playClick();
    callbacks.showHint();
    return;
  }
  if (button === 'mute') {
    callbacks.toggleMute();
    return;
  }
  if (button === 'restart') {
    callbacks.restart();
    return;
  }
  // The tas: pick an item, or put it back.
  const slot = slotAt(p.x, p.y, state.inventory.length);
  if (slot >= 0) {
    const id = state.inventory[slot];
    state.selected = state.selected === id ? null : id;
    playClick();
    return;
  }
  const hot = hotspotAt(p.x, p.y);
  if (hot) {
    state.laras.targetX = hot.standX;
    state.laras.facing = hot.standX >= state.laras.x ? 1 : -1;
    state.laras.walking = true;
    state.pendingAction = { hotspotId: hot.id };
    playStep();
    return;
  }
  // Clicked empty ground: walk there, nothing else.
  if (p.y > 430 && p.y < STRIP.y) {
    state.laras.targetX = Math.max(40, Math.min(CANVAS_WIDTH - 40, p.x));
    state.laras.facing = state.laras.targetX >= state.laras.x ? 1 : -1;
    state.laras.walking = true;
    state.pendingAction = null;
    playStep();
    return;
  }
  showToast(state, 'Tidak ada apa-apa di sana.');
}

export function handleKey(state, event, callbacks) {
  if (event.key === 'Escape' && state.dialogue) {
    state.dialogue = null;
    return;
  }
  if (event.key === 'm' || event.key === 'M') {
    callbacks.toggleMute();
    return;
  }
  if (event.key === 'h' || event.key === 'H') {
    callbacks.showHint();
    return;
  }
  if (event.key === 'r' || event.key === 'R') {
    callbacks.restart();
    return;
  }
  const num = Number.parseInt(event.key, 10);
  if (num >= 1 && num <= state.inventory.length) {
    const id = state.inventory[num - 1];
    state.selected = state.selected === id ? null : id;
    playClick();
  }
}

// Move Laras toward her target; run the queued action the moment she arrives.
export function updateWalk(state, dt) {
  const laras = state.laras;
  if (!laras.walking) return;
  const dx = laras.targetX - laras.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= step) {
    laras.x = laras.targetX;
    laras.walking = false;
    if (state.pendingAction) {
      const action = state.pendingAction;
      state.pendingAction = null;
      resolveHotspot(state, action.hotspotId);
    }
    return;
  }
  laras.x += Math.sign(dx) * step;
  laras.phase += dt;
}
