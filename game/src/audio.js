// Misteri Pasar Malam — audio.js
// All sound is synthesized with WebAudio: no audio files, no network. A
// pentatonic pluck for pickups, a coin arpeggio, a soft click for the UI,
// and a little gamelan-like jingle when the mystery is solved.

let audioCtx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function ensureAudio() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      audioCtx = null;
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

// Slendro-ish pentatonic ladder, the scale the market's music leans on.
const SCALE = [220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25];

function pluck(freq, when, duration, gain) {
  if (!audioCtx || muted) return;
  const osc = audioCtx.createOscillator();
  const amp = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, when);
  amp.gain.setValueAtTime(0.0001, when);
  amp.gain.exponentialRampToValueAtTime(gain, when + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(amp);
  amp.connect(audioCtx.destination);
  osc.start(when);
  osc.stop(when + duration + 0.05);
}

export function playClick() {
  if (!ensureAudio()) return;
  pluck(660, audioCtx.currentTime, 0.08, 0.08);
}

export function playPickup() {
  if (!ensureAudio()) return;
  const t = audioCtx.currentTime;
  pluck(SCALE[2], t, 0.25, 0.14);
  pluck(SCALE[4], t + 0.09, 0.3, 0.14);
}

export function playCoin() {
  if (!ensureAudio()) return;
  const t = audioCtx.currentTime;
  pluck(987.77, t, 0.12, 0.12);
  pluck(1318.5, t + 0.07, 0.2, 0.12);
}

export function playTalk() {
  if (!ensureAudio()) return;
  pluck(SCALE[1], audioCtx.currentTime, 0.12, 0.07);
}

export function playWin() {
  if (!ensureAudio()) return;
  const t = audioCtx.currentTime;
  const notes = [0, 2, 4, 5, 6, 4, 2, 0];
  notes.forEach((n, i) => {
    pluck(SCALE[n % SCALE.length] * (n >= SCALE.length ? 2 : 1), t + i * 0.13, 0.35, 0.14);
  });
  pluck(SCALE[0] / 2, t, 1.1, 0.08);
}

export function playStep() {
  if (!ensureAudio()) return;
  pluck(196, audioCtx.currentTime, 0.05, 0.03);
}
