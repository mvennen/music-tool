import { Midi, COLORS, HAND_LED, LEVELS, ledColor, PAD_LED, PADS_UP_LED, PADS_DOWN_LED } from './midi.js';
import { settings, progress, library, accuracy, songPrefs, bookShelf, exportAll, importAll } from './storage.js';
import { storageInfo, askPersist, backup, backupDone } from './storage.js';
import { cleanInfo, songSubtitle, translateUrl, backupDue, fmtBytes } from './songinfo.js';
import { measureOf, songLength, velocityAt } from './song.js';
import { Player } from './player.js';
import { RollView } from './view.js';
import { FretboardView } from './fretboard.js';
import { MicListener } from './miclisten.js';
import { SheetView } from './sheet.js';
import { addFingering } from './fingering.js';
import { handPositions, positionsAt, jumpSpots } from './handpos.js';
import { noteName } from './song.js';
import { toPackage, levelSong, checkPackage, KEY_RANGE, readSongFile, songContainer, fileNameFor, INSTRUMENTS, instrumentOf, packageInstruments, instrumentLevels, originalLevel } from './songfile.js';
import { previewPng } from './preview.js';
import { readZip, writeZip, isZip, text as zipText } from './zip.js';
import { isBook, readBook, bookZip, bookFileName } from './bookfile.js';
import { keyOptions, registerOptions } from './transpose.js';
import { Sound } from './sound.js';
import { Link } from './link.js';
import { problemSpots, dailyAccuracy, practiceTime, suggestions, runCount } from './practice.js';
import { initDriveUi } from './driveui.js';

const $ = id => document.getElementById(id);
const midi = new Midi();
const player = new Player();
const view = new RollView($('roll'));
const fretboard = new FretboardView($('guitar'));
const mic = new MicListener(player);
const sheet = new SheetView($('sheet'));
const link = new Link(); // Anzeige auf iPad/iPhone
let lastPosSig = null, lastPosAt = 0;
let learnClock = null; // Uhr der Begleitung im Lernmodus (siehe learnClockPos)
let cfg = settings.get();
player.tempo = cfg.tempo; $('tempo').value = cfg.tempo;
player.mode = cfg.mode; player.hands = cfg.hands.split('');
document.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x.dataset.mode === cfg.mode));
document.querySelectorAll('[data-hands]').forEach(x => x.classList.toggle('on', x.dataset.hands === cfg.hands));

// ---------- Lied laden ----------
// pkg: Lied-Paket mit Stufen (songfile.js); inst: gewähltes Instrument; levelIdx: Index in lvls() (Stufen dieses
// Instruments, leichteste zuerst); keyIdx: Index in keyOpts; regOpts/regIdx: Lagen (Oktaven pro Hand), passend zur Tonart
let pkg = null, inst = 'klavier', levelIdx = 0, keyOpts = [], keyIdx = 0, regOpts = [], regIdx = 0, pkgSongs = [];
const lvls = () => (pkg ? instrumentLevels(pkg, inst) : []);

function openPackage(p, want = {}) {
  endRun(true); clearLoop(); // Fortschritt: angefangenen Durchgang des alten Lieds sichern
  pkg = p;
  const prefs = { ...(songPrefs.get(pkg.title) || {}), ...want };
  const insts = packageInstruments(pkg);
  inst = insts.includes(prefs.inst) ? prefs.inst : insts[0] || 'klavier';
  loadInstrument(prefs);
  cfg = settings.set({ lastSong: pkg.title });
  fillLevelControls();
  showLevel(false);
  marks = [];
  fillMarks();
  syncPads();
  const title = pkg.title;
  pads = {};
  library.entry(title).then(e => { if (pkg?.title === title) { marks = e?.marks || []; pads = e?.pads || {}; fillMarks(); syncPads(); } }).catch(() => {});
}

// ---------- Sprungmarken: Taktanfänge, gespeichert mit dem Lied in „Meine Lieder“ ----------
let marks = []; // Takt-Indizes (0 = erster Takt), aufsteigend
const curMeasure = () => (player.song ? measureOf(player.song, player.pos) : 0);
function fillMarks() {
  $('markSel').innerHTML = '<option value="">Marken</option><option value="0">Anfang</option>'
    + marks.map(m => `<option value="${m}">Takt ${m + 1}</option>`).join('');
  $('markSel').value = '';
  syncMarkBtn();
}
function syncMarkBtn() {
  const has = marks.includes(curMeasure());
  const label = (has ? 'Marke entfernen' : 'Marke setzen') + ' (Taste M)';
  $('markBtn').title = label; $('markBtn').setAttribute('aria-label', label);
  $('markBtn').classList.toggle('on', has);
}
function toggleMark() {
  if (!pkg || !player.song) return;
  const m = curMeasure();
  marks = marks.includes(m) ? marks.filter(x => x !== m) : [...marks, m].sort((a, b) => a - b);
  if (!marks.includes(m)) pads = Object.fromEntries(Object.entries(pads).filter(([, v]) => v !== m));
  fillMarks(); syncPads();
  library.setMeta(pkg.title, { marks, pads }, pkg);
  midi.notify(marks.includes(m) ? 'Marke gesetzt' : 'Marke entfernt', `Takt ${m + 1}`);
}
// ---------- Pads am SL: 16 Speicherplätze für Sprungmarken je Bank, Bänke mit Pads hoch/runter ----------
// Kurz drücken: zur Marke springen. Länger als 3 Sekunden halten: Marke auf den aktuellen Takt setzen.
let pads = {};   // Platz (Bank*16 + Pad) -> Takt-Index, gespeichert mit dem Lied
let padBank = 0;
const PAD_BANKS = 8, PAD_HOLD_MS = 3000;
const padHeld = new Map(); // Pad -> { timer, set }
function syncPads() {
  const cur = player.song ? curMeasure() : -1;
  // Aktueller Abschnitt: die letzte belegte Marke, die nicht hinter dem aktuellen Takt liegt
  let active = -1;
  for (let i = 0; i < 16; i++) { const m = pads[padBank * 16 + i]; if (m != null && m <= cur && (active < 0 || m >= pads[padBank * 16 + active])) active = i; }
  for (let i = 0; i < 16; i++) {
    const m = pads[padBank * 16 + i];
    const col = padHeld.get(i)?.set ? [127, 127, 127] : m == null ? [0, 0, 0] : i === active ? [20, 127, 120] : [4, 30, 32];
    midi.rgbLed(PAD_LED + i, col);
  }
  midi.rgbLed(PADS_UP_LED, padBank > 0 ? [60, 60, 60] : [0, 0, 0]);
  midi.rgbLed(PADS_DOWN_LED, padBank < PAD_BANKS - 1 ? [60, 60, 60] : [0, 0, 0]);
}
function setPad(i) {
  if (!pkg || !player.song) return;
  const m = curMeasure();
  pads = { ...pads, [padBank * 16 + i]: m };
  if (!marks.includes(m)) { marks = [...marks, m].sort((a, b) => a - b); fillMarks(); }
  library.setMeta(pkg.title, { marks, pads }, pkg);
  midi.notify(`Pad ${i + 1} gespeichert`, `Takt ${m + 1}`);
}
midi.addEventListener('pad', e => {
  const { pad, down } = e.detail;
  if (pad < 0) return;
  if (down) {
    if (padHeld.has(pad)) return;
    const h = { set: false, timer: setTimeout(() => { h.set = true; setPad(pad); syncPads(); }, PAD_HOLD_MS) };
    padHeld.set(pad, h);
    return;
  }
  const h = padHeld.get(pad);
  if (!h) return;
  clearTimeout(h.timer); padHeld.delete(pad);
  if (!h.set) {
    const m = pads[padBank * 16 + pad];
    if (m == null) midi.notify(`Pad ${pad + 1} ist leer`, '3s halten: setzen');
    else { gotoMeasure(m); midi.notify(`Pad ${pad + 1}`, `Takt ${m + 1}`); }
  }
  syncPads();
});
function padBankStep(d) {
  const b = Math.max(0, Math.min(PAD_BANKS - 1, padBank + d));
  if (b === padBank) return;
  padBank = b; syncPads();
  midi.notify(`Pad-Bank ${b + 1}`, `Plaetze ${b * 16 + 1}-${b * 16 + 16}`);
}

function gotoMeasure(m) { if (player.song) player.seek(m * player.song.beatsPerMeasure); }
// Zur Marke davor: steht man genau am Anfang eines markierten Takts, zur Marke davor; ohne Marke zum Anfang
// Einmal treten: zurück zur letzten Marke (Anfang dieses Abschnitts).
// Zweimal schnell treten: zur Marke davor.
const DOUBLE_MS = 600;
let lastMarkJump = { at: 0, to: -1 };
function prevMark() {
  if (!player.song) return;
  const now = performance.now();
  const double = now - lastMarkJump.at < DOUBLE_MS && lastMarkJump.to >= 0;
  const m = double ? lastMarkJump.to : curMeasure();
  const before = marks.filter(x => (double ? x < m : x <= m));
  const to = before.length ? before[before.length - 1] : 0;
  lastMarkJump = { at: now, to };
  gotoMeasure(to);
}
$('markBtn').onclick = toggleMark;
$('markSel').onchange = e => { if (e.target.value !== '') gotoMeasure(+e.target.value); e.target.value = ''; e.target.blur(); };

// Stufen, Tonarten und Lagen für das gewählte Instrument; prefs.level: gespeicherte Komplexität
// (ältere Einstellungen speichern die alte Stufe 1–5, die steht in oldLevel)
function loadInstrument(prefs = {}) {
  const list = lvls();
  pkgSongs = list.map(l => levelSong(pkg, l));
  keyOpts = pkgSongs.length ? keyOptions(pkgSongs, KEY_RANGE) : [];
  keyIdx = Math.max(0, keyOpts.findIndex(o => o.semis === prefs.semis && o.steps === prefs.steps));
  fillRegisters(prefs);
  const same = prefs.inst ? prefs.inst === inst : inst === 'klavier';
  levelIdx = !same ? 0 : Math.max(0, list.findIndex(l => (prefs.scale === 10 ? l.level === prefs.level : l.oldLevel === prefs.level))); // ohne Vorgabe: leichteste Stufe
}
function fillInstruments() {
  const insts = pkg ? packageInstruments(pkg) : [];
  $('instBox').hidden = insts.length < 2;
  $('instSeg').innerHTML = insts.map(k => `<button data-inst="${k}" class="${k === inst ? 'on' : ''}">${INSTRUMENTS[k]}</button>`).join('');
}
$('instSeg').onclick = e => {
  const k = e.target.closest('[data-inst]')?.dataset.inst;
  if (!k || !pkg || k === inst) return;
  inst = k;
  songPrefs.set(pkg.title, { inst });
  loadInstrument(songPrefs.get(pkg.title) || {});
  fillLevelControls();
  showLevel(true);
};

function fillLevelControls() {
  fillInstruments();
  const n = lvls().length;
  $('levelBox').hidden = n < 2;
  $('level').max = Math.max(0, n - 1); $('level').value = levelIdx;
  $('keyBox').hidden = keyOpts.length < 2;
  const opt = i => {
    const o = keyOpts[i];
    const move = o.semis ? `${o.semis > 0 ? '+' : '−'}${Math.abs(o.semis)} ${Math.abs(o.semis) === 1 ? 'Halbton' : 'Halbtöne'}` : '';
    return `<option value="${i}" title="${o.black} % schwarze Tasten">${esc(o.label)} (${o.signature}) · ${o.original ? 'Original' : move} · ${o.black} % schwarz</option>`;
  };
  const idx = keyOpts.map((_, i) => i);
  const easier = idx.filter(i => keyOpts[i].easier), rest = idx.filter(i => i && !keyOpts[i].easier);
  $('keySel').innerHTML = opt(0)
    + (easier.length ? `<optgroup label="Leichter: weniger schwarze Tasten">${easier.map(opt).join('')}</optgroup>` : '')
    + (rest.length ? `<optgroup label="Weitere Tonarten">${rest.map(opt).join('')}</optgroup>` : '');
  $('keySel').value = keyIdx;
  fillRegisterSelect();
}

// Lagen neu berechnen, wenn sich die Tonart ändert; die gewählte Lage bleibt, wenn sie noch passt
function fillRegisters(prefs = {}) {
  const semis = keyOpts[keyIdx]?.semis || 0;
  regOpts = pkgSongs.length ? registerOptions(pkgSongs, semis, KEY_RANGE) : [];
  regIdx = Math.max(0, regOpts.findIndex(g => g.r === (prefs.r || 0) && g.l === (prefs.l || 0)));
}
function fillRegisterSelect() {
  $('regBox').hidden = regOpts.length < 2;
  $('regSel').innerHTML = regOpts.map((g, i) => `<option value="${i}">${esc(g.label)}</option>`).join('');
  $('regSel').value = regIdx;
}
function currentTransform() {
  if (inst === 'gitarre') return { semis: 0, steps: 0, r: 0, l: 0 }; // Griffe und Tabulatur gelten nur in der notierten Tonart
  const k = keyOpts[keyIdx] || { semis: 0, steps: 0 }, g = regOpts[regIdx] || { r: 0, l: 0 };
  return { semis: k.semis, steps: k.steps, r: g.r, l: g.l };
}

// Zeigt die gewählte Stufe in der gewählten Tonart. keepPlace: im selben Takt bleiben.
function showLevel(keepPlace) {
  endRun(true); // Fortschritt: angefangenen Durchgang der alten Stufe sichern
  const lv = lvls()[levelIdx];
  const tr = currentTransform();
  const measure = keepPlace && player.song ? measureOf(player.song, player.pos) : 0;
  const song = levelSong(pkg, lv, tr);
  addFingering(song, { span: cfg.handSpan });
  song.handPos = handPositions(song, { span: cfg.handSpan });
  player.jumps = jumpSpots(song.handPos);
  player.target = (songPrefs.get(pkg.title) || {}).target || null;
  player.load(song);
  document.body.classList.toggle('guitar', song.instrument === 'gitarre');
  // Nur eine Stimme (z. B. Gitarre solo): Links/Beide/Rechts ausblenden und alles spielen
  const oneVoice = !song.notes.some(n => n.hand === 'L');
  document.querySelector('.seg.hands').hidden = oneVoice;
  if (oneVoice && !player.hands.includes('R')) document.querySelector('[data-hands=RL]')?.click();
  if (measure) player.seek(measure * song.beatsPerMeasure);
  runStart = Date.now();
  $('songTitle').textContent = song.title;
  $('songSub').textContent = songSubtitle({ ...pkg, composer: song.composer }) || ' ';
  $('levelName').textContent = lv ? `${lv.level} · ${lv.name}${lv.kind === 'original' && !/original/i.test(lv.name) ? ' (Original)' : ''}` : '–';
  $('level').title = lv?.description || '';
  const warn = checkPackage(pkg, tr);
  $('songWarn').hidden = !warn.length; $('songWarn').textContent = warn.join(' ');
  $('play').disabled = player.mode === 'learn';
  $('sheetMsg').textContent = song.xml ? '' : 'Für dieses Lied gibt es kein Notenblatt. Lieder mit Stufen oder MusicXML-Dateien haben eins.';
  sheet.load(song.xml, sheetOpts()).catch(err => { $('sheetMsg').textContent = 'Notenblatt konnte nicht angezeigt werden: ' + err.message; });
  midi.notify(song.title, lv ? `Stufe ${lv.level} ${lv.name}` : 'Bereit');
  sendSong();
  syncChordBox();
  levelShown();
  lastMeasure = -1;
  update();
}

