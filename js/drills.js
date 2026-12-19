// Grundlagen-Übungen: Rhythmus (Drum-Pads, Tasten, Cajón), Akkorde (Keyboard, Gitarre), Fingerübungen.
// Reine Logik ohne Oberfläche, damit sie testbar bleibt (tests/drills.test.mjs).

// ---------- Rhythmus ----------
// Ein Muster ist ein Takt; Schläge in Vierteln ab Taktanfang, voice 'tief' (Bass, untere Pad-Reihe) oder 'hoch'.
// level: Reihenfolge zum Lernen (1 = am leichtesten).
const T = 'tief', H = 'hoch';
const hits = (list, voice = T) => list.map(t => ({ t, voice }));
export const RHYTHMS = [
  { id: 'viertel', name: 'Viertel', level: 1, beats: 4, hits: hits([0, 1, 2, 3]) },
  { id: 'halbe', name: 'Halbe und Viertel', level: 1, beats: 4, hits: hits([0, 2, 3]) },
  { id: 'pause', name: 'Viertel mit Pause', level: 2, beats: 4, hits: hits([0, 1, 3]) },
  { id: 'achtel', name: 'Achtel', level: 2, beats: 4, hits: hits([0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5]) },
  { id: 'galopp', name: 'Viertel, zwei Achtel', level: 3, beats: 4, hits: hits([0, 1, 1.5, 2, 3, 3.5]) },
  { id: 'bass-snare', name: 'Bass 1+3, Schlag 2+4', level: 3, beats: 4, hits: [...hits([0, 2], T), ...hits([1, 3], H)] },
  { id: 'punktiert', name: 'Punktierte Viertel und Achtel', level: 4, beats: 4, hits: hits([0, 1.5, 2, 3.5]) },
  { id: 'synkope', name: 'Synkope', level: 4, beats: 4, hits: hits([0, 0.5, 1.5, 2.5, 3]) },
  { id: 'rock', name: 'Grundgroove (Bass, Schlag, Achtel)', level: 5, beats: 4, hits: [...hits([0, 1.5, 2], T), ...hits([1, 3], H), ...hits([0.5, 2.5, 3.5], H)] },
  { id: 'sechzehntel', name: 'Sechzehntel', level: 5, beats: 4, hits: hits([0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75]) },
  { id: 'walzer', name: 'Walzer (3/4)', level: 2, beats: 3, hits: [...hits([0], T), ...hits([1, 2], H)] },
  { id: 'sechsachtel', name: '6/8 Grundschlag', level: 4, beats: 3, hits: [...hits([0, 1.5], T), ...hits([0.5, 1, 2, 2.5], H)] },
].sort((a, b) => a.level - b.level);

// Bewertung eines Schlags: Abweichung in ms zum nächsten noch offenen Zielschlag derselben Stimme
// (voice null = Stimme egal). Gibt {target, ms, grade} oder null (kein Ziel in Reichweite) zurück.
export const GRADES = { genau: 40, gut: 90 };
export function judgeHit(targets, timeMs, voice, window = 180) {
  let best = null;
  for (const tg of targets) {
    if (tg.done || (voice && tg.voice !== voice)) continue;
    const d = timeMs - tg.ms;
    if (Math.abs(d) <= window && (!best || Math.abs(d) < Math.abs(best.ms))) best = { target: tg, ms: d };
  }
  if (!best) return null;
  const a = Math.abs(best.ms);
  best.grade = a <= GRADES.genau ? 'genau' : a <= GRADES.gut ? 'gut' : 'knapp';
  return best;
}

// Zielschläge für n Takte ab startMs (Takt 1 nach dem Einzählen)
export function scheduleTargets(pattern, bpm, startMs, bars) {
  const beatMs = 60000 / bpm, out = [];
  for (let b = 0; b < bars; b++) for (const h of pattern.hits) out.push({ ms: startMs + (b * pattern.beats + h.t) * beatMs, voice: h.voice, bar: b, t: h.t });
  return out.sort((a, b) => a.ms - b.ms);
}

