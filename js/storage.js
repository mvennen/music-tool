// Speichert Einstellungen und Erfolge im Browser (localStorage), Lieder in IndexedDB
import { applyInfo, applyInfoToEntry, renameKey, mergeRuns, addAlias } from './songinfo.js';
import { compactRuns } from './practice.js';

const KEY = 'musiktool:v1:';

function read(name, fallback) {
  try { const v = localStorage.getItem(KEY + name); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function write(name, value) {
  try { localStorage.setItem(KEY + name, JSON.stringify(value)); return true; } catch { return false; }
}

export const DEFAULT_SETTINGS = {
  ledStrike: 1,   // 0 = hell, 1 = voll, 2 = gedimmt, 3 = schwach, 4 = aus
  ledHold: 3,
  mode: 'learn',
  hands: 'RL',
  tempo: 0.7,
  lastSong: null,
  view: 'sheet',  // 'sheet' = Notenblatt, 'combined' = beide Hände in einem System, 'roll' = Notenbahn
  combo: 'compact', // kombiniert: 'compact' = linke Hand oktaviert (8vb), 'real' = echte Tonhöhe
  handColors: true, // Noten zart in der Farbe ihrer Hand, die aktuellen kräftig
  pedalSustain: 'back', // Pedal in der Sustain-Buchse (CC64): 'back', 'start', 'play', 'sustain' oder 'off'
  pedalFoot: 'start',    // Pedal in der Footswitch-Buchse
  footCC: null,          // CC-Nummer der Footswitch-Buchse, wird angelernt
  followPace: false,     // Begleitung beim Lernen an das eigene Spieltempo anpassen (sonst eingestelltes Tempo)
  accomp: true,          // Die Hand, die man nicht übt, spielt der Computer mit (Spielen und Lernen)
  handPos: true,         // Nächste Handlage vorab mit weißen Tasten-LEDs zeigen
  handPosNow: true,      // Auch die aktuelle Handlage schwach weiß zeigen
  handAhead: 1,          // Vorlauf der nächsten Handlage in Sekunden (mindestens ein Schlag)
  handSpan: 12,          // Handspanne Daumen bis kleiner Finger in Halbtönen (12 = Oktave)
};

export const settings = {
  get() { return { ...DEFAULT_SETTINGS, ...read('settings', {}) }; },
  set(patch) { const s = { ...this.get(), ...patch }; write('settings', s); return s; },
};

// Erfolge je Lied: Liste der Durchgänge (Aufbau siehe practice.js). Schlüssel ist der Liedtitel.
// Der Platz im localStorage ist knapp (etwa 5 MB): je Lied bleiben höchstens 200 Einträge, die Zählung je Takt nur
// in den letzten 30; ältere Durchgänge werden je Tag zusammengefasst (compactRuns), nichts geht verloren.
export const progress = {
  all() { return read('progress', {}); },
  add(title, run) {
    const all = this.all();
    all[title] = compactRuns([...(all[title] || []), run]);
    this.save(all);
  },
  // Schreiben; ist der Speicher voll, alle Lieder enger zusammenfassen und noch einmal versuchen
  save(all) {
    if (write('progress', all)) return true;
    for (const max of [100, 50, 20]) {
      for (const t of Object.keys(all)) all[t] = compactRuns(all[t], { max, bars: Math.min(10, max) });
      if (write('progress', all)) return true;
    }
    return false;
  },
  // Lied umbenannt: die Durchgänge ziehen mit; gibt es unter dem neuen Titel schon welche, werden sie zusammengelegt
  rename(from, to) {
    const all = this.all();
    if (!from || !to || from === to || !all[from]) return false;
    const have = new Set((all[to] || []).map(r => r.date));
    all[to] = compactRuns([...(all[to] || []), ...all[from].filter(r => !have.has(r.date))].sort((a, b) => (a.date || '').localeCompare(b.date || '')));
    delete all[from];
    return this.save(all);
  },
  clear() { write('progress', {}); },
};

// Lieder, die aus Dateien geöffnet wurden, bleiben verfügbar
// Lieder liegen in IndexedDB, weil ein Lied mit Notenblatt schnell mehrere hundert KB groß ist
// (localStorage hat nur etwa 5 MB). Einträge: {title, pkg, added, opened}.
const DB_NAME = 'musiktool', STORE = 'songs', BOOKS = 'books';
let dbPromise = null;
function db() {
  dbPromise ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 2);
    req.onupgradeneeded = () => {
      const d = req.result;
      if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE, { keyPath: 'title' });
      // Bücher: {name, info, cover (Bild als data-URL), added}
      if (!d.objectStoreNames.contains(BOOKS)) d.createObjectStore(BOOKS, { keyPath: 'name' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }).then(async d => { await migrate(d); return d; });
  return dbPromise;
}
function tx(d, mode, fn, store = STORE) {
  return new Promise((resolve, reject) => {
    const t = d.transaction(store, mode);
    const req = fn(t.objectStore(store));
    t.oncomplete = () => resolve(req?.result);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error || new Error('Speichern abgebrochen (Speicher voll?)'));
  });
}
// Frühere Versionen haben Lieder im localStorage abgelegt: einmal umziehen
async function migrate(d) {
  const old = read('library', null);
  if (!old) return;
  const now = new Date().toISOString();
  for (const [title, pkg] of Object.entries(old)) {
    await tx(d, 'readwrite', st => st.put({ title, pkg, added: now, opened: now }));
  }
  localStorage.removeItem(KEY + 'library');
}

