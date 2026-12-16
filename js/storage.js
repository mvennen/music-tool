// Speichert Einstellungen und Erfolge im Browser (localStorage), Lieder in IndexedDB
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
  view: 'sheet',  // 'sheet' = Notenblatt, 'roll' = Notenbahn
  pedalSustain: 'back', // Pedal in der Sustain-Buchse (CC64): 'back', 'start', 'play', 'sustain' oder 'off'
  pedalFoot: 'start',    // Pedal in der Footswitch-Buchse
  footCC: null,          // CC-Nummer der Footswitch-Buchse, wird angelernt
};

export const settings = {
  get() { return { ...DEFAULT_SETTINGS, ...read('settings', {}) }; },
  set(patch) { const s = { ...this.get(), ...patch }; write('settings', s); return s; },
};

// Erfolge je Lied: Liste der Durchgänge
export const progress = {
  all() { return read('progress', {}); },
  add(title, run) {
    const all = this.all();
    (all[title] ||= []).push(run);
    write('progress', all);
  },
  clear() { write('progress', {}); },
};

// Lieder, die aus Dateien geöffnet wurden, bleiben verfügbar
// Lieder liegen in IndexedDB, weil ein Lied mit Notenblatt schnell mehrere hundert KB groß ist
// (localStorage hat nur etwa 5 MB). Einträge: {title, pkg, added, opened}.
const DB_NAME = 'musiktool', STORE = 'songs';
let dbPromise = null;
function db() {
  dbPromise ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'title' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }).then(async d => { await migrate(d); return d; });
  return dbPromise;
}
function tx(d, mode, fn) {
  return new Promise((resolve, reject) => {
    const t = d.transaction(STORE, mode);
    const req = fn(t.objectStore(STORE));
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

export const library = {
  async all() {
    const list = await tx(await db(), 'readonly', st => st.getAll());
    return (list || []).sort((a, b) => (b.opened || '').localeCompare(a.opened || ''));
  },
  async get(title) { return (await tx(await db(), 'readonly', st => st.get(title)))?.pkg || null; },
  async put(pkg) {
    const d = await db();
    const old = await tx(d, 'readonly', st => st.get(pkg.title));
    const now = new Date().toISOString();
    // Marken und Buch bleiben erhalten, wenn ein Lied mit gleichem Titel neu geladen wird
    await tx(d, 'readwrite', st => st.put({ ...old, title: pkg.title, pkg, added: old?.added || now, opened: now }));
  },
  async entry(title) { return (await tx(await db(), 'readonly', st => st.get(title))) || null; },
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
};

// Gewählte Stufe und Tonart je Lied
export const songPrefs = {
  get(title) { return read('songPrefs', {})[title] || null; },
  set(title, patch) { const all = read('songPrefs', {}); all[title] = { ...all[title], ...patch }; write('songPrefs', all); },
};

export function accuracy(r) {
  const total = r.hits + r.wrong + (r.misses || 0);
  return total ? Math.round(100 * r.hits / total) : 0;
}
