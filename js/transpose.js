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

// Tonart-Angebote für ein Lied: Original plus die Tonarten mit den wenigsten schwarzen Tasten.
// songs: alle Stufen (gleiche Tonart), range: spielbarer Tastenbereich
export function keyOptions(songs, { lo = 36, hi = 96, count = 3 } = {}) {
  const keys = songs[0]?.keys?.length ? songs[0].keys : [{ t: 0, fifths: 0, mode: 'major' }];
  const pitches = songs.flatMap(s => s.notes.map(n => n.pitch));
  if (!pitches.length) return [];
  const min = Math.min(...pitches), max = Math.max(...pitches);
  const blackShare = semis => pitches.filter(p => BLACK.has((((p + semis) % 12) + 12) % 12)).length / pitches.length;
  const describe = (semis, steps) => {
    const f = fifthsShift(semis, steps);
    const names = [];
    for (const k of keys) { const n = keyName(k.fifths + f, k.mode); if (names[names.length - 1] !== n) names.push(n); }
    return {
      semis, steps,
      label: names.join(' → '),
      signature: signatureText(keys[0].fifths + f),
      black: Math.round(100 * blackShare(semis)),
      fits: min + semis >= lo && max + semis <= hi,
    };
  };
  const original = { ...describe(0, 0), original: true };
  const others = [];
  for (let semis = -6; semis <= 6; semis++) {
    if (!semis) continue;
    const sp = spellingFor(semis, keys);
    if (sp.worst > 6) continue;
    const o = describe(semis, sp.steps);
    if (o.fits) others.push(o);
  }
  others.sort((a, b) => a.black - b.black || Math.abs(a.semis) - Math.abs(b.semis));
  return [original, ...others.filter(o => o.black < original.black).slice(0, count)];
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

export function transposeMusicXML(text, semis, steps) {
  if (!semis && !steps) return text;
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('Die Datei ist kein gültiges MusicXML.');
  const num = (el, tag) => +(el.querySelector(':scope > ' + tag)?.textContent || 0);

  for (const p of doc.querySelectorAll('note > pitch')) {
    const step = p.querySelector('step').textContent.trim();
    const r = movePitch(step, num(p, 'alter'), num(p, 'octave'), semis, steps);
    setChild(p, 'step', r.step);
    setChild(p, 'alter', r.alter || null, 'octave');
    setChild(p, 'octave', r.octave);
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
