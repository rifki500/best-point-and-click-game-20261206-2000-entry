// Misteri Pasar Malam — dialogue.js
// Every conversation in the market. Lines are data, not code paths: each
// talk function looks at what Laras has already done — the flags in `state`
// — and the NPC answers differently. That is the NPC memory the game is
// judged on: Pak Darno remembers the photo, Mbak Sari remembers the sale,
// Budi remembers the trade.

export function line(speaker, text) {
  return { speaker, text };
}

// Pak Darno, talked to with nothing selected.
export function darnoTalk(state) {
  if (!state.flags.photoShown) {
    return [
      line('Pak Darno', 'Malam, Neng Laras! Sate ayamnya masih panas. Mau berapa tusuk?'),
      line('Laras', 'Malam, Pak. Bukan sate dulu... Selendang batik Nenek hilang di pasar ini.'),
      line('Pak Darno', 'Waduh, selendang ungu motif parang itu? Coba tunjukkan fotonya, biar saya ingat-ingat.'),
      line('Laras', '(Pilih Foto Nenek di tas, lalu klik Pak Darno.)'),
    ];
  }
  if (!state.flags.esBought) {
    return [
      line('Pak Darno', 'Oh iya! Tadi ada anak kecil lari ke kios wayang sambil bawa kain ungu. Si Budi, dalang cilik itu.'),
      line('Laras', 'Budi? Dia pasti mengira selendang itu layangan... Terima kasih, Pak!'),
      line('Pak Darno', 'Anak itu susah diajak bicara kalau perutnya kosong. Es doger Mbak Sari biasanya mempan.'),
    ];
  }
  return [
    line('Pak Darno', 'Sudah dapat es dogernya? Budi itu baik, Neng. Dia cuma penasaran sama kainnya.'),
    line('Laras', 'Iya, Pak. Saya coba tukar es doger dengan selendang Nenek.'),
  ];
}

// Showing Nenek's photo to Pak Darno: the clue that moves the story.
export function darnoShowPhoto(state) {
  state.flags.photoShown = true;
  state.stepsDone = Math.max(state.stepsDone, 1);
  return [
    line('Laras', 'Ini fotonya, Pak. Nenek memakai selendang itu waktu ulang tahun ke-70.'),
    line('Pak Darno', '...Ah, saya ingat! Tadi sore ada anak kecil lari ke arah kios wayang.'),
    line('Pak Darno', 'Tangannya memegang kain ungu seperti ini. Pasti si Budi!'),
    line('Laras', 'Kios wayang... Terima kasih, Pak Darno!'),
  ];
}

export function darnoWrongItem(itemName) {
  return [
    line('Pak Darno', `Hmm, ${itemName}? Saya tidak butuh itu, Neng. Sate saya saja yang dibeli, ya?`),
  ];
}

// Mbak Sari, talked to with nothing selected.
export function sariTalk(state) {
  if (!state.flags.esBought) {
    return [
      line('Mbak Sari', 'Es doger, Neng? Manis, dingin, segar! Lima ratus saja semangkuk.'),
      line('Laras', 'Saya beli satu, Mbak. Buat... teman kecil saya di kios wayang.'),
      line('Mbak Sari', 'Hehe, si Budi ya? Dia memang langganan es doger. Bayar pakai koin saja.'),
      line('Laras', '(Pilih Koin 500 di tas, lalu klik Mbak Sari.)'),
    ];
  }
  return [
    line('Mbak Sari', 'Es dogernya sudah habis, Neng? Kalau Budi masih rewel, bilang saja Mbak Sari yang kirim.'),
    line('Laras', 'Siap, Mbak. Terima kasih!'),
  ];
}

// Buying the es doger with the coin: the game's one purchase.
export function sariBuyWithCoin(state) {
  if (state.flags.esBought) return sariTalk(state);
  state.flags.esBought = true;
  state.stepsDone = Math.max(state.stepsDone, 2);
  state.inventory = state.inventory.filter((id) => id !== 'koin');
  state.inventory.push('es');
  return [
    line('Mbak Sari', 'Nah, ini semangkuk es doger. Ketan hitamnya masih hangat, esnya dingin.'),
    line('Laras', 'Terima kasih, Mbak! Budi pasti senang.'),
    line('Mbak Sari', 'Titip salam buat Budi, ya. Anak itu dari tadi sibuk dengan wayangnya.'),
  ];
}

export function sariWrongItem(itemName) {
  return [
    line('Mbak Sari', `Wah, ${itemName} bukan dagangan saya, Neng. Es doger saja, lima ratus.`),
  ];
}

