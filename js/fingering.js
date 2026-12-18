// Automatische Fingersätze für Lieder ohne eigene Angaben. 1 = Daumen ... 5 = kleiner Finger.
// Statt die Hand starr in einer Lage über fünf Tasten zu halten, wird über das ganze Lied (je Hand) die
// Fingerfolge gesucht, die insgesamt am bequemsten ist (Viterbi über alle Töne bzw. Akkorde).
// Bewertet werden Spreizungen zwischen Fingerpaaren, Daumenuntersatz und Übersetzen, derselbe Finger auf
// verschiedenen Tasten, der Daumen auf schwarzen Tasten. Die Abstände angelehnt an Parncutt u. a. (1997).
// Zwischen zwei Tönen kann die Hand statt zu spreizen auch umsetzen (Lagenwechsel): das kostet je nach
// Sprungweite und verfügbarer Zeit. Der erste Ton nach einem Lagenwechsel bekommt shift = true.
// Es bleibt ein Vorschlag; Fingersätze aus der Notendatei haben Vorrang.

const isBlack = p => [1, 3, 6, 8, 10].includes(((p % 12) + 12) % 12);

// Abstände in Halbtönen für die rechte Hand, Finger a < b, Ton von a nach b (positiv = nach oben):
// [kleinster machbarer, kleinster bequemer, entspannt von, entspannt bis, größter bequemer, größter machbarer]
const SPAN = {
  '1-2': [-5, -3, 1, 2, 8, 10], '1-3': [-4, -2, 3, 4, 10, 12], '1-4': [-3, -1, 5, 6, 12, 14], '1-5': [-1, 1, 7, 8, 13, 15],
  '2-3': [1, 1, 1, 2, 3, 5], '2-4': [1, 1, 3, 4, 5, 7], '2-5': [2, 2, 5, 6, 8, 10],
  '3-4': [1, 1, 1, 2, 2, 4], '3-5': [1, 1, 3, 4, 5, 7], '4-5': [1, 1, 1, 2, 3, 5],
};
// Die Tabelle gilt für große Hände (Daumen bis kleiner Finger bequem 13 Halbtöne). Für eine kleinere
// Handspanne werden die Spreizungen nach oben anteilig verkleinert.
const TABLE_SPAN = 13;
let spans = SPAN;
function scaleSpans(span) {
  const k = span / TABLE_SPAN;
  spans = Object.fromEntries(Object.entries(SPAN).map(([key, [minP, minC, minR, maxR, maxC, maxP]]) => {
    const c = Math.max(minR, Math.round(maxC * k)), p = Math.max(c, Math.round(maxP * k));
    return [key, [minP, minC, minR, Math.min(maxR, c), c, p]];
  }));
}

// Kosten für Finger fa auf Ton pa, danach Finger fb auf Ton pb (Tonhöhen schon gespiegelt für links)
function stepCost(fa, pa, fb, pb, realA, realB) {
  if (fa === fb) return pa === pb ? 0 : 6 + Math.abs(pb - pa); // gleicher Finger auf anderer Taste
  let a = fa, b = fb, d = pb - pa;
  if (a > b) { [a, b] = [b, a]; d = -d; }
  const [minP, minC, minR, maxR, maxC, maxP] = spans[`${a}-${b}`];
  let c = 0;
  if (d < minR) c += (minR - Math.max(d, minC)) + 2 * Math.max(0, minC - Math.max(d, minP)) + 10 * Math.max(0, minP - d);
  if (d > maxR) c += (Math.min(d, maxC) - maxR) + 2 * Math.max(0, Math.min(d, maxP) - maxC) + 10 * Math.max(0, d - maxP);
  // Daumenuntersatz bzw. Übersetzen: geht, kostet aber etwas, auf schwarzen Tasten mehr
  const cross = (fa === 1 && fb > 1 && pb < pa) || (fa > 1 && fb === 1 && pb > pa);
  if (cross) {
    c += 1.5;
    const thumbBlack = fa === 1 ? isBlack(realA) : isBlack(realB);
    const otherBlack = fa === 1 ? isBlack(realB) : isBlack(realA);
    if (thumbBlack && !otherBlack) c += 3;
  }
  if ((fa === 3 && fb === 4) || (fa === 4 && fb === 3)) c += 0.5; // 3 und 4 sind schwach gekoppelt
  if ((fa === 4 && fb === 5) || (fa === 5 && fb === 4)) c += 0.5;
  return Math.max(0, c);
}

// Lagenwechsel: Hand heben und neu aufsetzen. Lage = wo der Daumen läge (Halbtöne, für links gespiegelt).
// Grundkosten plus Weg der Hand, teurer je weniger Zeit (in Vierteln, Anschlag zu Anschlag) bleibt.
const THUMB_OFFSET = [0, 0, 2, 4, 5, 7]; // Finger 1-5 liegen in Ruhe etwa so weit über dem Daumen
const SHIFT_BASE = 2, SHIFT_PER_SEMITONE = 0.15;
const anchor = (f, p) => p - THUMB_OFFSET[f];
function shiftCost(fa, pa, fb, pb, beats) {
  const dist = Math.abs(anchor(fb, pb) - anchor(fa, pa));
  const hurry = Math.min(1, Math.max(0.25, beats)) ** -1.5; // 1 bei einer Viertel oder mehr, 2,8 bei einer Achtel, 8 bei einer Sechzehntel
  return (SHIFT_BASE + SHIFT_PER_SEMITONE * dist) * hurry;
}

