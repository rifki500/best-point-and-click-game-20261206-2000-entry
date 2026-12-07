// Misteri Pasar Malam — characters.js
// The four people of the market, drawn as readable silhouettes: Laras in her
// red kebaya, Pak Darno with his peci and apron, Mbak Sari in green, and
// little Budi with his cap. Each one is a few shapes with a clear outline so
// they read at a glance, even shrunk to a contact sheet.

export function drawShadow(ctx, x, y, w) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, y, w, 7, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Laras, the player character. `phase` animates her walk bob; `facing`
// is 1 (right) or -1 (left). She wears a red kebaya, a dark sarong skirt,
// and her hair in a sanggul bun.
export function drawLaras(ctx, x, y, walking, phase, facing) {
  const bob = walking ? Math.sin(phase * 10) * 2.5 : Math.sin(phase * 1.5) * 0.8;
  const legSwing = walking ? Math.sin(phase * 10) * 7 : 0;
  ctx.save();
  ctx.translate(x, y + bob * 0.3);
  drawShadow(ctx, 0, 2, 26);
  // Sarong skirt.
  ctx.fillStyle = '#4a1a44';
  ctx.beginPath();
  ctx.moveTo(-13, -38);
  ctx.lineTo(13, -38);
  ctx.lineTo(17, 0);
  ctx.lineTo(-17, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#f0b429';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-15, -12);
  ctx.lineTo(15, -12);
  ctx.stroke();
  // Kebaya blouse with a sash.
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.moveTo(-14, -72);
  ctx.quadraticCurveTo(0, -78, 14, -72);
  ctx.lineTo(12, -38);
  ctx.lineTo(-12, -38);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f0b429';
  ctx.fillRect(-14, -56, 28, 4);
  // Arms: one swinging while she walks.
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-11, -68);
  ctx.lineTo(-17, -44 + legSwing * 0.4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(11, -68);
  ctx.lineTo(17, -44 - legSwing * 0.4);
  ctx.stroke();
  // Head, sanggul bun, and a hair flower.
  ctx.fillStyle = '#f2c89b';
  ctx.beginPath();
  ctx.arc(0, -84, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241a20';
  ctx.beginPath();
  ctx.arc(0, -88, 11, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-facing * 8, -92, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff8fb3';
  ctx.beginPath();
  ctx.arc(-facing * 4, -96, 3, 0, Math.PI * 2);
  ctx.fill();
  // Legs and sandals.
  ctx.strokeStyle = '#f2c89b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-6, -2);
  ctx.lineTo(-6 + legSwing * 0.5, -16 + Math.abs(legSwing) * 0.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(6, -2);
  ctx.lineTo(6 - legSwing * 0.5, -16 + Math.abs(legSwing) * 0.3);
  ctx.stroke();
  ctx.restore();
}

// Pak Darno, the satay seller: peci cap, moustache, striped apron over a
// white shirt, tongs in hand, behind his grill.
export function drawDarno(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  drawShadow(ctx, 0, 2, 30);
  ctx.fillStyle = '#f6e3c5';
  ctx.beginPath();
  ctx.moveTo(-16, -66);
  ctx.quadraticCurveTo(0, -72, 16, -66);
  ctx.lineTo(14, -30);
  ctx.lineTo(-14, -30);
  ctx.closePath();
  ctx.fill();
  // Apron with red stripes.
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(-12, -58, 24, 26);
  ctx.fillStyle = '#f6e3c5';
  ctx.fillRect(-12, -50, 24, 4);
  ctx.fillRect(-12, -40, 24, 4);
  // Arms resting on the counter, one holding tongs.
  ctx.strokeStyle = '#f6e3c5';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-13, -60);
  ctx.lineTo(-22, -36);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(13, -60);
  ctx.lineTo(24, -40);
  ctx.stroke();
  ctx.strokeStyle = '#8a8a8a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(24, -40);
  ctx.lineTo(32, -46);
  ctx.stroke();
  // Head, peci, moustache, smile.
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(0, -78, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241a20';
  ctx.beginPath();
  ctx.arc(0, -84, 12, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-12, -88, 24, 5);
  ctx.strokeStyle = '#241a20';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-6, -74);
  ctx.quadraticCurveTo(0, -71, 6, -74);
  ctx.stroke();
  ctx.fillStyle = '#241a20';
  ctx.beginPath();
  ctx.arc(-4, -79, 1.6, 0, Math.PI * 2);
  ctx.arc(4, -79, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Mbak Sari, the es doger seller: green kebaya, hair in a low bun, a ladle
// in hand, smiling behind her cart.
export function drawSari(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y);
  drawShadow(ctx, 0, 2, 28);
  ctx.fillStyle = '#1e7a4c';
  ctx.beginPath();
  ctx.moveTo(-14, -70);
  ctx.quadraticCurveTo(0, -76, 14, -70);
  ctx.lineTo(12, -32);
  ctx.lineTo(-12, -32);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f6e3c5';
  ctx.beginPath();
  ctx.moveTo(-14, -70);
  ctx.quadraticCurveTo(0, -76, 14, -70);
  ctx.lineTo(12, -60);
  ctx.lineTo(-12, -60);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#1e7a4c';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, -64);
  ctx.lineTo(-20, -38);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(12, -64);
  ctx.lineTo(22, -42);
  ctx.stroke();
  // Ladle held up, dripping pink syrup.
  ctx.strokeStyle = '#c0c0c0';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(22, -42);
  ctx.lineTo(30, -58);
  ctx.stroke();
  ctx.fillStyle = '#c0c0c0';
  ctx.beginPath();
  ctx.arc(30, -56, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff8fb3';
  ctx.beginPath();
  ctx.arc(30, -50, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // Head, bun, warm smile.
  ctx.fillStyle = '#f2c89b';
  ctx.beginPath();
  ctx.arc(0, -82, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241a20';
  ctx.beginPath();
  ctx.arc(0, -86, 11, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -92, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff8fb3';
  ctx.beginPath();
  ctx.arc(8, -90, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241a20';
  ctx.beginPath();
  ctx.arc(-4, -83, 1.6, 0, Math.PI * 2);
  ctx.arc(4, -83, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a4b2a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-4, -76);
  ctx.quadraticCurveTo(0, -73, 4, -76);
  ctx.stroke();
  ctx.restore();
}

// Budi, the little puppeteer: small, cap backwards, holding a wayang stick
// puppet, and — when the trade is done — waving happily.
export function drawBudi(ctx, x, y, t, happy) {
  ctx.save();
  ctx.translate(x, y);
  drawShadow(ctx, 0, 2, 20);
  const wave = happy ? Math.sin(t * 6) * 6 : 0;
  // Blue shirt and shorts.
  ctx.fillStyle = '#2e6fb0';
  ctx.beginPath();
  ctx.moveTo(-11, -46);
  ctx.quadraticCurveTo(0, -50, 11, -46);
  ctx.lineTo(10, -20);
  ctx.lineTo(-10, -20);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6b4226';
  ctx.fillRect(-10, -20, 20, 10);
  // One arm up waving when happy, otherwise holding the puppet stick.
  ctx.strokeStyle = '#2e6fb0';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-9, -42);
  ctx.lineTo(-15, -26);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(9, -42);
  ctx.lineTo(16, -58 + wave);
  ctx.stroke();
  // Puppet stick with a tiny wayang figure.
  ctx.strokeStyle = '#8a6d4b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-15, -26);
  ctx.lineTo(-24, -52);
  ctx.stroke();
  ctx.fillStyle = '#2b1a4d';
  ctx.beginPath();
  ctx.ellipse(-24, -58, 5, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head and backwards cap.
  ctx.fillStyle = '#f2c89b';
  ctx.beginPath();
  ctx.arc(0, -56, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e07840';
  ctx.beginPath();
  ctx.arc(0, -60, 10, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-10, -62, 20, 4);
  ctx.fillRect(6, -62, 10, 4);
  ctx.fillStyle = '#241a20';
  ctx.beginPath();
  ctx.arc(-3.5, -57, 1.5, 0, Math.PI * 2);
  ctx.arc(3.5, -57, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a4b2a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  if (happy) {
    ctx.moveTo(-4, -51);
    ctx.quadraticCurveTo(0, -46, 4, -51);
  } else {
    ctx.moveTo(-3, -50);
    ctx.lineTo(3, -50);
  }
  ctx.stroke();
  // Legs.
  ctx.strokeStyle = '#f2c89b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-5, -10);
  ctx.lineTo(-5, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(5, -10);
  ctx.lineTo(5, 0);
  ctx.stroke();
  ctx.restore();
}
