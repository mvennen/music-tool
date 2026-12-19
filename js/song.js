// Liedmodell: Noten mit Startzeit und Dauer in Vierteln (beats), Hand R oder L.
// {title, titleOriginal, composer, source, bpm, beatsPerMeasure, notes:[{t, dur, pitch, hand}]}

const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function normalizeSong(raw) {
  const song = {
    title: raw.title || 'Ohne Titel',
    titleOriginal: raw.titleOriginal || '',
    composer: raw.composer || '',
    source: raw.source || '',
    level: raw.level ?? null,
    bpm: raw.bpm || 90,
    dynamics: raw.dynamics || [], // [{t, mark}] mit mark = pp, p, mp, mf, f, ff …
    wedges: raw.wedges || [],     // [{t, end, kind: 'cresc'|'dim'}]
    tempos: raw.tempos?.length ? raw.tempos : [{ t: 0, bpm: raw.bpm || 90 }], // Tempowechsel: [{t, bpm}]
    beatsPerMeasure: raw.beatsPerMeasure || 4,
    measures: raw.measures || 0,
    keys: raw.keys || [],
    chords: raw.chords || [], // Akkordsymbole: [{t, dur, name, pitches}]
    notes: (raw.notes || []).map(n => ({ t: +n.t, dur: +n.dur || 1, pitch: +n.pitch, hand: n.hand === 'L' ? 'L' : 'R', ...(n.finger ? { finger: +n.finger } : {}), ...(n.string ? { string: +n.string, fret: +n.fret } : {}) }))
      .sort((a, b) => a.t - b.t || a.pitch - b.pitch),
  };
  return song;
}

// Tempo (Viertel pro Minute) an Position t, laut den Tempowechseln im Lied
export function bpmAt(song, t) {
  let bpm = song.tempos?.[0]?.bpm || song.bpm || 90;
  for (const x of song.tempos || []) { if (x.t <= t + 1e-6) bpm = x.bpm; else break; }
  return bpm;
}

// Lautstärke (MIDI-Anschlag 1-127) an Position t laut Dynamik im Lied; Gabeln laufen zum nächsten Zeichen
const DYN_VEL = { ppp: 28, pp: 38, p: 52, mp: 66, mf: 80, f: 96, ff: 110, fff: 120 };
export function velocityAt(song, t) {
  const marks = song.dynamics || [];
  let v = 72, vt = -1;
  for (const d of marks) { if (d.t <= t + 1e-6) { v = DYN_VEL[d.mark] ?? v; vt = d.t; } else break; }
  for (const w of song.wedges || []) {
    if (w.t < vt - 1e-6 || w.t > t + 1e-6) continue;
    const end = w.end ?? w.t + (song.beatsPerMeasure || 4);
    const next = marks.find(d => d.t > w.t + 1e-6);
    let target = next ? DYN_VEL[next.mark] : null;
    if (target == null || (w.kind === 'cresc' ? target <= v : target >= v)) target = v + (w.kind === 'cresc' ? 16 : -16);
    const k = Math.min(1, Math.max(0, (t - w.t) / Math.max(0.25, end - w.t)));
    v = v + (target - v) * k;
  }
  return Math.round(Math.max(20, Math.min(124, v)));
}

// Übliche Tempo-Angaben, falls ein Lied nur das Wort und keine Zahl hat (Mittelwerte)
const TEMPO_WORDS = [[/grave|largo/i, 50], [/larghetto|lento/i, 60], [/adagio/i, 70], [/andantino/i, 88], [/andante/i, 80],
  [/moderato/i, 100], [/allegretto/i, 112], [/allegro/i, 132], [/vivace/i, 150], [/presto/i, 170]];
function tempoFromWord(w) { for (const [re, bpm] of TEMPO_WORDS) if (re.test(w)) return bpm; return 0; }

// Fasst gleichzeitige Noten zu Schritten zusammen (für den Lernmodus)
export function buildSteps(song, hands) {
  const steps = [];
  for (const n of song.notes) {
    if (!hands.includes(n.hand)) continue;
    const last = steps[steps.length - 1];
    if (last && Math.abs(last.t - n.t) < 1e-6) last.notes.push(n);
    else steps.push({ t: n.t, notes: [n] });
  }
  return steps;
}

export function measureOf(song, t) { return Math.floor(t / song.beatsPerMeasure + 1e-6); }

export function songLength(song) {
  return song.notes.reduce((m, n) => Math.max(m, n.t + n.dur), 0);
}

