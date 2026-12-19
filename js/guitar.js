// Gitarre: Stimmung, Griffe (Akkordbilder) und Tonvorlagen für die Akkord-Erkennung.
// Saiten von tief nach hoch (E A D G H E); Bund -1 = nicht anschlagen, 0 = leer.

export const STANDARD = [40, 45, 50, 55, 59, 64]; // E2 A2 D3 G3 H3 E4
export const STRING_NAMES = ['E', 'A', 'D', 'G', 'H', 'e'];

// Gängige Griffe in erster Lage; fingers: 0 = leer/kein Finger, 1–4 Zeigefinger bis kleiner Finger.
// level: grobe Schwierigkeit für die Einstufung (1 = Ein-Finger-Griff … 4 = Barré)
export const CHORDS = [
  { name: 'Em', frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], level: 1 },
  { name: 'Em7', frets: [0, 2, 0, 0, 0, 0], fingers: [0, 2, 0, 0, 0, 0], level: 1 },
  { name: 'Asus2', frets: [-1, 0, 2, 2, 0, 0], fingers: [0, 0, 1, 2, 0, 0], level: 1 },
  { name: 'E', frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0], level: 2 },
  { name: 'Am', frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0], level: 2 },
  { name: 'A', frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0], level: 2 },
  { name: 'D', frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2], level: 2 },
  { name: 'Dm', frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1], level: 2 },
  { name: 'C', frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], level: 2 },
  { name: 'G', frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], level: 2 },
  { name: 'E7', frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0], level: 2 },
  { name: 'A7', frets: [-1, 0, 2, 0, 2, 0], fingers: [0, 0, 2, 0, 3, 0], level: 2 },
  { name: 'D7', frets: [-1, -1, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3], level: 2 },
  { name: 'G7', frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, 0, 0, 0, 1], level: 3 },
  { name: 'C7', frets: [-1, 3, 2, 3, 1, 0], fingers: [0, 3, 2, 4, 1, 0], level: 3 },
  { name: 'H7', frets: [-1, 2, 1, 2, 0, 2], fingers: [0, 2, 1, 3, 0, 4], level: 3 },
  { name: 'Fmaj7', frets: [-1, -1, 3, 2, 1, 0], fingers: [0, 0, 3, 2, 1, 0], level: 2 },
  { name: 'F', frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], level: 4, barre: 1 },
  { name: 'Hm', frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], level: 4, barre: 2 },
];

export const chordByName = name => CHORDS.find(c => c.name === name);

// Klingende Töne eines Griffs (MIDI), mit Saite und Bund
export function chordNotes(chord, tuning = STANDARD, capo = 0) {
  return chord.frets.map((f, s) => f < 0 ? null : { string: s, fret: f, midi: tuning[s] + capo + f }).filter(Boolean);
}

// Tonklassen-Vorlagen aller Dur-, Moll- und Septakkorde für die freie Erkennung
const ROOTS = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B', 'H'];
export const TEMPLATES = ROOTS.flatMap((r, pc) => [
  { name: r, pcs: [pc, (pc + 4) % 12, (pc + 7) % 12] },
  { name: r + 'm', pcs: [pc, (pc + 3) % 12, (pc + 7) % 12] },
  { name: r + '7', pcs: [pc, (pc + 4) % 12, (pc + 7) % 12, (pc + 10) % 12] },
]);

// Akkordbild als SVG: 6 Saiten senkrecht, 5 Bünde, Punkte mit Fingerzahl, x/o über dem Sattel.
// state (optional): je Saite 'ok' | 'miss' für die Prüfung.
export function chordSvg(chord, { state = [], size = 1 } = {}) {
  const W = 150 * size, H = 180 * size, x0 = 25 * size, y0 = 40 * size, dx = 20 * size, dy = 26 * size;
  const played = chord.frets.filter(f => f > 0);
  const base = Math.max(1, Math.min(...(played.length ? played : [1])) > 3 ? Math.min(...played) : 1);
  const col = s => state[s] === 'ok' ? 'var(--ok)' : state[s] === 'miss' ? 'var(--bad)' : 'currentColor';
  let g = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Griff ${chord.name}">`;
  g += `<text x="${W / 2}" y="${16 * size}" text-anchor="middle" font-size="${16 * size}" font-weight="700" fill="currentColor">${chord.name}</text>`;
  for (let s = 0; s < 6; s++) g += `<line x1="${x0 + s * dx}" y1="${y0}" x2="${x0 + s * dx}" y2="${y0 + 5 * dy}" stroke="${col(s)}" stroke-width="${state[s] ? 2.5 : 1}"/>`;
  for (let f = 0; f <= 5; f++) g += `<line x1="${x0}" y1="${y0 + f * dy}" x2="${x0 + 5 * dx}" y2="${y0 + f * dy}" stroke="currentColor" stroke-width="${f === 0 && base === 1 ? 4 : 1}"/>`;
  if (base > 1) g += `<text x="${x0 + 5 * dx + 6}" y="${y0 + dy * 0.7}" font-size="${12 * size}" fill="currentColor">${base}</text>`;
  if (chord.barre) {
    const ss = chord.frets.map((f, s) => f === chord.barre ? s : -1).filter(s => s >= 0);
    const y = y0 + (chord.barre - base + 0.5) * dy;
    g += `<rect x="${x0 + ss[0] * dx - 7 * size}" y="${y - 7 * size}" width="${(ss[ss.length - 1] - ss[0]) * dx + 14 * size}" height="${14 * size}" rx="${7 * size}" fill="currentColor" opacity=".85"/>`;
  }
  chord.frets.forEach((f, s) => {
    const x = x0 + s * dx;
    if (f < 0) g += `<text x="${x}" y="${y0 - 8 * size}" text-anchor="middle" font-size="${13 * size}" fill="${col(s)}">×</text>`;
    else if (f === 0) g += `<circle cx="${x}" cy="${y0 - 12 * size}" r="${5 * size}" fill="none" stroke="${col(s)}" stroke-width="1.5"/>`;
    else {
      const y = y0 + (f - base + 0.5) * dy;
      g += `<circle cx="${x}" cy="${y}" r="${8 * size}" fill="${state[s] ? col(s) : 'currentColor'}"/>`;
      if (size < 0.9) return; // kleines Bild: ohne Fingerzahlen
      if (chord.fingers?.[s]) g += `<text x="${x}" y="${y + 4 * size}" text-anchor="middle" font-size="${11 * size}" font-weight="700" fill="var(--panel)">${chord.fingers[s]}</text>`;
    }
  });
  return g + '</svg>';
}
