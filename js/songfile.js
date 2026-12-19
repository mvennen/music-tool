// Lied-Pakete: ein Lied mit Arrangements je Instrument und Komplexität 1–10, jedes als MusicXML.
// Im Speicher: {format:'musiktool-lied', version:2, scale:10, title, titleOriginal, composer, source, bpm, tags?,
//  levels:[{level:1..10 (Komplexität), instrument:'klavier'|'gitarre'|'cajon', kind:'original'|'vereinfacht'|'ausgebaut',
//           name, description, musicxml}], images?:[{name, caption, data}], cover?}
// Ältere Pakete hatten feste Stufen 1–5 (5 = Original, nur Klavier); sie werden beim Lesen auf die Skala 1–10 umgerechnet.
// Als Datei: Liedpaket (.mxl, ZIP wie komprimiertes MusicXML, siehe README) oder älteres JSON.
// Ältere Lieder (nur Notenliste), einzelne MusicXML- und fremde .mxl-Dateien werden in dieselbe Form gebracht.
import { normalizeSong, parseMusicXML, songLength, noteName } from './song.js';
import { transposeMusicXML } from './transpose.js';
import { readZip, writeZip, isZip, text, dataUrlBytes, bytesDataUrl } from './zip.js';
import { estimateComplexity } from './complexity.js';

export const INSTRUMENTS = { klavier: 'Klavier', gitarre: 'Gitarre', cajon: 'Cajón' };
export const instrumentOf = l => (INSTRUMENTS[l?.instrument] ? l.instrument : 'klavier');
// Instrumente eines Pakets in fester Reihenfolge
export const packageInstruments = pkg => Object.keys(INSTRUMENTS).filter(k => (pkg.levels || []).some(l => instrumentOf(l) === k));
// Stufen eines Instruments, leichteste zuerst
export const instrumentLevels = (pkg, inst) => (pkg.levels || []).filter(l => instrumentOf(l) === inst);
// Original (oder sonst die schwerste Stufe) eines Instruments
export const originalLevel = (pkg, inst) => {
  const l = instrumentLevels(pkg, inst);
  return l.find(x => x.kind === 'original') || l[l.length - 1] || null;
};

export const MXL_MIME = 'application/vnd.recordare.musicxml';
const IMG_TYPES = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };
const slug = s => (s || 'lied').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'lied';
export const fileNameFor = pkg => slug(pkg.title) + '.mxl';

// Datei (Bytes) -> Paket: Liedpaket-.mxl, fremde .mxl, MusicXML oder JSON
export async function readSongFile(name, bytes) {
  if (isZip(bytes)) return fromContainer(await readZip(bytes), name);
  return toPackage(new TextDecoder().decode(bytes), name);
}

function fromContainer(files, fileName) {
  const metaFile = files.get('musiktool.json');
  const meta = metaFile ? JSON.parse(text(metaFile)) : null;
  const img = f => {
    const u8 = f && files.get(f); if (!u8) return null;
    return bytesDataUrl(u8, IMG_TYPES[f.split('.').pop().toLowerCase()] || 'application/octet-stream');
  };
  if (meta?.format === 'musiktool-lied') {
    const { levels: lv = [], images = [], cover, preview, version, ...rest } = meta;
    const levels = lv.filter(l => files.has(l.file)).map(({ file, ...l }) => ({ ...l, musicxml: text(files.get(file)) }));
    const pkg = toPackage({ ...rest, levels });
    const imgs = images.map(i => ({ name: i.name || i.file.split('/').pop(), caption: i.caption || '', data: img(i.file) })).filter(i => i.data);
    if (imgs.length) pkg.images = imgs;
    if (cover && files.has(cover)) pkg.cover = img(cover);
    return pkg;
  }
  // Fremde .mxl: Hauptdatei laut META-INF/container.xml (erste rootfile)
  const c = files.get('META-INF/container.xml');
  let main = c && (text(c).match(/full-path="([^"]+)"/) || [])[1];
  if (!main || !files.has(main)) main = [...files.keys()].find(n => /\.(musicxml|xml)$/i.test(n) && !n.startsWith('META-INF'));
  if (!main) throw new Error('In der Datei ist keine MusicXML.');
  return toPackage(text(files.get(main)), (fileName || 'lied.mxl').replace(/\.mxl$/i, '.musicxml'));
}