// Kosten eines einzelnen Anschlags: Daumen und kleiner Finger auf Schwarz sind unbequem
function noteCost(f, real) {
  if (!isBlack(real)) return 0;
  return f === 1 ? 2 : f === 5 ? 1 : 0;
}

// Alle Möglichkeiten, k Töne eines Akkords (aufsteigend) mit aufsteigenden Fingern zu greifen
function combos(k) {
  const out = [];
  const rec = (start, acc) => {
    if (acc.length === k) { out.push(acc.slice()); return; }
    for (let f = start; f <= 5; f++) { acc.push(f); rec(f + 1, acc); acc.pop(); }
  };
  rec(1, []);
  return out;
}

function chordCost(fs, ps, reals) {
  let c = 0;
  for (let i = 1; i < fs.length; i++) c += stepCost(fs[i - 1], ps[i - 1], fs[i], ps[i], reals[i - 1], reals[i]);
  for (let i = 0; i < fs.length; i++) c += noteCost(fs[i], reals[i]);
  return c;
}

function fingerHand(notes, hand) {
  // nach Zeitpunkt gruppieren; mehr als 5 Töne gleichzeitig: nur die äußeren 5 bekommen Finger
  const groups = [];
  for (const n of [...notes].sort((a, b) => a.t - b.t || a.pitch - b.pitch)) {
    const g = groups[groups.length - 1];
    if (g && Math.abs(g.t - n.t) < 1e-6) g.notes.push(n); else groups.push({ t: n.t, notes: [n] });
  }
  if (!groups.length) return;
  const mirror = p => (hand === 'R' ? p : -p); // linke Hand gespiegelt wie eine rechte behandeln
  for (const g of groups) {
    // in "Fingerrichtung" sortieren: rechts aufsteigend, links absteigend (Daumen oben)
    g.notes.sort((a, b) => mirror(a.pitch) - mirror(b.pitch));
    if (g.notes.length > 5) g.notes = [...g.notes.slice(0, 4), g.notes[g.notes.length - 1]];
    g.ps = g.notes.map(n => mirror(n.pitch));
    g.reals = g.notes.map(n => n.pitch);
    g.end = g.t + Math.max(...g.notes.map(n => n.dur || 0));
    const fixed = g.notes.map(n => n.finger || null);
    g.options = combos(g.notes.length).filter(fs => fs.every((f, i) => !fixed[i] || fixed[i] === f));
    if (!g.options.length) g.options = [fixed.map((f, i) => f || Math.min(5, i + 1))];
    g.own = g.options.map(fs => chordCost(fs, g.ps, g.reals));
  }
  // Viterbi
  let prevCost = groups[0].own.slice();
  const back = [null];
  for (let gi = 1; gi < groups.length; gi++) {
    const a = groups[gi - 1], b = groups[gi];
    // nach einer Pause oder einem langen Ton kann die Hand in Ruhe umsetzen: Übergang zählt weniger
    const relax = b.t - a.end > 0.2 ? 0.3 : 1;
    const beats = b.t - a.t;
    const cost = [], from = [], shifted = [];
    for (let j = 0; j < b.options.length; j++) {
      const fb = b.options[j];
      let best = Infinity, arg = 0, sh = false;
      for (let i = 0; i < a.options.length; i++) {
        const fa = a.options[i];
        // Übergang: Mittel über alle Tonpaare (bei Einzeltönen genau ein Paar)
        let t = 0;
        for (let x = 0; x < fa.length; x++) for (let y = 0; y < fb.length; y++) {
          t += stepCost(fa[x], a.ps[x], fb[y], b.ps[y], a.reals[x], b.reals[y]);
        }
        t = t / (fa.length * fb.length) * relax;
        // oder umsetzen: gemessen vom untersten Finger der alten zur untersten der neuen Lage
        const s = shiftCost(fa[0], a.ps[0], fb[0], b.ps[0], beats) * relax;
        const isShift = s < t;
        const total = prevCost[i] + Math.min(t, s);
        if (total < best) { best = total; arg = i; sh = isShift; }
      }
      cost.push(best + b.own[j]); from.push(arg); shifted.push(sh);
    }
    prevCost = cost; back.push({ from, shifted });
  }
  let j = prevCost.indexOf(Math.min(...prevCost));
  for (let gi = groups.length - 1; gi >= 0; gi--) {
    const fs = groups[gi].options[j];
    const shift = gi > 0 && back[gi].shifted[j];
    groups[gi].notes.forEach((n, i) => { n.finger = n.finger || fs[i]; if (shift) n.shift = true; else delete n.shift; });
    if (gi > 0) j = back[gi].from[j];
  }
}

// span: größter bequemer Abstand Daumen bis kleiner Finger in Halbtönen (12 = Oktave)
export function addFingering(song, { span = 12 } = {}) {
  scaleSpans(span);
  for (const hand of ['R', 'L']) fingerHand(song.notes.filter(n => n.hand === hand), hand);
  return song;
}