// Ergebnis: Anteil getroffener Schläge, mittlere Abweichung (früh < 0 < spät), Streuung
export function rhythmScore(targets) {
  const hit = targets.filter(t => t.done);
  const devs = hit.map(t => t.dev);
  const mean = devs.length ? devs.reduce((a, b) => a + b, 0) / devs.length : 0;
  const sd = devs.length ? Math.sqrt(devs.reduce((a, b) => a + (b - mean) ** 2, 0) / devs.length) : 0;
  return { hit: hit.length, total: targets.length, pct: targets.length ? Math.round(100 * hit.length / targets.length) : 0, mean: Math.round(mean), sd: Math.round(sd), exact: hit.filter(t => Math.abs(t.dev) <= GRADES.genau).length };
}

// ---------- Akkorde ----------
export const NOTE = ['C', 'Cis', 'D', 'Es', 'E', 'F', 'Fis', 'G', 'As', 'A', 'B', 'H'];
const KIND = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], dim: [0, 3, 6], sus4: [0, 5, 7] };
export function chord(name) {
  const m = /^(Cis|Des|Dis|Es|Fis|Ges|Gis|As|Ais|B|H|C|D|E|F|G|A)(.*)$/.exec(name);
  if (!m) return null;
  const alias = { Des: 'Cis', Dis: 'Es', Ges: 'Fis', Gis: 'As', Ais: 'B' };
  const root = NOTE.indexOf(alias[m[1]] || m[1]);
  const iv = KIND[m[2]];
  if (root < 0 || !iv) return null;
  return { name, root, pcs: iv.map(i => (root + i) % 12) };
}
// Akkordsätze zum Üben am Keyboard; inv: Umkehrung verlangt (0 Grundstellung, 1, 2) oder null = egal
export const CHORD_SETS = [
  { id: 'cfg', name: 'C, F, G', chords: ['C', 'F', 'G'], level: 1 },
  { id: 'moll', name: 'Am, Dm, Em', chords: ['Am', 'Dm', 'Em'], level: 1 },
  { id: 'kadenz-c', name: 'C, Am, F, G', chords: ['C', 'Am', 'F', 'G'], level: 2 },
  { id: 'sept', name: 'G7, C7, D7', chords: ['G7', 'C7', 'D7'], level: 3 },
  { id: 'dur-alle', name: 'Alle Dur-Akkorde', chords: NOTE.slice(), level: 3 },
  { id: 'moll-alle', name: 'Alle Moll-Akkorde', chords: NOTE.map(n => n + 'm'), level: 4 },
];
// Prüft gedrückte Tasten gegen einen Akkord. inv: null egal, sonst 0/1/2 (tiefster Ton = Grundton/Terz/Quinte)
export function checkChord(pressed, ch, inv = null) {
  const ps = [...pressed].sort((a, b) => a - b);
  if (ps.length < ch.pcs.length) return { ok: false, missing: ch.pcs.filter(pc => !ps.some(p => p % 12 === pc)), wrong: [] };
  const pcs = new Set(ps.map(p => p % 12));
  const missing = ch.pcs.filter(pc => !pcs.has(pc));
  const wrong = [...pcs].filter(pc => !ch.pcs.includes(pc));
  const bass = ps[0] % 12;
  const invOk = inv == null || bass === ch.pcs[inv];
  return { ok: !missing.length && !wrong.length && invOk, missing, wrong, invOk, inversion: ch.pcs.indexOf(bass) };
}
// Kompakter Griff in der Nähe einer Lage (für die Anzeige auf der Klaviatur): Töne ab dem gewählten Basston
export function voicing(ch, inv = 0, around = 60) {
  const order = [...ch.pcs.slice(inv), ...ch.pcs.slice(0, inv)];
  let p = around - 6 + ((order[0] - (around - 6)) % 12 + 12) % 12;
  const out = [p];
  for (const pc of order.slice(1)) { p = p + 1 + ((pc - p - 1) % 12 + 12) % 12; out.push(p); }
  return out;
}

// Gitarren-Akkordwechsel (Paare zum „Eine-Minute-Wechsel“), Namen wie in guitar.js
export const GUITAR_PAIRS = [
  ['Em', 'Am'], ['Em', 'G'], ['Am', 'C'], ['C', 'G'], ['D', 'A'], ['A', 'E'], ['D', 'G'], ['Am', 'Dm'], ['C', 'F'], ['G', 'D7'],
];

