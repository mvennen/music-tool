import { Midi, COLORS, LEVELS, ledColor } from './midi.js';
import { settings, progress, library, accuracy, songPrefs } from './storage.js';
import { measureOf } from './song.js';
import { Player } from './player.js';
import { RollView } from './view.js';
import { SheetView } from './sheet.js';
import { addFingering } from './fingering.js';
import { noteName } from './song.js';
import { toPackage, levelSong, checkPackage, KEY_RANGE } from './songfile.js';
import { keyOptions } from './transpose.js';

const $ = id => document.getElementById(id);
const midi = new Midi();
const player = new Player();
const view = new RollView($('roll'));
const sheet = new SheetView($('sheet'));
let cfg = settings.get();
player.tempo = cfg.tempo; $('tempo').value = cfg.tempo;
player.mode = cfg.mode; player.hands = cfg.hands.split('');
document.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x.dataset.mode === cfg.mode));
document.querySelectorAll('[data-hands]').forEach(x => x.classList.toggle('on', x.dataset.hands === cfg.hands));

// ---------- Lied laden ----------
// pkg: Lied-Paket mit Stufen (songfile.js); levelIdx: Index in pkg.levels; keyIdx: Index in keyOpts
let pkg = null, levelIdx = 0, keyOpts = [], keyIdx = 0;

function openPackage(p) {
  pkg = p;
  const prefs = songPrefs.get(pkg.title) || {};
  const songs = pkg.levels.map(l => levelSong(pkg, l.level));
  keyOpts = songs.length ? keyOptions(songs, KEY_RANGE) : [];
  keyIdx = Math.max(0, keyOpts.findIndex(o => o.semis === prefs.semis && o.steps === prefs.steps));
  levelIdx = Math.max(0, pkg.levels.findIndex(l => l.level === prefs.level)); // ohne Vorgabe: leichteste Stufe
  cfg = settings.set({ lastSong: pkg.title });
  fillLevelControls();
  showLevel(false);
}

function fillLevelControls() {
  const n = pkg.levels.length;
  $('levelBox').hidden = n < 2;
  $('level').max = Math.max(0, n - 1); $('level').value = levelIdx;
  $('keyBox').hidden = keyOpts.length < 2;
  $('keySel').innerHTML = keyOpts.map((o, i) => `<option value="${i}">${esc(o.label)} (${o.signature}${o.original ? ', Original' : ''}, ${o.black} % schwarze Tasten)</option>`).join('');
  $('keySel').value = keyIdx;
}

// Zeigt die gewählte Stufe in der gewählten Tonart. keepPlace: im selben Takt bleiben.
function showLevel(keepPlace) {
  const lv = pkg.levels[levelIdx];
  const tr = keyOpts[keyIdx] || { semis: 0, steps: 0 };
  const measure = keepPlace && player.song ? measureOf(player.song, player.pos) : 0;
  const song = levelSong(pkg, lv?.level, tr);
  addFingering(song);
  player.load(song);
  if (measure) player.seek(measure * song.beatsPerMeasure);
  runStart = Date.now();
  $('songTitle').textContent = song.title;
  $('songSub').textContent = [song.titleOriginal, song.composer].filter(Boolean).join(' · ') || ' ';
  $('levelName').textContent = lv ? `${lv.level} · ${lv.name}` : '–';
  $('level').title = lv?.description || '';
  const warn = checkPackage(pkg, tr);
  $('songWarn').hidden = !warn.length; $('songWarn').textContent = warn.join(' ');
  $('play').disabled = player.mode !== 'play';
  $('sheetMsg').textContent = song.xml ? '' : 'Für dieses Lied gibt es kein Notenblatt. Lieder mit Stufen oder MusicXML-Dateien haben eins.';
  sheet.load(song.xml).catch(err => { $('sheetMsg').textContent = 'Notenblatt konnte nicht angezeigt werden: ' + err.message; });
  midi.notify(song.title, lv ? `Stufe ${lv.level} ${lv.name}` : 'Bereit');
  lastMeasure = -1;
  update();
}

