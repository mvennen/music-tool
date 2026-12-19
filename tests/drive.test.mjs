// Google-Drive-Sicherung: reine Hilfsfunktionen (Upload-Körper, Aufräumen der Tageskopien, Drosselung, Fehlertexte).
// Start: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { multipartBody, prune, autoDelay, datedName, isBackupName, isInboxFile, appIdFrom, looksLikeClientId, tokenValid,
  errorFor, explain, backupOrder, MAIN, MIN_GAP, SETTLE } from '../js/drive.js';

test('multipart-Körper: Angaben als JSON, dann der Inhalt Byte für Byte, Abschluss mit --Grenze--', () => {
  const bytes = new Uint8Array([0x50, 0x4b, 3, 4, 0, 255, 13, 10, 45, 45]);
  const { body, contentType } = multipartBody({ name: 'ä.zip', parents: ['p1'] }, bytes, 'application/zip', 'GRENZE');
  assert.equal(contentType, 'multipart/related; boundary=GRENZE');
  const head = '--GRENZE\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n{"name":"ä.zip","parents":["p1"]}\r\n--GRENZE\r\nContent-Type: application/zip\r\n\r\n';
  const headBytes = new TextEncoder().encode(head), tail = new TextEncoder().encode('\r\n--GRENZE--');
  assert.equal(body.length, headBytes.length + bytes.length + tail.length);
  assert.deepEqual([...body.slice(0, headBytes.length)], [...headBytes]);
  assert.deepEqual([...body.slice(headBytes.length, headBytes.length + bytes.length)], [...bytes]);
  assert.deepEqual([...body.slice(-tail.length)], [...tail]);
});

test('multipart-Körper: ohne Vorgabe jedes Mal eine andere Grenze', () => {
  const a = multipartBody({}, new Uint8Array(1)).contentType, b = multipartBody({}, new Uint8Array(1)).contentType;
  assert.notEqual(a, b);
  assert.match(a, /^multipart\/related; boundary=musiktool\w+$/);
});

const f = (id, day, created) => ({ id, name: day ? `musik-tool-sicherung-${day}.zip` : MAIN, createdTime: created || `${day}T10:00:00Z` });

test('Aufräumen: die letzten 5 Tage bleiben, ältere Tageskopien gehen', () => {
  const files = [f('m'), ...[1, 2, 3, 4, 5, 6, 7].map(n => f('d' + n, `2026-12-0${n}`))];
  assert.deepEqual(prune(files).sort(), ['d1', 'd2']);
  assert.deepEqual(prune(files, 7), []);
});

test('Aufräumen: zwei Kopien vom selben Tag, die ältere geht; aktuelle Sicherung und fremde Dateien bleiben', () => {
  const files = [f('m'), f('alt', '2026-12-19', '2026-12-19T08:00:00Z'), f('neu', '2026-12-19', '2026-12-19T18:00:00Z'),
    { id: 'x', name: 'urlaub.zip', createdTime: '2020-01-01T00:00:00Z' }, { id: 'y', name: 'musik-tool-sicherung-kopie.zip', createdTime: '2020-01-01T00:00:00Z' }];
  assert.deepEqual(prune(files), ['alt']);
  assert.deepEqual(prune([]), []);
});

test('Liste: aktuelle Sicherung zuerst, dann Tageskopien, neueste zuerst', () => {
  const list = [f('a', '2026-12-01'), f('m'), f('c', '2026-12-19'), f('b', '2026-12-07')].sort(backupOrder);
  assert.deepEqual(list.map(x => x.id), ['m', 'c', 'b', 'a']);
});

test('Drosselung: nach einer Änderung kurz warten, höchstens alle 10 Minuten', () => {
  const now = 1_000_000_000;
  assert.equal(autoDelay({ now, changedAt: 0 }), null);
  assert.equal(autoDelay({ now, changedAt: now }), SETTLE);
  assert.equal(autoDelay({ now, changedAt: now - SETTLE - 5 }), 0);
  // letzte Sicherung vor 2 Minuten: noch 8 Minuten warten
  assert.equal(autoDelay({ now, changedAt: now, lastBackup: now - 2 * 60e3 }), MIN_GAP - 2 * 60e3);
  // letzte Sicherung vor 11 Minuten: nur die kurze Wartezeit
  assert.equal(autoDelay({ now, changedAt: now - 1000, lastBackup: now - 11 * 60e3 }), SETTLE - 1000);
  assert.equal(MIN_GAP, 600000);
});

test('Namen: Tageskopie in Ortszeit, Erkennen von Sicherungen und Eingangsdateien', () => {
  assert.equal(datedName(new Date(2026, 11, 5, 23, 59)), 'musik-tool-sicherung-2026-12-05.zip');
  assert.ok(isBackupName(MAIN) && isBackupName('musik-tool-sicherung-2026-12-05.zip'));
  assert.ok(!isBackupName('musik-tool-sicherung-alt.zip') && !isBackupName('lied.mxl'));
  for (const n of ['a.mxl', 'B.MXLBOOK', 'c.musicxml', 'd.zip', 'e.xml']) assert.ok(isInboxFile(n), n);
  for (const n of ['a.pdf', 'foto.jpg', 'mxl', '']) assert.ok(!isInboxFile(n), n);
});

test('Projektnummer steht vorn in der Client-ID', () => {
  const id = '123456789012-abc_def-1.apps.googleusercontent.com';
  assert.equal(appIdFrom(id), '123456789012');
  assert.equal(appIdFrom(' ' + id + ' '), '123456789012');
  assert.equal(appIdFrom('quatsch'), '');
  assert.ok(looksLikeClientId(id) && !looksLikeClientId('GOCSPX-geheim') && !looksLikeClientId(''));
});

test('Token gilt nur mit einer Minute Luft', () => {
  assert.ok(!tokenValid(null));
  assert.ok(tokenValid({ exp: 100_000 }, 0));
  assert.ok(!tokenValid({ exp: 50_000 }, 0));
});

test('Fehler der Drive-API werden verständlich', () => {
  const err = (status, reason, message = '') => errorFor(status, { error: { message, errors: [{ reason }] } });
  assert.equal(err(401, 'authError').code, 'expired');
  assert.equal(err(404, 'notFound').code, 'notfound');
  assert.equal(err(403, 'storageQuotaExceeded').code, 'quota');
  assert.equal(err(403, 'userRateLimitExceeded').code, 'rate');
  assert.equal(err(429, '').code, 'rate');
  assert.equal(err(403, 'accessNotConfigured').code, 'disabled');
  assert.equal(err(403, 'insufficientFilePermissions', 'nein').code, 'forbidden');
  assert.equal(errorFor(500, null).code, 'api');
  assert.match(err(403, 'storageQuotaExceeded').message, /Speicher ist voll/);
  for (const code of ['config', 'popup', 'closed', 'denied', 'auth', 'offline', 'expired', 'quota', 'rate', 'disabled', 'forbidden', 'notfound', 'picker', 'busy', 'sonst'])
    assert.ok(explain({ code }).length > 20, code);
  assert.match(explain({ code: 'popup' }), /Pop-ups/);
});