// Ältere Einträge hatten nur ein Paket: als Version 1 ansehen
function withVersions(e) {
  if (!e) return null;
  if (e.versions?.length) return e;
  return { ...e, versions: [{ id: 1, pkg: e.pkg, added: e.added }], active: 1 };
}

// Gleicher Inhalt = gleiche Noten in allen Stufen (egal ob alte Stufen 1–5 oder Komplexität 1–10, JSON oder Liedpaket)
export const sameContent = p => (p?.levels?.length ? p.levels.map(l => (l.instrument || 'klavier') + ':' + l.musicxml).sort().join('\u0000') : JSON.stringify(p));

export const library = {
  async all() {
    const list = await tx(await db(), 'readonly', st => st.getAll());
    return (list || []).map(withVersions).sort((a, b) => (b.opened || '').localeCompare(a.opened || ''));
  },
  async get(title) { return (await tx(await db(), 'readonly', st => st.get(title)))?.pkg || null; },
  // Neues Lied speichern. Gibt es den Titel schon mit anderem Inhalt, wird es eine neue Version und aktiv;
  // Marken, Buch und Statistik bleiben am Lied. Gibt ein Objekt {version, isNew} zurück.
  async put(pkg) {
    const d = await db();
    // Lied wurde hier umbenannt: unter dem heutigen Titel ablegen; von Hand bearbeitete Angaben gelten für alle Versionen
    const title = await this.resolve(pkg.title);
    if (title !== pkg.title) pkg = { ...pkg, title };
    const old = withVersions(await tx(d, 'readonly', st => st.get(pkg.title)));
    if (old?.shared) pkg = applyInfo(pkg, old.shared);
    const now = new Date().toISOString();
    const json = sameContent(pkg);
    const same = old?.versions.find(v => sameContent(v.pkg) === json);
    const versions = old ? [...old.versions] : [];
    let v = same;
    if (!v) { v = { id: versions.reduce((m, x) => Math.max(m, x.id), 0) + 1, pkg, added: now }; versions.push(v); }
    await tx(d, 'readwrite', st => st.put({ ...old, title: pkg.title, pkg: v.pkg, versions, active: v.id, added: old?.added || now, opened: now }));
    askPersist();
    return { version: v.id, isNew: !same, count: versions.length, title: pkg.title };
  },
  // Heutiger Titel eines Lieds: gibt es den Titel nicht (mehr), aber ein Lied, das früher so hieß, dann dessen Titel
  async resolve(title) {
    const to = read('aliases', {})[title];
    if (!to) return title;
    const d = await db();
    if (await tx(d, 'readonly', st => st.getKey(title))) return title;
    return (await tx(d, 'readonly', st => st.getKey(to))) ? to : title;
  },
  // Angaben eines Lieds speichern (siehe songinfo.js), für alle Versionen; extra: weitere Felder des Eintrags (z. B. book).
  // Mit neuem Titel wird das Lied umbenannt: Eintrag, Fortschritt, Einstellungen je Lied und „zuletzt geöffnet“ ziehen mit.
  async saveInfo(title, info, extra = {}) {
    const d = await db();
    const e = withVersions(await tx(d, 'readonly', st => st.get(title)));
    if (!e) throw new Error('Dieses Lied gibt es nicht mehr.');
    const neu = info.title || title;
    if (neu !== title && await tx(d, 'readonly', st => st.getKey(neu))) {
      throw Object.assign(new Error(`Ein Lied mit dem Titel „${neu}“ gibt es schon. Wähle einen anderen Titel oder lösche das andere Lied zuerst.`), { code: 'exists' });
    }
    const next = { ...applyInfoToEntry(e, { ...info, title: neu }), ...extra };
    await tx(d, 'readwrite', st => { if (neu !== title) st.delete(title); return st.put(next); });
    if (neu !== title) renameSongKeys(title, neu);
    return next;
  },
  // Aktive Version wählen
  async setActive(title, id) {
    const d = await db();
    const e = withVersions(await tx(d, 'readonly', st => st.get(title)));
    const v = e?.versions.find(x => x.id === id);
    if (!v) return null;
    await tx(d, 'readwrite', st => st.put({ ...e, pkg: v.pkg, active: id }));
    return v.pkg;
  },
  // Version löschen (nicht die aktive)
  async removeVersion(title, id) {
    const d = await db();
    const e = withVersions(await tx(d, 'readonly', st => st.get(title)));
    if (!e || e.active === id || e.versions.length < 2) return;
    await tx(d, 'readwrite', st => st.put({ ...e, versions: e.versions.filter(x => x.id !== id) }));
  },
  // Notiz zu einer Version (z. B. „Scan vom 16.12., Bögen korrigiert“)
  async noteVersion(title, id, note) {
    const d = await db();
    const e = withVersions(await tx(d, 'readonly', st => st.get(title)));
    if (!e) return;
    await tx(d, 'readwrite', st => st.put({ ...e, versions: e.versions.map(x => (x.id === id ? { ...x, note } : x)) }));
  },
  async entry(title) { return withVersions(await tx(await db(), 'readonly', st => st.get(title))); },
  // Zusatzangaben zum Lied (marks, book) speichern; gibt es das Lied noch nicht in der Ablage, wird pkg mit abgelegt
  async setMeta(title, patch, pkg = null) {
    const d = await db();
    const e = await tx(d, 'readonly', st => st.get(title));
    if (!e && !pkg) return;
    const now = new Date().toISOString();
    await tx(d, 'readwrite', st => st.put({ ...(e || { title, pkg, added: now, opened: now }), ...patch }));
  },
  async touch(title) {
    const d = await db();
    const e = await tx(d, 'readonly', st => st.get(title));
    if (e) await tx(d, 'readwrite', st => st.put({ ...e, opened: new Date().toISOString() }));
  },
  async remove(title) { await tx(await db(), 'readwrite', st => st.delete(title)); },
  async count() { return (await tx(await db(), 'readonly', st => st.count())) || 0; },
};

