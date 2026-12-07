# Misteri Pasar Malam

A complete, original point-and-click adventure set in an Indonesian night
market. Laras has lost her grandmother's batik scarf in the crowd — find it
before the market closes.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with
`node serve.ts` and open http://localhost:8080). No network needed: every
file the game loads sits under `game/`, and all art and sound are drawn and
synthesized in code.

- **Click** a stall or a person: Laras walks over, then talks, examines, or
  uses what she is holding.
- **Click an item in the tas** (inventory strip) to select it, then click a
  person or stall to use it on them.
- **Click a dialogue line** to hear the next one. `Esc` closes a dialogue.
- Keys: `1–4` select an item, `H` hint, `M` mute, `R` restart.

## The mystery (spoiler)

1. Show **Foto Nenek** to **Pak Darno** — he saw a boy run to the wayang
   stall with a purple cloth.
2. Buy **Es Doger** from **Mbak Sari** with the **Koin 500**.
3. Trade the **Es Doger** with **Budi** at the wayang stall for the
   **Selendang Batik**. Budi remembers the trade; Darno and Sari remember
   what you showed and bought them.
4. Bonus: check the old **becak** (a dropped coin glints underneath) and
   light the **lampion** arch for a hint and a warmer night.

## Files

- `game/index.html` — the page; `game/src/main.js` — loop and screens
- `game/src/scene.js` — the painted night market (sky, stalls, batik bands)
- `game/src/characters.js` — Laras, Pak Darno, Mbak Sari, Budi
- `game/src/dialogue.js` — conversations; NPCs remember what you did
- `game/src/puzzles.js` — the mystery state machine and item rules
- `game/src/inventory.js` — the tas strip and item icons
- `game/src/input.js` — mouse, cursor verbs, keyboard, walking
- `game/src/audio.js` — synthesized WebAudio (pentatonic plucks, coin, win)
- `game/src/shots.js` — deterministic `?shot=` states for the screenshots
- `main.ts` — the hand-in program (copies `game/` + `screenshots/`, writes
  `dossier.json` via `vendor/makefun-game.ts`)
- `screenshots/` — 4 real renders of the game, taken in headless Chromium

## Entry

Built for the make.fun bounty `best-point-and-click-game-20261206-2000`
("Make the best point and click game"). All art, names, story and sound are
original; no assets are copied from any commercial game.
