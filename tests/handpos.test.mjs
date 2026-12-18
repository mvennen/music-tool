// Handlagen aus Fingersätzen. Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addFingering } from '../js/fingering.js';
import { handPositions, positionsAt, fillKeys } from '../js/handpos.js';

const line = (ps, dur = 1, hand = 'R') => ps.map((pitch, i) => ({ t: i * dur, dur, pitch, hand }));

test('fehlende Finger liegen auf den weißen Nachbartasten', () => {
  assert.deepEqual(fillKeys({ 1: 60 }, 'R'), [60, 62, 64, 65, 67]);
  assert.deepEqual(fillKeys({ 1: 60 }, 'L'), [60, 59, 57, 55, 53]);
  assert.deepEqual(fillKeys({ 3: 64 }, 'R'), [60, 62, 64, 65, 67]);
  assert.deepEqual(fillKeys({ 1: 60, 5: 72 }, 'R'), [60, 62, 64, 65, 72]);
  assert.deepEqual(fillKeys({ 1: 60, 2: 61 }, 'R'), [60, 61, 62, 64, 65]);
});

test('Fünftonmelodie bleibt eine Lage, Sprung macht eine neue', () => {
  const song = { notes: [...line([64, 64, 65, 67, 67, 65, 64, 62, 60]), ...line([79, 77, 76, 74, 72], 1).map(n => ({ ...n, t: n.t + 9 }))] };
  addFingering(song);
  const pos = handPositions(song).R;
  const big = pos.filter(p => !p.small);
  assert.equal(big.length, 2);
  assert.deepEqual(pos.at(-2).keys, [60, 62, 64, 65, 67]);
  assert.deepEqual(big[1].keys, [72, 74, 76, 77, 79]);
  assert.equal(big[1].t, 9);
});

test('nächste Lage erscheint mit Vorlauf, aber erst nach dem letzten Ton der alten', () => {
  const list = [{ t: 0, lastOnset: 3 }, { t: 6, lastOnset: 8 }];
  assert.equal(positionsAt(list, 2, 2).next, null);         // alte Lage spielt noch
  assert.equal(positionsAt(list, 3, 2).next, null);         // letzter Ton, aber 3 Viertel vorher
  assert.equal(positionsAt(list, 4, 2).next, list[1]);      // 2 Viertel vorher
  assert.equal(positionsAt(list, 3, Infinity).next, list[1]); // Lernen: ab dem letzten Ton der alten Lage
  assert.equal(positionsAt(list, -1, 2).next, list[0]);     // vor dem Liedanfang: Startlage
  assert.equal(positionsAt(list, 6, 2).current, list[1]);
});

test('fehlende Finger folgen der Tonart (c-Moll: Es statt E)', () => {
  const song = { keys: [{ t: 0, fifths: -3, mode: 'minor' }], notes: [{ t: 0, dur: 1, pitch: 60, hand: 'R', finger: 1 }] };
  assert.deepEqual(handPositions(song).R[0].keys, [60, 62, 63, 65, 67]);
});
