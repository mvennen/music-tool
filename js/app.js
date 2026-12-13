import { Midi, COLORS } from './midi.js';
import { normalizeSong, parseMusicXML, measureOf } from './song.js';
import { Player } from './player.js';
import { RollView } from './view.js';
import { addFingering } from './fingering.js';
import { noteName } from './song.js';

const $ = id => document.getElementById(id);
const midi = new Midi();
const player = new Player();
const view = new RollView($('roll'));
player.tempo = +$('tempo').value;

// ---------- Lied laden ----------
function loadSong(song) {
  addFingering(song);
  player.load(song);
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

$('file').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const text = await f.text();
    loadSong(/\.json$/i.test(f.name) ? normalizeSong(JSON.parse(text)) : parseMusicXML(text));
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
  midi.keyLed(e.detail, COLORS.wrong);
  setTimeout(() => { litKeys.delete(e.detail); midi.keyLed(e.detail, 0); update(); }, 350);
});
player.addEventListener('finished', () => {
  saveProgress();
  midi.notify('Geschafft!', statsText());
});

// ---------- Bedienung ----------
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x === b));
  player.setMode(b.dataset.mode);
  $('play').disabled = b.dataset.mode !== 'play' || !player.song;
});
document.querySelectorAll('[data-hands]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-hands]').forEach(x => x.classList.toggle('on', x === b));
  player.setHands(b.dataset.hands.split(''));
});
$('tempo').oninput = e => { player.tempo = +e.target.value; $('tempoVal').textContent = Math.round(player.tempo * 100) + ' %'; };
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
  const want = new Map(player.held.map(n => [n.pitch, n.hand === 'R' ? COLORS.rightHold : COLORS.leftHold]));
  for (const n of player.expected) want.set(n.pitch, n.hand === 'R' ? COLORS.right : COLORS.left);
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

// ---------- Fortschritt (vorerst nur in diesem Browser) ----------
function saveProgress() {
  try {
    const key = 'progress:' + player.song.title;
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    list.push({ date: new Date().toISOString(), mode: player.mode, hands: player.hands.join(''), tempo: player.tempo, ...player.stats });
    localStorage.setItem(key, JSON.stringify(list));
  } catch { /* Speichern ist optional */ }
}