function setLevel(i) {
  if (!pkg || !pkg.levels.length) return;
  i = Math.max(0, Math.min(pkg.levels.length - 1, i));
  if (i === levelIdx) return;
  levelIdx = i; $('level').value = i;
  songPrefs.set(pkg.title, { level: pkg.levels[i].level });
  showLevel(true);
}
$('level').oninput = e => setLevel(+e.target.value);
$('keySel').onchange = e => {
  keyIdx = +e.target.value;
  const o = keyOpts[keyIdx];
  songPrefs.set(pkg.title, { semis: o.semis, steps: o.steps });
  showLevel(true);
};

// Ansicht: Notenblatt oder Notenbahn
function setView(v) {
  cfg = settings.set({ view: v });
  document.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x.dataset.view === v));
  $('main').classList.toggle('sheet', v === 'sheet');
  view.keysOnly = v === 'sheet';
  sheet.show(v === 'sheet');
  view.resize();
}
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => setView(b.dataset.view));

async function loadDemo() { const res = await fetch('songs/ode-an-die-freude.json'); return toPackage(await res.json()); }
$('demo').onclick = async () => openPackage(await loadDemo());

$('file').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const p = toPackage(await f.text(), f.name);
    if (p.levels.length) levelSong(p, p.levels[0].level); // prüft, ob die Datei lesbar ist
    library.put(p);
    openPackage(p);
  } catch (err) { $('songSub').textContent = 'Konnte die Datei nicht lesen: ' + err.message; }
  e.target.value = '';
};

// ---------- MIDI ----------
async function connectMidi() {
  try {
    await midi.connect();
  } catch (err) {
    $('midiState').textContent = err.name === 'SecurityError' || err.name === 'NotAllowedError' ? 'MIDI nicht erlaubt' : err.message;
  }
}
$('connect').onclick = connectMidi;
window.__midi = midi; // Fehlersuche in der Konsole: __midi.diag
midi.addEventListener('ports', e => {
  const { inputs, sl, changed } = e.detail;
  const keys = inputs.length > 0;
  $('midiState').textContent = sl ? 'SL MkIII verbunden' + (midi.sysex ? '' : ' (ohne SysEx: keine LEDs/Displays)')
    : keys ? 'Verbunden: ' + inputs[0] + ' (ohne InControl)' : 'Kein Keyboard gefunden';
  $('midiState').classList.toggle('ok', keys);
  $('connect').hidden = sl;
  if (changed) { litKeys.clear(); if (sl) midi.clearKeyLeds(); lastMeasure = -1; update(); }
});
midi.addEventListener('noteon', e => { view.pressed.add(e.detail.pitch); player.noteOn(e.detail.pitch); });
midi.addEventListener('noteoff', e => { view.pressed.delete(e.detail.pitch); player.noteOff(e.detail.pitch); });
midi.addEventListener('pedal', () => player.back());
midi.addEventListener('button', e => {
  if (e.detail.cc === 115) togglePlay();        // Play
  else if (e.detail.cc === 114) player.stop();  // Stop
  else if (e.detail.cc === 112) player.back();  // Rewind
});

player.addEventListener('wrong', e => {
  view.flashWrong(e.detail);
  midi.keyLed(e.detail, ledColor('wrong', 1));
  setTimeout(() => { litKeys.delete(e.detail); midi.keyLed(e.detail, 0); update(); }, 350);
});
player.addEventListener('finished', () => {
  midi.notify('Geschafft!', statsText());
  saveProgress();
});

// ---------- Bedienung ----------
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x === b));
  player.setMode(b.dataset.mode);
  cfg = settings.set({ mode: b.dataset.mode });
  $('play').disabled = b.dataset.mode !== 'play' || !player.song;
});
document.querySelectorAll('[data-hands]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-hands]').forEach(x => x.classList.toggle('on', x === b));
  player.setHands(b.dataset.hands.split(''));
  cfg = settings.set({ hands: b.dataset.hands });
});
$('tempo').oninput = e => { player.tempo = +e.target.value; cfg = settings.set({ tempo: player.tempo }); $('tempoVal').textContent = Math.round(player.tempo * 100) + ' %'; };
$('tempoVal').textContent = Math.round(player.tempo * 100) + ' %';
const togglePlay = () => player.toggle();
$('play').onclick = togglePlay;
$('back').onclick = () => player.back();
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  if (e.code === 'ArrowLeft') { e.preventDefault(); player.back(); }
  if (e.code === 'ArrowUp') { e.preventDefault(); setLevel(levelIdx + 1); }
  if (e.code === 'ArrowDown') { e.preventDefault(); setLevel(levelIdx - 1); }
});

