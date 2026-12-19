// Audio-Auswertung mit künstlichen Signalen. Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detectPitch, magnitudes, checkNotes, matchChord, chroma, OnsetDetector, hitFeatures, classify, midiToHz, hzToMidi } from '../js/dsp.js';
import { chordByName, chordNotes, TEMPLATES } from '../js/guitar.js';

const SR = 48000;
let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
// Gezupfte Saite: Obertöne mit abnehmender Stärke, zweiter Oberton lauter (wie bei Gitarre oft)
function pluck(midi, n, t0 = 0, amp = 0.3) {
  const out = new Float32Array(n), f = midiToHz(midi);
  const h = [1, 1.4, 0.6, 0.4, 0.25, 0.15];
  for (let i = 0; i < n; i++) {
    const t = i / SR + t0;
    let v = 0;
    h.forEach((a, k) => { v += a * Math.sin(2 * Math.PI * f * (k + 1) * t + k); });
    out[i] = amp * v * Math.exp(-t * 2) / 3;
  }
  return out;
}
const mix = (...bs) => { const o = new Float32Array(bs[0].length); for (const b of bs) for (let i = 0; i < o.length; i++) o[i] += b[i]; return o; };
const noise = (n, a = 0.002) => Float32Array.from({ length: n }, () => a * rnd());

test('Tonhöhe: tiefe E-Saite und Kammerton, auch mit lautem Oberton', () => {
  for (const m of [40, 45, 52, 64, 69, 84]) {
    const { hz, clarity } = detectPitch(mix(pluck(m, 2048), noise(2048)), SR);
    assert.ok(Math.abs(hzToMidi(hz) - m) < 0.1, `MIDI ${m}: ${hz.toFixed(2)} Hz`);
    assert.ok(clarity > 0.8);
  }
});

test('Stille ergibt keine Tonhöhe', () => {
  assert.equal(detectPitch(new Float32Array(2048), SR).hz, 0);
});

test('Griffprüfung: G-Dur passt, C-Dur nicht; fehlende Saite wird gemeldet', () => {
  const n = 8192;
  const g = chordNotes(chordByName('G'));
  const sig = mix(...g.map(x => pluck(x.midi, n, 0.05, 0.2)), noise(n));
  const mag = magnitudes(sig, n);
  const good = checkNotes(mag, SR, n, g.map(x => x.midi));
  assert.ok(good.notes.every(x => x.ok), JSON.stringify(good.notes));
  const c = chordNotes(chordByName('C'));
  const bad = checkNotes(mag, SR, n, c.map(x => x.midi));
  assert.ok(bad.score < good.score * 0.6, `${bad.score} vs ${good.score}`);
  // D-Saite (D3 = 50) fehlt
  const partial = mix(...g.filter(x => x.midi !== 50).map(x => pluck(x.midi, n, 0.05, 0.2)), noise(n));
  const res = checkNotes(magnitudes(partial, n), SR, n, g.map(x => x.midi));
  assert.equal(res.notes.find(x => x.midi === 50).ok, false, JSON.stringify(res.notes));
  assert.ok(res.notes.filter(x => x.midi !== 50).every(x => x.ok));
});

test('freie Akkorderkennung erkennt Am und D', () => {
  const n = 8192;
  for (const name of ['Am', 'D', 'E']) {
    const notes = chordNotes(chordByName(name));
    const mag = magnitudes(mix(...notes.map(x => pluck(x.midi, n, 0.05, 0.2)), noise(n)), n);
    assert.equal(matchChord(chroma(mag, SR, n), TEMPLATES).name, name);
  }
});

test('Anschläge werden mit kleinem Zeitfehler gefunden', () => {
  const len = SR * 2, sig = noise(len, 0.001);
  const at = [0.25, 0.6, 0.85, 1.3, 1.7].map(s => Math.round(s * SR));
  for (const a of at) for (let i = 0; i < 3000; i++) sig[a + i] += 0.5 * Math.exp(-i / 400) * Math.sin(i * 0.05) + 0.1 * rnd() * Math.exp(-i / 100);
  const det = new OnsetDetector(SR);
  const found = [];
  for (let i = 0; i < len; i += 512) found.push(...det.push(sig.subarray(i, i + 512)));
  assert.equal(found.length, at.length, JSON.stringify(found));
  found.forEach((f, i) => assert.ok(Math.abs(f.frame - at[i]) < SR * 0.012, `${f.frame} vs ${at[i]}`));
});

test('Schlagarten: Bass (tief) und Slap (hell) nach Anlernen unterscheidbar', () => {
  const hit = kind => Float32Array.from({ length: 2048 }, (_, i) => kind === 'bass'
    ? 0.6 * Math.exp(-i / 600) * Math.sin(2 * Math.PI * (80 + 20 * rnd() * 0.1) * i / SR) + 0.01 * rnd()
    : 0.4 * Math.exp(-i / 200) * (rnd() + 0.3 * Math.sin(2 * Math.PI * 400 * i / SR)));
  const ex = { bass: [], slap: [] };
  for (let i = 0; i < 8; i++) { ex.bass.push(hitFeatures(hit('bass'), SR)); ex.slap.push(hitFeatures(hit('slap'), SR)); }
  for (let i = 0; i < 10; i++) {
    assert.equal(classify(hitFeatures(hit('bass'), SR), ex).label, 'bass');
    assert.equal(classify(hitFeatures(hit('slap'), SR), ex).label, 'slap');
  }
});
