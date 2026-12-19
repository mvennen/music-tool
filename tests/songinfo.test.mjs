// Angaben zum Lied, Umbenennen und Sicherungs-Hinweis (js/songinfo.js). Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseTags, cleanInfo, applyInfo, applyInfoToEntry, songSubtitle, translateUrl, renameKey, mergeRuns, addAlias, backupDue, fmtBytes } from '../js/songinfo.js';
import { toPackage } from '../js/songfile.js';

test('Stichwörter: trennen, säubern, Doppelte weg', () => {
  assert.deepEqual(parseTags(' Film, Walzer ,, film; leicht '), ['Film', 'Walzer', 'leicht']);
  assert.deepEqual(parseTags(''), []);
});

test('cleanInfo räumt Eingaben auf', () => {
  const i = cleanInfo({ title: '  Immer wieder ', titleOriginal: ' いつも何度でも', tags: 'Film, Ghibli', page: '12', info: ' x ' });
  assert.equal(i.title, 'Immer wieder');
  assert.equal(i.titleOriginal, 'いつも何度でも');
  assert.deepEqual(i.tags, ['Film', 'Ghibli']);
  assert.equal(i.page, 12);
  assert.equal(i.info, 'x');
  assert.equal(cleanInfo({ page: '' }).page, null);
  assert.equal(cleanInfo({ page: 'abc' }).page, null);
});

test('applyInfo setzt Angaben und entfernt leere', () => {
  const p = applyInfo({ title: 'A', composer: 'X', tags: ['a'], levels: [1] }, { title: 'B', composer: '', titleTranslation: 'Übersetzt', tags: [], page: null });
  assert.equal(p.title, 'B');
  assert.equal('composer' in p, false);
  assert.equal('tags' in p, false);
  assert.equal(p.titleTranslation, 'Übersetzt');
  assert.deepEqual(p.levels, [1]);
});

test('Angaben gelten für alle Versionen und bleiben am Eintrag', () => {
  const e = { title: 'A', pkg: { title: 'A', levels: ['x'] }, active: 2, marks: [3], fav: true,
    versions: [{ id: 1, pkg: { title: 'A', composer: 'alt', levels: ['y'] } }, { id: 2, pkg: { title: 'A', levels: ['x'] } }] };
  const n = applyInfoToEntry(e, cleanInfo({ title: 'B', composer: 'Neu', titleTranslation: 'T' }));
  assert.equal(n.title, 'B');
  assert.equal(n.pkg.title, 'B');
  assert.deepEqual(n.versions.map(v => [v.pkg.title, v.pkg.composer, v.pkg.titleTranslation]), [['B', 'Neu', 'T'], ['B', 'Neu', 'T']]);
  assert.deepEqual(n.versions.map(v => v.pkg.levels), [['y'], ['x']]); // Noten bleiben je Version
  assert.deepEqual(n.marks, [3]);
  assert.equal(n.fav, true);
  assert.equal(n.shared.composer, 'Neu');
  // eine später eingelesene Version übernimmt die Angaben
  assert.equal(applyInfo({ title: 'B', composer: 'aus Datei' }, n.shared).composer, 'Neu');
  assert.equal(e.title, 'A'); // Eingabe bleibt unverändert
});

test('Übersetzung übersteht Paket lesen (musiktool.json / lied.json)', () => {
  const p = toPackage({ format: 'musiktool-lied', version: 2, scale: 10, title: 'T', titleOriginal: 'O', titleTranslation: 'Ü', lyricist: 'L', tags: ['a'],
    levels: [{ level: 3, kind: 'original', musicxml: '<x/>' }] });
  assert.equal(p.titleTranslation, 'Ü');
  assert.equal(p.lyricist, 'L');
  assert.deepEqual(p.tags, ['a']);
});