function setLevel(i) {
  const list = lvls();
  if (!pkg || !list.length) return;
  i = Math.max(0, Math.min(list.length - 1, i));
  if (i === levelIdx) return;
  levelIdx = i; $('level').value = i;
  songPrefs.set(pkg.title, { inst, level: list[i].level, scale: 10 });
  showLevel(true);
}
$('level').oninput = e => setLevel(+e.target.value);
$('keySel').onchange = e => {
  keyIdx = +e.target.value;
  const o = keyOpts[keyIdx], g = regOpts[regIdx] || {};
  fillRegisters(g);
  fillRegisterSelect();
  const ng = regOpts[regIdx];
  songPrefs.set(pkg.title, { semis: o.semis, steps: o.steps, r: ng?.r || 0, l: ng?.l || 0 });
  showLevel(true);
};
$('regSel').onchange = e => {
  regIdx = +e.target.value;
  const g = regOpts[regIdx];
  songPrefs.set(pkg.title, { r: g.r, l: g.l });
  showLevel(true);
};

// Ansicht: Notenblatt, Kombiniert (beide Hände in einem System) oder Notenbahn
const isSheet = v => v === 'sheet' || v === 'combined';
const hideEmptyOn = () => cfg.hideEmpty ?? innerWidth < 900; // leeres System ausblenden: Vorgabe nur auf schmalen Bildschirmen
function sheetOpts() { return { layout: cfg.view === 'combined' ? cfg.combo : 'staves', colors: cfg.handColors, hideEmpty: hideEmptyOn() }; }
function setView(v) {
  cfg = settings.set({ view: v });
  document.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x.dataset.view === v));
  $('main').classList.toggle('sheet', isSheet(v));
  $('comboBox').hidden = v !== 'combined';
  $('colorBox').hidden = !isSheet(v);
  $('emptyBox').hidden = v !== 'sheet';
  view.keysOnly = isSheet(v);
  if (player.song) { sheet.load(player.song.xml, sheetOpts()).catch(err => { $('sheetMsg').textContent = 'Notenblatt konnte nicht angezeigt werden: ' + err.message; }); sendSong(); }
  sheet.show(isSheet(v));
  view.resize();
}
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => setView(b.dataset.view));
document.querySelectorAll('[data-combo]').forEach(b => b.onclick = () => {
  cfg = settings.set({ combo: b.dataset.combo });
  document.querySelectorAll('[data-combo]').forEach(x => x.classList.toggle('on', x.dataset.combo === cfg.combo));
  setView(cfg.view);
});
document.querySelectorAll('[data-combo]').forEach(x => x.classList.toggle('on', x.dataset.combo === cfg.combo));
$('handColors').checked = cfg.handColors;
$('handColors').onchange = e => { cfg = settings.set({ handColors: e.target.checked }); sheet.setColors(cfg.handColors); sendSong(); };
$('hideEmpty').checked = hideEmptyOn();
$('hideEmpty').onchange = e => { cfg = settings.set({ hideEmpty: e.target.checked }); setView(cfg.view); };

async function loadDemo() { const res = await fetch('songs/ode-an-die-freude.json'); return toPackage(await res.json()); }
$('demo').onclick = async () => openPackage(await loadDemo());

$('file').onchange = $('file2').onchange = async e => {
  if (e.target.id === 'file2') $('songsDlg').close();
  const f = e.target.files[0]; if (!f) return;
  try {
    const bytes = new Uint8Array(await f.arrayBuffer());
    if (isZip(bytes)) {
      const files = await readZip(bytes);
      if (isBook(files)) { e.target.value = ''; await importBook(files, msg => { $('songSub').textContent = msg; }); return; }
    }
    const p = await readSongFile(f.name, bytes);
    if (p.levels.length) levelSong(p, p.levels[0]); // prüft, ob die Datei lesbar ist
    openPackage(p);
    const r = await library.put(p);
    // Das Lied wurde hier umbenannt oder hat von Hand bearbeitete Angaben: so zeigen, wie es gespeichert ist
    const saved = await library.entry(r.title);
    if (saved && (r.title !== p.title || saved.shared)) openPackage(toPackage(saved.pkg));
    if (p.book && saved && !saved.book) await library.setMeta(r.title, { book: p.book });
    if (r.count > 1) $('songSub').textContent += ` · ${r.isNew ? 'neue ' : ''}Version ${r.version} von ${r.count} (in „Meine Lieder“ wählbar)`;
  } catch (err) { $('songSub').textContent = 'Konnte die Datei nicht lesen oder speichern: ' + err.message; }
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
// Mikrofon/Audio-Interface als Eingabe (Gitarre, akustische Instrumente)
$('micBtn').onclick = async () => {
  const b = $('micBtn');
  try {
    if (mic.running) await mic.stop(); else await mic.start();
  } catch (err) { alert('Mikrofon nicht verfügbar: ' + err.message); }
  b.setAttribute('aria-pressed', String(mic.running));
  b.classList.toggle('on', mic.running);
  b.querySelector('span').textContent = mic.running ? 'Mikrofon an' : 'Mikrofon';
};
// Zurück am Rechner (Fenster wieder sichtbar): Keyboard neu einrichten, falls es inzwischen im Standby war
document.addEventListener('visibilitychange', () => { if (!document.hidden) midi.resync('Fenster wieder sichtbar'); });
window.__midi = midi; window.__player = player; // Fehlersuche in der Konsole: __midi.diag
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
// Pedale: was sie tun, steht in den Einstellungen. Haltepedal = der Spieler reagiert nicht, das Pedal hält nur den Klang.
let learnFoot = false;
const PEDAL_ACTIONS = { back: () => player.back(), mark: () => prevMark(), start: () => toStart(), play: () => togglePlay(), loop: () => toLoopStart() };
midi.addEventListener('pedal', e => {
  const { key, down } = e.detail;
  if (learnFoot && down && key !== '64') {
    learnFoot = false;
    cfg = settings.set({ footCC: key });
    showFootCC();
    return;
  }
  const action = key === '64' ? cfg.pedalSustain : key === cfg.footCC ? cfg.pedalFoot : null;
  if (!action) return;
  if (action === 'sustain') { sound.sustain(down); return; }
  if (down) PEDAL_ACTIONS[action]?.();
});
midi.addEventListener('button', e => {
  const cc = e.detail.cc;
  if (cc === 115) {                     // Play: Spielen bzw. Anhören starten/anhalten, im Lernmodus gibt es nichts abzuspielen
    if (player.mode === 'learn') midi.notify('Lernmodus', 'Loop: Modus wechseln');
    else togglePlay();
  }
  else if (cc === 114) {                // Stop: läuft es, anhalten, sonst zum Anfang
    if (player.running) player.stop(); else toStart();
  }
  else if (cc === 112) player.back();   // Zurück: ein Takt zurück
  else if (cc === 113) player.forward(); // Vor: ein Takt vor
  else if (cc === 102 || cc === 103) {  // Track ◀/▶: Melodie → Beide → Bass
    const order = ['R', 'RL', 'L'];
    const i = Math.max(0, Math.min(2, order.indexOf(player.hands.join('')) + (cc === 103 ? 1 : -1)));
    document.querySelector(`[data-hands="${order[i]}"]`).click();
    midi.notify(['Melodie (rechts)', 'Beide Haende', 'Bass (links)'][i], i === 1 ? '' : 'Rest: Spieler');
  }
  else if (cc === 85) padBankStep(-1); // Pads hoch: Bank davor
  else if (cc === 86) padBankStep(1);  // Pads runter: nächste Bank
  else if (cc === 116) {                // Loop: Modus wechseln (Lernen → Spielen → Anhören)
    const modes = ['learn', 'play', 'listen'], names = { learn: 'Lernen', play: 'Spielen', listen: 'Anhoeren' };
    const next = modes[(modes.indexOf(player.mode) + 1) % modes.length];
    document.querySelector(`[data-mode="${next}"]`).click();
    midi.notify('Modus', names[next]);
  }
});

player.addEventListener('wrong', e => {
  view.flashWrong(e.detail);
  midi.keyLed(e.detail, ledColor('wrong', 1));
  setTimeout(() => { litKeys.delete(e.detail); midi.keyLed(e.detail, 0); update(); }, 350);
});
player.addEventListener('finished', () => {
  midi.notify(player.drill ? 'Runde geschafft' : 'Geschafft!', statsText());
  saveProgress();
  // Sprünge üben läuft in Schleife: nach kurzer Pause wieder von vorn
  if (player.drill) setTimeout(() => { if (player.drill) player.seek(0); }, 800);
});

// ---------- Bedienung ----------
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x === b));
  if (player.drill && b.dataset.mode !== 'learn') setDrill(false);
  player.setMode(b.dataset.mode);
  cfg = settings.set({ mode: b.dataset.mode });
  $('play').disabled = b.dataset.mode === 'learn' || !player.song;
});
// Sprünge üben: nur der letzte Ton vor und der erste nach jedem Lagenwechsel, im Lernmodus, in Schleife
function setDrill(on) {
  if (on && !player.jumps.some(j => player.hands.includes(j.hand))) { midi.notify('Keine Sprunge', 'in dieser Stufe'); on = false; }
  player.setDrill(on);
  $('drillBtn').classList.toggle('on', on);
  $('drillBtn').setAttribute('aria-pressed', String(on));
  if (on) document.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x.dataset.mode === 'learn'));
  $('play').disabled = player.mode === 'learn' || !player.song;
  update();
}
$('drillBtn').onclick = () => setDrill(!player.drill);
document.querySelectorAll('[data-hands]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-hands]').forEach(x => x.classList.toggle('on', x === b));
  player.setHands(b.dataset.hands.split(''));
  cfg = settings.set({ hands: b.dataset.hands });
});
// Übungstempo in Prozent vom Zieltempo; das Zieltempo gilt je Lied (Vorgabe: Tempo aus dem Lied)
function showTempo() {
  const pct = Math.round(player.tempo * 100);
  const now = player.song ? Math.round(player.bpmAt(player.pos)) : null;
  $('tempoVal').textContent = now ? `${pct} % · ${now} BPM` : `${pct} %`;
  if (player.song) {
    $('targetBpm').placeholder = player.song.bpm;
    if (document.activeElement !== $('targetBpm')) $('targetBpm').value = player.target || player.song.bpm;
    $('targetReset').hidden = !player.target;
    const ch = (player.song.tempos || []).length > 1 ? ` Das Lied hat ${player.song.tempos.length - 1} Tempowechsel (${player.song.tempos.map(x => x.bpm).join(' → ')} BPM bei Vorgabe).` : '';
    $('targetBox').title = `Zieltempo dieses Lieds in BPM. Vorgabe aus dem Lied: ${player.song.bpm}.${ch}`;
  }
}
$('tempo').oninput = e => { player.tempo = +e.target.value; cfg = settings.set({ tempo: player.tempo }); showTempo(); };
$('targetBpm').onchange = e => {
  if (!pkg || !player.song) return;
  const v = Math.round(+e.target.value);
  player.target = v >= 20 && v <= 300 && v !== player.song.bpm ? v : null;
  songPrefs.set(pkg.title, { target: player.target });
  e.target.blur(); showTempo();
};
$('targetReset').onclick = () => { if (!pkg) return; player.target = null; songPrefs.set(pkg.title, { target: null }); showTempo(); };
showTempo();
const togglePlay = () => player.toggle();
$('play').onclick = togglePlay;
$('back').onclick = () => player.back();
$('fwd').onclick = () => player.forward();