// ---------- Fingerübungen ----------
// Tonfolgen in Halbtönen relativ zum Daumen (Fünftonlage auf weißen Tasten: C D E F G), mit Fingern.
const FIVE = [0, 2, 4, 5, 7];
const fing = list => list.map(f => ({ f, d: FIVE[f - 1] }));
export const FINGER_DRILLS = [
  { id: 'auf-ab', name: '1-2-3-4-5-4-3-2', level: 1, seq: fing([1, 2, 3, 4, 5, 4, 3, 2]) },
  { id: 'terzen', name: 'Terzen 1-3, 2-4, 3-5', level: 2, seq: fing([1, 3, 2, 4, 3, 5, 4, 2, 3, 1]) },
  { id: 'nachbarn', name: '4 und 5 stärken: 3-4-5-4', level: 2, seq: fing([3, 4, 5, 4, 3, 4, 5, 4]) },
  { id: 'sprung', name: 'Sprünge 1-5-2-4-3', level: 3, seq: fing([1, 5, 2, 4, 3, 4, 2, 5]) },
  { id: 'tonleiter', name: 'C-Dur-Tonleiter mit Daumenuntersatz', level: 3, seq: [
    { f: 1, d: 0 }, { f: 2, d: 2 }, { f: 3, d: 4 }, { f: 1, d: 5 }, { f: 2, d: 7 }, { f: 3, d: 9 }, { f: 4, d: 11 }, { f: 5, d: 12 },
    { f: 4, d: 11 }, { f: 3, d: 9 }, { f: 2, d: 7 }, { f: 1, d: 5 }, { f: 3, d: 4 }, { f: 2, d: 2 }, { f: 1, d: 0 }] },
];
// Linke Hand: gleiche Töne eine Oktave tiefer, Finger gespiegelt (Daumen oben): 5 auf C
export function drillNotes(drill, hand = 'R', thumb = 60) {
  if (hand === 'R') return drill.seq.map(s => ({ pitch: thumb + s.d, finger: s.f }));
  const base = thumb - 12;
  if (drill.id === 'tonleiter') { // linke Hand: 5-4-3-2-1-3-2-1 aufwärts
    const lf = [5, 4, 3, 2, 1, 3, 2, 1, 2, 3, 1, 2, 3, 4, 5];
    return drill.seq.map((s, i) => ({ pitch: base + s.d, finger: lf[i] }));
  }
  return drill.seq.map(s => ({ pitch: base + s.d, finger: 6 - s.f }));
}
// Gleichmäßigkeit: Streuung der Abstände zwischen Anschlägen relativ zum Mittel (0 = perfekt gleichmäßig)
export function evenness(timesMs) {
  if (timesMs.length < 3) return null;
  const d = timesMs.slice(1).map((t, i) => t - timesMs[i]);
  const mean = d.reduce((a, b) => a + b, 0) / d.length;
  const sd = Math.sqrt(d.reduce((a, b) => a + (b - mean) ** 2, 0) / d.length);
  return { meanMs: Math.round(mean), sdMs: Math.round(sd), pct: Math.round(100 * sd / mean) };
}
// Gitarre „Spinne“: Bünde 1-2-3-4 auf jeder Saite von tief nach hoch (klingende MIDI-Töne)
export function spider(tuning = [40, 45, 50, 55, 59, 64], start = 1) {
  const out = [];
  tuning.forEach((open, s) => { for (let f = start; f < start + 4; f++) out.push({ pitch: open + f, string: s, fret: f, finger: f - start + 1 }); });
  return out;
}

