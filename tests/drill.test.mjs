// Sprungstellen, Übung „Sprünge üben“ und Zählung. Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addFingering } from '../js/fingering.js';
import { handPositions, jumpSpots } from '../js/handpos.js';
import { Player } from '../js/player.js';

globalThis.cancelAnimationFrame ??= () => {}; // Node hat keine Bildschirm-Frames

// Fünf Töne in C-Lage, dann Sprung in die G-Lage eine Quinte höher
function song() {
  const ps = [60, 62, 64, 65, 67, 79, 77, 76, 74];
  const s = { notes: ps.map((pitch, i) => ({ t: i, dur: 1, pitch, hand: 'R' })), beatsPerMeasure: 4, bpm: 90, tempos: [{ t: 0, bpm: 90 }] };
  addFingering(s);
  s.handPos = handPositions(s);
  return s;
}
const press = (pl, ...ps) => { for (const p of ps) pl.noteOn(p); for (const p of ps) pl.noteOff(p); };

test('Sprungstelle: letzter Ton der alten Lage und erster der neuen', () => {
  const j = jumpSpots(song().handPos);
  assert.equal(j.length, 1);
  assert.deepEqual([j[0].before, j[0].t], [4, 5]);
});

test('Sprünge üben: nur Ton davor und danach, sauber gezählt', () => {
  const s = song(), pl = new Player();
  pl.jumps = jumpSpots(s.handPos);
  pl.load(s);
  pl.setDrill(true);
  assert.deepEqual(pl.steps.map(x => x.t), [4, 5]);
  assert.equal(pl.pos, 4);
  press(pl, 67);
  press(pl, 79);
  assert.deepEqual([pl.stats.jumps, pl.stats.jumpsClean], [1, 1]);
  pl.seek(0);
  press(pl, 67);
  press(pl, 78); // daneben
  press(pl, 79);
  assert.deepEqual([pl.stats.jumps, pl.stats.jumpsClean], [2, 1]);
});

test('ohne Übung zählt der Lernmodus die Sprünge mit', () => {
  const s = song(), pl = new Player();
  pl.jumps = jumpSpots(s.handPos);
  pl.load(s);
  press(pl, 60); press(pl, 62); press(pl, 64); press(pl, 65); press(pl, 67); press(pl, 79);
  assert.deepEqual([pl.stats.jumps, pl.stats.jumpsClean], [1, 1]);
  assert.equal(pl.steps.length, 9);
});
