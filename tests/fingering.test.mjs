// Prüft die Fingersatz-Automatik an kleinen, frei erfundenen bzw. gemeinfreien Stellen.
// Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addFingering } from '../js/fingering.js';

const P = { C4: 60, D4: 62, E4: 64, F4: 65, G4: 67, A4: 69, B4: 71, C5: 72, D5: 74, E5: 76, F5: 77, G5: 79, A5: 81, B5: 83, C6: 84, D6: 86,
  C3: 48, G3: 55, Bb4: 70 };
// Töne nacheinander, je dur Viertel lang
function line(names, dur = 1, hand = 'R') {
  return names.map((n, i) => ({ t: i * dur, dur, pitch: P[n], hand }));
}
const fingers = notes => addFingering({ notes }).notes.map(n => n.finger);

test('Ode an die Freude: Fünftonlage ohne Unter- oder Übersetzen', () => {
  const f = fingers(line(['E4', 'E4', 'F4', 'G4', 'G4', 'F4', 'E4', 'D4', 'C4', 'C4', 'D4', 'E4', 'E4', 'D4', 'D4']));
  // in einer Lage: höhere Taste = höherer Finger
  const ps = ['E4', 'E4', 'F4', 'G4', 'G4', 'F4', 'E4', 'D4', 'C4', 'C4', 'D4', 'E4', 'E4', 'D4', 'D4'].map(n => P[n]);
  for (let i = 1; i < ps.length; i++) {
    if (ps[i] > ps[i - 1]) assert.ok(f[i] > f[i - 1], `Ton ${i}: ${f}`);
    if (ps[i] < ps[i - 1]) assert.ok(f[i] < f[i - 1], `Ton ${i}: ${f}`);
  }
  assert.equal(f[8], 1, 'C mit dem Daumen');
});

test('fallende Fünftonfolge in Achteln: 5 4 3 2 1', () => {
  assert.deepEqual(fingers(line(['C6', 'B5', 'A5', 'G5', 'F5'], 0.5)), [5, 4, 3, 2, 1]);
});

test('Tonleiter C-Dur aufwärts: Daumenuntersatz nur einmal', () => {
  const f = fingers(line(['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'], 0.25));
  const thumbs = f.filter((x, i) => i > 0 && x === 1).length;
  assert.equal(thumbs, 1, f.join(' '));
  assert.equal(f[0], 1);
});

test('Sprung über mehr als eine Oktave wird Lagenwechsel, keine Spreizung', () => {
  const notes = line(['Bb4', 'D6', 'C6', 'B5', 'A5'], 0.5);
  addFingering({ notes });
  assert.equal(notes[1].shift, true);
  assert.ok(!notes[2].shift && !notes[3].shift);
});

test('Fingersätze aus der Datei bleiben', () => {
  const notes = line(['C4', 'D4', 'E4']);
  notes[1].finger = 4;
  addFingering({ notes });
  assert.equal(notes[1].finger, 4);
});
