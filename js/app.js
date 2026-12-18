import { Midi, COLORS, HAND_LED, LEVELS, ledColor, PAD_LED, PADS_UP_LED, PADS_DOWN_LED } from './midi.js';
import { settings, progress, library, accuracy, songPrefs, bookShelf, exportAll, importAll } from './storage.js';
import { measureOf, songLength, velocityAt } from './song.js';
import { Player } from './player.js';
import { RollView } from './view.js';
import { SheetView } from './sheet.js';
import { addFingering } from './fingering.js';
import { handPositions, positionsAt, jumpSpots } from './handpos.js';
import { noteName } from './song.js';
import { toPackage, levelSong, checkPackage, KEY_RANGE, readSongFile, songContainer, fileNameFor } from './songfile.js';
import { previewPng } from './preview.js';
import { readZip, writeZip, isZip, text as zipText } from './zip.js';
import { isBook, readBook, bookZip, bookFileName } from './bookfile.js';
import { keyOptions, registerOptions } from './transpose.js';
import { Sound } from './sound.js';
import { Link } from './link.js';

const $ = id => document.getElementById(id);
const midi = new Midi();
const player = new Player();
const view = new RollView($('roll'));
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
// pkg: Lied-Paket mit Stufen (songfile.js); levelIdx: Index in pkg.levels; keyIdx: Index in keyOpts;
// regOpts/regIdx: Lagen (Oktaven pro Hand), passend zur gewählten Tonart
let pkg = null, levelIdx = 0, keyOpts = [], keyIdx = 0, regOpts = [], regIdx = 0, pkgSongs = [];

