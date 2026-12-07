// Misteri Pasar Malam — shots.js
// Deterministic staged states for the screenshots. A `?shot=` query puts
// the game in one exact moment — dialogue open, tas holding two objects,
// Laras standing where the shot needs her — with the animation clock frozen
// so the same URL always renders the same frame. Playing normally never
// touches these; they exist so the screenshots are real renders of the game.

import { openDialogue } from './puzzles.js';

export const SHOT_NAMES = ['cover', 'trade', 'win', 'night'];

// Returns { fixedTime } when a shot is staged, else null.
export function stageShot(state, params) {
  const shot = params.get('shot');
  if (!shot || !SHOT_NAMES.includes(shot)) return null;
  state.screen = 'play';
  state.startedAt = Date.now();
  if (shot === 'cover') {
    state.laras.x = 95;
    state.laras.targetX = 95;
    state.laras.facing = 1;
    state.flags.photoShown = true;
    state.stepsDone = 1;
    openDialogue(state, [
      { speaker: 'Pak Darno', text: 'Oh iya! Tadi ada anak kecil lari ke kios wayang sambil bawa kain ungu. Si Budi, dalang cilik itu.' },
    ]);
    return { fixedTime: 1.2 };
  }
  if (shot === 'trade') {
    state.laras.x = 980;
    state.laras.targetX = 980;
    state.laras.facing = 1;
    state.flags.photoShown = true;
    state.flags.esBought = true;
    state.stepsDone = 2;
    state.inventory = ['es', 'foto'];
    state.selected = 'es';
    openDialogue(state, [
      { speaker: 'Budi', text: 'Kakak bawa es doger? Tukeran, ya! Esnya buat aku, kainnya buat Kakak.' },
    ]);
    return { fixedTime: 2.6 };
  }
  if (shot === 'win') {
    state.laras.x = 640;
    state.laras.targetX = 640;
    state.flags.photoShown = true;
    state.flags.esBought = true;
    state.flags.scarfGot = true;
    state.flags.lampionLit = true;
    state.stepsDone = 3;
    state.inventory = ['selendang', 'foto'];
    state.moves = 7;
    state.screen = 'win';
    state.wonAt = state.startedAt + 187000;
    return { fixedTime: 4.0 };
  }
  // night: the market at its most atmospheric — lanterns lit, no dialogue,
  // Laras by the becak with a coin and an es doger in her tas.
  state.laras.x = 520;
  state.laras.targetX = 520;
  state.laras.facing = 1;
  state.flags.photoShown = true;
  state.flags.esBought = true;
  state.flags.lampionLit = true;
  state.flags.coinFound = true;
  state.stepsDone = 2;
  state.inventory = ['koin', 'es'];
  return { fixedTime: 5.4 };
}
