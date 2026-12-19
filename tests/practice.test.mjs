// Problemstellen, Verlauf, Übungszeit, Vorschläge, Speicher begrenzen und Schleife. Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { problemSpots, dailyAccuracy, practiceTime, suggestions, compactRuns, runCount } from '../js/practice.js';
import { Player } from '../js/player.js';

globalThis.cancelAnimationFrame ??= () => {}; // Node hat keine Bildschirm-Frames

const run = (date, bars, extra = {}) => {
  const s = [0, 0, 0];
  for (const b of Object.values(bars || {})) b.forEach((v, i) => { s[i] += v; });
  return { date: date + 'T12:00:00', mode: 'learn', hands: 'RL', level: 3, scale: 10, instrument: 'klavier', seconds: 60,
    hits: s[0], wrong: s[1], misses: s[2], ...(bars ? { bars } : {}), ...extra };
};

test('Problemstellen: schlechteste Takte zuerst, Nachbarn gehören zusammen', () => {
  const clean = { 0: [4, 0, 0], 1: [4, 0, 0], 2: [4, 0, 0], 3: [4, 0, 0], 4: [4, 0, 0], 5: [4, 0, 0], 6: [4, 0, 0], 7: [4, 0, 0] };
  const runs = [
    run('2026-12-01', { ...clean, 2: [4, 3, 0], 3: [4, 2, 0], 6: [4, 1, 0] }),
    run('2026-12-02', { ...clean, 2: [4, 4, 0], 3: [4, 1, 0], 6: [4, 1, 0] }),
  ];
  const spots = problemSpots(runs, { level: 3, instrument: 'klavier' });
  assert.deepEqual(spots.map(s => [s.a, s.b]), [[2, 3], [6, 6]]);
  assert.ok(spots[0].rate > spots[1].rate);
  assert.equal(spots[0].acc, Math.round(100 * (1 - spots[0].rate)));
  // andere Stufe: nichts
  assert.deepEqual(problemSpots(runs, { level: 5, instrument: 'klavier' }), []);
});

test('Problemstellen: neuere Durchgänge zählen mehr, alte Ausrutscher verschwinden', () => {
  const ok = { 0: [4, 0, 0], 1: [4, 0, 0] };
  // Takt 1 war früher schlecht und sitzt jetzt, Takt 2 ist erst zuletzt schlecht
  const runs = [run('2026-12-01', { 0: [4, 4, 0], 1: [4, 0, 0] }), ...Array.from({ length: 6 }, (_, i) => run(`2026-12-0${i + 2}`, ok)), run('2026-12-09', { 0: [4, 0, 0], 1: [4, 2, 0] })];
  assert.deepEqual(problemSpots(runs, { level: 3 }).map(s => [s.a, s.b]), [[1, 1]]);
  // verpasste Töne (Spielen) sind Fehler
  assert.equal(problemSpots([run('2026-12-01', { 4: [2, 0, 2] })], {})[0].acc, 50);
  // höchstens max Abschnitte
  const many = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [i * 3, [2, 2, 0]]));
  assert.equal(problemSpots([run('2026-12-01', many)], {}).length, 5);
});

test('Verlauf: Trefferquote je Übungstag über alle Anschläge', () => {
  const runs = [run('2026-12-01', { 0: [6, 4, 0] }), run('2026-12-01', { 0: [10, 0, 0] }), run('2026-12-03', { 0: [9, 1, 0] }), run('2026-12-03', { 0: [1, 9, 0] }, { level: 5 })];
  assert.deepEqual(dailyAccuracy(runs, { level: 3 }).map(d => [d.day, d.acc, d.runs]), [['2026-12-01', 80, 2], ['2026-12-03', 90, 1]]);
  assert.equal(dailyAccuracy(runs).length, 2);
  assert.equal(dailyAccuracy(runs)[1].acc, 50);
});

test('Übungszeit heute und diese Woche (ab Montag)', () => {
  const now = new Date(2026, 11, 17, 18, 0); // Donnerstag
  const all = { A: [run('2026-12-13', null, { seconds: 500 }), run('2026-12-14', null, { seconds: 100 }), run('2026-12-17', null, { seconds: 30 })], B: [run('2026-12-17', null, { seconds: 20 })] };
  assert.deepEqual(practiceTime(all, now), { today: 50, week: 150 });
});