// ---------- Seitenleiste „Lied anpassen“, Menü, Hilfe ----------
function setPanel(open) {
  $('panel').hidden = !open;
  $('panelBtn').setAttribute('aria-pressed', open);
  cfg = settings.set({ panel: open });
  requestAnimationFrame(() => { view.resize(); if (isSheet(cfg.view)) sheet.render(); });
}
$('panelBtn').onclick = () => setPanel($('panel').hidden);
$('panelClose').onclick = () => setPanel(false);
$('panel').hidden = cfg.panel === false || (cfg.panel == null && innerWidth < 900);
$('panelBtn').setAttribute('aria-pressed', !$('panel').hidden);
function setMenu(open) { $('menu').hidden = !open; $('menuBtn').setAttribute('aria-expanded', open); }
$('menuBtn').onclick = e => { e.stopPropagation(); setMenu($('menu').hidden); };
$('menu').addEventListener('click', e => { if (e.target.closest('button')) setMenu(false); });
$('file').addEventListener('change', () => setMenu(false));
document.addEventListener('click', e => { if (!e.target.closest('.menu')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
$('helpBtn').onclick = $('helpMenu').onclick = () => $('helpDlg').showModal();
function toStart() { player.stop(); player.seek(0); }
$('start').onclick = toStart;
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  if (e.code === 'ArrowLeft') { e.preventDefault(); player.back(); }
  if (e.code === 'ArrowRight') { e.preventDefault(); player.forward(); }
  if (e.code === 'Home') { e.preventDefault(); toStart(); }
  if (e.code === 'KeyM') { e.preventDefault(); toggleMark(); }
  if (e.code === 'ArrowUp') { e.preventDefault(); setLevel(levelIdx + 1); }
  if (e.code === 'ArrowDown') { e.preventDefault(); setLevel(levelIdx - 1); }
});

// ---------- Anzeige, LEDs, Display ----------
const litKeys = new Map();
let lastMeasure = -1;
// Tasten-LEDs: hell zum Anschlagen, gedimmt solange die Note laut Notenwert weiterklingt.
// Kommt dieselbe Taste gleich noch einmal dran, geht die LED kurz aus und dann wieder hell an,
// damit man den neuen Anschlag sieht.
const litNote = new Map(), gapUntil = new Map();
// Aktuelle und nächste Handlage je geübter Hand. Lernen: die nächste erscheint, sobald der letzte Ton der alten dran ist;
// sonst etwa cfg.handAhead Sekunden vorher, mindestens einen Schlag.
function handState() {
  const out = {};
  const song = player.song;
  if (!song?.handPos || !cfg.handPos) return out;
  const ahead = player.mode === 'learn' ? Infinity : Math.max(1, cfg.handAhead * player.bpmAt(player.pos) / 60);
  for (const hand of player.hands) out[hand] = positionsAt(song.handPos[hand] || [], player.pos, ahead);
  return out;
}
const RETRIGGER_MS = 120;
function syncLeds() {
  const kind = n => (n.hand === 'R' ? 'right' : 'left');
  const now = performance.now();
  // Lernen mit Begleitung: bis die Begleitung beim nächsten eigenen Ton ist, leuchtet nur, was gerade noch klingen soll
  const clock = learnClockPos();
  const held = clock == null ? player.held
    : player.song.notes.filter(n => player.hands.includes(n.hand) && n.t <= clock + 1e-6 && n.t + n.dur > clock + 1e-6);
  const expected = clock == null ? player.expected : [];
  const want = new Map();
  // Handlagen in Weiß: zuerst, damit Anschlagen und Halten darüber liegen
  for (const [hand, st] of Object.entries(handState())) {
    if (st.current && cfg.handPosNow) for (const p of st.current.keys) want.set(p, HAND_LED.now);
    if (st.next) for (const p of st.next.keys) want.set(p, HAND_LED.next);
  }
  for (const n of held) want.set(n.pitch, ledColor(kind(n), cfg.ledHold));
  for (const n of expected) {
    want.set(n.pitch, ledColor(kind(n), cfg.ledStrike));
    const before = litNote.get(n.pitch);
    if (before !== n && litKeys.has(n.pitch) && before) {
      gapUntil.set(n.pitch, now + RETRIGGER_MS);
      setTimeout(update, RETRIGGER_MS + 10);
    }
    litNote.set(n.pitch, n);
  }
  for (const [p, until] of gapUntil) if (until > now) want.delete(p); else gapUntil.delete(p);
  // Verpasster Ton im Akkord: blinkt (Wert mit 'f' davor = blinken)
  for (const n of clock == null ? player.missing : []) if (want.has(n.pitch) && want.get(n.pitch)) want.set(n.pitch, 'f' + want.get(n.pitch));
  for (const [p, c] of want) if (!c) want.delete(p);
  const isFlash = c => typeof c === 'string';
  const off = p => { if (isFlash(litKeys.get(p))) midi.keyLed(p, 0, true); midi.keyLed(p, 0); };
  for (const [p] of litKeys) if (!want.has(p)) { off(p); litKeys.delete(p); if (!gapUntil.has(p)) litNote.delete(p); }
  for (const [p, c] of want) {
    if (litKeys.get(p) === c) continue;
    if (isFlash(litKeys.get(p)) && !isFlash(c)) midi.keyLed(p, 0, true); // Blinken beenden
    if (isFlash(c)) midi.keyLed(p, +c.slice(1), true); else midi.keyLed(p, c);
    litKeys.set(p, c);
  }
}
const statsText = () => player.mode === 'listen' ? 'Vorspielen' : (player.drill ? 'Sprünge üben: ' : '') + `${player.stats.hits} richtig, ${player.stats.wrong} daneben` + (player.mode === 'play' ? `, ${player.stats.misses} verpasst` : '')
  + (player.stats.jumps ? `, Sprünge ${player.stats.jumpsClean}/${player.stats.jumps} sauber` : '');

// Titel auf zwei Zeilen à 9 Zeichen, möglichst an Wortgrenzen
function wrap9(t) {
  const lines = ['', ''];
  let i = 0;
  for (const w of t.split(/\s+/)) {
    const next = lines[i] ? lines[i] + ' ' + w : w;
    if (next.length <= 9) lines[i] = next;
    else if (i === 0 && lines[0]) { i = 1; lines[1] = w.slice(0, 9); }
    else { lines[i] = next.slice(0, 9); if (i === 0) { i = 1; lines[1] = next.slice(9, 18); } }
  }
  return lines;
}

function update() {
  if (!player.song) return;
  showTempo();
  syncMarkBtn();
  syncPads();
  syncLeds();
  const m = measureOf(player.song, player.pos) + 1;
  $('pos').textContent = `Takt ${m}`;
  $('stats').textContent = statsText();
  $('playIcon').setAttribute('d', player.running ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5l12 7-12 7z');
  $('play').setAttribute('aria-label', player.running ? 'Stopp' : 'Start');
  syncHandScreens();
  // Mitteldisplay: Lied, Takt und Stufe bleiben stehen (die kurze Einblendung von notify verschwand nach der ersten Note)
  const total = player.song.measures || measureOf(player.song, player.length - 1e-6) + 1;
  const [t1, t2] = wrap9(player.song.title || '');
  // Eine Zeile hat nur 9 Zeichen: „Takt 19/92“ wäre zu lang, dann ohne „Takt“
  const bar = `Takt ${m}/${total}`.length <= 9 ? `Takt ${m}/${total}` : `${m}/${total}`;
  midi.centerScreen([t1, t2, bar, player.song.level ? `Stufe ${player.song.level}` : ''], [24, 96, 99]);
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
  const hs = handState();
  for (const [hand, col, title, color] of [['L', 0, 'Links', COLORS.left], ['R', 7, 'Rechts', COLORS.right]]) {
    if (!player.hands.includes(hand)) { midi.screenColumn(col, [title, 'pausiert', '', '', '', ''], 0, false); continue; }
    const info = handInfo(hand);
    const fingers = info.notes.map(n => n.finger || '?').join('+');
    const names = info.notes.map(n => noteName(n.pitch));
    // Steht ein Lagenwechsel an, zeigen die unteren Zeilen, wohin der Daumen kommt
    const next = hs[hand]?.next;
    const bottom = next ? ['Neue Lage', 'Daumen ' + noteName(next.keys[0])] : [names.slice(0, 2).join(' '), names.slice(2, 4).join(' ')];
    midi.screenColumn(col, [title, info.label, 'Finger', fingers, ...bottom], color, info.active);
  }
}

addEventListener('pagehide', () => { midi.clearKeyLeds(); midi.setLightGuide(false); for (let i = 0; i < 16; i++) midi.rgbLed(PAD_LED + i, [0, 0, 0]); });

(function loop() {
  if (document.body.classList.contains('guitar')) fretboard.draw(player, player.song, mic.heard);
  else view.draw(player);
  if (player.song) sheet.update(player.pos, player.expected, player.held);
  sendPos();
  if (learnClock) syncLeds(); // LEDs folgen der Begleitung (siehe learnClock)
  requestAnimationFrame(loop);
})();

// ---------- Anzeige auf iPad/iPhone ----------
function songMsg() {
  const song = player.song;
  if (!song) return null;
  return { t: 'song', xml: song.xml || null, ...sheetOpts(), title: song.title, sub: [$('levelName').textContent && `Stufe ${$('levelName').textContent}`, $('keySel').selectedOptions[0]?.textContent.split(' (')[0]].filter(Boolean).join(' · ') };
}
function sendSong(only) { if (link.count) { const m = songMsg(); if (m) link.send(m, only); lastPosSig = null; } }
function sendPos() {
  if (!link.count || !player.song) return;
  const slim = ns => ns.map(n => ({ t: n.t, pitch: n.pitch, hand: n.hand }));
  const sig = player.pos.toFixed(2) + '|' + player.expected.map(n => n.t + ':' + n.pitch).join(',') + '|' + player.held.map(n => n.t + ':' + n.pitch).join(',');
  const now = performance.now();
  if (sig === lastPosSig || now - lastPosAt < 60) return;
  lastPosSig = sig; lastPosAt = now;
  link.send({ t: 'pos', pos: player.pos, expected: slim(player.expected), held: slim(player.held), info: $('pos').textContent });
}
link.addEventListener('join', e => { sendSong(e.detail); });
link.addEventListener('msg', e => { const d = e.detail; if (d?.t === 'seek' && player.song && typeof d.pos === 'number') player.seek(d.pos); });
link.addEventListener('state', () => {
  const n = link.count;
  $('linkState').textContent = link.state === 'bereit' ? (n ? `${n} Gerät${n > 1 ? 'e' : ''} verbunden` : 'Warte auf iPad oder iPhone …') : link.state;
  $('linkBtn').textContent = n ? `iPad verbunden (${n})` : 'iPad koppeln';
  $('linkBtn').classList.toggle('on', n > 0);
});
function drawQr() {
  $('linkUrl').textContent = link.url;
  if (!window.qrcode) { $('qr').textContent = 'QR-Bibliothek fehlt'; return; }
  const q = window.qrcode(0, 'M'); q.addData(link.url); q.make();
  $('qr').innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
}
$('linkBtn').onclick = () => { link.start(); settings.set({ remote: true }); drawQr(); $('linkDlg').showModal(); };
$('linkStop').onclick = () => { link.stop(); settings.set({ remote: false }); };
$('linkRenew').onclick = () => { link.renew(); drawQr(); };
// War die Kopplung an, nach dem Neuladen wieder einschalten (das iPad verbindet sich dann von selbst neu)
if (settings.get().remote) addEventListener('load', () => link.start());

// ---------- Erfolge ----------
// Ein Durchgang wird gespeichert, wenn das Lied zu Ende ist, und als Teil (part), wenn man mittendrin aufhört:
// zum Anfang springt, Modus, Hände, Stufe oder Lied wechselt, eine Schleife setzt oder löst oder die Seite verlässt,
// sofern mindestens MIN_STROKES Anschläge gezählt wurden. Die Zählung je Takt (player.bars) geht mit.
const MIN_STROKES = 8, IDLE_MS = 30000;
let runStart = Date.now();
let runKey = '';                     // Tonart und Lage, in der der Durchgang gespielt wird
let activeMs = 0, lastAct = 0, lastStrokes = 0; // Übungszeit: nur die Zeit zwischen Anschlägen, Pausen bis 30 s
const strokeCount = () => player.stats.hits + player.stats.wrong + player.stats.misses;
function resetRun() {
  player.resetStats();
  runStart = Date.now(); activeMs = 0; lastAct = 0; lastStrokes = 0;
}
function saveProgress(part = false) {
  if (!player.song) return;
  if (!player.stats.hits && !player.stats.wrong) { resetRun(); return; } // nur zugeschaut, keine Taste gedrückt
  // Mitten im Lied eingestiegen und bis zum Ende gespielt zählt auch nur als Teil
  const whole = player.mode === 'learn' ? player.steps.length : player.song.notes.filter(n => player.hands.includes(n.hand)).length;
  if (player.loop || player.stats.hits + player.stats.misses < 0.8 * whole) part = true;
  progress.add(player.song.title, {
    date: new Date().toISOString(), mode: player.mode, hands: player.hands.join(''),
    level: player.song.level, instrument: player.song.instrument || "klavier", scale: 10, key: runKey,
    drill: player.drill || undefined, tempo: player.tempo, seconds: Math.max(1, Math.round(activeMs / 1000)), ...player.stats,
    bars: Object.keys(player.bars).length ? player.bars : undefined,
    part: part ? 1 : undefined, loop: player.loop ? [player.loop.a, player.loop.b] : undefined,
  });
  resetRun();
  showSpots();
}
// Angefangenen Durchgang sichern. discard: was zu kurz zum Speichern ist, verwerfen (Lied oder Stufe wechselt)
function endRun(discard = false) {
  if (player.song && player.mode !== 'listen' && strokeCount() >= MIN_STROKES) saveProgress(true);
  else if (discard) resetRun();
}
player.addEventListener('change', () => {
  const n = strokeCount();
  if (n === lastStrokes) return;
  const now = Date.now();
  if (lastAct) activeMs += Math.min(now - lastAct, IDLE_MS);
  lastAct = now; lastStrokes = n;
});
// Zum Anfang gesprungen: ein neuer Durchgang beginnt
player.addEventListener('seeked', e => { if (e.detail.from === 0 && !player.loop && !player.drill) endRun(); });
// Modus oder Hände wechseln: vorher sichern (in der Capture-Phase, also bevor der Knopf umschaltet)
document.addEventListener('click', e => { if (e.target.closest?.('[data-mode],[data-hands]')) endRun(); }, true);
addEventListener('pagehide', () => endRun());
function levelShown() {
  runKey = [keyOpts[keyIdx]?.label, regIdx ? regOpts[regIdx]?.label : ''].filter(Boolean).join(', ');
  syncLoop(true);
  showSpots();
}

// ---------- A–B-Schleife: Taktbereich wiederholen (Lernen, Spielen, Anhören) ----------
// Knopf oder Taste L: 1. Mal = Anfang (aktueller Takt), 2. Mal = Ende (aktueller Takt), 3. Mal = aus
let loopA = null; // Anfang ist gewählt, das Ende noch nicht
const barsLabel = (a, b) => (a === b ? `T. ${a + 1}` : `T. ${a + 1}–${b + 1}`);
function setLoop(a, b = a) {
  loopA = null;
  if (!player.song) return false;
  endRun();
  let ok = true;
  if (a == null) player.setLoop(null);
  else {
    if (player.drill) setDrill(false);
    ok = player.setLoop(a, b);
    if (ok) midi.notify('Schleife', `Takt ${player.loop.a + 1}-${player.loop.b + 1}`);
    else midi.notify('Keine Toene', 'in diesen Takten');
  }
  syncLoop(true);
  return ok;
}
function clearLoop() { loopA = null; if (player.loop) player.setLoop(null); syncLoop(true); }
function loopClick() {
  if (!player.song) return;
  if (player.loop) { setLoop(null); midi.notify('Schleife', 'aus'); }
  else if (loopA == null) { loopA = curMeasure(); midi.notify('Schleife ab', `Takt ${loopA + 1}`); syncLoop(true); }
  else setLoop(loopA, curMeasure());
}
function toLoopStart() { if (player.loop) player.toLoopStart(); else toStart(); }
let loopSig = null;
function syncLoop(force = false) {
  const l = player.loop;
  const sig = l ? `${l.a}-${l.b}` : loopA != null ? `a${loopA}` : '';
  if (!force && sig === loopSig) return;
  loopSig = sig;
  const b = $('loopBtn');
  b.textContent = l ? `Schleife ${barsLabel(l.a, l.b)}` : loopA != null ? `Schleife T. ${loopA + 1}–?` : 'Schleife';
  b.classList.toggle('on', !!l); b.classList.toggle('pending', !l && loopA != null);
  b.setAttribute('aria-pressed', String(!!l));
  const bpmM = player.song?.beatsPerMeasure || 4;
  sheet.setLoop(l ? player.loopRange : loopA != null ? [loopA * bpmM, (loopA + 1) * bpmM] : null);
}
player.addEventListener('change', () => syncLoop());
player.addEventListener('looped', () => midi.notify('Schleife', statsText()));
$('loopBtn').onclick = loopClick;
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA' || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code === 'KeyL' && !document.querySelector('dialog[open]')) { e.preventDefault(); loopClick(); }
});