test('Untertitel: Original („Übersetzung“) · Komponist', () => {
  assert.equal(songSubtitle({ titleOriginal: 'いつも何度でも', titleTranslation: 'Immer wieder', composer: 'Y. Kimura' }), 'いつも何度でも („Immer wieder“) · Y. Kimura');
  assert.equal(songSubtitle({ titleTranslation: 'Immer wieder' }), '„Immer wieder“');
  assert.equal(songSubtitle({ composer: 'B' }), 'B');
  assert.equal(songSubtitle({}), '');
});

test('Link zum Übersetzen', () => {
  const u = new URL(translateUrl(' いつも & 何度 '));
  assert.equal(u.origin + u.pathname, 'https://translate.google.com/');
  assert.equal(u.searchParams.get('sl'), 'auto');
  assert.equal(u.searchParams.get('tl'), 'de');
  assert.equal(u.searchParams.get('text'), 'いつも & 何度');
});

test('Umschlüsseln nach Titel: Fortschritt und Einstellungen ziehen mit', () => {
  const prog = { A: [{ date: '2026-01-02', hits: 1 }], C: [] };
  const r = renameKey(prog, 'A', 'B', mergeRuns);
  assert.deepEqual(Object.keys(r).sort(), ['B', 'C']);
  assert.equal(r.B[0].hits, 1);
  assert.equal(renameKey(prog, 'X', 'Y'), prog); // nichts da: unverändert
  assert.equal(renameKey(prog, 'A', 'A'), prog);
  // gibt es unter dem neuen Titel schon Durchgänge: zusammenlegen, nach Datum, ohne Doppelte
  const m = renameKey({ A: [{ date: '2026-01-03' }, { date: '2026-01-01' }], B: [{ date: '2026-01-02' }, { date: '2026-01-03' }] }, 'A', 'B', mergeRuns);
  assert.deepEqual(m.B.map(x => x.date), ['2026-01-01', '2026-01-02', '2026-01-03']);
  assert.deepEqual(renameKey({ A: { level: 3 }, B: { semis: 2 } }, 'A', 'B'), { B: { level: 3, semis: 2 } });
});

test('Alte Titel: Ketten werden aufgelöst', () => {
  let a = addAlias({}, 'A', 'B');
  assert.deepEqual(a, { A: 'B' });
  a = addAlias(a, 'B', 'C');
  assert.deepEqual(a, { A: 'C', B: 'C' });
  a = addAlias(a, 'C', 'A'); // zurück zum ersten Namen
  assert.deepEqual(a, { B: 'A', C: 'A' });
});

test('Sicherung fällig nach 14 Tagen, nur mit Liedern', () => {
  const now = Date.parse('2026-12-19T12:00:00Z'), day = 864e5;
  const iso = d => new Date(now - d * day).toISOString();
  assert.equal(backupDue({ last: iso(20), songs: 0, now }), null);
  assert.equal(backupDue({ last: iso(13), songs: 3, now }), null);
  assert.deepEqual(backupDue({ last: iso(20), songs: 3, now }), { days: 20, never: false });
  assert.deepEqual(backupDue({ oldest: iso(30), songs: 3, now }), { days: 30, never: true }); // noch nie gesichert: ab dem ältesten Lied
  assert.equal(backupDue({ oldest: iso(2), songs: 3, now }), null);
  assert.equal(backupDue({ last: iso(20), songs: 3, now, snooze: new Date(now + day).toISOString() }), null); // „Später“
  assert.ok(backupDue({ last: iso(20), songs: 3, now, snooze: iso(1) }));
  assert.equal(backupDue({ songs: 3, now }), null);
});

test('Speicherbelegung lesbar', () => {
  assert.equal(fmtBytes(512), '512 B');
  assert.equal(fmtBytes(1536), '1,5 KB');
  assert.equal(fmtBytes(3.2 * 1024 * 1024), '3,2 MB');
  assert.equal(fmtBytes(250 * 1024 * 1024), '250 MB');
});
