// Aufnahme -> Noten: Aufräumen, Einrasten, MusicXML. Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanNotes, mergeSame, quantize, toMusicXML, guessBpm, guessFifths } from '../js/transcribe.js';

test('Obertöne fallen weg, Grundton und Akkordtöne bleiben', () => {
  const ns = [
    { pitch: 64, start: 1, end: 2, amp: 0.88 }, { pitch: 92, start: 1.01, end: 1.5, amp: 0.34 }, { pitch: 76, start: 1, end: 1.6, amp: 0.38 },
    { pitch: 48, start: 3, end: 4, amp: 0.8 }, { pitch: 52, start: 3, end: 4, amp: 0.75 }, { pitch: 55, start: 3.02, end: 4, amp: 0.7 },
  ];
  assert.deepEqual(cleanNotes(ns, { instrument: 'gitarre' }).map(n => n.pitch), [64, 48, 52, 55]);
  assert.equal(cleanNotes(ns, { instrument: 'gitarre', harmonics: false }).length, 5); // 92 liegt über dem Gitarrenumfang
});

test('doppelt erkannte Töne werden zusammengefasst', () => {
  const m = mergeSame([{ pitch: 47, start: 1, end: 1.5, amp: 0.8 }, { pitch: 47, start: 1.05, end: 2, amp: 0.4 }]);
  assert.equal(m.length, 1); assert.equal(m[0].end, 2);
});

test('Einrasten und MusicXML: Takte, Pausen, Haltebögen', () => {
  const bpm = 60; // 1 Viertel = 1 s
  const ns = quantize([{ pitch: 60, start: 0.02, end: 0.98, amp: 1 }, { pitch: 62, start: 1.01, end: 1.5, amp: 1 }, { pitch: 64, start: 3, end: 5, amp: 1 }], { bpm, grid: 0.25 });
  assert.deepEqual(ns.map(n => [n.q, n.qd]), [[0, 1], [1, 0.5], [3, 2]]);
  const xml = toMusicXML({ title: 'T', bpm, notes: ns, instrument: 'frei' });
  assert.equal((xml.match(/<measure /g) || []).length, 2);
  assert.match(xml, /<tie type="start"\/>/);
  assert.match(xml, /<rest/);
  const g = toMusicXML({ title: 'G', bpm, notes: ns, instrument: 'gitarre' });
  assert.match(g, /<octave-change>-1<\/octave-change>/);
  assert.match(g, /<step>C<\/step><octave>5<\/octave>/); // C4 klingend = C5 notiert
});

test('Tempo und Tonart schätzen', () => {
  const ns = Array.from({ length: 16 }, (_, i) => ({ pitch: [67, 69, 71, 72, 74, 66][i % 6], start: i * 0.5, end: i * 0.5 + 0.4, amp: 1 }));
  assert.equal(guessBpm(ns), 120);
  assert.equal(guessFifths(ns), 1); // G-Dur
});