// ---------- Anzeige, LEDs, Display ----------
const litKeys = new Map();
let lastMeasure = -1;
function syncLeds() {
  const kind = n => (n.hand === 'R' ? 'right' : 'left');
  const want = new Map(player.held.map(n => [n.pitch, ledColor(kind(n), cfg.ledHold)]));
  for (const n of player.expected) want.set(n.pitch, ledColor(kind(n), cfg.ledStrike));
  for (const [p, c] of want) if (!c) want.delete(p);
  for (const [p] of litKeys) if (!want.has(p)) { midi.keyLed(p, 0); litKeys.delete(p); }
  for (const [p, c] of want) if (litKeys.get(p) !== c) { midi.keyLed(p, c); litKeys.set(p, c); }
}
const statsText = () => `${player.stats.hits} richtig, ${player.stats.wrong} daneben` + (player.mode === 'play' ? `, ${player.stats.misses} verpasst` : '');

function update() {
  if (!player.song) return;
  syncLeds();
  const m = measureOf(player.song, player.pos) + 1;
  $('pos').textContent = `Takt ${m}`;
  $('stats').textContent = statsText();
  $('play').textContent = player.running ? 'Stopp' : 'Start';
  syncHandScreens();
  if (m !== lastMeasure) { lastMeasure = m; midi.notify(player.song.title, `Takt ${m}`); }
}
player.addEventListener('change', update);

// Display ganz links: linke Hand, ganz rechts: rechte Hand
function handInfo(hand) {
  const now = player.expected.filter(n => n.hand === hand).sort((a, b) => a.pitch - b.pitch);
  if (now.length) return { label: 'jetzt', notes: now, active: true };
  const held = player.held.filter(n => n.hand === hand).sort((a, b) => a.pitch - b.pitch);
  if (held.length) return { label: 'halten', notes: held, active: false };
  const next = player.song.notes.filter(n => n.hand === hand && n.t > player.pos + 1e-6);
  const t = next.length ? next[0].t : null;
  return { label: t === null ? 'Ende' : 'gleich', notes: t === null ? [] : next.filter(n => n.t === t), active: false };
}
function syncHandScreens() {
  for (const [hand, col, title, color] of [['L', 0, 'Links', COLORS.left], ['R', 7, 'Rechts', COLORS.right]]) {
    if (!player.hands.includes(hand)) { midi.screenColumn(col, [title, 'pausiert', '', '', '', ''], 0, false); continue; }
    const info = handInfo(hand);
    const fingers = info.notes.map(n => n.finger || '?').join('+');
    const names = info.notes.map(n => noteName(n.pitch));
    midi.screenColumn(col, [title, info.label, 'Finger', fingers, names.slice(0, 2).join(' '), names.slice(2, 4).join(' ')], color, info.active);
  }
}

addEventListener('pagehide', () => { midi.clearKeyLeds(); midi.setLightGuide(false); });

(function loop() {
  view.draw(player);
  if (player.song) sheet.update(player.pos, player.expected, player.held);
  requestAnimationFrame(loop);
})();

