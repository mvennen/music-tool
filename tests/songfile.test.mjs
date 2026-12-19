// Liedpakete: Umrechnung der alten Stufen 1–5 auf Komplexität 1–10 und Instrumente. Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { migrateLevels, toPackage, instrumentLevels, originalLevel, packageInstruments } from '../js/songfile.js';
import { estimateComplexity } from '../js/complexity.js';

const old = [1, 2, 3, 4, 5].map(n => ({ level: n, name: 'Stufe ' + n, musicxml: '<x/>' }));

test('alte Stufen werden streng steigend auf 1–10 umgerechnet, Stufe 5 ist Original', () => {
  const m = migrateLevels(old);
  assert.deepEqual(m.map(l => l.oldLevel), [1, 2, 3, 4, 5]);
  for (let i = 1; i < m.length; i++) assert.ok(m[i].level > m[i - 1].level);
  assert.ok(m.every(l => l.level >= 1 && l.level <= 10));
  assert.equal(m[4].kind, 'original');
  assert.equal(m[0].kind, 'vereinfacht');
});

test('toPackage setzt Instrument Klavier und Skala 10', () => {
  const p = toPackage({ format: 'musiktool-lied', version: 2, title: 'T', levels: old });
  assert.equal(p.scale, 10);
  assert.deepEqual(packageInstruments(p), ['klavier']);
  assert.equal(instrumentLevels(p, 'klavier').length, 5);
  assert.equal(originalLevel(p, 'klavier').oldLevel, 5);
  assert.equal(instrumentLevels(p, 'gitarre').length, 0);
});

test('Gitarren-Stufen bleiben neben Klavier erhalten', () => {
  const p = toPackage({ format: 'musiktool-lied', version: 2, scale: 10, title: 'T', levels: [
    { level: 6, instrument: 'klavier', kind: 'original', musicxml: '<x/>' },
    { level: 2, instrument: 'gitarre', kind: 'vereinfacht', musicxml: '<x/>' },
    { level: 4, instrument: 'gitarre', kind: 'original', musicxml: '<x/>' },
  ] });
  assert.deepEqual(packageInstruments(p), ['klavier', 'gitarre']);
  assert.equal(originalLevel(p, 'gitarre').level, 4);
});

test('Komplexität: einstimmige Viertelmelodie ist leicht, zweihändig mit Akkorden schwerer', () => {
  const mel = { bpm: 90, notes: Array.from({ length: 32 }, (_, i) => ({ pitch: 60 + (i % 5), t: i, dur: 1, hand: 'R' })) };
  const both = { bpm: 90, notes: mel.notes.flatMap(n => [n, { ...n, pitch: 48, hand: 'L' }, { ...n, pitch: 52, hand: 'L' }]) };
  const a = estimateComplexity(mel), b = estimateComplexity(both);
  assert.ok(a <= 2, 'Melodie ' + a);
  assert.ok(b > a, `beide ${b} > ${a}`);
});
