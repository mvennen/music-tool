import { Midi, COLORS, LEVELS, ledColor } from './midi.js';
import { settings, progress, library, accuracy } from './storage.js';
import { normalizeSong, parseMusicXML, measureOf } from './song.js';
import { Player } from './player.js';
import { RollView } from './view.js';
import { addFingering } from './fingering.js';
import { noteName } from './song.js';

const $ = id => document.getElementById(id);
const midi = new Midi();
const player = new Player();
const view = new RollView($('roll'));
let cfg = settings.get();
player.tempo = cfg.tempo; $('tempo').value = cfg.tempo;
player.mode = cfg.mode; player.hands = cfg.hands.split('');
document.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x.dataset.mode === cfg.mode));
document.querySelectorAll('[data-hands]').forEach(x => x.classList.toggle('on', x.dataset.hands === cfg.hands));

// ---------- Lied laden ----------
function loadSong(song) {
  addFingering(song);
  player.load(song);
  cfg = settings.set({ lastSong: song.title });
  runStart = Date.now();
  $('songTitle').textContent = song.title;
  $('songSub').textContent = [song.titleOriginal, song.composer, song.level ? 'Stufe ' + song.level : ''].filter(Boolean).join(' · ') || ' ';
  $('play').disabled = player.mode !== 'play';
  midi.notify(song.title, 'Bereit');
  lastMeasure = -1;
  update();
}

$('demo').onclick = async () => {
  const res = await fetch('songs/ode-an-die-freude.json');
  loadSong(normalizeSong(await res.json()));
};
async function loadDemo() { const res = await fetch('songs/ode-an-die-freude.json'); return normalizeSong(await res.json()); }

$('file').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const text = await f.text();
    const song = /\.json$/i.test(f.name) ? normalizeSong(JSON.parse(text)) : parseMusicXML(text);
    library.put(song);
    loadSong(song);
  } catch (err) { $('songSub').textContent = 'Konnte die Datei nicht lesen: ' + err.message; }
  e.target.value = '';
};

// ---------- MIDI ----------
$('connect').onclick = async () => {
  try {
    await midi.connect();
  } catch (err) {
    $('midiState').textContent = err.name === 'SecurityError' || err.name === 'NotAllowedError' ? 'MIDI nicht erlaubt' : err.message;
  }
};
midi.addEventListener('ports', e => {
  const sl = e.detail.some(n => /mkiii|sl mk/i.test(n));
  $('midiState').textContent = sl ? 'SL MkIII verbunden' : (e.detail.length ? 'Verbunden: ' + e.detail[0] : 'Kein Keyboard gefunden');
  $('midiState').classList.toggle('ok', e.detail.length > 0);
  litKeys.clear(); midi.clearKeyLeds(); update();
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
  if (e.target.tagName === 'INPUT') return;
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  if (e.code === 'ArrowLeft') { e.preventDefault(); player.back(); }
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

(function loop() { view.draw(player); requestAnimationFrame(loop); })();

// ---------- Erfolge ----------
let runStart = Date.now();
function saveProgress() {
  if (!player.song) return;
  progress.add(player.song.title, {
    date: new Date().toISOString(), mode: player.mode, hands: player.hands.join(''),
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
    const lastTxt = last ? `${new Date(last.date).toLocaleDateString('de-DE')} · ${last.mode === 'play' ? 'Spielen' : 'Lernen'} · ${HANDS[last.hands] || last.hands} · ${Math.round(last.tempo * 100)} % · ${accuracy(last)} %` : 'noch nicht gespielt';
    return `<li><div><b>${esc(t)}</b><span class="mute">${runs.length} Durchgänge · beste Trefferquote ${best} %<br>Zuletzt: ${esc(lastTxt)}</span></div>${lib[t] ? `<button data-open="${esc(t)}">Öffnen</button>` : ''}</li>`;
  }).join('') : '<li class="mute">Noch keine Erfolge. Spiel ein Lied bis zum Ende.</li>';
}
$('progressList').onclick = e => {
  const t = e.target.closest('[data-open]')?.dataset.open;
  if (t && library.get(t)) { loadSong(normalizeSong(library.get(t))); $('progressDlg').close(); }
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

// Zuletzt geöffnetes Lied wieder laden
(async () => {
  const saved = cfg.lastSong && library.get(cfg.lastSong);
  if (saved) loadSong(normalizeSong(saved));
  else if (cfg.lastSong === 'Ode an die Freude') loadSong(await loadDemo());
})();
