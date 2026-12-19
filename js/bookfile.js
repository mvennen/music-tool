// Buchpaket: ein ganzes Notenbuch in einer Datei .mxlbook (ZIP) (siehe README „Buchpaket“).
// Version 2 (Standard beim Schreiben): je Lied ein Ordner mit lied.json, original.musicxml und je Instrument die
// Arrangements als einzelne MusicXML-Dateien, die Zahl vorn ist die Komplexität 1–10:
//   buch.json                    {format:'musiktool-buch', version:2, title, short?, subtitle?, author?, publisher?, number?,
//                                 year?, ismn?, language?, tags?, info?, cover?, songs:[{dir:'lieder/01-…', title, page?}]}
//   cover.jpg                    Titelbild
//   lieder/01-titel/lied.json    {format:'musiktool-lied', version:4, scale:10, title, …, original:'original.musicxml',
//                                 arrangements:[{instrument, level, kind, name, description, file}], images?, cover?, preview?}
//   lieder/01-titel/original.musicxml
//   lieder/01-titel/klavier/05-original.musicxml, gitarre/02-akkorde.musicxml, cajon/01-grundschlag.musicxml …
// Version 1 (lieder/*.mxl, je Lied ein Liedpaket) wird weiter gelesen.
import { readSongFile, fileNameFor, toPackage, instrumentOf, originalLevel, packageInstruments } from './songfile.js';
import { writeZip, text, dataUrlBytes, bytesDataUrl } from './zip.js';

export const BOOK_FORMAT = 'musiktool-buch';
const META = ['short', 'subtitle', 'author', 'publisher', 'number', 'year', 'ismn', 'language', 'tags'];
const IMG = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };
const slug = s => (s || 'buch').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).toLowerCase() || 'buch';
export const bookFileName = name => slug(name) + '.mxlbook';
const imgType = f => IMG[f.split('.').pop().toLowerCase()] || 'application/octet-stream';

export const isBook = files => files.has('buch.json');

// Kurzer Infotext aus den Buchangaben, falls das Buch selbst keinen mitbringt
export function bookInfo(b) {
  const line2 = [b.author, [b.publisher, b.number].filter(Boolean).join(' '), b.year].filter(Boolean).join(' · ');
  return [b.subtitle, line2, b.ismn ? 'ISMN ' + b.ismn : ''].filter(Boolean).join('\n');
}

// Ein Lied-Ordner (Version 2) -> Paket
function songFromDir(files, dir) {
  const at = f => `${dir}/${f}`;
  const meta = JSON.parse(text(files.get(at('lied.json'))));
  const { arrangements = [], images = [], cover, preview, original, version, format, ...rest } = meta;
  const levels = arrangements.filter(a => files.has(at(a.file))).map(({ file, ...a }) => ({ ...a, musicxml: text(files.get(at(file))) }));
  if (!levels.length && original && files.has(at(original))) levels.push({ level: 5, instrument: 'klavier', kind: 'original', name: 'Original', musicxml: text(files.get(at(original))) });
  const pkg = toPackage({ ...rest, scale: 10, levels });
  const imgs = images.filter(i => files.has(at(i.file))).map(i => ({ name: i.name || i.file.split('/').pop(), caption: i.caption || '', data: bytesDataUrl(files.get(at(i.file)), imgType(i.file)) }));
  if (imgs.length) pkg.images = imgs;
  if (cover && files.has(at(cover))) pkg.cover = bytesDataUrl(files.get(at(cover)), imgType(cover));
  return pkg;
}

// ZIP-Inhalt (Map Name -> Bytes) -> {book:{name, info, cover, meta}, songs:[{pkg, page, order, note, versions:[{pkg, note}]}], skipped:[Datei]}
export async function readBook(files) {
  const meta = JSON.parse(text(files.get('buch.json')));
  if (meta.format !== BOOK_FORMAT) throw new Error('buch.json ist kein Buchpaket des Musik Tools.');
  if (!meta.title) throw new Error('Im Buchpaket fehlt der Titel.');
  let cover = null;
  if (meta.cover && files.has(meta.cover)) cover = bytesDataUrl(files.get(meta.cover), imgType(meta.cover));
  const songs = [], skipped = [];
  const load = async s => {
    if (s.dir) {
      if (!files.has(`${s.dir}/lied.json`)) { skipped.push(s.dir); return null; }
      return songFromDir(files, s.dir);
    }
    if (!files.has(s.file)) { skipped.push(s.file); return null; }
    return readSongFile(s.file, files.get(s.file));
  };
  for (const [i, s] of (meta.songs || []).entries()) {
    const pkg = await load(s);
    if (!pkg) continue;
    // Weitere Fassungen desselben Lieds (z. B. gemeinfreie Fassung neben dem Satz aus dem Buch): gleiche Liste, eigene Version
    const versions = [];
    for (const v of s.versions || []) {
      const vp = await load(v);
      if (vp) versions.push({ pkg: { ...vp, title: pkg.title }, note: v.note || '' });
    }
    songs.push({ pkg, page: s.page ?? pkg.page ?? null, order: i + 1, note: s.note || '', versions });
  }
  const m = Object.fromEntries(META.filter(k => meta[k]).map(k => [k, meta[k]]));
  const info = [meta.info, bookInfo(meta)].find(Boolean) || '';
  return { book: { name: meta.title, info, cover, meta: m }, songs, skipped };
}

