// Misteri Pasar Malam — puzzles.js
// The mystery itself as a small state machine: what Laras carries, what she
// has learned, which step of the objective list is done, and when the game
// is won. Dialogue functions in dialogue.js move the flags; this module
// owns the state object and the rules for using an item on a hotspot.

import { OBJECTIVE_STEPS } from './config.js';
import {
  darnoTalk, darnoShowPhoto, darnoWrongItem,
  sariTalk, sariBuyWithCoin, sariWrongItem,
  budiTalk, budiTradeEs, budiWrongItem,
  becakExamine, lampionExamine,
} from './dialogue.js';

export function freshState() {
  return {
    screen: 'title', // title | play | win
    inventory: ['koin', 'foto'],
    selected: null,
    flags: {
      photoShown: false,
      esBought: false,
      scarfGot: false,
      coinFound: false,
      lampionLit: false,
    },
    stepsDone: 0,
    moves: 0,
    startedAt: null,
    wonAt: null,
    dialogue: null, // { lines, index } while a conversation is open
    toast: null,    // { text, until } short floating message
    laras: { x: 640, y: 560, targetX: 640, walking: false, phase: 0, facing: -1 },
    pendingAction: null, // { hotspotId } run when Laras arrives
    hoverId: null,
    muted: false,
  };
}

export function objectiveText(state) {
  if (state.flags.scarfGot) return 'Misteri terpecahkan — selendang Nenek kembali!';
  return `Tugas ${state.stepsDone + 1}/4: ${OBJECTIVE_STEPS[state.stepsDone]}`;
}

export function openDialogue(state, lines) {
  state.dialogue = { lines, index: 0 };
}

export function advanceDialogue(state) {
  if (!state.dialogue) return false;
  state.dialogue.index += 1;
  if (state.dialogue.index >= state.dialogue.lines.length) {
    state.dialogue = null;
    if (state.flags.scarfGot && state.screen === 'play') {
      state.screen = 'win';
      state.wonAt = Date.now();
    }
    return false;
  }
  return true;
}

export function showToast(state, text, ms = 2600) {
  state.toast = { text, until: Date.now() + ms };
}

// What happens when Laras reaches a hotspot, with or without a selected item.
export function resolveHotspot(state, hotspotId) {
  state.moves += 1;
  const item = state.selected;
  state.selected = null;
  if (hotspotId === 'darno') {
    if (item === 'foto') return openDialogue(state, darnoShowPhoto(state));
    if (item) return openDialogue(state, darnoWrongItem(item === 'koin' ? 'Koin 500' : item));
    return openDialogue(state, darnoTalk(state));
  }
  if (hotspotId === 'sari') {
    if (item === 'koin') return openDialogue(state, sariBuyWithCoin(state));
    if (item) return openDialogue(state, sariWrongItem(item === 'foto' ? 'Foto Nenek' : item));
    return openDialogue(state, sariTalk(state));
  }
  if (hotspotId === 'wayang') {
    if (item === 'es') return openDialogue(state, budiTradeEs(state));
    if (item) return openDialogue(state, budiWrongItem(item === 'koin' ? 'Koin 500' : 'Foto Nenek'));
    return openDialogue(state, budiTalk(state));
  }
  if (hotspotId === 'becak') {
    if (item) {
      showToast(state, 'Becak tua ini tidak butuh itu.');
      return;
    }
    return openDialogue(state, becakExamine(state));
  }
  if (hotspotId === 'lampion') {
    if (item) {
      showToast(state, 'Lampion itu sudah cukup terang.');
      return;
    }
    return openDialogue(state, lampionExamine(state));
  }
}

export function playTimeSeconds(state) {
  if (!state.startedAt) return 0;
  const end = state.wonAt ?? Date.now();
  return Math.max(0, Math.round((end - state.startedAt) / 1000));
}