// ---------- Problemstellen: Takte mit den meisten Fehlern (practice.js), üben = Schleife im Lernmodus ----------
// Lied (und Stufe) öffnen und, wenn a angegeben ist, die Takte a–b im Lernmodus als Schleife setzen
async function practiceAt(title, { instrument, level, a, b } = {}) {
  const want = level != null ? { inst: instrument || 'klavier', level, scale: 10 } : {};
  if (pkg?.title !== title || (want.inst && want.inst !== inst)) {
    const saved = await library.get(title);
    if (!saved) return false;
    if (want.inst) songPrefs.set(title, want);
    openPackage(toPackage(saved), want);
    library.touch(title);
  } else if (level != null) {
    const i = lvls().findIndex(l => l.level === level);
    if (i >= 0) setLevel(i);
  }
  if (a != null) {
    if (player.mode !== 'learn') document.querySelector('[data-mode=learn]').click();
    setLoop(a, b ?? a);
  }
  return true;
}
// Kompakt in der Seitenleiste: die Problemstellen der aktuellen Stufe
function showSpots() {
  const song = player.song;
  const spots = song && pkg ? problemSpots(progress.all()[song.title], { level: song.level, instrument: song.instrument || 'klavier', max: 4 }) : [];
  $('spotsBox').hidden = !spots.length;
  $('spotList').innerHTML = spots.map(s => `<button data-a="${s.a}" data-b="${s.b}" title="Trefferquote ${s.acc} % in den letzten ${s.runs} Durchgängen. Als Schleife im Lernmodus üben.">${barsLabel(s.a, s.b)} · ${s.acc} % · üben</button>`).join('');
}
$('spotList').onclick = e => {
  const b = e.target.closest('[data-a]');
  if (b && pkg) practiceAt(pkg.title, { a: +b.dataset.a, b: +b.dataset.b });
};

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HANDS = { R: 'Melodie', L: 'Bass', RL: 'beide Hände' };
const fmtDur = s => (s < 60 ? `${s} s` : s < 3600 ? `${Math.round(s / 60)} min` : `${Math.floor(s / 3600)} h ${Math.round((s % 3600) / 60)} min`);
const fmtDay = day => `${+day.slice(8)}.${+day.slice(5, 7)}.`;
// Kleine Verlaufsgrafik: Trefferquote je Übungstag als Linie, gestrichelt die 90 %
function trendSvg(days) {
  const W = Math.max(40, Math.min(150, (days.length - 1) * 22 + 16)), H = 40, pad = 6;
  const lo = Math.min(60, ...days.map(d => d.acc));
  const x = i => (days.length === 1 ? W / 2 : pad + i * (W - 2 * pad) / (days.length - 1));
  const y = v => pad + (100 - v) * (H - 2 * pad) / (100 - lo);
  const pts = days.map((d, i) => `${x(i).toFixed(1)},${y(d.acc).toFixed(1)}`);
  return `<svg width="${W + 26}" height="${H}" viewBox="0 0 ${W + 26} ${H}" role="img" aria-label="Trefferquote je Übungstag: ${days.map(d => `${fmtDay(d.day)} ${d.acc} %`).join(', ')}">`
    + `<line class="tgoal" x1="0" x2="${W}" y1="${y(90)}" y2="${y(90)}"/><text class="tgl" x="${W + 4}" y="${y(90) + 3.5}">90 %</text>`
    + (days.length > 1 ? `<polyline class="tline" points="${pts.join(' ')}"/>` : '')
    + days.map((d, i) => `<circle class="tdot" cx="${x(i).toFixed(1)}" cy="${y(d.acc).toFixed(1)}" r="4"><title>${fmtDay(d.day)}: ${d.acc} % · ${d.runs} ${d.runs === 1 ? 'Durchgang' : 'Durchgänge'} · ${fmtDur(d.seconds)}</title></circle>`).join('')
    + '</svg>';
}
let todayItems = [], spotItems = []; // was hinter den Knöpfen im Erfolge-Dialog steckt
async function renderProgress() {
  const all = progress.all();
  const entries = await library.all();
  const lib = Object.fromEntries(entries.map(e => [e.title, true]));
  if (pkg) lib[pkg.title] = true; // das geöffnete Lied lässt sich auch ohne Ablage üben
  // Übungszeit
  const time = practiceTime(all);
  $('practiceTime').innerHTML = time.week ? `Geübt: heute <b>${time.today ? fmtDur(time.today) : 'noch nicht'}</b> · diese Woche <b>${fmtDur(time.week)}</b>` : '';
  // Heute üben: Vorschläge aus allen Liedern mit Durchgängen
  const levels = {};
  for (const p of [...entries.filter(e => all[e.title]).map(e => toPackage(e.pkg)), ...(pkg && all[pkg.title] ? [pkg] : [])]) {
    levels[p.title] = Object.fromEntries(packageInstruments(p).map(k => [k, instrumentLevels(p, k).map(l => l.level)]));
  }
  todayItems = suggestions(all, { levels });
  const name = t => `„${esc(t)}“`;
  $('todayBox').hidden = !todayItems.length;
  $('todayList').innerHTML = todayItems.map((s, i) => {
    const [text, btn] = s.kind === 'spot' ? [`Problemstelle ${barsLabel(s.a, s.b)} in ${name(s.title)} (${s.acc} %)`, 'Üben']
      : s.kind === 'next' ? [`${name(s.title)}: ${s.acc} % auf Stufe ${s.from} → Stufe ${s.level} probieren`, `Stufe ${s.level}`]
      : [`${name(s.title)} seit ${s.days} Tagen nicht geübt`, 'Öffnen'];
    return `<li><span>${text}</span><button data-today="${i}">${btn}</button></li>`;
  }).join('');
  // Je Lied: Zahlen, Verlauf und Problemstellen der zuletzt geübten Stufe; zuletzt Geübtes zuerst
  spotItems = [];
  const lastDate = t => all[t]?.[all[t].length - 1]?.date || '';
  const titles = [...new Set([...Object.keys(all), ...Object.keys(lib)])].sort((a, b) => lastDate(b).localeCompare(lastDate(a)));
  $('progressList').innerHTML = titles.length ? titles.map(t => {
    const runs = all[t] || [];
    const best = runs.reduce((m, r) => (r.part ? m : Math.max(m, accuracy(r))), 0);
    const last = runs[runs.length - 1];
    const lastTxt = last ? `${new Date(last.date).toLocaleDateString('de-DE')} · ${last.level ? 'Stufe ' + last.level + ' · ' : ''}${last.mode === 'play' ? 'Spielen' : 'Lernen'} · ${HANDS[last.hands] || last.hands} · ${Math.round(last.tempo * 100)} % · ${accuracy(last)} %${last.part ? ' (Teil)' : ''}` : 'noch nicht gespielt';
    const levelsDone = [...new Set(runs.filter(r => !r.part).map(r => r.level).filter(Boolean))].sort((a, b) => a - b);
    const perLevel = levelsDone.map(l => `Stufe ${l}: ${runs.filter(r => r.level === l && !r.part).reduce((m, r) => Math.max(m, accuracy(r)), 0)} %`).join(' · ');
    const secs = runs.reduce((s, r) => s + (r.seconds || 0), 0);
    // Verlauf und Problemstellen gelten für die zuletzt geübte Stufe
    const f = last && last.scale === 10 ? { level: last.level, instrument: last.instrument || 'klavier' } : {};
    const days = dailyAccuracy(runs, f);
    const trend = days.length ? `<div class="trend">${trendSvg(days)}<span class="mute">Trefferquote je Übungstag${f.level ? ', Stufe ' + f.level : ''}: zuletzt <b>${days[days.length - 1].acc} %</b></span></div>` : '';
    const spots = lib[t] && f.level ? problemSpots(runs, { ...f, max: 4 }) : [];
    const spotHtml = spots.length ? `<div class="spots"><span class="mute">Problemstellen:</span>${spots.map(s => {
      spotItems.push({ title: t, ...f, a: s.a, b: s.b });
      return `<button data-spot="${spotItems.length - 1}" title="Als Schleife im Lernmodus üben">${barsLabel(s.a, s.b)} · ${s.acc} % · üben</button>`;
    }).join('')}</div>` : '';
    return `<li><div><b>${esc(t)}</b><span class="mute">${runCount(runs)} Durchgänge${secs ? ' · ' + fmtDur(secs) + ' geübt' : ''}${best ? ` · beste Trefferquote ${best} %` : ''}${perLevel ? '<br>' + esc(perLevel) : ''}<br>Zuletzt: ${esc(lastTxt)}</span>${trend}${spotHtml}</div>${lib[t] ? `<button data-open="${esc(t)}">Öffnen</button>` : ''}</li>`;
  }).join('') : '<li class="mute">Noch keine Erfolge. Spiel ein Lied bis zum Ende.</li>';
}
async function openSaved(title) {
  const saved = await library.get(title);
  if (!saved) return false;
  openPackage(toPackage(saved));
  library.touch(title);
  return true;
}
$('progressList').onclick = async e => {
  const sp = spotItems[e.target.closest('[data-spot]')?.dataset.spot];
  if (sp) { if (await practiceAt(sp.title, sp)) $('progressDlg').close(); return; }
  const t = e.target.closest('[data-open]')?.dataset.open;
  if (t && (t === pkg?.title || await openSaved(t))) $('progressDlg').close();
};
$('todayList').onclick = async e => {
  const s = todayItems[e.target.closest('[data-today]')?.dataset.today];
  if (s && await practiceAt(s.title, s)) $('progressDlg').close();
};
$('progressBtn').onclick = async () => { endRun(); await renderProgress(); $('progressDlg').showModal(); };