// Ein Paket -> Einträge eines Lied-Ordners (Version 2) und die Liste der Arrangements
export function songDirEntries(p, dir, { preview } = {}) {
  const entries = [];
  const used = new Set();
  const arrangements = p.levels.map(l => {
    const inst = instrumentOf(l);
    let file = `${inst}/${String(l.level).padStart(2, '0')}-${slug(l.name)}.musicxml`;
    for (let n = 2; used.has(file); n++) file = `${inst}/${String(l.level).padStart(2, '0')}-${slug(l.name)}-${n}.musicxml`;
    used.add(file);
    entries.push({ name: `${dir}/${file}`, data: l.musicxml });
    const { musicxml, oldLevel, ...a } = l;
    return { ...a, instrument: inst, file };
  });
  const orig = originalLevel(p, packageInstruments(p)[0]);
  if (orig) entries.unshift({ name: `${dir}/original.musicxml`, data: orig.musicxml });
  const images = (p.images || []).map((im, i) => {
    const { type, bytes } = dataUrlBytes(im.data);
    const file = `vorlage/${String(i + 1).padStart(2, '0')}-${slug(im.name.replace(/\.\w+$/, ''))}.${EXT[type] || 'bin'}`;
    entries.push({ name: `${dir}/${file}`, data: bytes, store: true });
    return { file, name: im.name, caption: im.caption || '' };
  });
  let cover;
  if (p.cover) { const { type, bytes } = dataUrlBytes(p.cover); cover = `cover.${EXT[type] || 'jpg'}`; entries.push({ name: `${dir}/${cover}`, data: bytes, store: true }); }
  if (preview) entries.push({ name: `${dir}/vorschau.png`, data: preview, store: true });
  const { levels, images: _i, cover: _c, legacy, format, version, scale, ...rest } = p;
  const meta = { format: 'musiktool-lied', version: 4, scale: 10, ...rest, ...(orig ? { original: 'original.musicxml' } : {}), arrangements,
    ...(images.length ? { images } : {}), ...(cover ? { cover } : {}), ...(preview ? { preview: 'vorschau.png' } : {}) };
  entries.unshift({ name: `${dir}/lied.json`, data: JSON.stringify(meta, null, 1) });
  return entries;
}

// book: {name, info, cover, meta}; songs: [{pkg, page, preview?, note?, versions?:[{pkg, note, preview?}]}] in Buchreihenfolge -> Blob (Version 2)
export async function bookZip(book, songs) {
  const entries = [];
  const list = [];
  for (const [i, s] of songs.entries()) {
    const dir = `lieder/${String(i + 1).padStart(2, '0')}-${fileNameFor(s.pkg).replace(/\.mxl$/, '').toLowerCase()}`;
    const page = s.page != null ? { page: s.page } : {};
    entries.push(...songDirEntries({ ...s.pkg, ...page }, dir, { preview: s.preview }));
    const versions = (s.versions || []).map((v, k) => {
      const vdir = `${dir}-fassung-${k + 2}`;
      entries.push(...songDirEntries({ ...v.pkg, ...page }, vdir, { preview: v.preview }));
      return { dir: vdir, ...(v.note ? { note: v.note } : {}) };
    });
    list.push({ dir, title: s.pkg.title, ...page, ...(s.note ? { note: s.note } : {}), ...(versions.length ? { versions } : {}) });
  }
  let cover;
  if (book.cover) {
    const { type, bytes } = dataUrlBytes(book.cover);
    cover = `cover.${EXT[type] || 'jpg'}`;
    entries.unshift({ name: cover, data: bytes, store: true });
  }
  const meta = { format: BOOK_FORMAT, version: 2, title: book.name, ...(book.meta || {}), info: book.info || '', ...(cover ? { cover } : {}), songs: list };
  return writeZip([{ name: 'buch.json', data: JSON.stringify(meta, null, 1) }, ...entries]);
}