test('Heute üben: Problemstelle, nächste Stufe, liegen gelassen', () => {
  const now = new Date(2026, 11, 19, 18, 0);
  const all = {
    'Lied X': [run('2026-12-19', { 0: [8, 0, 0], 11: [3, 3, 0], 12: [3, 2, 0] })],
    'Lied Y': [run('2026-12-13', { 0: [8, 1, 0] }), run('2026-12-14', { 0: [8, 3, 0] })],
    'Lied Z': [run('2026-12-18', { 0: [19, 1, 0] })],
    'Nicht in der Bibliothek': [run('2026-12-19', { 0: [1, 9, 0] })],
  };
  const levels = { 'Lied X': { klavier: [3, 5] }, 'Lied Y': { klavier: [3] }, 'Lied Z': { klavier: [2, 3, 4] } };
  const s = suggestions(all, { now, levels });
  assert.deepEqual(s, [
    { kind: 'spot', title: 'Lied X', instrument: 'klavier', level: 3, a: 11, b: 12, acc: 55 },
    { kind: 'next', title: 'Lied Z', instrument: 'klavier', level: 4, from: 3, acc: 95 },
    { kind: 'stale', title: 'Lied Y', instrument: 'klavier', level: 3, days: 5 },
  ]);
  // nächste Stufe schon geschafft oder nur ein Teil gespielt: kein Vorschlag
  all['Lied Z'].push(run('2026-12-18', { 0: [10, 0, 0] }, { level: 4 }), run('2026-12-18', { 0: [10, 0, 0] }));
  assert.ok(!suggestions(all, { now, levels }).some(x => x.kind === 'next'));
  assert.ok(!suggestions({ Z: [run('2026-12-19', { 0: [10, 0, 0] }, { part: 1 })] }, { now, levels: { Z: { klavier: [3, 4] } } }).length);
});

test('Speicher begrenzen: Takte nur in den letzten Durchgängen, ältere je Tag zusammengefasst', () => {
  const runs = [];
  for (let d = 1; d <= 25; d++) for (let i = 0; i < 12; i++) {
    runs.push({ ...run(`2026-11-${String(d).padStart(2, '0')}`, { 0: [8, i, 0] }), date: `2026-11-${String(d).padStart(2, '0')}T12:${String(i).padStart(2, '0')}:00` });
  }
  const out = compactRuns(runs);
  assert.ok(out.length <= 200);
  assert.equal(runCount(out), 300);
  assert.equal(out.filter(r => r.bars).length, 30);
  assert.ok(out.slice(-30).every(r => r.bars));
  // Zeit und beste Trefferquote bleiben
  assert.equal(out.reduce((s, r) => s + r.seconds, 0), 300 * 60);
  assert.equal(out[0].n, 12);
  assert.deepEqual([out[0].hits, out[0].wrong], [8, 0]);
  assert.deepEqual(out[0].all, [96, 66, 0]);
  // Tagesquote rechnet mit allen Anschlägen
  assert.equal(dailyAccuracy(out)[0].acc, dailyAccuracy(runs)[0].acc);
  // noch einmal begrenzen ändert nichts mehr
  assert.deepEqual(compactRuns(out), out);
  // wenig Durchgänge: unverändert
  const few = runs.slice(0, 20);
  assert.equal(compactRuns(few), few);
});

// ---------- Zählung je Takt und Schleife im Spieler ----------
// Vier Takte mit je vier Vierteln
function song() {
  const ps = [60, 62, 64, 65, 67, 65, 64, 62, 60, 64, 67, 64, 62, 62, 60, 60];
  return { notes: ps.map((pitch, i) => ({ t: i, dur: 1, pitch, hand: 'R' })), beatsPerMeasure: 4, bpm: 90, tempos: [{ t: 0, bpm: 90 }] };
}
const press = (pl, ...ps) => { for (const p of ps) { pl.noteOn(p); pl.noteOff(p); } };

test('Lernen zählt richtig und daneben je Takt', () => {
  const pl = new Player();
  pl.load(song());
  press(pl, 60, 62, 64, 65, 61, 67, 66, 65);
  assert.deepEqual(pl.bars, { 0: [4, 0, 0], 1: [2, 2, 0] });
  pl.resetStats();
  assert.deepEqual(pl.bars, {});
  assert.equal(pl.stats.hits, 0);
});

test('Schleife im Lernmodus: am Ende des Bereichs wieder an den Anfang', () => {
  const pl = new Player();
  pl.load(song());
  let rounds = 0, finished = 0;
  pl.addEventListener('looped', () => rounds++);
  pl.addEventListener('finished', () => finished++);
  assert.equal(pl.setLoop(2, 1), true); // vertauscht: Takt 2–3
  assert.deepEqual(pl.loop, { a: 1, b: 2 });
  assert.equal(pl.pos, 4);
  press(pl, 67, 65, 64, 62, 60, 64, 67, 64);
  assert.equal(rounds, 1);
  assert.equal(pl.pos, 4);
  press(pl, 67);
  assert.equal(pl.pos, 5);
  assert.equal(finished, 0);
  // von weiter vorn: Anlauf bis in die Schleife
  pl.seek(0);
  press(pl, 60, 62, 64, 65, 67);
  assert.equal(pl.pos, 5);
  pl.setLoop(null);
  assert.equal(pl.loop, null);
  // Schleife im letzten Takt endet nicht mit „geschafft“
  pl.setLoop(3, 3);
  press(pl, 62, 62, 60, 60);
  assert.equal(pl.pos, 12);
  assert.equal(finished, 0);
});

test('Schleife ohne eigene Töne wird abgelehnt', () => {
  const pl = new Player();
  const s = song();
  s.notes = s.notes.filter(n => n.t < 4 || n.t >= 8);
  pl.load(s);
  assert.equal(pl.setLoop(1, 1), false);
  assert.equal(pl.loop, null);
});