// ---------- Erfolge ----------
let runStart = Date.now();
function saveProgress() {
  if (!player.song) return;
  progress.add(player.song.title, {
    date: new Date().toISOString(), mode: player.mode, hands: player.hands.join(''),
    level: player.song.level, key: keyOpts[keyIdx]?.label || '',
    tempo: player.tempo, seconds: Math.round((Date.now() - runStart) / 1000), ...player.stats,
  });
  player.stats = { hits: 0, misses: 0, wrong: 0 };
  runStart = Date.now();
}

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HANDS = { R: 'rechts', L: 'links', RL: 'beide' };
function renderProgress() {
  const all = progress.all(), lib = library.all();
  const titles = [...new Set([...Object.keys(all), ...Object.keys(lib)])];
  $('progressList').innerHTML = titles.length ? titles.map(t => {
    const runs = all[t] || [];
    const best = runs.reduce((m, r) => Math.max(m, accuracy(r)), 0);
    const last = runs[runs.length - 1];
    const lastTxt = last ? `${new Date(last.date).toLocaleDateString('de-DE')} · ${last.level ? 'Stufe ' + last.level + ' · ' : ''}${last.mode === 'play' ? 'Spielen' : 'Lernen'} · ${HANDS[last.hands] || last.hands} · ${Math.round(last.tempo * 100)} % · ${accuracy(last)} %` : 'noch nicht gespielt';
    const levels = [...new Set(runs.map(r => r.level).filter(Boolean))].sort();
    const perLevel = levels.map(l => `Stufe ${l}: ${runs.filter(r => r.level === l).reduce((m, r) => Math.max(m, accuracy(r)), 0)} %`).join(' · ');
    return `<li><div><b>${esc(t)}</b><span class="mute">${runs.length} Durchgänge · beste Trefferquote ${best} %${perLevel ? '<br>' + esc(perLevel) : ''}<br>Zuletzt: ${esc(lastTxt)}</span></div>${lib[t] ? `<button data-open="${esc(t)}">Öffnen</button>` : ''}</li>`;
  }).join('') : '<li class="mute">Noch keine Erfolge. Spiel ein Lied bis zum Ende.</li>';
}
$('progressList').onclick = e => {
  const t = e.target.closest('[data-open]')?.dataset.open;
  if (t && library.get(t)) { openPackage(toPackage(library.get(t))); $('progressDlg').close(); }
};
$('progressBtn').onclick = () => { renderProgress(); $('progressDlg').showModal(); };

// ---------- Einstellungen ----------
function fillLevels(sel, value) {
  sel.innerHTML = LEVELS.map((l, i) => `<option value="${i}">${l}</option>`).join('');
  sel.value = value;
}
fillLevels($('ledStrike'), cfg.ledStrike);
fillLevels($('ledHold'), cfg.ledHold);
function previewLeds() {
  const keys = [60, 62, 48, 50];
  const cols = [ledColor('right', cfg.ledStrike), ledColor('right', cfg.ledHold), ledColor('left', cfg.ledStrike), ledColor('left', cfg.ledHold)];
  keys.forEach((k, i) => midi.keyLed(k, cols[i]));
  setTimeout(() => { keys.forEach(k => midi.keyLed(k, 0)); litKeys.clear(); update(); }, 2500);
}
$('ledStrike').onchange = e => { cfg = settings.set({ ledStrike: +e.target.value }); litKeys.clear(); previewLeds(); };
$('ledHold').onchange = e => { cfg = settings.set({ ledHold: +e.target.value }); litKeys.clear(); previewLeds(); };
$('ledTest').onclick = previewLeds;
$('clearProgress').onclick = () => {
  if ($('clearProgress').dataset.armed) { progress.clear(); $('clearProgress').textContent = 'Erfolge gelöscht'; delete $('clearProgress').dataset.armed; }
  else { $('clearProgress').dataset.armed = '1'; $('clearProgress').textContent = 'Wirklich löschen?'; }
};
$('settingsBtn').onclick = () => { $('clearProgress').textContent = 'Alle Erfolge löschen'; delete $('clearProgress').dataset.armed; $('settingsDlg').showModal(); };
document.querySelectorAll('dialog [data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());

// Automatisch verbinden wie im FM-1-Projekt: Chrome fragt einmal nach der Erlaubnis und merkt sie sich
setView(cfg.view);
connectMidi();

// Zuletzt geöffnetes Lied wieder laden
(async () => {
  const saved = cfg.lastSong && library.get(cfg.lastSong);
  try {
    if (saved) openPackage(toPackage(saved));
    else if (cfg.lastSong === 'Ode an die Freude') openPackage(await loadDemo());
  } catch (err) { $('songSub').textContent = 'Konnte das letzte Lied nicht öffnen: ' + err.message; }
})();