async function moveSongs(d, from, to) {
  const songs = (await tx(d, 'readonly', st => st.getAll())) || [];
  for (const e of songs) if (e.book === from) await tx(d, 'readwrite', st => st.put({ ...e, book: to }));
}
// Bücher mit Infos und Cover. Ein Lied gehört über sein Feld book (Name des Buchs) dazu.
export const bookShelf = {
  async all() {
    const d = await db();
    const books = (await tx(d, 'readonly', st => st.getAll(), BOOKS)) || [];
    // Bücher, die nur über Lieder bekannt sind (ältere Versionen), ebenfalls zeigen
    const songs = (await tx(d, 'readonly', st => st.getAll())) || [];
    const names = new Set(books.map(b => b.name));
    for (const e of songs) if (e.book && !names.has(e.book)) { names.add(e.book); books.push({ name: e.book }); }
    return books.sort((a, b) => a.name.localeCompare(b.name, 'de'));
  },
  async get(name) { return (await tx(await db(), 'readonly', st => st.get(name), BOOKS)) || null; },
  // Speichern; oldName: bisheriger Name beim Umbenennen (die Lieder ziehen mit um)
  async save(book, oldName = null) {
    const d = await db();
    const prev = oldName ? await tx(d, 'readonly', st => st.get(oldName), BOOKS) : null;
    await tx(d, 'readwrite', st => st.put({ added: prev?.added || new Date().toISOString(), ...book }), BOOKS);
    if (oldName && oldName !== book.name) {
      await tx(d, 'readwrite', st => st.delete(oldName), BOOKS);
      await moveSongs(d, oldName, book.name);
    }
  },
  // Buch löschen: die Lieder bleiben, nur ohne Buch
  async remove(name) {
    const d = await db();
    await tx(d, 'readwrite', st => st.delete(name), BOOKS);
    await moveSongs(d, name, null);
  },
};