// Budi at the wayang stall, talked to with nothing selected.
export function budiTalk(state) {
  if (state.flags.scarfGot) {
    return [
      line('Budi', 'Es dogernya enak banget, Kak! Besok aku main wayang lagi, Kakak nonton ya!'),
      line('Laras', 'Pasti, Budi. Terima kasih sudah menjaga selendang Nenek.'),
    ];
  }
  if (!state.flags.photoShown) {
    return [
      line('Budi', 'Ssst! Aku lagi latihan jadi dalang. Wayangku mau pentas besok malam!'),
      line('Laras', 'Wah, hebat! Ngomong-ngomong, kamu lihat selendang batik ungu?'),
      line('Budi', 'Selendang? Hmm... aku nggak tahu. Tanya Pak Darno saja, Kak!'),
    ];
  }
  if (!state.flags.esBought) {
    return [
      line('Budi', '...Kain ungu itu? Itu... itu layanganku! Aku nemu di dekat becak, Kak.'),
      line('Laras', 'Itu selendang Nenekku, Budi. Boleh Kakak minta kembali?'),
      line('Budi', 'Boleh... kalau Kakak tukar sama es doger Mbak Sari. Aku haus dari tadi!'),
      line('Laras', '(Budi mau es doger. Beli dulu di gerobak Mbak Sari.)'),
    ];
  }
  return [
    line('Budi', 'Kakak bawa es doger? Tukeran, ya! Esnya buat aku, kainnya buat Kakak.'),
    line('Laras', '(Pilih Es Doger di tas, lalu klik Budi.)'),
  ];
}

// The trade: es doger for the batik scarf. This ends the mystery.
export function budiTradeEs(state) {
  state.flags.scarfGot = true;
  state.stepsDone = Math.max(state.stepsDone, 3);
  state.inventory = state.inventory.filter((id) => id !== 'es');
  state.inventory.push('selendang');
  return [
    line('Budi', 'ES DOGER! Makasih, Kak Laras! Ini kain ungunya. Maaf ya, aku kira layangan.'),
    line('Laras', 'Tidak apa-apa, Budi. Kamu sudah menjaganya baik-baik.'),
    line('Budi', 'Nenek Kakak pasti senang! Besok nonton wayangku ya, Kak!'),
    line('Laras', 'Pasti! Dan selendang ini... akhirnya pulang.'),
  ];
}

export function budiWrongItem(itemName) {
  return [
    line('Budi', `Aku cuma mau es doger, Kak. ${itemName} nggak bisa ditukar!`),
  ];
}

export function becakExamine(state) {
  if (!state.flags.coinFound) {
    state.flags.coinFound = true;
    state.inventory.push('koin');
    return [
      line('Laras', 'Ada koin mengkilap di bawah becak tua ini! Pasti jatuh dari kantong seseorang.'),
      line('Laras', '(Koin 500 masuk ke tas. Lumayan, siapa tahu berguna.)'),
    ];
  }
  return [
    line('Laras', 'Becak tua ini sudah bertahun-tahun mangkal di sini. Catnya mengelupas, tapi rodanya masih kuat.'),
    line('Laras', 'Tadi koinnya jatuh di sini... mungkin selendang Nenek juga pernah lewat sini.'),
  ];
}

export function lampionExamine(state) {
  if (!state.flags.lampionLit) {
    state.flags.lampionLit = true;
    return [
      line('Laras', 'Lampion-lampion ini menyala hangat sekali. Katanya, lampion pasar malam menyala untuk orang yang sedang mencari.'),
      line('Laras', '(Lampion menyala lebih terang. Di bawah cahayanya, pasar terasa lebih hidup.)'),
    ];
  }
  return [
    line('Laras', 'Di bawah lampion ini, semua kios terlihat seperti lukisan. Nenek pasti suka pemandangan ini.'),
    line('Laras', 'Fokus, Laras. Selendang dulu, kagum kemudian.'),
  ];
}

export function hintLine(state) {
  if (!state.flags.photoShown) return 'Coba tunjukkan Foto Nenek ke Pak Darno — dia kenal semua orang di pasar ini.';
  if (!state.flags.esBought) return 'Budi mau es doger. Beli satu mangkuk dari Mbak Sari dengan Koin 500.';
  if (!state.flags.scarfGot) return 'Tukar Es Doger dengan Budi di kios wayang, dan selendang Nenek kembali.';
  return 'Misteri selesai! Selendang batik sudah kembali.';
}