// Paket -> Liedpaket (.mxl): MusicXML-Container, die Originalstufe ist die Hauptdatei (MuseScore & Co. öffnen sie),
// dazu je Stufe eine MusicXML, musiktool.json (Metadaten), Bilder, Cover und ein Vorschaubild (PNG der ersten Seite).
export async function songContainer(pkg, { preview } = {}) {
  if (!pkg.levels?.length) throw new Error('Dieses Lied hat kein Notenblatt und lässt sich nicht als Liedpaket speichern.');
  // Original zuerst (MuseScore & Co. öffnen die erste Datei), dann nach Instrument und Komplexität
  const rank = l => (l.kind === 'original' && instrumentOf(l) === 'klavier' ? -1 : 0);
  const levels = [...pkg.levels].sort((a, b) => rank(a) - rank(b) || (a.kind === 'original' ? -1 : 0) - (b.kind === 'original' ? -1 : 0) || b.level - a.level)
    .map(l => ({ ...l, file: `stufen/${instrumentOf(l)}-${String(l.level).padStart(2, '0')}-${slug(l.name).toLowerCase()}.musicxml` }));
  const images = (pkg.images || []).map((im, i) => {
    const { type, bytes } = dataUrlBytes(im.data);
    return { file: `bilder/${String(i + 1).padStart(2, '0')}-${slug(im.name.replace(/\.\w+$/, ''))}.${EXT[type] || 'bin'}`, name: im.name, caption: im.caption || '', bytes };
  });
  let cover = null;
  if (pkg.cover) { const { type, bytes } = dataUrlBytes(pkg.cover); cover = { file: `cover.${EXT[type] || 'bin'}`, bytes }; }
  const { levels: _l, images: _i, cover: _c, legacy, format, version, ...rest } = pkg;
  const meta = {
    format: 'musiktool-lied', version: 3, ...rest,
    levels: levels.map(({ musicxml, ...l }) => l),
    images: images.map(({ bytes, ...i }) => i),
    ...(cover ? { cover: cover.file } : {}), ...(preview ? { preview: 'Thumbnails/thumbnail.png' } : {}),
  };
  const container = '<?xml version="1.0" encoding="UTF-8"?>\n<container><rootfiles>\n'
    + levels.map(l => `<rootfile full-path="${l.file}" media-type="application/vnd.recordare.musicxml+xml"/>`).join('\n')
    + '\n</rootfiles></container>\n';
  const entries = [
    { name: 'mimetype', data: MXL_MIME, store: true },
    { name: 'META-INF/container.xml', data: container },
    ...levels.map(l => ({ name: l.file, data: l.musicxml })),
    { name: 'musiktool.json', data: JSON.stringify(meta, null, 1) },
    ...(preview ? [{ name: 'Thumbnails/thumbnail.png', data: preview, store: true }] : []),
    ...(cover ? [{ name: cover.file, data: cover.bytes, store: true }] : []),
    ...images.map(i => ({ name: i.file, data: i.bytes, store: true })),
  ];
  return writeZip(entries, MXL_MIME);
}

export const LEVEL_NAMES = { 1: 'Melodie', 2: 'Melodie + Bass', 3: 'Melodie + Akkorde', 4: 'Leichte Begleitung', 5: 'Original' };
export const KEY_RANGE = { lo: 36, hi: 96 }; // 61 Tasten des SL MkIII: C2 bis C7

export function toPackage(raw, fileName = '') {
  if (typeof raw === 'string') {
    if (/\.json$/i.test(fileName) || raw.trim().startsWith('{')) return toPackage(JSON.parse(raw));
    const song = parseMusicXML(raw);
    return {
      format: 'musiktool-lied', version: 2, scale: 10, title: song.title, titleOriginal: '', composer: song.composer, source: fileName, bpm: song.bpm,
      levels: [{ level: estimateComplexity(song), instrument: guessInstrument(raw), kind: 'original', name: LEVEL_NAMES[5], description: 'Importierte MusicXML-Datei', musicxml: raw }],
    };
  }
  if (Array.isArray(raw.levels) && raw.levels.length) {
    let levels = raw.levels
      .filter(l => l && typeof l.musicxml === 'string')
      .map(l => ({ ...l, level: +l.level, instrument: instrumentOf(l), name: l.name || LEVEL_NAMES[+l.level] || 'Stufe ' + l.level, description: l.description || '', musicxml: l.musicxml }));
    if (raw.scale !== 10) levels = migrateLevels(levels);
    levels.sort((a, b) => Object.keys(INSTRUMENTS).indexOf(a.instrument) - Object.keys(INSTRUMENTS).indexOf(b.instrument) || a.level - b.level);
    return { ...raw, format: 'musiktool-lied', version: 2, scale: 10, title: raw.title || 'Ohne Titel', levels };
  }
  // Altes Format: nur eine Notenliste, ohne Notenblatt
  const song = normalizeSong(raw);
  return { title: song.title, titleOriginal: song.titleOriginal, composer: song.composer, source: song.source, bpm: song.bpm, levels: [], legacy: raw };
}