// ---------- Ganzes Liederbuch als Datei: Lieder mit allen Versionen, Marken, Bücher mit Cover, Erfolge, Einstellungen je Lied ----------
export async function exportAll() {
  const d = await db();
  const songs = ((await tx(d, 'readonly', st => st.getAll())) || []).map(withVersions);
  const books = (await tx(d, 'readonly', st => st.getAll(), BOOKS)) || [];
  return { format: 'musiktool-liederbuch', version: 1, exported: new Date().toISOString(),
    songs, books, progress: read('progress', {}), songPrefs: read('songPrefs', {}), aliases: read('aliases', {}) };
}

// Einlesen und mit dem Vorhandenen zusammenführen: nichts geht verloren. Versionen werden nach Inhalt
// zusammengelegt, Marken/Pads/Buch nur übernommen, wo hier noch nichts steht. Gibt eine kurze Zählung zurück.
export async function importAll(data) {
  if (data?.format !== 'musiktool-liederbuch') throw new Error('Das ist keine Liederbuch-Datei des Musik Tools.');
  const d = await db();
  let songsNew = 0, versionsNew = 0, booksNew = 0;
  const renamed = {}; // Titel in der Datei -> heutiger Titel hier (Lied wurde inzwischen umbenannt)
  for (const raw of data.songs || []) {
    let inc = withVersions(raw);
    if (!inc?.title) continue;
    const now = await library.resolve(inc.title);
    if (now !== inc.title) { renamed[inc.title] = now; inc = applyInfoToEntry(inc, { title: now }); }
    const here = withVersions(await tx(d, 'readonly', st => st.get(inc.title)));
    if (!here) { await tx(d, 'readwrite', st => st.put(inc)); songsNew++; versionsNew += inc.versions.length; continue; }
    const versions = [...here.versions];
    let next = versions.reduce((m, x) => Math.max(m, x.id), 0) + 1;
    // gleicher Inhalt = gleiche Stufen (Noten), egal ob aus JSON oder Liedpaket gelesen
    const same = sameContent;
    for (const v of inc.versions) {
      const json = same(v.pkg);
      if (versions.some(x => same(x.pkg) === json)) continue;
      versions.push({ ...v, id: next++, pkg: applyInfo(v.pkg, { ...(here.shared || {}), title: here.title }) }); versionsNew++;
    }
    await tx(d, 'readwrite', st => st.put({
      ...inc, ...here, versions,
      marks: here.marks?.length ? here.marks : inc.marks, pads: here.pads && Object.keys(here.pads).length ? here.pads : inc.pads,
      book: here.book || inc.book || null,
    }));
  }
  for (const b of data.books || []) {
    if (!b?.name) continue;
    const here = await tx(d, 'readonly', st => st.get(b.name), BOOKS);
    if (!here) { await tx(d, 'readwrite', st => st.put(b), BOOKS); booksNew++; }
    else await tx(d, 'readwrite', st => st.put({ ...b, ...here, info: here.info || b.info, cover: here.cover || b.cover }), BOOKS);
  }
  const prog = read('progress', {});
  for (const [t0, runs] of Object.entries(data.progress || {})) {
    const t = renamed[t0] || t0;
    const have = new Set((prog[t] || []).map(r => r.date));
    prog[t] = compactRuns([...(prog[t] || []), ...runs.filter(r => !have.has(r.date))].sort((a, b) => (a.date || '').localeCompare(b.date || '')));
  }
  progress.save(prog);
  const prefs = read('songPrefs', {});
  for (const [t0, p] of Object.entries(data.songPrefs || {})) { const t = renamed[t0] || t0; prefs[t] = { ...p, ...prefs[t] }; }
  write('songPrefs', prefs);
  write('aliases', { ...(data.aliases || {}), ...read('aliases', {}) });
  return { songsNew, versionsNew, booksNew };
}