// Einfacher MusicXML-Import (partwise): Noten, Akkorde, zwei Systeme, backup/forward, Bindebögen
export function parseMusicXML(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('Die Datei ist kein gültiges MusicXML.');
  const q = (el, sel) => el.querySelector(sel)?.textContent?.trim();
  const title = q(doc, 'work > work-title') || q(doc, 'movement-title') || 'Importiertes Lied';
  const composer = q(doc, 'identification > creator[type="composer"]') || '';
  const parts = [...doc.querySelectorAll('part')];
  if (!parts.length) throw new Error('Keine Stimmen in der Datei gefunden.');
  const notes = [];
  let bpm = 0, beatsPerMeasure = 4, measures = 0;
  const tempos = []; // {t, bpm}
  const dynamics = [], wedges = [];
  const chords = []; // Akkordsymbole (harmony) der ersten Stimme
  const addTempo = (t, v) => { if (!v || tempos.some(x => Math.abs(x.t - t) < 1e-6)) return; tempos.push({ t, bpm: v }); };
  const keys = []; // Tonarten: {t, fifths, mode}
  const open = new Map(); // gebundene Noten: pitch -> Note
  const tabPos = new Map(); // 'Zeit|Ton' -> {string, fret} aus der Tabulatur

  let measureEnd = 0;
  parts.forEach((part, partIndex) => {
    let divisions = 1, measureStart = 0, measureLen = 4;
    let transp = 0; // Gitarre & Co.: klingt anders als notiert (<transpose>)
    const tabStaves = new Set(); // Tabulatur-Systeme doppeln die Noten, nur das Notensystem zählt
    const partMeasures = part.querySelectorAll(':scope > measure');
    if (partIndex === 0) measures = partMeasures.length;
    for (const measure of partMeasures) {
      let pos = 0, lastStart = 0, maxPos = 0;
      for (const el of measure.children) {
        const tag = el.tagName;
        if (tag === 'attributes') {
          const d = q(el, 'divisions'); if (d) divisions = +d;
          for (const c of el.querySelectorAll('clef')) { const n = +(c.getAttribute('number') || 1); if (q(c, 'sign') === 'TAB') tabStaves.add(n); else tabStaves.delete(n); }
          if (el.querySelector('transpose')) transp = +(q(el, 'transpose > chromatic') || 0) + 12 * +(q(el, 'transpose > octave-change') || 0);
          const beats = q(el, 'time > beats'), type = q(el, 'time > beat-type');
          if (beats && type) { measureLen = +beats * 4 / +type; beatsPerMeasure = measureLen; }
          const fifths = q(el, 'key > fifths');
          if (fifths != null && partIndex === 0 && !keys.some(k => Math.abs(k.t - measureStart) < 1e-6)) {
            const mode = q(el, 'key > mode') === 'minor' ? 'minor' : 'major';
            const last = keys[keys.length - 1];
            if (!last || last.fifths !== +fifths || last.mode !== mode) keys.push({ t: measureStart, fifths: +fifths, mode });
          }
        } else if (tag === 'direction' || tag === 'sound') {
          const tempo = (tag === 'sound' ? el : el.querySelector('sound'))?.getAttribute('tempo');
          const word = tag === 'direction' ? q(el, 'direction-type > words') || '' : '';
          const v = tempo ? Math.round(+tempo) : tempoFromWord(word);
          if (v && partIndex === 0) { addTempo(measureStart + pos, v); if (!bpm) bpm = v; }
          if (tag === 'direction' && partIndex === 0) {
            const at = measureStart + pos + (+(q(el, 'offset') || 0)) / divisions;
            const dyn = el.querySelector('direction-type > dynamics > *');
            if (dyn) dynamics.push({ t: at, mark: dyn.tagName });
            const wedge = el.querySelector('direction-type > wedge')?.getAttribute('type');
            if (wedge === 'crescendo' || wedge === 'diminuendo') wedges.push({ t: at, end: null, kind: wedge === 'crescendo' ? 'cresc' : 'dim' });
            else if (wedge === 'stop') { const w = [...wedges].reverse().find(x => x.end == null); if (w) w.end = at; }
          }
        } else if (tag === 'harmony' && partIndex === 0) {
          const c = chordOf(el);
          if (c) chords.push({ t: measureStart + pos + (+(q(el, 'offset') || 0)) / divisions, ...c });
        } else if (tag === 'backup') {
          pos -= +q(el, 'duration') / divisions;
        } else if (tag === 'forward') {
          pos += +q(el, 'duration') / divisions; maxPos = Math.max(maxPos, pos);
        } else if (tag === 'note') {
          if (el.querySelector('grace')) continue;
          const dur = (+q(el, 'duration') || 0) / divisions;
          const isChord = !!el.querySelector('chord');
          const start = isChord ? lastStart : pos;
          if (!isChord) { lastStart = pos; pos += dur; maxPos = Math.max(maxPos, pos); }
          if (el.querySelector('rest')) continue;
          const step = q(el, 'pitch > step'), oct = q(el, 'pitch > octave');
          if (!step || oct == null) continue;
          const staff = +(q(el, 'staff') || 1);
          const pitch = 12 * (+oct + 1) + STEP[step] + Math.round(+(q(el, 'pitch > alter') || 0)) + transp;
          if (tabStaves.has(staff)) { // nur Saite und Bund merken, die Note selbst steht im Notensystem
            const ts = q(el, 'notations > technical > string'), tf = q(el, 'notations > technical > fret');
            if (ts && tf != null) tabPos.set((measureStart + start).toFixed(4) + '|' + pitch, { string: +ts, fret: +tf });
            continue;
          }
          const notStaves = staff - [...tabStaves].filter(n => n < staff).length; // Systemnummer ohne Tab-Systeme
          const hand = parts.length > 1 ? (partIndex === 0 ? 'R' : 'L') : (notStaves >= 2 ? 'L' : 'R');
          const t = measureStart + start;
          const ties = [...el.querySelectorAll('tie')].map(x => x.getAttribute('type'));
          if (ties.includes('stop') && open.has(pitch)) {
            const prev = open.get(pitch);
            prev.dur = t + dur - prev.t;
            if (!ties.includes('start')) open.delete(pitch);
            continue;
          }
          const fing = q(el, 'notations > technical > fingering');
          const str = q(el, 'notations > technical > string'), fret = q(el, 'notations > technical > fret');
          const note = { t, dur, pitch, hand, ...(fing && /^[1-5]$/.test(fing) ? { finger: +fing } : {}), ...(str && fret != null ? { string: +str, fret: +fret } : {}) };
          notes.push(note);
          if (ties.includes('start')) open.set(pitch, note);
        }
      }
      measureStart += Math.max(maxPos, measure.getAttribute('implicit') === 'yes' ? maxPos : measureLen);
    }
    measureEnd = Math.max(measureEnd, measureStart);
  });
  for (const n of notes) if (!n.string) { const p = tabPos.get(n.t.toFixed(4) + '|' + n.pitch); if (p) Object.assign(n, p); }
  if (!keys.length) keys.push({ t: 0, fifths: 0, mode: 'major' });
  tempos.sort((a, b) => a.t - b.t);
  if (tempos.length && tempos[0].t > 1e-6) tempos.unshift({ t: 0, bpm: tempos[0].bpm });
  dynamics.sort((a, b) => a.t - b.t); wedges.sort((a, b) => a.t - b.t);
  // Ein Akkord klingt bis zum nächsten, der letzte bis zum Ende des Lieds
  chords.sort((a, b) => a.t - b.t);
  chords.forEach((c, i) => { c.dur = Math.max(0.25, (i + 1 < chords.length ? chords[i + 1].t : measureEnd) - c.t); });
  return normalizeSong({ title, composer, bpm: bpm || 90, tempos, dynamics, wedges, beatsPerMeasure, measures, keys, notes, chords });
}