// ---------- Cajón ----------
// Drei Schlagarten: Bass (Mitte der Schlagfläche, tief), Slap (Kante, hell und knallig), Tip (Fingerspitzen, leise).
// Grooves sind allgemeine Grundmuster, Schläge in Vierteln ab Taktanfang.
export const SOUNDS = [
  { id: 'bass', name: 'Bass', key: 'B', how: 'Flache Hand in die Mitte, etwa eine Handbreit unter der Kante. Hand federnd zurückziehen.' },
  { id: 'slap', name: 'Slap', key: 'S', how: 'Finger locker an die obere Kante, nur die Fingerglieder treffen. Klingt hell und knallig.' },
  { id: 'tip', name: 'Tip', key: 'T', how: 'Nur die Fingerspitzen nahe der Kante, leise. Füllt die Lücken zwischen Bass und Slap.' },
];
const cj = spec => Object.entries(spec).flatMap(([voice, ts]) => ts.map(t => ({ t, voice }))).sort((a, b) => a.t - b.t);
export const CAJON_GROOVES = [
  { id: 'cj-bass', name: 'Nur Bass auf jedem Schlag', level: 1, beats: 4, hits: cj({ bass: [0, 1, 2, 3] }) },
  { id: 'cj-bs', name: 'Bass 1 + 3, Slap 2 + 4', level: 1, beats: 4, hits: cj({ bass: [0, 2], slap: [1, 3] }) },
  { id: 'cj-walzer', name: 'Walzer (3/4): Bass, Slap, Slap', level: 2, beats: 3, hits: cj({ bass: [0], slap: [1, 2] }) },
  { id: 'cj-tips', name: 'Mit Tips auf „und“', level: 2, beats: 4, hits: cj({ bass: [0, 2], slap: [1, 3], tip: [0.5, 1.5, 2.5, 3.5] }) },
  { id: 'cj-pop', name: 'Pop-Groove', level: 3, beats: 4, hits: cj({ bass: [0, 1.5, 2], slap: [1, 3], tip: [0.5, 2.5, 3.5] }) },
  { id: 'cj-rock', name: 'Rock-Groove (doppelter Bass)', level: 3, beats: 4, hits: cj({ bass: [0, 2, 2.5], slap: [1, 3], tip: [0.5, 1.5, 3.5] }) },
  { id: 'cj-68', name: '6/8: Bass, Tips, Slap', level: 3, beats: 3, hits: cj({ bass: [0], tip: [0.5, 1, 2, 2.5], slap: [1.5] }) },
  { id: 'cj-332', name: '3-3-2 (Bass, Slap, Slap)', level: 4, beats: 4, hits: cj({ bass: [0], slap: [1.5, 3], tip: [0.5, 1, 2, 2.5, 3.5] }) },
  { id: 'cj-16', name: 'Sechzehntel-Tips', level: 5, beats: 4, hits: cj({ bass: [0, 2], slap: [1, 3], tip: [0.25, 0.5, 0.75, 1.25, 1.5, 1.75, 2.25, 2.5, 2.75, 3.25, 3.5, 3.75] }) },
  { id: 'cj-funk', name: 'Funk mit Synkopen', level: 5, beats: 4, hits: cj({ bass: [0, 0.75, 2.5], slap: [1, 3], tip: [0.25, 0.5, 1.5, 1.75, 2, 2.25, 3.25, 3.5, 3.75] }) },
].sort((a, b) => a.level - b.level);

// Klangart eines Schlags. Mit angelernten Beispielen (mind. zwei Arten) nächste Nachbarn,
// sonst nur Bass/Slap über den Klangschwerpunkt (letztes Merkmal = log2(Schwerpunkt / 500 Hz)).
export function hitSound(feat, examples, classify) {
  const trained = Object.values(examples || {}).filter(l => l.length >= 3).length >= 2;
  if (trained) return classify(feat, examples)?.label ?? null;
  return feat[feat.length - 1] < -0.6 ? 'bass' : 'slap';
}

// Ergebnis mit Klang: getroffene Schläge, davon mit richtiger Schlagart, und Trefferquote je Schlagart
export function cajonScore(targets) {
  const s = rhythmScore(targets);
  const per = {};
  for (const t of targets) {
    const p = per[t.voice] ||= { total: 0, hit: 0, right: 0 };
    p.total++;
    if (t.done) { p.hit++; if (t.sound === t.voice) p.right++; }
  }
  s.right = targets.filter(t => t.done && t.sound === t.voice).length;
  s.rightPct = targets.length ? Math.round(100 * s.right / targets.length) : 0;
  s.per = per;
  return s;
}
