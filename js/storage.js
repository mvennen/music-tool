// Speichert Einstellungen, Erfolge und zuletzt geöffnete Lieder im Browser (localStorage)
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
export const library = {
  all() { return read('library', {}); },
  put(song) { const all = this.all(); all[song.title] = song; write('library', all); },
  get(title) { return this.all()[title] || null; },
  remove(title) { const all = this.all(); delete all[title]; write('library', all); },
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