// Akkordsymbol (MusicXML harmony) -> Töne für eine leise Begleitung, eng gesetzt um G3 bis Fis4
const CHORD_KINDS = {
  major: [0, 4, 7], minor: [0, 3, 7], augmented: [0, 4, 8], diminished: [0, 3, 6],
  dominant: [0, 4, 7, 10], 'major-seventh': [0, 4, 7, 11], 'minor-seventh': [0, 3, 7, 10],
  'diminished-seventh': [0, 3, 6, 9], 'augmented-seventh': [0, 4, 8, 10], 'half-diminished': [0, 3, 6, 10],
  'major-minor': [0, 3, 7, 11], 'major-sixth': [0, 4, 7, 9], 'minor-sixth': [0, 3, 7, 9],
  'dominant-ninth': [0, 4, 10, 14], 'major-ninth': [0, 4, 11, 14], 'minor-ninth': [0, 3, 10, 14],
  'dominant-11th': [0, 5, 10, 14], 'dominant-13th': [0, 4, 10, 21], 'suspended-second': [0, 2, 7],
  'suspended-fourth': [0, 5, 7], power: [0, 7],
};
function chordOf(el) {
  const q = sel => el.querySelector(sel)?.textContent?.trim();
  const step = q('root > root-step'); if (!step) return null;
  const kindEl = el.querySelector('kind'), kind = kindEl?.textContent?.trim() || 'major';
  if (kind === 'none' || kind === 'other' && !kindEl?.getAttribute('text')) return null;
  const root = (STEP[step] + Math.round(+(q('root > root-alter') || 0)) + 12) % 12;
  const ivs = CHORD_KINDS[kind] || CHORD_KINDS.major;
  const pitches = [...new Set(ivs.map(i => { let p = 55 + ((root + i - 55) % 12 + 12) % 12; return p; }))].sort((a, b) => a - b);
  const bassStep = q('bass > bass-step');
  const bass = bassStep ? (STEP[bassStep] + Math.round(+(q('bass > bass-alter') || 0)) + 12) % 12 : root;
  pitches.unshift(43 + ((bass - 43) % 12 + 12) % 12); // Grundton bzw. Basston darunter (G2 bis Fis3)
  const name = NOTE_NAMES[root] + (kindEl?.getAttribute('text') || '') + (bassStep ? '/' + NOTE_NAMES[bass] : '');
  return { name, pitches, root, kind, ...(bassStep ? { bass } : {}) };
}

export const NOTE_NAMES = ['C', 'Cis', 'D', 'Dis', 'E', 'F', 'Fis', 'G', 'Gis', 'A', 'B', 'H'];
export const noteName = p => NOTE_NAMES[p % 12] + (Math.floor(p / 12) - 1);
