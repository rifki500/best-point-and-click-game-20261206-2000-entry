// Misteri Pasar Malam — config.js
// One shared place for the numbers every other module reads: the canvas size,
// the ground line, the hotspot rectangles, the palette and the item catalogue.
// Nothing here knows about drawing or input; it only describes the night market.

export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 720;
export const GROUND_Y = 560;
export const WALK_SPEED = 260;

export const PALETTE = {
  skyTop: '#1b1440',
  skyMid: '#3a2360',
  skyLow: '#7a3b5e',
  horizonGlow: '#e07840',
  ground: '#241a20',
  groundWarm: '#4a2c22',
  stallRed: '#c0392b',
  stallCream: '#f6e3c5',
  stallGreen: '#1e7a4c',
  stallPurple: '#6c3483',
  stallGold: '#f0b429',
  wood: '#6b4226',
  woodDark: '#4a2c18',
  batikInk: '#2b1a4d',
  lanternGlow: '#ffb347',
  textInk: '#241a20',
  paper: '#fff6e0',
};

// Where Laras stands to use each hotspot, and the rectangle the mouse tests.
export const HOTSPOTS = {
  darno:   { id: 'darno',   label: 'Kios Sate Pak Darno',  x: 52,  y: 268, w: 336, h: 250, standX: 250, verb: 'Bicara' },
  sari:    { id: 'sari',    label: 'Gerobak Es Doger Mbak Sari', x: 516, y: 282, w: 312, h: 236, standX: 672, verb: 'Bicara' },
  wayang:  { id: 'wayang',  label: 'Kios Wayang — Budi',   x: 896, y: 262, w: 336, h: 256, standX: 1052, verb: 'Bicara' },
  becak:   { id: 'becak',   label: 'Becak Tua',            x: 392, y: 516, w: 128, h: 104, standX: 456, verb: 'Periksa' },
  lampion: { id: 'lampion', label: 'Lampion & Gapura',     x: 420, y: 44,  w: 440, h: 130, standX: 640, verb: 'Lihat' },
};

export const NPC_SPOTS = {
  darno: { x: 220, y: 470 },
  sari:  { x: 672, y: 468 },
  budi:  { x: 1062, y: 520 },
};

// The four things Laras can carry. Each item knows its name, its short
// description for the examine line, and the colour its inventory icon uses.
export const ITEMS = {
  koin: {
    id: 'koin', name: 'Koin 500', blurb: 'Koin lima ratus rupiah. Cukup untuk semangkuk es doger.',
    color: '#f0b429', colorDark: '#b97f10',
  },
  foto: {
    id: 'foto', name: 'Foto Nenek', blurb: 'Foto Nenek Ratna memakai selendang batik kesayangannya.',
    color: '#f6e3c5', colorDark: '#8a6d4b',
  },
  es: {
    id: 'es', name: 'Es Doger', blurb: 'Es doger dingin dengan ketan hitam dan kelapa. Manis sekali.',
    color: '#ff8fb3', colorDark: '#c94f7c',
  },
  selendang: {
    id: 'selendang', name: 'Selendang Batik', blurb: 'Selendang batik Nenek — motif parang kesayangannya. Ketemu!',
    color: '#7a2e6d', colorDark: '#4a1a44',
  },
};

export const OBJECTIVE_STEPS = [
  'Tunjukkan foto Nenek ke Pak Darno',
  'Beli es doger dari Mbak Sari',
  'Tukar es doger dengan Budi',
  'Selendang kembali ke tangan Nenek',
];
