// Buchpaket: ein ganzes Notenbuch in einer Datei .mxlbook (ZIP) (siehe README „Buchpaket“).
//   buch.json  {format:'musiktool-buch', version:1, title, short?, subtitle?, author?, publisher?, number?, year?, ismn?, language?,
//               info?, cover?: 'cover.jpg', songs:[{file:'lieder/01-….mxl', title, page?}]}
//   cover.jpg|png  Titelbild des Buchs
//   lieder/*.mxl   je Lied ein Liedpaket mit allen Stufen (Reihenfolge = Reihenfolge im Buch)
import { readSongFile, fileNameFor } from './songfile.js';
import { writeZip, text, dataUrlBytes, bytesDataUrl } from './zip.js';

export const BOOK_FORMAT = 'musiktool-buch';
const META = ['short', 'subtitle', 'author', 'publisher', 'number', 'year', 'ismn', 'language'];
const IMG = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp' };
const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
const slug = s => (s || 'buch').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).toLowerCase() || 'buch';
export const bookFileName = name => slug(name) + '.mxlbook';

export const isBook = files => files.has('buch.json');

// Kurzer Infotext aus den Buchangaben, falls das Buch selbst keinen mitbringt
export function bookInfo(b) {
  const line2 = [b.author, [b.publisher, b.number].filter(Boolean).join(' '), b.year].filter(Boolean).join(' · ');
  return [b.subtitle, line2, b.ismn ? 'ISMN ' + b.ismn : ''].filter(Boolean).join('\n');
}

// ZIP-Inhalt (Map Name -> Bytes) -> {book:{name, info, cover, meta}, songs:[{pkg, page, order}], skipped:[Datei]}
export async function readBook(files) {
  const meta = JSON.parse(text(files.get('buch.json')));
  if (meta.format !== BOOK_FORMAT) throw new Error('buch.json ist kein Buchpaket des Musik Tools.');
  if (!meta.title) throw new Error('Im Buchpaket fehlt der Titel.');
  let cover = null;
  if (meta.cover && files.has(meta.cover)) cover = bytesDataUrl(files.get(meta.cover), IMG[meta.cover.split('.').pop().toLowerCase()] || 'image/jpeg');
  const songs = [], skipped = [];
  for (const [i, s] of (meta.songs || []).entries()) {
    if (!files.has(s.file)) { skipped.push(s.file); continue; }
    const pkg = await readSongFile(s.file, files.get(s.file));
    songs.push({ pkg, page: s.page ?? pkg.page ?? null, order: i + 1 });
  }
  const m = Object.fromEntries(META.filter(k => meta[k]).map(k => [k, meta[k]]));
  const info = [meta.info, bookInfo(meta)].find(Boolean) || '';
  return { book: { name: meta.title, info, cover, meta: m }, songs, skipped };
}

// book: {name, info, cover, meta}; songs: [{blob (Liedpaket), pkg, page}] in Buchreihenfolge -> Blob
export async function bookZip(book, songs) {
  const entries = [];
  const list = [];
  for (const [i, s] of songs.entries()) {
    const file = `lieder/${String(i + 1).padStart(2, '0')}-${fileNameFor(s.pkg)}`;
    entries.push({ name: file, data: new Uint8Array(await s.blob.arrayBuffer()), store: true });
    list.push({ file, title: s.pkg.title, ...(s.page != null ? { page: s.page } : {}) });
  }
  let cover;
  if (book.cover) {
    const { type, bytes } = dataUrlBytes(book.cover);
    cover = `cover.${EXT[type] || 'jpg'}`;
    entries.unshift({ name: cover, data: bytes, store: true });
  }
  const meta = { format: BOOK_FORMAT, version: 1, title: book.name, ...(book.meta || {}), info: book.info || '', ...(cover ? { cover } : {}), songs: list };
  return writeZip([{ name: 'buch.json', data: JSON.stringify(meta, null, 1) }, ...entries]);
}
