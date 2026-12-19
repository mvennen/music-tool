// Grundlagen-Übungen. Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RHYTHMS, scheduleTargets, judgeHit, rhythmScore, chord, checkChord, voicing, drillNotes, FINGER_DRILLS, evenness, spider } from '../js/drills.js';

test('Rhythmus: Ziele planen und Schläge bewerten', () => {
  const p = RHYTHMS.find(r => r.id === 'viertel');
  const tg = scheduleTargets(p, 120, 1000, 2); // 500 ms je Viertel
  assert.equal(tg.length, 8); assert.equal(tg[1].ms, 1500);
  const j = judgeHit(tg, 1530, null); assert.equal(j.grade, 'genau'); assert.equal(j.ms, 30);
  j.target.done = true; j.target.dev = j.ms;
  assert.equal(judgeHit(tg, 1530, null), null); // schon getroffen, doppelter Schlag zählt nicht
  assert.equal(judgeHit(tg, 1260, null), null); // zwischen zwei Schlägen
  const s = rhythmScore(tg); assert.equal(s.hit, 1); assert.equal(s.pct, 13);
  const bs = RHYTHMS.find(r => r.id === 'bass-snare');
  const t2 = scheduleTargets(bs, 60, 0, 1);
  assert.equal(judgeHit(t2, 1000, 'tief'), null); // Schlag 2 ist „hoch“
  assert.equal(judgeHit(t2, 1000, 'hoch').grade, 'genau');
});

test('Akkorde erkennen, auch Umkehrungen', () => {
  const c = chord('C'), am = chord('Am'), g7 = chord('G7'), fis = chord('Fism');
  assert.deepEqual(c.pcs, [0, 4, 7]); assert.deepEqual(am.pcs, [9, 0, 4]); assert.deepEqual(g7.pcs, [7, 11, 2, 5]); assert.deepEqual(fis.pcs, [6, 9, 1]);
  assert.equal(checkChord(new Set([60, 64, 67]), c).ok, true);
  assert.equal(checkChord(new Set([64, 67, 72]), c, 0).ok, false); // 1. Umkehrung statt Grundstellung
  assert.equal(checkChord(new Set([64, 67, 72]), c, 1).ok, true);
  assert.deepEqual(checkChord(new Set([60, 63, 67]), c).wrong, [3]);
  assert.deepEqual(voicing(c, 1, 60), [64, 67, 72]);
});

test('Fingerübungen und Gleichmäßigkeit', () => {
  const d = FINGER_DRILLS[0];
  assert.deepEqual(drillNotes(d, 'R').slice(0, 5).map(n => n.pitch), [60, 62, 64, 65, 67]);
  assert.deepEqual(drillNotes(d, 'L').slice(0, 2), [{ pitch: 48, finger: 5 }, { pitch: 50, finger: 4 }]);
  assert.equal(evenness([0, 500, 1000, 1500]).pct, 0);
  assert.equal(spider().length, 24); assert.equal(spider()[0].pitch, 41);
});

import { CAJON_GROOVES, SOUNDS, hitSound, cajonScore } from '../js/drills.js';
import { classify } from '../js/dsp.js';
test('Cajón-Grooves: Schläge im Takt, nur bekannte Schlagarten, aufsteigend', () => {
  const ids = SOUNDS.map(s => s.id);
  for (const g of CAJON_GROOVES) {
    assert.ok(g.hits.every(h => h.t >= 0 && h.t < g.beats && ids.includes(h.voice)), g.id);
    assert.equal(new Set(g.hits.map(h => h.t)).size, g.hits.length, g.id + ': zwei Schläge auf einmal');
  }
});
test('hitSound: ohne Anlernen Bass/Slap nach Schwerpunkt, mit Anlernen nächste Nachbarn', () => {
  assert.equal(hitSound([0, -2], {}, classify), 'bass');
  assert.equal(hitSound([0, 1], {}, classify), 'slap');
  const ex = { tip: [[0, 0], [0, 0.1], [0, -0.1]], slap: [[5, 5], [5, 5.1], [5, 4.9]] };
  assert.equal(hitSound([0, 0.05], ex, classify), 'tip');
});
test('cajonScore zählt richtige Schlagarten', () => {
  const t = [{ voice: 'bass', done: true, dev: 10, sound: 'bass' }, { voice: 'slap', done: true, dev: -10, sound: 'bass' }, { voice: 'tip' }];
  const s = cajonScore(t);
  assert.equal(s.hit, 2); assert.equal(s.right, 1); assert.equal(s.rightPct, 33);
  assert.deepEqual(s.per.slap, { total: 1, hit: 1, right: 0 });
});
