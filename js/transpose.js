// Transponieren von MusicXML und Vorschläge für leichtere Tonarten.
// Ein Intervall besteht aus Halbtönen (semis) und Stammtonschritten (steps), damit die Noten richtig
// geschrieben werden: c-Moll eine kleine Terz tiefer ist a-Moll (semis -3, steps -2), nicht gis-Moll.

const STEPS = 'CDEFGAB';
const BASE = [0, 2, 4, 5, 7, 9, 11];
const BLACK = new Set([1, 3, 6, 8, 10]);
const MAJOR = { '-7': 'Ces', '-6': 'Ges', '-5': 'Des', '-4': 'As', '-3': 'Es', '-2': 'B', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'H', 6: 'Fis', 7: 'Cis' };
const MINOR = { '-7': 'as', '-6': 'es', '-5': 'b', '-4': 'f', '-3': 'c', '-2': 'g', '-1': 'd', 0: 'a', 1: 'e', 2: 'h', 3: 'fis', 4: 'cis', 5: 'gis', 6: 'dis', 7: 'ais' };

// Wie viele Quinten sich die Vorzeichnung durch das Intervall verschiebt
export const fifthsShift = (semis, steps) => 7 * semis - 12 * steps;

export function keyName(fifths, mode) {
  return mode === 'minor' ? `${MINOR[fifths] ?? '?'}-Moll` : `${MAJOR[fifths] ?? '?'}-Dur`;
}

export function signatureText(fifths) {
  if (!fifths) return 'keine Vorzeichen';
  return `${Math.abs(fifths)} ${fifths < 0 ? '♭' : '♯'}`;
}

// Beste Schreibweise für eine Verschiebung um semis Halbtöne: möglichst wenige Vorzeichen in allen Tonarten
export function spellingFor(semis, keys) {
  let best = null;
  const d0 = Math.round(semis * 7 / 12);
  for (const steps of [d0 - 1, d0, d0 + 1]) {
    const f = fifthsShift(semis, steps);
    const worst = Math.max(...keys.map(k => Math.abs(k.fifths + f)));
    if (!best || worst < best.worst) best = { semis, steps, worst };
  }
  return best;
}

// Tonart-Angebote für ein Lied: das Original und jede andere Tonart, die auf die Tasten passt.
// Pro Tonart wird die Lage gewählt, die passt (zum Beispiel 3 Halbtöne höher oder 9 tiefer), bei Gleichstand die nähere.
// songs: alle Stufen eines Lieds, range: spielbarer Tastenbereich. easier = weniger schwarze Tasten als das Original.
export function keyOptions(songs, { lo = 36, hi = 96 } = {}) {
  const keys = songs[0]?.keys?.length ? songs[0].keys : [{ t: 0, fifths: 0, mode: 'major' }];
  const pitches = songs.flatMap(s => s.notes.map(n => n.pitch));
  if (!pitches.length) return [];
  const min = Math.min(...pitches), max = Math.max(...pitches);
  const blackShare = semis => pitches.filter(p => BLACK.has((((p + semis) % 12) + 12) % 12)).length / pitches.length;
  const fits = semis => min + semis >= lo && max + semis <= hi;
  const describe = (semis, steps) => {
    const f = fifthsShift(semis, steps);
    const names = [];
    for (const k of keys) { const n = keyName(k.fifths + f, k.mode); if (names[names.length - 1] !== n) names.push(n); }
    return {
      semis, steps,
      label: names.length > 2 ? `${names[0]} (+${names.length - 1} Wechsel)` : names.join(' → '),
      signature: signatureText(keys[0].fifths + f),
      black: Math.round(100 * blackShare(semis)),
    };
  };
  const original = { ...describe(0, 0), original: true };
  const others = [];
  for (let pc = 1; pc < 12; pc++) {
    const semis = [pc, pc - 12].filter(fits).sort((a, b) => Math.abs(a) - Math.abs(b))[0];
    if (semis === undefined) continue;
    const sp = spellingFor(semis, keys);
    if (sp.worst > 7) continue;
    const o = describe(semis, sp.steps);
    o.easier = o.black < original.black;
    others.push(o);
  }
  others.sort((a, b) => a.black - b.black || Math.abs(a.semis) - Math.abs(b.semis));
  return [original, ...others];
}

