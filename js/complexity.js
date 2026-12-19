// Komplexität 1–10 eines Arrangements aus messbaren Merkmalen (Vorschlag; Claude oder du können ihn überschreiben).
// Grobe Skala für Keyboard: 1 Melodie in Fünftonlage … 3 Melodie + Basston … 5 leichte Begleitung … 8 voller Klaviersatz.
// Eingabe: ein geparstes Lied aus song.js ({notes:[{t, dur, pitch, hand}], beatsPerMeasure, bpm}).

const BLACK = new Set([1, 3, 6, 8, 10]);

export function features(song) {
  const notes = song.notes || [];
  if (!notes.length) return null;
  const onsets = new Map();
  for (const n of notes) { const k = Math.round(n.t * 48); (onsets.get(k) || onsets.set(k, []).get(k)).push(n); }
  const groups = [...onsets.entries()].sort((a, b) => a[0] - b[0]).map(([, g]) => g);
  const len = Math.max(1, notes.reduce((m, n) => Math.max(m, n.t + n.dur), 0));
  const R = notes.filter(n => n.hand === 'R'), L = notes.filter(n => n.hand === 'L');
  const range = ns => (ns.length ? Math.max(...ns.map(n => n.pitch)) - Math.min(...ns.map(n => n.pitch)) : 0);
  // Sprünge der Oberstimme zwischen aufeinanderfolgenden Anschlägen
  const tops = groups.map(g => g.filter(n => n.hand === 'R')).filter(g => g.length).map(g => Math.max(...g.map(n => n.pitch)));
  let leaps = 0;
  for (let i = 1; i < tops.length; i++) if (Math.abs(tops[i] - tops[i - 1]) >= 5) leaps++;
  // linke Hand: Wechsel der Lage (Sprung ≥ Quinte zwischen tiefsten Tönen)
  const lows = groups.map(g => g.filter(n => n.hand === 'L')).filter(g => g.length).map(g => Math.min(...g.map(n => n.pitch)));
  let lJumps = 0;
  for (let i = 1; i < lows.length; i++) if (Math.abs(lows[i] - lows[i - 1]) >= 7) lJumps++;
  const offGrid = groups.filter(g => Math.abs(g[0].t * 2 - Math.round(g[0].t * 2)) > 1e-3).length;
  return {
    poly: notes.length / groups.length,                       // Töne pro Anschlag
    both: groups.filter(g => g.some(n => n.hand === 'L')).length / groups.length, // Anteil Anschläge mit linker Hand
    density: groups.length / len,                              // Anschläge pro Viertel
    short: notes.filter(n => n.dur < 0.49).length / notes.length, // Sechzehntel und kürzer
    leaps: tops.length > 1 ? leaps / (tops.length - 1) : 0,
    lJumps: lows.length > 1 ? lJumps / (lows.length - 1) : 0,
    span: Math.max(range(R), range(L)),
    black: notes.filter(n => BLACK.has(((n.pitch % 12) + 12) % 12)).length / notes.length,
    sync: offGrid / groups.length,                              // Anschläge zwischen den Achteln
    bpm: song.bpm || 90,
    hands: (R.length ? 1 : 0) + (L.length ? 1 : 0),
  };
}

// Merkmale -> Komplexität 1–10 (gerundet). Gewichte per Ausgleichsrechnung an 45 Stufen abgestimmt
// (Klangwelt, Fridolin, Nausicaä, Africa, Behind Blue Eyes, Rising Sun; mittlerer Fehler 0,3 Stufen).
export function estimateComplexity(song) {
  const f = features(song);
  if (!f) return 1;
  const s = 1.37
    + 0.56 * Math.min(2.5, f.poly - 1)            // Griffe
    + 2.85 * f.both                               // zwei Hände
    + 0.53 * Math.max(0, Math.min(3, f.density) - 0.6)
    + 2.71 * f.short                              // Sechzehntel
    + 1.7 * f.leaps                               // Sprünge der Melodie
    + 0.44 * f.lJumps                             // Lagenwechsel links
    + 1.18 * Math.max(0, f.span - 12) / 12;       // Tonumfang über eine Oktave
  return Math.max(1, Math.min(10, Math.round(s)));
}