// Gewählte Stufe und Tonart je Lied
export const songPrefs = {
  get(title) { return read('songPrefs', {})[title] || null; },
  set(title, patch) { const all = read('songPrefs', {}); all[title] = { ...all[title], ...patch }; write('songPrefs', all); },
};

export function accuracy(r) {
  const total = r.hits + r.wrong + (r.misses || 0);
  return total ? Math.round(100 * r.hits / total) : 0;
}

// ---------- Lied umbenennen: alles, was im localStorage nach Titel abgelegt ist, zieht mit ----------
// Fortschritt (Erfolge) umschlüsseln; gibt es unter dem neuen Titel schon Durchgänge, werden sie zusammengelegt.
export function renameProgress(alt, neu) { progress.rename(alt, neu); }
export function renameSongKeys(alt, neu) {
  if (alt === neu) return;
  renameProgress(alt, neu);
  write('songPrefs', renameKey(read('songPrefs', {}), alt, neu));
  if (read('settings', {}).lastSong === alt) settings.set({ lastSong: neu });
  write('aliases', addAlias(read('aliases', {}), alt, neu));
}

// ---------- Dauerhafter Speicher und Sicherung ----------
// Ohne „persist“ darf der Browser IndexedDB bei Platzmangel löschen. Chrome fragt nicht nach, sondern entscheidet
// selbst (oft genutzte Seite, Lesezeichen, installiert); Firefox fragt den Nutzer.
export async function storageInfo() {
  const st = typeof navigator !== 'undefined' ? navigator.storage : null;
  if (!st?.persisted) return { supported: false, persisted: false, usage: null, quota: null };
  const [persisted, est] = await Promise.all([st.persisted().catch(() => false), st.estimate?.().catch(() => ({})) ?? {}]);
  return { supported: true, persisted, usage: est?.usage ?? null, quota: est?.quota ?? null };
}
let persistAsked = null;
// Dauerhaften Speicher anfragen (einmal je Sitzung; again: noch einmal, z. B. per Knopf). Ergebnis: true = dauerhaft
export function askPersist(again = false) {
  const st = typeof navigator !== 'undefined' ? navigator.storage : null;
  if (!st?.persist) return Promise.resolve(false);
  if (!persistAsked || again) persistAsked = st.persisted().then(p => p || st.persist()).catch(() => false);
  return persistAsked;
}
// Sicherung: {last: Datum der letzten Sicherung, snooze: „später erinnern“ bis}
export const backup = {
  get() { return read('backup', {}); },
  snooze(days = 7) { write('backup', { ...this.get(), snooze: new Date(Date.now() + days * 864e5).toISOString() }); },
};
// „Sicherung erfolgt“: nach „Liederbuch herunterladen“ aufrufen, ebenso nach einer Sicherung an anderer Stelle
// (z. B. Google Drive). Die Seite erfährt es über das Ereignis „musiktool:backup“ am window.
export function backupDone(when = new Date()) {
  const last = new Date(when).toISOString();
  write('backup', { last });
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('musiktool:backup', { detail: { last } }));
  return last;
}