// Lagen: ganze Oktaven für beide Hände oder eine Hand. Nur Lagen, die nach dem Transponieren auf die Tasten passen.
const REGISTERS = [
  { r: 0, l: 0, label: 'Wie notiert' },
  { r: 1, l: 1, label: 'Beide Hände 1 Oktave höher' },
  { r: -1, l: -1, label: 'Beide Hände 1 Oktave tiefer' },
  { r: 1, l: 0, label: 'Rechte Hand 1 Oktave höher' },
  { r: -1, l: 0, label: 'Rechte Hand 1 Oktave tiefer' },
  { r: 0, l: 1, label: 'Linke Hand 1 Oktave höher' },
  { r: 0, l: -1, label: 'Linke Hand 1 Oktave tiefer' },
  { r: -1, l: 1, label: 'Hände näher zusammen' },
  { r: 1, l: -1, label: 'Hände weiter auseinander' },
];

export function registerOptions(songs, semis = 0, { lo = 36, hi = 96 } = {}) {
  const span = hand => {
    const p = songs.flatMap(s => s.notes.filter(n => n.hand === hand).map(n => n.pitch + semis));
    return p.length ? [Math.min(...p), Math.max(...p)] : null;
  };
  const R = span('R'), L = span('L');
  const ok = (sp, oct) => !sp || (sp[0] + 12 * oct >= lo && sp[1] + 12 * oct <= hi);
  return REGISTERS.filter(g => (g.r === 0 || R) && (g.l === 0 || L) && ok(R, g.r) && ok(L, g.l));
}

function setChild(parent, tag, value, before) {
  let el = parent.querySelector(':scope > ' + tag);
  if (value === null) { el?.remove(); return; }
  if (!el) {
    el = parent.ownerDocument.createElement(tag);
    const ref = before ? parent.querySelector(':scope > ' + before) : null;
    parent.insertBefore(el, ref);
  }
  el.textContent = String(value);
}

// Verschiebt einen Ton (Stammton + Vorzeichen, optional Oktave)
function movePitch(step, alter, octave, semis, steps) {
  const idx = STEPS.indexOf(step) + 7 * octave + steps;
  const newStep = ((idx % 7) + 7) % 7, newOct = Math.floor(idx / 7);
  const midi = 12 * octave + BASE[STEPS.indexOf(step)] + alter + semis;
  return { step: STEPS[newStep], alter: midi - (12 * newOct + BASE[newStep]), octave: newOct };
}

// oct: Oktaven pro Hand {r, l}; Notensystem 1 = rechte Hand, 2 = linke Hand
export function transposeMusicXML(text, semis, steps, oct = { r: 0, l: 0 }) {
  if (!semis && !steps && !oct.r && !oct.l) return text;
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('Die Datei ist kein gültiges MusicXML.');
  const num = (el, tag) => +(el.querySelector(':scope > ' + tag)?.textContent || 0);

  for (const p of doc.querySelectorAll('note > pitch')) {
    const step = p.querySelector('step').textContent.trim();
    const r = movePitch(step, num(p, 'alter'), num(p, 'octave'), semis, steps);
    const staff = +(p.parentElement.querySelector(':scope > staff')?.textContent || 1);
    setChild(p, 'step', r.step);
    setChild(p, 'alter', r.alter || null, 'octave');
    setChild(p, 'octave', r.octave + (staff >= 2 ? oct.l : oct.r));
  }
  // Angezeigte Vorzeichen stimmen nach dem Transponieren nicht mehr, die Notensatz-Bibliothek setzt sie neu
  for (const a of doc.querySelectorAll('note > accidental')) a.remove();

  const f = fifthsShift(semis, steps);
  for (const k of doc.querySelectorAll('key > fifths')) k.textContent = String(+k.textContent + f);

  // Akkordsymbole
  for (const [stepTag, alterTag] of [['root-step', 'root-alter'], ['bass-step', 'bass-alter']]) {
    for (const s of doc.querySelectorAll('harmony ' + stepTag)) {
      const parent = s.parentElement;
      const r = movePitch(s.textContent.trim(), num(parent, alterTag), 4, semis, steps);
      s.textContent = r.step;
      setChild(parent, alterTag, r.alter || null);
    }
  }
  return new XMLSerializer().serializeToString(doc);
}