// ---------- Meine Lieder ----------
// Kennzahlen eines Lieds (aus dem Original bzw. der höchsten Stufe), zwischengespeichert pro Paket
const statsCache = new WeakMap();
function songStats(p) {
  if (statsCache.has(p)) return statsCache.get(p);
  let st = null;
  try {
    const first = p.levels?.length ? packageInstruments(p)[0] : null;
    const top = first ? levelSong(p, originalLevel(p, first)) : levelSong(p);
    const easy = first ? levelSong(p, instrumentLevels(p, first)[0]) : null;
    const beats = songLength(top);
    st = {
      measures: top.measures || Math.ceil(beats / top.beatsPerMeasure),
      minutes: beats / (top.bpm || 90),
      notes: top.notes.length, easyNotes: easy ? easy.notes.length : null,
      right: top.notes.filter(n => n.hand === 'R').length, left: top.notes.filter(n => n.hand === 'L').length,
      bpm: top.bpm,
    };
  } catch { st = null; }
  statsCache.set(p, st);
  return st;
}
const fmtMin = m => { const s = Math.round(m * 60); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min`; };

// ---------- Bibliothek: Bücher links, Lieder in der Mitte, Infos rechts ----------
// lib: Zustand der Ansicht (Auswahl, Suche, Filter), die Auswahl bleibt in den Einstellungen
const LIB_SPECIAL = { all: 'Alle Lieder', recent: 'Zuletzt geübt', fav: 'Favoriten', none: 'Ohne Buch' };
let shelf = [], libData = null;
const lib = { book: cfg.libBook || 'all', song: null, q: '', inst: cfg.libInst || '', max: 10, bookSort: cfg.libBookSort || 'name', songSort: cfg.libSongSort || 'book', pick: null };
const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
const bookOptions = cur => `<option value="">Kein Buch</option>` + shelf.map(b => `<option value="${esc(b.name)}"${b.name === cur ? ' selected' : ''}>${esc(b.name)}</option>`).join('') + `<option value="__new__">+ Neues Buch …</option>`;
// Farbe für erzeugte Cover aus dem Namen
const hue = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
const genCover = (name, cls = '') => `<span class="gcover ${cls}" style="--h:${hue(name)}" aria-hidden="true"><b>${esc(String(name).split(/[\s–-]+/).filter(w => w.length > 2).slice(0, 2).join('\n'))}</b></span>`;
const coverHtml = (b, cls = '') => (b?.cover ? `<img class="gcover ${cls}" src="${b.cover}" alt="">` : genCover(b?.name || '♪', cls));

// Alles laden und je Lied die Kennzahlen für Filter, Suche und Anzeige vorbereiten
const MAJOR = { '-6': 'Ges', '-5': 'Des', '-4': 'As', '-3': 'Es', '-2': 'B', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'H', 6: 'Fis' };
const MINOR = { '-6': 'es', '-5': 'b', '-4': 'f', '-3': 'c', '-2': 'g', '-1': 'd', 0: 'a', 1: 'e', 2: 'h', 3: 'fis', 4: 'cis', 5: 'gis', 6: 'dis' };
// Tonart des Originals (erste <key> der Noten), z. B. „G-Dur“
function keyName(p) {
  const xml = (p.levels.find(l => l.kind === 'original') || p.levels[p.levels.length - 1])?.musicxml || '';
  const f = xml.match(/<fifths>\s*(-?\d+)\s*<\/fifths>/)?.[1];
  if (f == null) return '';
  return /<mode>\s*minor/.test(xml.slice(0, 4000)) ? `${MINOR[f]}-Moll` : `${MAJOR[f]}-Dur`;
}

async function loadLibrary() {
  const list = await library.all();
  shelf = await bookShelf.all();
  const runsAll = progress.all();
  const songs = list.map(e => {
    const p = toPackage(e.pkg);
    const runs = runsAll[e.title] || [];
    const lv = {};
    for (const l of p.levels) (lv[instrumentOf(l)] ||= []).push(l);
    const orig = Object.fromEntries(Object.keys(lv).map(k => [k, originalLevel(p, k)?.level]));
    const doneRuns = runs.filter(r => accuracy(r) >= 90 && r.scale === 10 && !r.part);
    const done = new Set(doneRuns.map(r => (r.instrument || 'klavier') + ':' + r.level));
    const best = runs.reduce((m, r) => (r.part ? m : Math.max(m, accuracy(r))), 0);
    const last = runs.length ? runs[runs.length - 1].date : null;
    const hay = norm([e.title, p.titleOriginal, p.titleTranslation, p.composer, p.lyricist, p.origin, p.info, ...(p.lyrics || []), e.book, ...(p.tags || [])].join(' '));
    // Fassungen (Versionen) mit eigenen Stufen und Tonart, damit die Liste alle zeigt
    const vers = (e.versions || []).length > 1 ? e.versions.map(v => {
      const vp = toPackage(v.pkg), vlv = {};
      for (const l of vp.levels) (vlv[instrumentOf(l)] ||= []).push(l);
      const vorig = Object.fromEntries(Object.keys(vlv).map(k => [k, originalLevel(vp, k)?.level]));
      return { id: v.id, note: v.note || `Version ${v.id}`, on: v.id === e.active, lv: vlv, orig: vorig, done, key: keyName(vp) };
    }) : null;
    return { e, p, runs, lv, orig, done, best, last, hay, vers, cx: Math.min(...Object.values(orig).filter(Boolean), 10) };
  });
  const books = shelf.map(b => {
    const s = songs.filter(x => x.e.book === b.name);
    const ranges = {};
    for (const x of s) for (const [k, ls] of Object.entries(x.lv)) {
      const r = ranges[k] ||= [10, 1, []];
      r[0] = Math.min(r[0], ...ls.map(l => l.level)); r[1] = Math.max(r[1], ...ls.map(l => l.level));
      if (x.orig[k]) r[2].push(x.orig[k]);
    }
    const origs = s.map(x => x.cx).sort((a, c) => a - c);
    const last = s.map(x => x.last).filter(Boolean).sort().pop() || '';
    return { ...b, songs: s, ranges, cx: origs.length ? origs[Math.floor(origs.length / 2)] : 0, last,
      progress: s.length ? s.filter(x => x.best >= 90).length / s.length : 0 };
  });
  libData = { songs, books };
}

const instChips = ranges => Object.keys(INSTRUMENTS).filter(k => ranges[k]).map(k =>
  `<span class="ichip i-${k}">${INSTRUMENTS[k]} ${ranges[k][0] === ranges[k][1] ? ranges[k][0] : ranges[k][0] + '–' + ranges[k][1]}</span>`).join('');

function libFilter(x) {
  if (lib.inst && !x.lv[lib.inst]) return false;
  if (lib.max < 10 && !(lib.inst ? (x.lv[lib.inst] || []) : x.p.levels).some(l => l.level <= lib.max)) return false;
  if (lib.q) { const words = norm(lib.q).split(/\s+/).filter(Boolean); if (!words.every(w => x.hay.includes(w))) return false; }
  return true;
}
function libSongs() {
  const all = libData.songs.filter(libFilter);
  const searching = !!lib.q.trim();
  let list = searching || lib.book === 'all' ? all
    : lib.book === 'recent' ? all.filter(x => x.last)
    : lib.book === 'fav' ? all.filter(x => x.e.fav)
    : lib.book === 'none' ? all.filter(x => !x.e.book || !shelf.some(b => b.name === x.e.book))
    : all.filter(x => x.e.book === lib.book);
  const bookOrder = x => x.e.bookOrder ?? x.p.page ?? 1e9;
  const by = {
    book: (a, b) => (searching || lib.book in LIB_SPECIAL ? (a.e.book || '\uffff').localeCompare(b.e.book || '\uffff', 'de') : 0) || bookOrder(a) - bookOrder(b) || a.e.title.localeCompare(b.e.title, 'de'),
    title: (a, b) => a.e.title.localeCompare(b.e.title, 'de'),
    cx: (a, b) => a.cx - b.cx || a.e.title.localeCompare(b.e.title, 'de'),
    recent: (a, b) => (b.last || '').localeCompare(a.last || ''),
    best: (a, b) => b.best - a.best,
  };
  return [...list].sort(lib.book === 'recent' && lib.songSort === 'book' ? by.recent : by[lib.songSort] || by.book);
}

// Suchtreffer markieren (ohne Rücksicht auf Akzente: Position im normalisierten Text, gleiche Länge vorausgesetzt)
function mark(text) {
  const t = String(text || '');
  const words = norm(lib.q).split(/\s+/).filter(Boolean);
  if (!words.length) return esc(t);
  const hits = [];
  // Zeichenweise normalisieren, damit Positionen passen (ß bleibt ß)
  const n = t.split('').map(c => { const m = norm(c); return m.length === 1 ? m : c; }).join('');
  for (const w of words) for (let i = n.indexOf(w); i >= 0; i = n.indexOf(w, i + 1)) hits.push([i, i + w.length]);
  if (!hits.length) return esc(t);
  hits.sort((a, b) => a[0] - b[0]);
  let out = '', pos = 0;
  for (const [a, b] of hits) { if (a < pos) continue; out += esc(t.slice(pos, a)) + '<mark>' + esc(t.slice(a, b)) + '</mark>'; pos = b; }
  return out + esc(t.slice(pos));
}

function renderBooks() {
  const sorted = [...libData.books].filter(b => !lib.inst || b.ranges[lib.inst]).sort({
    name: (a, b) => a.name.localeCompare(b.name, 'de'),
    cx: (a, b) => a.cx - b.cx || a.name.localeCompare(b.name, 'de'),
    recent: (a, b) => b.last.localeCompare(a.last) || a.name.localeCompare(b.name, 'de'),
    progress: (a, b) => b.progress - a.progress,
  }[lib.bookSort]);
  const count = k => libData.songs.filter(libFilter).filter(x => k === 'all' || (k === 'recent' ? x.last : k === 'fav' ? x.e.fav : !x.e.book || !shelf.some(b => b.name === x.e.book))).length;
  const sel = lib.q.trim() ? '' : lib.book;
  $('bookList').innerHTML = Object.entries(LIB_SPECIAL).map(([k, label]) =>
    `<li><button class="shelf${sel === k ? ' on' : ''}" data-shelf="${k}"><span>${label}</span><span class="mute">${count(k)}</span></button></li>`).join('')
    + '<li class="sep" aria-hidden="true"></li>'
    + sorted.map(b => `<li><button class="bk${sel === b.name ? ' on' : ''}" data-shelf="${esc(b.name)}">${coverHtml(b)}
      <span class="bkt"><b>${esc(b.name)}</b><span class="mute">${b.songs.length} ${b.songs.length === 1 ? 'Lied' : 'Lieder'}${b.meta?.year ? ' · ' + esc(b.meta.year) : ''}</span>
      <span class="chips">${instChips(b.ranges)}</span>
      <span class="prog" title="${Math.round(b.progress * 100)} % der Lieder mit mindestens 90 % gespielt"><i style="width:${Math.round(b.progress * 100)}%"></i></span></span></button></li>`).join('')
    || '';
}

// Punktreihe 1–10 je Instrument: vorhandene Stufen gefüllt, Original mit Ring, geschafft (90 %) hell
function dots(x) {
  return Object.keys(INSTRUMENTS).filter(k => x.lv[k]).map(k => {
    const have = new Set(x.lv[k].map(l => l.level));
    return `<span class="lane i-${k}" title="${INSTRUMENTS[k]}: Stufen ${[...have].join(', ')}${x.orig[k] ? ', Original ' + x.orig[k] : ''}"><b>${INSTRUMENTS[k][0]}</b>`
      + Array.from({ length: 10 }, (_, i) => `<i class="${have.has(i + 1) ? 'has' : ''}${x.orig[k] === i + 1 ? ' org' : ''}${x.done.has(k + ':' + (i + 1)) ? ' done' : ''}"></i>`).join('') + '</span>';
  }).join('');
}

function renderSongList() {
  const list = libSongs();
  const searching = !!lib.q.trim();
  $('libTitle').textContent = searching ? `Suche „${lib.q.trim()}“` : LIB_SPECIAL[lib.book] || lib.book;
  $('libCount').textContent = `${list.length} ${list.length === 1 ? 'Lied' : 'Lieder'}${searching ? ' in allen Büchern' : ''}`;
  let prev = null;
  $('songList').innerHTML = list.map(x => {
    const head = (searching || lib.book in LIB_SPECIAL) && lib.songSort === 'book' && x.e.book !== prev ? `<li class="grp">${esc(x.e.book || 'Ohne Buch')}</li>` : '';
    prev = x.e.book;
    const no = x.e.book ? x.p.page ? 'S. ' + x.p.page : x.e.bookOrder ?? '' : '';
    const sub = songSubtitle(x.p);
    return head + `<li><button class="song${lib.song === x.e.title ? ' on' : ''}" data-song="${esc(x.e.title)}">
      <span class="no">${esc(no)}</span>
      <span class="st"><b>${mark(x.e.title)}${x.e.fav ? ' <span class="fav" title="Favorit">★</span>' : ''}${pkg?.title === x.e.title ? ' <span class="pill small">offen</span>' : ''}</b><span class="mute">${mark(sub)}</span></span>
      <span class="dots">${x.vers ? '' : dots(x)}</span>
      <span class="best mute">${x.best ? `beste ${x.best} %` : 'neu'}</span>${x.vers ? `<span class="fass">${x.vers.map(v =>
        `<span class="fv${v.on ? ' on' : ''}" data-fass="${v.id}" title="${v.on ? 'Aktive Fassung' : 'Diese Fassung wählen'}"><span class="fn">${esc(v.note)}${v.key ? ` <span class="mute">· ${esc(v.key)}</span>` : ''}</span><span class="dots">${dots(v)}</span></span>`).join('')}</span>` : ''}</button></li>`;
  }).join('') || `<li class="mute empty">${libData.songs.length ? 'Kein Lied passt zur Suche und den Filtern.' : 'Noch keine Lieder. Lade eins mit „Lied öffnen“ oder lies ein Buch ein.'}</li>`;
}

function renderInfo() {
  const x = libData.songs.find(s => s.e.title === lib.song);
  const box = $('libInfo');
  if (!x) {
    const b = libData.books.find(b => b.name === lib.book);
    if (!b) { box.innerHTML = '<p class="mute">Wähle ein Lied, um Stufen, Erfolge und Versionen zu sehen.</p>'; return; }
    box.innerHTML = `${coverHtml(b, 'big')}<h3>${esc(b.name)}</h3><p class="mute pre">${esc(b.info || '')}</p>
      <p class="chips">${instChips(b.ranges)}</p>
      <dl><dt>Lieder</dt><dd>${b.songs.length}</dd><dt>Komplexität</dt><dd>${b.cx ? 'Original im Mittel ' + b.cx : '–'}</dd>
      <dt>Geschafft</dt><dd>${Math.round(b.progress * 100)} % der Lieder mit mindestens 90 %</dd>${b.meta?.tags?.length ? `<dt>Stichwörter</dt><dd>${esc(b.meta.tags.join(', '))}</dd>` : ''}</dl>
      <div class="row"><button data-editbook="${esc(b.name)}">Buch bearbeiten</button></div>`;
    return;
  }
  const { e, p } = x;
  const b = shelf.find(s => s.name === e.book);
  const insts = Object.keys(INSTRUMENTS).filter(k => x.lv[k]);
  if (!lib.pick || lib.pick.title !== e.title) {
    const k = insts[0];
    const pref = songPrefs.get(e.title) || {};
    const ls = x.lv[k] || [];
    const lvl = pref.scale === 10 && pref.inst === k && ls.some(l => l.level === pref.level) ? pref.level : (ls[0]?.level ?? null);
    lib.pick = { title: e.title, inst: pref.scale === 10 && x.lv[pref.inst] ? pref.inst : k, level: lvl };
    if (!x.lv[lib.pick.inst]?.some(l => l.level === lib.pick.level)) lib.pick.level = x.lv[lib.pick.inst]?.[0]?.level ?? null;
  }
  const st = songStats(p);
  const practice = x.runs.reduce((m, r) => m + (r.seconds || 0), 0);
  const arr = insts.map(k => `<div class="arr"><span class="mute">${INSTRUMENTS[k]}</span><div class="lvbtns">`
    + x.lv[k].map(l => `<button class="lv i-${k}${lib.pick.inst === k && lib.pick.level === l.level ? ' on' : ''}${x.done.has(k + ':' + l.level) ? ' done' : ''}" data-pick="${k}:${l.level}" title="${esc(l.name + (l.description ? ': ' + l.description : ''))}">${l.level}${l.kind === 'original' ? ' Original' : ''}</button>`).join('')
    + '</div></div>').join('');
  const lvName = x.lv[lib.pick.inst]?.find(l => l.level === lib.pick.level)?.name || '';
  const vlabel = v => v.note || `Version ${v.id}`;
  const fass = e.versions.length > 1 ? `<div class="arr"><span class="mute">Fassung</span><div class="lvbtns">`
    + e.versions.map(v => `<button class="lv${v.id === e.active ? ' on' : ''}"${v.id === e.active ? ' aria-pressed="true"' : ` data-act="${esc(e.title)}" data-ver="${v.id}"`} title="${esc([v.pkg.source, v.note].filter(Boolean).join(' · '))}">${esc(vlabel(v))}</button>`).join('')
    + '</div></div>' : '';
  const vlist = '<ul class="versions">' + e.versions.map(v => `<li${v.id === e.active ? ' class="on"' : ''}><span>Version ${v.id} · ${new Date(v.added).toLocaleDateString('de-DE')}`
    + `${v.pkg.source ? ' · ' + esc(v.pkg.source) : ''}${v.note ? ' · ' + esc(v.note) : ''}</span>`
    + (v.id === e.active ? '<b>aktiv</b>' : `<button class="small" data-act="${esc(e.title)}" data-ver="${v.id}">Aktiv setzen</button><button class="small" data-delver="${esc(e.title)}" data-ver="${v.id}">Löschen</button>`)
    + '</li>').join('') + '</ul>';
  box.innerHTML = `<div class="infohead">${coverHtml(b || { name: e.title }, 'wide')}<div><h3>${esc(e.title)}</h3>
    <p class="mute">${esc(songSubtitle(p))}</p>
    <p class="mute">${b ? esc(b.name) + (p.page ? ' · S. ' + p.page : '') : 'Ohne Buch'}</p></div></div>
    ${fass}${arr || '<p class="mute">Dieses Lied hat kein Notenblatt.</p>'}
    <button class="pri wide" data-openpick="${esc(e.title)}">Öffnen${lib.pick.level ? ` · ${INSTRUMENTS[lib.pick.inst]} Stufe ${lib.pick.level}${lvName ? ' (' + esc(lvName) + ')' : ''}` : ''}</button>
    <dl>${st ? `<dt>Länge</dt><dd>${st.measures} Takte · etwa ${fmtMin(st.minutes)} bei ${st.bpm} BPM</dd><dt>Noten</dt><dd>${st.notes} im Original (rechts ${st.right}, links ${st.left})</dd>` : ''}
    <dt>Geübt</dt><dd>${x.runs.length ? `${x.runs.length}× · beste ${x.best} % · ${Math.round(practice / 60)} min` : 'noch nicht'}</dd>
    ${x.last ? `<dt>Zuletzt</dt><dd>${new Date(x.last).toLocaleDateString('de-DE')}</dd>` : ''}
    <dt>Marken</dt><dd>${(e.marks || []).length}</dd>${p.source ? `<dt>Quelle</dt><dd>${esc(p.source)}</dd>` : ''}
    ${p.lyricist ? `<dt>Text</dt><dd>${esc(p.lyricist)}</dd>` : ''}${p.tags?.length ? `<dt>Stichwörter</dt><dd>${esc(p.tags.join(', '))}</dd>` : ''}</dl>
    ${p.info ? `<p class="pre small">${esc(p.info)}</p>` : ''}
    ${p.lyrics?.length ? `<details><summary>Weitere Strophen</summary><p class="pre small">${p.lyrics.map(esc).join('\n\n')}</p></details>` : ''}
    <label class="inl">Buch <select data-book="${esc(e.title)}">${bookOptions(e.book || '')}</select></label>
    <div class="row"><button data-editsong="${esc(e.title)}" title="Titel, Originaltitel und Übersetzung, Komponist, Texter, Stichwörter, Notizen, Buch und Seite">Angaben bearbeiten</button>
      <button data-fav="${esc(e.title)}" aria-pressed="${!!e.fav}">${e.fav ? '★ Favorit' : '☆ Favorit'}</button>
      <button data-dl="${esc(e.title)}" title="Als Liedpaket (.mxl) mit allen Stufen, Bildern und Vorschaubild; MuseScore öffnet das Original">Herunterladen</button>
      <button data-del="${esc(e.title)}">Löschen</button></div>
    <details><summary>Versionen (${e.versions.length})</summary>${vlist}</details>`;
}

function renderLib() { renderBooks(); renderSongList(); renderInfo(); }
async function renderSongs() { await loadLibrary(); renderLib(); }

function libSave() { cfg = settings.set({ libBook: lib.book, libInst: lib.inst, libBookSort: lib.bookSort, libSongSort: lib.songSort }); }
$('libSearch').oninput = e => { lib.q = e.target.value; if (lib.q.trim()) $('songsDlg').classList.add('showsongs'); renderBooks(); renderSongList(); };
$('libInstSeg').onclick = e => {
  const b = e.target.closest('[data-linst]'); if (!b) return;
  lib.inst = b.dataset.linst;
  $('libInstSeg').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  libSave(); renderLib();
};
$('libMax').onchange = e => { lib.max = +e.target.value; renderLib(); };
$('bookSort').onchange = e => { lib.bookSort = e.target.value; libSave(); renderBooks(); };
$('songSort').onchange = e => { lib.songSort = e.target.value; libSave(); renderSongList(); };
$('bookList').onclick = e => {
  const b = e.target.closest('[data-shelf]'); if (!b) return;
  lib.book = b.dataset.shelf; lib.q = ''; $('libSearch').value = ''; lib.song = null;
  $('songsDlg').classList.remove('showsongs', 'showinfo'); $('songsDlg').classList.add('showsongs');
  libSave(); renderLib();
};
$('songList').onclick = async e => {
  const s = e.target.closest('[data-song]'); if (!s) return;
  const fv = e.target.closest('[data-fass]');
  if (fv && !fv.classList.contains('on')) {
    const p = await library.setActive(s.dataset.song, +fv.dataset.fass);
    if (p && pkg?.title === s.dataset.song) openPackage(toPackage(p));
    lib.song = s.dataset.song; lib.pick = null;
    $('songsDlg').classList.add('showinfo');
    await renderSongs(); return;
  }
  lib.song = s.dataset.song; lib.pick = null;
  $('songsDlg').classList.add('showinfo');
  renderSongList(); renderInfo();
};
$('songList').ondblclick = async e => {
  const s = e.target.closest('[data-song]');
  if (s && await openPicked(s.dataset.song)) $('songsDlg').close();
};
$('libBack').onclick = () => {
  const d = $('songsDlg');
  if (d.classList.contains('showinfo')) d.classList.remove('showinfo'); else d.classList.remove('showsongs');
};
// Öffnen mit gewähltem Instrument und gewählter Stufe
async function openPicked(title) {
  const saved = await library.get(title);
  if (!saved) return false;
  const want = lib.pick?.title === title && lib.pick.level ? { inst: lib.pick.inst, level: lib.pick.level, scale: 10 } : {};
  if (want.inst) songPrefs.set(title, want);
  openPackage(toPackage(saved), want);
  library.touch(title);
  return true;
}
$('libInfo').onchange = async e => {
  const t = e.target.dataset.book;
  if (t === undefined) return;
  if (e.target.value === '__new__') { openBookDlg(null, t); return; }
  await library.setMeta(t, { book: e.target.value || null });
  renderSongs();
};
$('libInfo').onclick = async e => {
  const pk = e.target.closest('[data-pick]');
  if (pk) { const [k, l] = pk.dataset.pick.split(':'); lib.pick = { ...lib.pick, inst: k, level: +l }; renderInfo(); return; }
  const op = e.target.closest('[data-openpick]');
  if (op) { if (await openPicked(op.dataset.openpick)) $('songsDlg').close(); return; }
  const fav = e.target.closest('[data-fav]');
  if (fav) { const x = libData.songs.find(s => s.e.title === fav.dataset.fav); await library.setMeta(fav.dataset.fav, { fav: !x?.e.fav }); renderSongs(); return; }
  const act = e.target.closest('[data-act]');
  if (act) {
    const p = await library.setActive(act.dataset.act, +act.dataset.ver);
    if (p && pkg?.title === act.dataset.act) openPackage(toPackage(p)); // offenes Lied gleich umstellen
    renderSongs(); return;
  }
  const delv = e.target.closest('[data-delver]');
  if (delv) {
    if (!delv.dataset.armed) { delv.dataset.armed = '1'; delv.textContent = 'Wirklich?'; return; }
    await library.removeVersion(delv.dataset.delver, +delv.dataset.ver); renderSongs(); return;
  }
  const dl = e.target.closest('[data-dl]');
  if (dl) {
    const p = await library.get(dl.dataset.dl);
    if (!p) return;
    dl.disabled = true; dl.textContent = 'Wird gepackt …';
    const inBook = libData.songs.find(s => s.e.title === dl.dataset.dl)?.e.book; // Buch steht am Eintrag, soll aber mit in die Datei
    try { download(await packSong({ ...toPackage(p), ...(inBook ? { book: inBook } : {}) }), fileNameFor(p)); }
    catch (err) { $('libMsg').textContent = 'Konnte das Lied nicht packen: ' + err.message; }
    dl.disabled = false; dl.textContent = 'Herunterladen';
    return;
  }
  const es = e.target.closest('[data-editsong]')?.dataset.editsong;
  if (es !== undefined) { openSongDlg(es); return; }
  const edit = e.target.closest('[data-editbook]')?.dataset.editbook;
  if (edit !== undefined) { openBookDlg(edit); return; }
  const del = e.target.closest('[data-del]');
  if (!del) return;
  if (!del.dataset.armed) { del.dataset.armed = '1'; del.textContent = 'Wirklich löschen?'; return; }
  await library.remove(del.dataset.del);
  lib.song = null;
  renderSongs();
};
// Taste / springt in die Suche, Pfeile wählen Lieder, Enter öffnet
$('songsDlg').addEventListener('keydown', async e => {
  if (e.key === '/' && document.activeElement !== $('libSearch')) { e.preventDefault(); $('libSearch').focus(); return; }
  if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key) || ['SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
  if (document.activeElement?.tagName === 'BUTTON' && e.key === 'Enter') return;
  const list = libSongs().map(x => x.e.title);
  if (!list.length) return;
  e.preventDefault();
  if (e.key === 'Enter') { if (lib.song && await openPicked(lib.song)) $('songsDlg').close(); return; }
  const i = list.indexOf(lib.song);
  lib.song = list[Math.max(0, Math.min(list.length - 1, i < 0 ? 0 : i + (e.key === 'ArrowDown' ? 1 : -1)))]; lib.pick = null;
  renderSongList(); renderInfo();
  $('songList').querySelector('.song.on')?.scrollIntoView({ block: 'nearest' });
});

// ---------- Angaben zum Lied bearbeiten (gelten für alle Versionen, siehe songinfo.js) ----------
let songEdit = null; // Titel des Lieds im Dialog
// „Übersetzen“ öffnet den Google Übersetzer mit dem Originaltitel; ohne Originaltitel gibt es nichts zu übersetzen
function syncTransLink() {
  const t = $('siOrig').value.trim(), a = $('siTransLink');
  if (t) a.href = translateUrl(t); else a.removeAttribute('href');
  a.setAttribute('aria-disabled', String(!t));
}
$('siOrig').addEventListener('input', syncTransLink);
async function openSongDlg(title) {
  const e = await library.entry(title);
  if (!e) return;
  const p = e.pkg || {};
  songEdit = title;
  $('siTitle').value = e.title;
  $('siOrig').value = p.titleOriginal || '';
  $('siTrans').value = p.titleTranslation || '';
  $('siComposer').value = p.composer || '';
  $('siLyricist').value = p.lyricist || '';
  $('siTags').value = (Array.isArray(p.tags) ? p.tags : []).join(', ');
  $('siInfo').value = p.info || '';
  $('siPage').value = p.page ?? '';
  const books = [...new Set([...shelf.map(b => b.name), ...(e.book ? [e.book] : [])])];
  $('siBook').innerHTML = '<option value="">Kein Buch</option>' + books.map(n => `<option value="${esc(n)}"${n === e.book ? ' selected' : ''}>${esc(n)}</option>`).join('');
  $('siMsg').textContent = '';
  syncTransLink();
  $('songDlg').showModal();
  $('siTitle').focus();
}
// Offenes Lied nach geänderten Angaben neu laden, im selben Takt bleiben
function reopenKeepingPlace(p) {
  const m = player.song ? curMeasure() : 0;
  openPackage(p);
  if (m) gotoMeasure(m);
}
$('siSave').onclick = async () => {
  const old = songEdit;
  const info = cleanInfo({ title: $('siTitle').value, titleOriginal: $('siOrig').value, titleTranslation: $('siTrans').value, composer: $('siComposer').value,
    lyricist: $('siLyricist').value, tags: $('siTags').value, info: $('siInfo').value, page: $('siPage').value });
  if (!info.title) { $('siMsg').textContent = 'Bitte gib dem Lied einen Titel.'; $('siTitle').focus(); return; }
  try { await library.saveInfo(old, info, { book: $('siBook').value || null }); }
  catch (err) { $('siMsg').textContent = err.message; if (err.code === 'exists') $('siTitle').focus(); return; }
  $('songDlg').close();
  if (lib.song === old) lib.song = info.title;
  lib.pick = null;
  cfg = settings.get(); // „zuletzt geöffnet“ ist beim Umbenennen mitgezogen
  if (pkg?.title === old) { const saved = await library.get(info.title); if (saved) reopenKeepingPlace(toPackage(saved)); }
  renderSongs();
};
$('songDlg').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); $('siSave').click(); } });

// ---------- Buch anlegen und bearbeiten ----------
let bookEdit = { name: null, song: null, cover: null, meta: null };
async function openBookDlg(name, song = null) {
  const b = name ? (await bookShelf.get(name)) || { name } : { name: '' };
  bookEdit = { name, song, cover: b.cover || null, meta: b.meta || null };
  $('bookDl').hidden = !name; $('bookDl').disabled = false; $('bookDl').textContent = 'Buch herunterladen';
  $('bookDlgTitle').textContent = name ? 'Buch bearbeiten' : 'Neues Buch';
  $('bookName').value = b.name || '';
  $('bookInfo').value = b.info || '';
  $('bookTags').value = (b.meta?.tags || []).join(', ');
  $('bookDel').hidden = !name; delete $('bookDel').dataset.armed; $('bookDel').textContent = 'Buch löschen';
  $('bookMsg').textContent = song ? `„${song}“ kommt in dieses Buch.` : '';
  showCover();
  $('bookDlg').showModal();
  $('bookName').focus();
}
function showCover() {
  $('coverPrev').innerHTML = bookEdit.cover ? `<img src="${bookEdit.cover}" alt="Cover">` : '<span class="mute">Kein Cover</span>';
  $('coverDel').hidden = !bookEdit.cover;
}
// Cover verkleinern (höchstens 600 px), damit es klein bleibt
function shrinkImage(file, max = 600) {
  return new Promise((resolve, reject) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Bild konnte nicht gelesen werden')); };
    img.src = url;
  });
}
$('coverFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  try { bookEdit.cover = await shrinkImage(f); showCover(); } catch (err) { $('bookMsg').textContent = err.message; }
};
$('coverDel').onclick = () => { bookEdit.cover = null; showCover(); };
$('bookSave').onclick = async () => {
  const name = $('bookName').value.trim();
  if (!name) { $('bookMsg').textContent = 'Bitte gib dem Buch einen Namen.'; return; }
  if (name !== bookEdit.name && shelf.some(b => b.name === name)) { $('bookMsg').textContent = 'Ein Buch mit diesem Namen gibt es schon.'; return; }
  const tags = $('bookTags').value.split(',').map(t => t.trim()).filter(Boolean);
  const meta = { ...(bookEdit.meta || {}), tags };
  if (!tags.length) delete meta.tags;
  await bookShelf.save({ name, info: $('bookInfo').value.trim(), cover: bookEdit.cover, ...(Object.keys(meta).length ? { meta } : {}) }, bookEdit.name);
  if (bookEdit.song) await library.setMeta(bookEdit.song, { book: name });
  $('bookDlg').close();
  renderSongs();
};
$('bookDel').onclick = async () => {
  if (!$('bookDel').dataset.armed) { $('bookDel').dataset.armed = '1'; $('bookDel').textContent = 'Wirklich löschen? (Lieder bleiben)'; return; }
  await bookShelf.remove(bookEdit.name);
  $('bookDlg').close();
  renderSongs();
};
$('bookDlg').addEventListener('close', () => { if (bookEdit.song) renderSongs(); });
$('newBook').onclick = () => openBookDlg(null);
// Buch als Buchpaket (ZIP): Cover, Buchangaben und je Lied das Liedpaket der aktiven Version, in Buchreihenfolge
$('bookDl').onclick = async () => {
  const name = bookEdit.name;
  const songs = (await library.all()).filter(e => e.book === name)
    .sort((a, b) => (a.bookOrder ?? a.pkg?.page ?? 1e9) - (b.bookOrder ?? b.pkg?.page ?? 1e9) || a.title.localeCompare(b.title, 'de'));
  const list = songs.map(e => ({ e, pkg: toPackage(e.pkg) })).filter(x => x.pkg.levels.length);
  if (!list.length) { $('bookMsg').textContent = 'In diesem Buch sind noch keine Lieder mit Notenblatt.'; return; }
  $('bookDl').disabled = true;
  try {
    const out = [];
    for (const [i, { e, pkg: p }] of list.entries()) {
      $('bookMsg').textContent = `Packe Lied ${i + 1} von ${list.length} …`;
      const orig = originalLevel(p, packageInstruments(p)[0]);
      const act = e.versions?.find(v => v.id === e.active);
      // weitere Versionen des Lieds kommen als Fassungen mit ins Buch
      const versions = (e.versions || []).filter(v => v.id !== e.active).map(v => ({ pkg: toPackage(v.pkg), note: v.note || '' })).filter(v => v.pkg.levels.length);
      out.push({ pkg: p, page: p.page ?? null, note: act?.note || '', versions, preview: orig ? await previewPng(orig.musicxml).catch(() => null) : null });
    }
    const b = (await bookShelf.get(name)) || { name };
    const blob = await bookZip({ name, info: $('bookInfo').value.trim() || b.info, cover: bookEdit.cover, meta: b.meta }, out);
    download(blob, bookFileName(name));
    $('bookMsg').textContent = `Heruntergeladen: ${list.length} Lieder, ${Math.round(blob.size / 1024)} KB.`
      + (songs.length > list.length ? ` ${songs.length - list.length} Lied(er) ohne Notenblatt fehlen.` : '');
  } catch (err) { $('bookMsg').textContent = 'Konnte das Buch nicht packen: ' + err.message; }
  $('bookDl').disabled = false;
};
// Buchpaket einlesen: Buch anlegen (oder ergänzen), jedes Lied speichern (gleicher Inhalt = keine neue Version)
async function importBook(files, say) {
  const { book, songs, skipped } = await readBook(files);
  const here = await bookShelf.get(book.name);
  await bookShelf.save(here ? { ...book, ...here, info: here.info || book.info, cover: here.cover || book.cover, meta: { ...book.meta, ...here.meta } } : book);
  let fresh = 0;
  for (const [i, s] of songs.entries()) {
    say(`Lese „${book.name}“: Lied ${i + 1} von ${songs.length} …`);
    // Gleicher Titel schon in einem anderen Buch (z. B. „Leise rieselt der Schnee“ in zwei Büchern): eigenes Lied mit Buchkürzel
    const known = await library.resolve(s.pkg.title); // hier umbenannt: beim Lied mit dem heutigen Titel ablegen
    if (known !== s.pkg.title) s.pkg = { ...s.pkg, title: known };
    const other = await library.entry(s.pkg.title);
    if (other?.book && other.book !== book.name) s.pkg = { ...s.pkg, title: `${s.pkg.title} (${book.meta?.short || book.name})` };
    const r = await library.put(s.pkg);
    if (r.isNew) fresh++;
    if (s.note) await library.noteVersion(s.pkg.title, r.version, s.note);
    // Weitere Fassungen werden Versionen desselben Lieds; aktiv bleibt die erste Fassung des Buchs
    for (const v of s.versions || []) {
      const rv = await library.put({ ...v.pkg, title: s.pkg.title });
      if (v.note) await library.noteVersion(s.pkg.title, rv.version, v.note);
    }
    if (s.versions?.length) await library.setActive(s.pkg.title, r.version);
    await library.setMeta(s.pkg.title, { book: book.name, bookOrder: s.order });
  }
  if (songs[0] && !pkg) openPackage(songs[0].pkg);
  await offerStale(book.name, new Set(songs.map(s => s.pkg.title)));
  say(`Buch „${book.name}“ eingelesen: ${songs.length} Lieder (${fresh} neu oder geändert)`
    + (skipped.length ? `, ${skipped.length} Datei(en) fehlten im Paket` : '') + '. Du findest es unter „Lieder“.');
}

// Lieder, die dem Buch zugeordnet sind, aber nicht mehr im eingelesenen Paket stehen (z. B. nach einem Umbau des Buchs):
// zum Entfernen anbieten, Standard: alle ausgewählt. Nichts wird ohne Klick gelöscht.
async function offerStale(bookName, keep) {
  const stale = (await library.all()).filter(e => e.book === bookName && !keep.has(e.title));
  if (!stale.length) return;
  $('staleText').textContent = `${stale.length === 1 ? 'Dieses Lied gehört' : 'Diese ' + stale.length + ' Lieder gehören'} zu „${bookName}“, `
    + `${stale.length === 1 ? 'steht' : 'stehen'} aber nicht mehr im eingelesenen Buch. Entfernen? Marken, Fortschritt und Versionen dieser Lieder gehen dabei verloren.`;
  $('staleList').innerHTML = stale.map(e => `<li><label><input type="checkbox" checked value="${esc(e.title)}"> ${esc(e.title)}</label></li>`).join('');
  const dlg = $('staleDlg');
  const done = new Promise(res => {
    $('staleKeep').onclick = () => { dlg.close(); res(0); };
    $('staleDel').onclick = async () => {
      const pick = [...$('staleList').querySelectorAll('input:checked')].map(i => i.value);
      for (const t of pick) await library.remove(t);
      dlg.close(); res(pick.length);
    };
    dlg.addEventListener('cancel', () => res(0), { once: true });
  });
  dlg.showModal();
  const n = await done;
  if (n && pkg && !(await library.entry(pkg.title))) $('songSub').textContent = '';
  return n;
}

// ---------- Lied und Liederbuch als Datei ----------
function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function packSong(p) {
  const orig = p.levels?.length ? originalLevel(p, packageInstruments(p)[0]) : null;
  const preview = orig ? await previewPng(orig.musicxml) : null;
  return songContainer(p, { preview });
}
// Liederbuch = ZIP: liederbuch.json (Bücher, Marken, Erfolge, Einstellungen) und je Liedversion ein Liedpaket (.mxl)
// say(Text) meldet den Fortschritt; gibt {blob, total} zurück (auch für die Sicherung in Google Drive, js/drive.js)
async function libraryZip(say = () => {}) {
  const all = await exportAll();
  const entries = [], songs = [];
  let n = 0;
  const total = all.songs.reduce((m, x) => m + x.versions.length, 0);
  for (const [si, e] of all.songs.entries()) {
    const { versions, pkg: _p, ...meta } = e;
    const folder = `lieder/${String(si + 1).padStart(3, '0')}-${fileNameFor(e).replace(/\.mxl$/, '')}`;
    const vs = [];
    for (const v of versions) {
      say(`Packe Lied ${++n} von ${total} …`);
      const { pkg: vp, ...vmeta } = v;
      const p = toPackage(vp);
      if (p.levels.length) {
        const file = `${folder}/version-${v.id}.mxl`;
        entries.push({ name: file, data: new Uint8Array(await (await packSong(p)).arrayBuffer()), store: true });
        vs.push({ ...vmeta, file });
      } else vs.push({ ...vmeta, pkg: vp }); // altes Lied ohne Notenblatt bleibt als JSON drin
    }
    songs.push({ ...meta, versions: vs });
  }
  const data = { ...all, version: 2, songs };
  return { blob: await writeZip([{ name: 'liederbuch.json', data: JSON.stringify(data) }, ...entries]), total };
}
async function exportLiederbuch(say) {
  const { blob, total } = await libraryZip(say);
  download(blob, `liederbuch-${new Date().toISOString().slice(0, 10)}.zip`);
  backupDone();
  say(`Heruntergeladen (${Math.round(blob.size / 1024)} KB, ${total} Liedpakete).`);
}
const runExport = (btn, say) => async () => {
  btn.disabled = true;
  try { await exportLiederbuch(say); } catch (err) { say('Konnte das Liederbuch nicht packen: ' + err.message); }
  btn.disabled = false;
};
$('libExport').onclick = runExport($('libExport'), msg => { $('libMsg').textContent = msg; });
// Liederbuch-Datei, Buchpaket oder einzelnes Lied aus Bytes einlesen und mit dem Vorhandenen zusammenführen.
// Gibt den Meldetext zurück (auch für Wiederherstellen und Eingang aus Google Drive, js/drive.js).
async function importBytes(name, buf, say = () => {}) {
    let data;
    if (isZip(buf)) {
      const files = await readZip(buf);
      if (isBook(files)) { let last = ''; await importBook(files, msg => { last = msg; say(msg); }); return last; }
      if (!files.has('liederbuch.json')) {
        // ein einzelnes Liedpaket hier eingelesen: wie „Lied öffnen“ speichern
        const p = await readSongFile(name, buf);
        await library.put(p);
        return `„${p.title}“ gespeichert.`;
      }
      data = JSON.parse(zipText(files.get('liederbuch.json')));
      for (const s of data.songs || []) {
        for (const v of s.versions || []) {
          if (v.file && files.has(v.file)) { v.pkg = await readSongFile(v.file, files.get(v.file)); delete v.file; }
        }
        s.versions = (s.versions || []).filter(v => v.pkg);
        if (!s.pkg) s.pkg = (s.versions.find(v => v.id === s.active) || s.versions[s.versions.length - 1])?.pkg;
      }
      data.version = 1;
    } else {
      if (buf[0] === 0x1f && buf[1] === 0x8b) buf = new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
      try { data = JSON.parse(new TextDecoder().decode(buf)); } catch { data = null; }
      const isSong = data ? data.format !== 'musiktool-liederbuch' && (Array.isArray(data.levels) || Array.isArray(data.notes)) : /\.(musicxml|xml)$/i.test(name);
      if (isSong) {
        // einzelnes Lied als MusicXML oder älteres JSON-Lied: wie „Lied öffnen“ speichern
        const p = await readSongFile(name, buf);
        if (p.levels.length) levelSong(p, p.levels[0]); // prüft, ob die Datei lesbar ist
        await library.put(p);
        return `„${p.title}“ gespeichert.`;
      }
    }
    const r = await importAll(data);
    const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
    return `Eingelesen: ${n(r.songsNew, 'neues Lied', 'neue Lieder')}, ${n(r.versionsNew, 'neue Version', 'neue Versionen')}, ${n(r.booksNew, 'neues Buch', 'neue Bücher')}. Vorhandenes bleibt erhalten.`;
}
$('libImport').onchange = async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  try {
    $('libMsg').textContent = await importBytes(f.name, new Uint8Array(await f.arrayBuffer()), msg => { $('libMsg').textContent = msg; });
    renderSongs();
  } catch (err) { $('libMsg').textContent = 'Konnte die Datei nicht einlesen: ' + err.message; }
};
// ---------- Google Drive: Sicherung, Wiederherstellen, Eingang (js/drive.js, js/driveui.js) ----------
initDriveUi({
  makeZip: async say => (await libraryZip(say)).blob,
  importBytes,
  refresh: () => { if ($('songsDlg').open) renderSongs(); },
  watch: [[library, ['put', 'setActive', 'removeVersion', 'noteVersion', 'setMeta', 'saveInfo', 'remove']], [bookShelf, ['save', 'remove']], [progress, ['add', 'clear']], [songPrefs, ['set']]],
});
$('songsBtn').onclick = openLibrary;
async function openLibrary() {
  if (pkg && !lib.song) lib.song = pkg.title;
  await renderSongs();
  $('songsDlg').classList.remove('showsongs', 'showinfo');
  $('songsDlg').showModal();
  $('libSearch').focus();
}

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
// Handlagen
view.handState = handState;
Object.defineProperty(view, 'showCurrentHand', { get: () => cfg.handPosNow });
$('handPos').checked = cfg.handPos;
$('handPosNow').checked = cfg.handPosNow;
$('handAhead').value = String(cfg.handAhead);
$('handSpan').value = String(cfg.handSpan);
$('handPos').onchange = e => { cfg = settings.set({ handPos: e.target.checked }); update(); };
$('handPosNow').onchange = e => { cfg = settings.set({ handPosNow: e.target.checked }); update(); };
$('handAhead').onchange = e => { cfg = settings.set({ handAhead: +e.target.value }); update(); };
$('handSpan').onchange = e => { cfg = settings.set({ handSpan: +e.target.value }); if (player.song) showLevel(true); };
// Fehlersuche: Einstellungen, Ports und die letzten Nachrichten ans Keyboard in die Zwischenablage
$('slResync').onclick = () => { midi.resync('von Hand'); $('diagInfo').textContent = 'neu eingerichtet'; };
$('diagCopy').onclick = async () => {
  const outs = midi.access ? [...midi.access.outputs.values()].map(o => `${o.name} (${o.state})`) : [];
  const text = [
    'Musik Tool Diagnose ' + new Date().toISOString(),
    'Einstellungen: ' + JSON.stringify(cfg),
    'Modus: ' + player.mode + ', Hände: ' + player.hands.join('') + ', Lied: ' + (player.song?.title || '-'),
    'Ausgänge: ' + outs.join(', '),
    '--- Ereignisse ---', ...midi.diag,
    '--- an das Keyboard (Zeit, Bytes hex) ---', ...(midi.sent || []),
  ].join('\n');
  try { await navigator.clipboard.writeText(text); $('diagInfo').textContent = 'kopiert, bitte im Chat einfügen'; }
  catch { $('diagInfo').textContent = 'Kopieren ging nicht'; console.log(text); }
};
const PEDAL_LABELS = [['back', 'Takt zurück'], ['mark', 'Zur Marke (2× = Marke davor)'], ['start', 'Zum Anfang'], ['loop', 'Zum Schleifenanfang'], ['play', 'Start/Stopp'], ['sustain', 'Haltepedal (Sustain)'], ['off', 'Nichts']];
for (const id of ['pedalSustain', 'pedalFoot']) {
  $(id).innerHTML = PEDAL_LABELS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
  $(id).value = cfg[id];
  $(id).onchange = e => { cfg = settings.set({ [id]: e.target.value }); };
}
function showFootCC() {
  $('footLearn').textContent = learnFoot ? 'Jetzt das Pedal treten …' : 'Footswitch erkennen';
  $('footInfo').textContent = cfg.footCC === null ? 'noch nicht erkannt' : `erkannt (CC ${String(cfg.footCC).replace('ic', '')})`;
}
$('footLearn').onclick = () => { learnFoot = !learnFoot; showFootCC(); };
showFootCC();
$('clearProgress').onclick = () => {
  if ($('clearProgress').dataset.armed) { progress.clear(); $('clearProgress').textContent = 'Erfolge gelöscht'; delete $('clearProgress').dataset.armed; }
  else { $('clearProgress').dataset.armed = '1'; $('clearProgress').textContent = 'Wirklich löschen?'; }
};
$('settingsBtn').onclick = () => { $('clearProgress').textContent = 'Alle Erfolge löschen'; delete $('clearProgress').dataset.armed; $('settingsDlg').showModal(); };
document.querySelectorAll('dialog [data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());

// ---------- Dauerhafter Speicher und Sicherung ----------
// Zeigt in den Einstellungen, ob der Browser die Lieder dauerhaft behält, wie viel belegt ist und wann zuletzt gesichert wurde
async function showStorage() {
  const st = await storageInfo();
  const used = st.usage != null ? ` · ${fmtBytes(st.usage)} belegt${st.quota ? ' von ' + fmtBytes(st.quota) : ''}` : '';
  $('storeLine').textContent = !st.supported ? 'Speicher: Dieser Browser verrät nicht, ob er die Lieder dauerhaft behält.'
    : st.persisted ? `Speicher: dauerhaft${used}` : `Speicher: kann vom Browser (Chrome) bei Platzmangel gelöscht werden${used}`;
  $('storeLine').classList.toggle('warn', st.supported && !st.persisted);
  $('persistBtn').hidden = !st.supported || st.persisted;
  const last = backup.get().last;
  $('backupLine').textContent = (last ? `Letzte Sicherung: ${new Date(last).toLocaleDateString('de-DE')}.` : 'Noch keine Sicherung.')
    + (st.persisted ? '' : ' Sichere deine Lieder regelmäßig mit „Liederbuch herunterladen“.');
}
$('persistBtn').onclick = async () => {
  const ok = await askPersist(true);
  $('backupMsg').textContent = ok ? '' : 'Der Browser hat es (noch) nicht erlaubt. Chrome entscheidet das selbst: eher, wenn die Seite oft genutzt wird, ein Lesezeichen hat oder installiert ist.';
  showStorage();
};
$('backupNow').onclick = runExport($('backupNow'), msg => { $('backupMsg').textContent = msg; });
$('settingsBtn').addEventListener('click', () => { $('backupMsg').textContent = ''; showStorage(); });
// Dezenter Hinweis über dem Notenblatt: nach 14 Tagen ohne Sicherung, wenn es Lieder gibt
async function checkBackupHint() {
  const b = backup.get();
  let due = null;
  if (cfg.backupHint !== false && !(b.snooze && Date.parse(b.snooze) > Date.now()) && !(b.last && Date.now() - Date.parse(b.last) < 14 * 864e5)) {
    const list = await library.all().catch(() => []);
    due = backupDue({ last: b.last, oldest: list.map(e => e.added).filter(Boolean).sort()[0], songs: list.length, snooze: b.snooze });
    const n = list.length;
    if (due) $('backupHintText').textContent = !due.never ? `Letzte Sicherung vor ${due.days} Tagen.`
      : n === 1 ? 'Dein Lied liegt nur in diesem Browser und wurde noch nie gesichert.' : `Deine ${n} Lieder liegen nur in diesem Browser und wurden noch nie gesichert.`;
  }
  if ($('backupHint').hidden === !due) return;
  $('backupHint').hidden = !due;
  view.resize();
}
$('backupHintDo').onclick = runExport($('backupHintDo'), msg => { $('backupHintText').textContent = msg; });
$('backupHintLater').onclick = () => { backup.snooze(7); checkBackupHint(); };
$('backupHintOff').onclick = () => { cfg = settings.set({ backupHint: false }); $('backupHintOn').checked = false; checkBackupHint(); };
$('backupHintOn').checked = cfg.backupHint !== false;
$('backupHintOn').onchange = e => { cfg = settings.set({ backupHint: e.target.checked }); checkBackupHint(); };
// Sicherung erfolgt (hier oder an anderer Stelle, z. B. Google Drive: backupDone() in storage.js)
addEventListener('musiktool:backup', () => { showStorage(); setTimeout(checkBackupHint, 4000); });
// Sind schon Lieder da, um dauerhaften Speicher bitten (beim ersten gespeicherten Lied fragt library.put)
setTimeout(() => { library.count().then(n => { if (n) askPersist(); }).catch(() => {}); checkBackupHint(); }, 2500);

// ---------- Schmale Bildschirme: Kopfzeile und Übungsleiste kompakt ----------
// „Mehr“ in der Übungsleiste klappt Tempo, Marken und „Sprünge üben“ auf (unter 1100 px, sonst steht alles in einer Zeile)
function setBarMore(open) {
  document.querySelector('footer.bar').classList.toggle('more', open);
  $('barMore').setAttribute('aria-expanded', String(open));
  $('barMore').classList.toggle('on', open);
  requestAnimationFrame(() => view.resize());
}
$('barMore').onclick = () => { cfg = settings.set({ barMore: !cfg.barMore }); setBarMore(cfg.barMore); };
setBarMore(!!cfg.barMore);
$('connectMenu').onclick = connectMidi;
// Der Status steht schmal nur als Punkt da: Text als Tooltip und im Menü
new MutationObserver(() => { $('midiState').title = $('midiState').textContent; }).observe($('midiState'), { childList: true, characterData: true, subtree: true });

// Automatisch verbinden wie im FM-1-Projekt: Chrome fragt einmal nach der Erlaubnis und merkt sie sich
setView(cfg.view);
connectMidi();

// Zuletzt geöffnetes Lied wieder laden
(async () => {
  try {
    // index.html?lied=Titel öffnet ein Lied aus der Bibliothek (z. B. nach einer Aufnahme)
    const want = new URLSearchParams(location.search).get('lied');
    if (want && await openSaved(want)) { history.replaceState(null, '', location.pathname); return; }
    if (cfg.lastSong && await openSaved(cfg.lastSong)) return;
    if (cfg.lastSong === 'Ode an die Freude') openPackage(await loadDemo());
  } catch (err) { $('songSub').textContent = 'Konnte das letzte Lied nicht öffnen: ' + err.message; }
})();

// ---------- Klick ins Notenblatt: ab dort weiter ----------
sheet.onSeek = t => { player.seek(t); };

// ---------- Ton zum Vorhören ----------
// Anhören: das Lied (gewählte Hände) erklingt. Spielen: die Hand, die du nicht spielst, erklingt als Begleitung.
const sound = new Sound();
function fillSoundSel() {
  const outs = midi.outputs;
  const want = cfg.soundOut || 'browser';
  const names = outs.map(o => o.name);
  const opts = [['off', 'Aus'], ['browser', 'Im Browser'], ...names.map(n => [n, 'MIDI: ' + n])];
  if (!['off', 'browser', ...names].includes(want)) opts.push([want, `MIDI: ${want} (nicht verbunden)`]);
  $('soundSel').innerHTML = opts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('');
  $('soundSel').value = want;
  sound.setTarget(want, outs.find(o => o.name === want) || null);
}
$('soundSel').onchange = e => { cfg = settings.set({ soundOut: e.target.value }); fillSoundSel(); };
midi.addEventListener('ports', fillSoundSel);
midi.addEventListener('ports', () => syncPads());
fillSoundSel();

// ---------- Begleitung: die Hand, die man nicht übt, spielt der Computer ----------
// Wie von Hand gespielt: Lautstärke nach Hand und Taktschwerpunkt, mit kleinen Schwankungen.
function humanVel(n) {
  const bpmM = player.song.beatsPerMeasure || 4;
  const inBar = ((n.t % bpmM) + bpmM) % bpmM;
  const accent = inBar < 1e-3 ? 6 : Math.abs(inBar - Math.round(inBar)) < 1e-3 ? 2 : -2;
  const base = velocityAt(player.song, n.t) - (n.hand === 'L' ? 10 : 0); // Dynamik aus dem Lied, Bass etwas leiser
  return Math.max(20, Math.min(124, Math.round(base + accent + (Math.random() - 0.5) * 10)));
}
const accompOn = () => cfg.accomp !== false && player.hands.length < 2 && !player.drill;
// Lautstärke der Begleitung in Prozent der Dynamik aus dem Lied
const accVel = n => Math.max(1, Math.min(127, Math.round(humanVel(n) * (cfg.accompVol ?? 100) / 100)));
const showVol = () => { $('accompVolVal').textContent = `${cfg.accompVol ?? 100} %`; $('chordVolVal').textContent = `${cfg.chordVol ?? 40}`; };
$('accompVol').value = cfg.accompVol ?? 100;
$('accompVol').oninput = e => { cfg = settings.set({ accompVol: +e.target.value }); showVol(); };
$('accomp').checked = cfg.accomp !== false;
$('followPace').checked = !!cfg.followPace;
$('followPace').onchange = e => { cfg = settings.set({ followPace: e.target.checked }); learnPace = null; };
$('accomp').onchange = e => { cfg = settings.set({ accomp: e.target.checked }); if (!e.target.checked) clearAccomp(); };

// Akkorde: Akkordsymbole im Lied leise mitspielen (Lernen und Spielen), Lautstärke einstellbar
const chordsOn = () => !!cfg.chords && player.mode !== 'listen' && !!player.song?.chords?.length && !player.drill;
$('chords').checked = !!cfg.chords;
$('chordVol').value = cfg.chordVol ?? 40;
$('chords').onchange = e => { cfg = settings.set({ chords: e.target.checked }); if (!e.target.checked) { clearAccomp(); sound.allOff(); } syncChordBox(); };
$('chordVol').oninput = e => { cfg = settings.set({ chordVol: +e.target.value }); showVol(); };
showVol();
function syncChordBox() {
  const has = !!player.song?.chords?.length;
  $('chords').disabled = !has; $('chordVol').disabled = !has || !cfg.chords;
  $('chordInfo').textContent = has ? `${player.song.chords.length} Akkordwechsel im Lied` : 'Dieses Lied (diese Stufe) hat keine Akkordsymbole.';
}
function playChord(c, msPerBeat) {
  const v = cfg.chordVol ?? 40;
  c.pitches.forEach((p, i) => sound.play(p, c.dur * msPerBeat, Math.max(8, Math.round(v * (i ? 1 : 0.85) + (Math.random() - 0.5) * 4))));
}
// Akkorde, die von from bis vor to beginnen, im Rhythmus ab jetzt; withCurrent: auch den, der bei from schon klingt
function scheduleChords(from, to, msPerBeat, withCurrent = false) {
  if (!chordsOn()) return;
  for (const c of player.song.chords) {
    const starts = c.t >= from - 1e-6 && c.t < to - 1e-6;
    const current = withCurrent && c.t < from - 1e-6 && c.t + c.dur > from + 1e-6;
    if (!starts && !current) continue;
    const delay = Math.max(0, (c.t - from) * msPerBeat);
    const x = { play: () => { accompTimers = accompTimers.filter(y => y !== x); playChord(current ? { ...c, dur: c.t + c.dur - from } : c, msPerBeat); } };
    if (delay <= 1) x.play(); else { x.id = setTimeout(x.play, delay); accompTimers.push(x); }
  }
}

// Lernen: hat man einen Schritt geschafft, spielt der Computer die Töne der anderen Hand bis zum nächsten Schritt,
// im eingestellten Tempo ab dem eigenen Anschlag
let accompTimers = []; // [{id, play}]
function clearAccomp() { accompTimers.forEach(x => clearTimeout(x.id)); accompTimers = []; }
// Was noch aussteht, sofort spielen (man war schneller als das Tempo), damit nichts fehlt oder nachklappert
function flushAccomp() { const rest = accompTimers; accompTimers = []; for (const x of rest) { clearTimeout(x.id); x.play(); } }
// Töne der anderen Hand von from bis vor to, im Rhythmus ab jetzt
// Legato: jeder Begleitton klingt etwas in den nächsten hinein, damit es nicht abgehackt wirkt
const LEGATO_MS = 70;
function scheduleAccomp(from, to, msPerBeat = player.msPerBeat(from)) {
  const notes = player.song.notes.filter(n => !player.hands.includes(n.hand) && n.t >= from - 1e-6 && n.t < to - 1e-6).sort((a, b) => a.t - b.t);
  for (const n of notes) {
    const delay = (n.t - from) * msPerBeat + (n.t > from ? (Math.random() - 0.5) * 16 : 0);
    const x = { play: () => { accompTimers = accompTimers.filter(y => y !== x); sound.play(n.pitch, n.dur * msPerBeat + LEGATO_MS, accVel(n)); } };
    if (delay <= 1) x.play(); else { x.id = setTimeout(x.play, delay); accompTimers.push(x); }
  }
}
// Uhr der Begleitung im Lernmodus: von from (eigener Anschlag) bis to (nächster eigener Ton) im eingestellten Tempo
function learnClockPos() {
  if (!learnClock || player.mode !== 'learn' || !player.song) return null;
  const p = learnClock.from + (performance.now() - learnClock.t0) / learnClock.msPerBeat;
  if (p >= learnClock.to - 1e-6) { learnClock = null; return null; }
  return p;
}
// Lernen: Die Begleitung richtet sich nach deinem tatsächlichen Tempo. Spielst du langsamer als eingestellt,
// spielt sie entsprechend langsamer (statt schnell vorzulaufen und dann zu warten); schneller als eingestellt nie.
let learnPace = null; // {at, t, ms} letzter Anschlag und geglättete ms pro Viertel
function paceFor(from) {
  const now = performance.now(), base = player.msPerBeat(from);
  if (learnPace && from > learnPace.t + 1e-6) {
    const measured = (now - learnPace.at) / (from - learnPace.t);
    // Pausen (länger als 3× so langsam) zählen nicht: da hat man nachgedacht, nicht im Tempo gespielt
    if (measured < base * 3) learnPace.ms = learnPace.ms ? learnPace.ms * 0.6 + measured * 0.4 : measured;
  }
  learnPace = { at: now, t: from, ms: learnPace?.ms ?? null };
  if (!cfg.followPace) return base; // Standard: eingestelltes Tempo wie beim Anhören
  return Math.max(base, Math.min(base * 2.5, learnPace.ms || base));
}
player.addEventListener('step', e => {
  learnClock = null;
  if (player.mode === 'learn' && chordsOn() && !accompOn()) { flushAccomp(); scheduleChords(e.detail.from, e.detail.to, paceFor(e.detail.from)); }
  if (player.mode !== 'learn' || !accompOn()) return;
  const ms = paceFor(e.detail.from);
  learnClock = { from: e.detail.from, to: e.detail.to, t0: performance.now(), msPerBeat: ms };
  flushAccomp();
  scheduleAccomp(e.detail.from, e.detail.to, ms);
  scheduleChords(e.detail.from, e.detail.to, ms);
});
// Nach einem Sprung (z. B. zum Anfang): Töne der anderen Hand vor dem ersten eigenen Ton gleich vorspielen
player.addEventListener('seeked', e => {
  clearAccomp();
  learnClock = null;
  learnPace = null;
  const { from, to } = e.detail;
  if (player.mode === 'learn' && player.song) scheduleChords(to, to, player.msPerBeat(to), true);
  if (player.mode !== 'learn' || !accompOn() || !player.song || to - from < 1e-6) return;
  // nicht weiter als bis zum Anfang des Takts mit dem ersten eigenen Ton zurück
  const bpmM = player.song.beatsPerMeasure;
  scheduleAccomp(Math.max(from, Math.floor(to / bpmM + 1e-6) * bpmM), to);
});

let soundPos = null;
player.addEventListener('change', () => {
  if (!player.song || !player.running || player.mode === 'learn') {
    if (soundPos !== null) { sound.allOff(); soundPos = null; }
    return;
  }
  clearAccomp();
  const pos = player.pos;
  if (soundPos === null || pos < soundPos - 1e-6 || pos - soundPos > 2) { sound.allOff(); soundPos = pos - 1e-6; }
  const msPerBeat = player.msPerBeat(pos);
  for (const n of player.song.notes) {
    if (n.t <= soundPos || n.t > pos) continue;
    const mine = player.hands.includes(n.hand);
    if (player.mode === 'listen' && mine) sound.play(n.pitch, n.dur * msPerBeat + LEGATO_MS, humanVel(n));
    else if (player.mode !== 'listen' && !mine && accompOn()) sound.play(n.pitch, n.dur * msPerBeat + LEGATO_MS, accVel(n));
  }
  if (chordsOn()) for (const c of player.song.chords) if (c.t > soundPos && c.t <= pos) playChord(c, msPerBeat);
  soundPos = pos;
});

// ---------- Version ----------
// Geladen ist der Stand aus index.html (meta version, schreibt tools/version.py). version.json ist immer der neueste
// Stand auf dem Server; weichen beide ab, gibt es einen neueren Stand, den der Browser noch nicht geladen hat.
(() => {
  const meta = document.querySelector('meta[name="version"]');
  const fmt = (h, date) => { const d = new Date(date); return `Version ${h} · ${d.toLocaleDateString('de-DE')} ${d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}`; };
  if (meta) $('version').textContent = fmt(meta.content, meta.dataset.date);
  fetch('version.json', { cache: 'no-store' }).then(r => r.json()).then(v => {
    if (!v.hash) return;
    if (!meta) { $('version').textContent = fmt(v.hash, v.date); return; }
    if (v.hash !== meta.content) {
      $('version').innerHTML = `${esc(fmt(meta.content, meta.dataset.date))} · <a href="#" id="reloadNew">neue Version ${esc(v.hash)}, neu laden</a>`;
      $('reloadNew').onclick = e => { e.preventDefault(); location.reload(); };
    }
  }).catch(() => {});
})();