// Instrument einer fremden MusicXML: Tabulatur oder Stimme „Gitarre“/„Guitar“ -> Gitarre, Schlagzeug-Schlüssel -> Cajón
export function guessInstrument(xml) {
  const head = xml.slice(0, 20000);
  if (/<sign>\s*TAB\s*<\/sign>/.test(xml) || /<(part-name|instrument-name)>[^<]*(gitarre|guitar)/i.test(head)) return 'gitarre';
  if (/<sign>\s*percussion\s*<\/sign>/.test(head) || /<(part-name|instrument-name)>[^<]*caj[oó]n/i.test(head)) return 'cajon';
  return 'klavier';
}

// Alte Stufen 1–5 (Klavier, 5 = Original) auf Komplexität 1–10: jede Stufe wird eingestuft, die Reihenfolge bleibt
// (jede Stufe mindestens eins über der vorigen). Ohne DOMParser (z. B. in Node) feste Werte 1, 3, 4, 5, 6.
const FIXED = { 1: 1, 2: 3, 3: 4, 4: 5, 5: 6 };
const estCache = new Map();
function estimateXml(xml) {
  if (!estCache.has(xml)) estCache.set(xml, estimateComplexity(parseMusicXML(xml)));
  return estCache.get(xml);
}
export function migrateLevels(levels) {
  const old = [...levels].sort((a, b) => a.level - b.level);
  const top = old[old.length - 1]?.level;
  let prev = 0;
  return old.map(l => {
    let c;
    try { c = typeof DOMParser === 'undefined' ? FIXED[l.level] ?? l.level : estimateXml(l.musicxml); } catch { c = FIXED[l.level] ?? l.level; }
    c = Math.min(10, Math.max(c, prev + 1));
    prev = c;
    return { ...l, oldLevel: l.level, level: c, kind: l.kind || (l.level === top && (top === 5 || /original/i.test(l.name)) ? 'original' : 'vereinfacht') };
  });
}

// Lädt eine Stufe als spielbares Lied, optional transponiert. lv: Stufen-Objekt aus pkg.levels oder Komplexität (Klavier)
const cache = new WeakMap();
export function levelSong(pkg, levelNo, tr = { semis: 0, steps: 0 }) {
  if (!pkg.levels.length) return { ...normalizeSong(pkg.legacy), xml: null, level: null, levelName: '' };
  const lv = (typeof levelNo === 'object' && levelNo) || pkg.levels.find(l => l.level === levelNo) || pkg.levels[pkg.levels.length - 1];
  let byKey = cache.get(pkg); if (!byKey) cache.set(pkg, byKey = new Map());
  const oct = { r: tr.r || 0, l: tr.l || 0 };
  const key = `${instrumentOf(lv)}|${lv.level}|${tr.semis}|${tr.steps}|${oct.r}|${oct.l}`;
  if (!byKey.has(key)) {
    const xml = transposeMusicXML(lv.musicxml, tr.semis, tr.steps, oct);
    const s = parseMusicXML(xml);
    byKey.set(key, {
      ...s, xml, level: lv.level, levelName: lv.name, description: lv.description, instrument: instrumentOf(lv), kind: lv.kind || '',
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
  const songs = pkg.levels.map(l => levelSong(pkg, l, tr));
  const ref = levelSong(pkg, originalLevel(pkg, packageInstruments(pkg)[0]), tr);
  for (const s of songs) {
    const who = `${INSTRUMENTS[s.instrument]} Stufe ${s.level}`;
    if (s.measures !== ref.measures) warnings.push(`${who} hat ${s.measures} statt ${ref.measures} Takte.`);
    else if (Math.abs(songLength(s) - songLength(ref)) > ref.beatsPerMeasure) warnings.push(`${who} ist anders lang als das Original.`);
    const out = s.notes.filter(n => n.pitch < KEY_RANGE.lo || n.pitch > KEY_RANGE.hi);
    if (out.length && s.instrument === 'klavier') warnings.push(`${who}: ${out.length} Noten liegen außerhalb der 61 Tasten (z. B. ${noteName(out[0].pitch)}).`);
    if (!s.notes.length) warnings.push(`${who} enthält keine Noten.`);
  }
  return warnings;
}