function openPackage(p) {
  pkg = p;
  const prefs = songPrefs.get(pkg.title) || {};
  pkgSongs = pkg.levels.map(l => levelSong(pkg, l.level));
  keyOpts = pkgSongs.length ? keyOptions(pkgSongs, KEY_RANGE) : [];
  keyIdx = Math.max(0, keyOpts.findIndex(o => o.semis === prefs.semis && o.steps === prefs.steps));
  fillRegisters(prefs);
  levelIdx = Math.max(0, pkg.levels.findIndex(l => l.level === prefs.level)); // ohne Vorgabe: leichteste Stufe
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

function fillLevelControls() {
  const n = pkg.levels.length;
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
  const k = keyOpts[keyIdx] || { semis: 0, steps: 0 }, g = regOpts[regIdx] || { r: 0, l: 0 };
  return { semis: k.semis, steps: k.steps, r: g.r, l: g.l };
}

// Zeigt die gewählte Stufe in der gewählten Tonart. keepPlace: im selben Takt bleiben.
function showLevel(keepPlace) {
  const lv = pkg.levels[levelIdx];
  const tr = currentTransform();
  const measure = keepPlace && player.song ? measureOf(player.song, player.pos) : 0;
  const song = levelSong(pkg, lv?.level, tr);
  addFingering(song, { span: cfg.handSpan });
  song.handPos = handPositions(song, { span: cfg.handSpan });
  player.jumps = jumpSpots(song.handPos);
  player.target = (songPrefs.get(pkg.title) || {}).target || null;
  player.load(song);
  if (measure) player.seek(measure * song.beatsPerMeasure);
  runStart = Date.now();
  $('songTitle').textContent = song.title;
  $('songSub').textContent = [song.titleOriginal, song.composer].filter(Boolean).join(' · ') || ' ';
  $('levelName').textContent = lv ? `${lv.level} · ${lv.name}` : '–';
  $('level').title = lv?.description || '';
  const warn = checkPackage(pkg, tr);
  $('songWarn').hidden = !warn.length; $('songWarn').textContent = warn.join(' ');
  $('play').disabled = player.mode === 'learn';
  $('sheetMsg').textContent = song.xml ? '' : 'Für dieses Lied gibt es kein Notenblatt. Lieder mit Stufen oder MusicXML-Dateien haben eins.';
  sheet.load(song.xml, sheetOpts()).catch(err => { $('sheetMsg').textContent = 'Notenblatt konnte nicht angezeigt werden: ' + err.message; });
  midi.notify(song.title, lv ? `Stufe ${lv.level} ${lv.name}` : 'Bereit');
  sendSong();
  syncChordBox();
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
function sheetOpts() { return { layout: cfg.view === 'combined' ? cfg.combo : 'staves', colors: cfg.handColors }; }
function setView(v) {
  cfg = settings.set({ view: v });
  document.querySelectorAll('[data-view]').forEach(x => x.classList.toggle('on', x.dataset.view === v));
  $('main').classList.toggle('sheet', isSheet(v));
  $('comboBox').hidden = v !== 'combined';
  $('colorBox').hidden = !isSheet(v);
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
    if (p.levels.length) levelSong(p, p.levels[0].level); // prüft, ob die Datei lesbar ist
    openPackage(p);
    const r = await library.put(p);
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
const PEDAL_ACTIONS = { back: () => player.back(), mark: () => prevMark(), start: () => toStart(), play: () => togglePlay() };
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
  view.draw(player);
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
let runStart = Date.now();
function saveProgress() {
  if (!player.song) return;
  progress.add(player.song.title, {
    date: new Date().toISOString(), mode: player.mode, hands: player.hands.join(''),
    level: player.song.level, key: [keyOpts[keyIdx]?.label, regIdx ? regOpts[regIdx]?.label : ''].filter(Boolean).join(', '),
    drill: player.drill || undefined, tempo: player.tempo, seconds: Math.round((Date.now() - runStart) / 1000), ...player.stats,
  });
  player.stats = { hits: 0, misses: 0, wrong: 0, jumps: 0, jumpsClean: 0 };
  runStart = Date.now();
}

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HANDS = { R: 'Melodie', L: 'Bass', RL: 'beide Hände' };
async function renderProgress() {
  const all = progress.all();
  const lib = Object.fromEntries((await library.all()).map(e => [e.title, true]));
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
async function openSaved(title) {
  const saved = await library.get(title);
  if (!saved) return false;
  openPackage(toPackage(saved));
  library.touch(title);
  return true;
}
$('progressList').onclick = async e => {
  const t = e.target.closest('[data-open]')?.dataset.open;
  if (t && await openSaved(t)) $('progressDlg').close();
};
$('progressBtn').onclick = async () => { await renderProgress(); $('progressDlg').showModal(); };

// ---------- Meine Lieder ----------
// Kennzahlen eines Lieds (aus dem Original bzw. der höchsten Stufe), zwischengespeichert pro Paket
const statsCache = new WeakMap();
function songStats(p) {
  if (statsCache.has(p)) return statsCache.get(p);
  let st = null;
  try {
    const top = p.levels?.length ? levelSong(p, p.levels[p.levels.length - 1].level) : levelSong(p);
    const easy = p.levels?.length ? levelSong(p, p.levels[0].level) : null;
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

// Meine Lieder, nach Büchern gruppiert, mit Details
let shelf = [];
const bookOptions = cur => `<option value="">Kein Buch</option>` + shelf.map(b => `<option value="${esc(b.name)}"${b.name === cur ? ' selected' : ''}>${esc(b.name)}</option>`).join('') + `<option value="__new__">+ Neues Buch …</option>`;
async function renderSongs() {
  const list = await library.all();
  shelf = await bookShelf.all();
  const runsAll = progress.all();
  if (!list.length && !shelf.length) { $('songList').innerHTML = '<li class="mute">Noch keine Lieder gespeichert. Lade eins mit „Lied öffnen“, dann steht es hier.</li>'; return; }
  // Im Buch in Buchreihenfolge (beim Einlesen eines Buchpakets gesetzt), sonst nach Seite, dann Titel
  const inBook = name => list.filter(e => e.book === name)
    .sort((a, b) => (a.bookOrder ?? a.pkg?.page ?? 1e9) - (b.bookOrder ?? b.pkg?.page ?? 1e9) || a.title.localeCompare(b.title, 'de'));
  const groups = [...shelf.map(b => [b, inBook(b.name)]), [null, list.filter(e => !e.book || !shelf.some(b => b.name === e.book))]]
    .filter(([b, l]) => b || l.length);
  $('songList').innerHTML = groups.map(([book, items]) => (book
    ? `<li class="book">${book.cover ? `<img class="cover" src="${book.cover}" alt="">` : '<span class="cover none">📖</span>'}<div><b>${esc(book.name)}</b><span class="mute">${items.length} ${items.length === 1 ? 'Lied' : 'Lieder'}${book.info ? ' · ' + esc(book.info.split('\n')[0]) : ''}</span></div><button data-editbook="${esc(book.name)}">Buch bearbeiten</button></li>`
    : `<li class="book"><span class="cover none"></span><div><b>Ohne Buch</b><span class="mute">${items.length} ${items.length === 1 ? 'Lied' : 'Lieder'}</span></div></li>`)
    + (items.length ? '' : '<li class="mute">Noch keine Lieder in diesem Buch. Wähle bei einem Lied unten dieses Buch aus.</li>')
    + items.map(e => {
    const p = e.pkg;
    const sub = [e.book && p.page ? `S. ${p.page}` : '', p.titleOriginal, p.composer].filter(Boolean).join(' · ');
    const st = songStats(p);
    const runs = runsAll[e.title] || [];
    const best = runs.reduce((m, r) => Math.max(m, accuracy(r)), 0);
    const practice = runs.reduce((m, r) => m + (r.seconds || 0), 0);
    const last = runs.length ? new Date(runs[runs.length - 1].date).toLocaleDateString('de-DE') : null;
    const cur = pkg?.title === e.title ? ' · gerade offen' : '';
    const details = [
      st ? `${st.measures} Takte · etwa ${fmtMin(st.minutes)} bei ${st.bpm} BPM` : null,
      st ? `${st.notes} Noten im Original (rechts ${st.right}, links ${st.left})${st.easyNotes !== null ? ` · Stufe 1: ${st.easyNotes}` : ''}` : null,
      p.levels?.length ? `${p.levels.length} Stufen` : 'ohne Stufen',
      `${runs.length}× gespielt${runs.length ? ` · beste Trefferquote ${best} % · zuletzt ${last} · geübt ${Math.round(practice / 60)} min` : ''}`,
      `${(e.marks || []).length} Marken · gespeichert am ${new Date(e.added).toLocaleDateString('de-DE')}`,
      p.source ? `Quelle: ${p.source}` : null,
      ...(p.info ? p.info.split('\n') : []),
    ].filter(Boolean).map(esc).join('<br>')
      + (p.lyrics?.length ? '<br><b>Weitere Strophen</b><br>' + p.lyrics.map(esc).join('<br>') : '');
    const vers = e.versions.length > 1 ? ` · Version ${e.active} von ${e.versions.length}` : '';
    const vlist = '<ul class="versions">' + e.versions.map(v => `<li${v.id === e.active ? ' class="on"' : ''}><span>Version ${v.id} · ${new Date(v.added).toLocaleDateString('de-DE')}`
      + ` · ${v.pkg.levels?.length || 0} Stufen${v.pkg.source ? ' · ' + esc(v.pkg.source) : ''}${v.note ? ' · ' + esc(v.note) : ''}</span>`
      + (v.id === e.active ? '<b>aktiv</b>' : `<button class="small" data-act="${esc(e.title)}" data-ver="${v.id}">Aktiv setzen</button><button class="small" data-delver="${esc(e.title)}" data-ver="${v.id}">Löschen</button>`)
      + '</li>').join('') + '</ul>';
    return `<li><div><b>${esc(e.title)}</b><span class="mute">${sub ? esc(sub) + '<br>' : ''}${runs.length}× gespielt${vers}${cur}</span>`
      + `<details><summary>Details und Versionen</summary><span class="mute">${details}</span>${vlist}</details></div>`
      + `<div class="row"><select data-book="${esc(e.title)}" title="Buch">${bookOptions(e.book || '')}</select><button data-open="${esc(e.title)}" class="pri">Öffnen</button><button data-dl="${esc(e.title)}" title="Als Liedpaket (.mxl) mit allen Stufen, Bildern und Vorschaubild; MuseScore öffnet das Original">Herunterladen</button><button data-del="${esc(e.title)}">Löschen</button></div></li>`;
  }).join('')).join('');
}
$('songList').onchange = async e => {
  const t = e.target.dataset.book;
  if (t === undefined) return;
  if (e.target.value === '__new__') { openBookDlg(null, t); return; }
  await library.setMeta(t, { book: e.target.value || null });
  renderSongs();
};
$('songList').onclick = async e => {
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
    try { download(await packSong(toPackage(p)), fileNameFor(p)); }
    catch (err) { $('libMsg').textContent = 'Konnte das Lied nicht packen: ' + err.message; }
    dl.disabled = false; dl.textContent = 'Herunterladen';
    return;
  }
  const edit = e.target.closest('[data-editbook]')?.dataset.editbook;
  if (edit !== undefined) { openBookDlg(edit); return; }
  const open = e.target.closest('[data-open]')?.dataset.open;
  if (open && await openSaved(open)) { $('songsDlg').close(); return; }
  const del = e.target.closest('[data-del]');
  if (!del) return;
  if (!del.dataset.armed) { del.dataset.armed = '1'; del.textContent = 'Wirklich löschen?'; return; }
  await library.remove(del.dataset.del);
  renderSongs();
};

// ---------- Buch anlegen und bearbeiten ----------
let bookEdit = { name: null, song: null, cover: null, meta: null };
async function openBookDlg(name, song = null) {
  const b = name ? (await bookShelf.get(name)) || { name } : { name: '' };
  bookEdit = { name, song, cover: b.cover || null, meta: b.meta || null };
  $('bookDl').hidden = !name; $('bookDl').disabled = false; $('bookDl').textContent = 'Buch herunterladen';
  $('bookDlgTitle').textContent = name ? 'Buch bearbeiten' : 'Neues Buch';
  $('bookName').value = b.name || '';
  $('bookInfo').value = b.info || '';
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
  await bookShelf.save({ name, info: $('bookInfo').value.trim(), cover: bookEdit.cover, ...(bookEdit.meta ? { meta: bookEdit.meta } : {}) }, bookEdit.name);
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
      out.push({ pkg: p, page: p.page ?? null, blob: await packSong(p) });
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
    const other = await library.entry(s.pkg.title);
    if (other?.book && other.book !== book.name) s.pkg = { ...s.pkg, title: `${s.pkg.title} (${book.meta?.short || book.name})` };
    const r = await library.put(s.pkg);
    if (r.isNew) fresh++;
    await library.setMeta(s.pkg.title, { book: book.name, bookOrder: s.order });
  }
  if (songs[0] && !pkg) openPackage(songs[0].pkg);
  say(`Buch „${book.name}“ eingelesen: ${songs.length} Lieder (${fresh} neu oder geändert)`
    + (skipped.length ? `, ${skipped.length} Datei(en) fehlten im Paket` : '') + '. Du findest es unter „Lieder“.');
}

// ---------- Lied und Liederbuch als Datei ----------
function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function packSong(p) {
  const orig = p.levels?.length ? p.levels.reduce((a, b) => (b.level > a.level ? b : a)) : null;
  const preview = orig ? await previewPng(orig.musicxml) : null;
  return songContainer(p, { preview });
}
// Liederbuch = ZIP: liederbuch.json (Bücher, Marken, Erfolge, Einstellungen) und je Liedversion ein Liedpaket (.mxl)
$('libExport').onclick = async () => {
  const all = await exportAll();
  const entries = [], songs = [];
  let n = 0;
  const total = all.songs.reduce((m, x) => m + x.versions.length, 0);
  for (const [si, e] of all.songs.entries()) {
    const { versions, pkg: _p, ...meta } = e;
    const folder = `lieder/${String(si + 1).padStart(3, '0')}-${fileNameFor(e).replace(/\.mxl$/, '')}`;
    const vs = [];
    for (const v of versions) {
      $('libMsg').textContent = `Packe Lied ${++n} von ${total} …`;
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
  const blob = await writeZip([{ name: 'liederbuch.json', data: JSON.stringify(data) }, ...entries]);
  download(blob, `liederbuch-${new Date().toISOString().slice(0, 10)}.zip`);
  $('libMsg').textContent = `Heruntergeladen (${Math.round(blob.size / 1024)} KB, ${total} Liedpakete).`;
};
$('libImport').onchange = async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  try {
    let buf = new Uint8Array(await f.arrayBuffer()), data;
    if (isZip(buf)) {
      const files = await readZip(buf);
      if (isBook(files)) { await importBook(files, msg => { $('libMsg').textContent = msg; }); renderSongs(); return; }
      if (!files.has('liederbuch.json')) {
        // ein einzelnes Liedpaket hier eingelesen: wie „Lied öffnen“ speichern
        const p = await readSongFile(f.name, buf);
        await library.put(p); renderSongs();
        $('libMsg').textContent = `„${p.title}“ gespeichert.`; return;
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
      data = JSON.parse(new TextDecoder().decode(buf));
    }
    const r = await importAll(data);
    const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
    $('libMsg').textContent = `Eingelesen: ${n(r.songsNew, 'neues Lied', 'neue Lieder')}, ${n(r.versionsNew, 'neue Version', 'neue Versionen')}, ${n(r.booksNew, 'neues Buch', 'neue Bücher')}. Vorhandenes bleibt erhalten.`;
    renderSongs();
  } catch (err) { $('libMsg').textContent = 'Konnte die Datei nicht einlesen: ' + err.message; }
};
$('songsBtn').onclick = async () => { await renderSongs(); $('songsDlg').showModal(); };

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
const PEDAL_LABELS = [['back', 'Takt zurück'], ['mark', 'Zur Marke (2× = Marke davor)'], ['start', 'Zum Anfang'], ['play', 'Start/Stopp'], ['sustain', 'Haltepedal (Sustain)'], ['off', 'Nichts']];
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

// Automatisch verbinden wie im FM-1-Projekt: Chrome fragt einmal nach der Erlaubnis und merkt sie sich
setView(cfg.view);
connectMidi();

// Zuletzt geöffnetes Lied wieder laden
(async () => {
  try {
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
