// Lied-Pakete: ein Lied mit bis zu 5 vorab berechneten Schwierigkeitsstufen, jede als MusicXML.
// {format:'musiktool-lied', version:2, title, titleOriginal, composer, source, bpm,
//  levels:[{level:1..5, name, description, musicxml}]}
// Ältere Lieder (nur Notenliste) und einzelne MusicXML-Dateien werden in dieselbe Form gebracht.
import { normalizeSong, parseMusicXML, songLength, noteName } from './song.js';
import { transposeMusicXML } from './transpose.js';

export const LEVEL_NAMES = { 1: 'Melodie', 2: 'Melodie + Bass', 3: 'Melodie + Akkorde', 4: 'Leichte Begleitung', 5: 'Original' };
export const KEY_RANGE = { lo: 36, hi: 96 }; // 61 Tasten des SL MkIII: C2 bis C7

export function toPackage(raw, fileName = '') {
  if (typeof raw === 'string') {
    if (/\.json$/i.test(fileName) || raw.trim().startsWith('{')) return toPackage(JSON.parse(raw));
    const song = parseMusicXML(raw);
    return {
      format: 'musiktool-lied', version: 2, title: song.title, titleOriginal: '', composer: song.composer, source: fileName, bpm: song.bpm,
      levels: [{ level: 5, name: LEVEL_NAMES[5], description: 'Importierte MusicXML-Datei', musicxml: raw }],
    };
  }
  if (Array.isArray(raw.levels) && raw.levels.length) {
    const levels = raw.levels
      .filter(l => l && typeof l.musicxml === 'string')
      .map(l => ({ level: +l.level, name: l.name || LEVEL_NAMES[+l.level] || 'Stufe ' + l.level, description: l.description || '', musicxml: l.musicxml }))
      .sort((a, b) => a.level - b.level);
    return { ...raw, format: 'musiktool-lied', version: 2, title: raw.title || 'Ohne Titel', levels };
  }
  // Altes Format: nur eine Notenliste, ohne Notenblatt
  const song = normalizeSong(raw);
  return { title: song.title, titleOriginal: song.titleOriginal, composer: song.composer, source: song.source, bpm: song.bpm, levels: [], legacy: raw };
}

// Lädt eine Stufe als spielbares Lied, optional transponiert
const cache = new WeakMap();
export function levelSong(pkg, levelNo, tr = { semis: 0, steps: 0 }) {
  if (!pkg.levels.length) return { ...normalizeSong(pkg.legacy), xml: null, level: null, levelName: '' };
  const lv = pkg.levels.find(l => l.level === levelNo) || pkg.levels[pkg.levels.length - 1];
  let byKey = cache.get(pkg); if (!byKey) cache.set(pkg, byKey = new Map());
  const oct = { r: tr.r || 0, l: tr.l || 0 };
  const key = `${lv.level}|${tr.semis}|${tr.steps}|${oct.r}|${oct.l}`;
  if (!byKey.has(key)) {
    const xml = transposeMusicXML(lv.musicxml, tr.semis, tr.steps, oct);
    const s = parseMusicXML(xml);
    byKey.set(key, {
      ...s, xml, level: lv.level, levelName: lv.name, description: lv.description,
      title: pkg.title || s.title, titleOriginal: pkg.titleOriginal || '', composer: pkg.composer || s.composer,
      source: pkg.source || '', bpm: pkg.bpm || s.bpm,
    });
  }
  // Kopie der Noten, weil Fingersätze und Spielstand daran hängen
  const s = byKey.get(key);
  return { ...s, notes: s.notes.map(n => ({ ...n })) };
}

// Prüft die Stufen eines Pakets: gleiche Takte, gleiche Länge, Tonumfang des Keyboards
export function checkPackage(pkg, tr = { semis: 0, steps: 0 }) {
  const warnings = [];
  if (!pkg.levels.length) return warnings;
  const songs = pkg.levels.map(l => levelSong(pkg, l.level, tr));
  const ref = songs[songs.length - 1];
  for (const s of songs) {
    if (s.measures !== ref.measures) warnings.push(`Stufe ${s.level} hat ${s.measures} statt ${ref.measures} Takte.`);
    else if (Math.abs(songLength(s) - songLength(ref)) > ref.beatsPerMeasure) warnings.push(`Stufe ${s.level} ist anders lang als das Original.`);
    const out = s.notes.filter(n => n.pitch < KEY_RANGE.lo || n.pitch > KEY_RANGE.hi);
    if (out.length) warnings.push(`Stufe ${s.level}: ${out.length} Noten liegen außerhalb der 61 Tasten (z. B. ${noteName(out[0].pitch)}).`);
    if (!s.notes.length) warnings.push(`Stufe ${s.level} enthält keine Noten.`);
  }
  return warnings;
}
