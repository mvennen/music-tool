// Browser-Test der Google-Drive-Sicherung ohne echte Anmeldung: Google Identity Services, Drive REST und der Picker
// sind nachgebaut (Mock im Browser bzw. page.route). Start: node tests/drive.e2e.cjs  (braucht Playwright, startet
// selbst einen Server und beendet ihn wieder). Läuft nicht mit `node --test tests/*.test.mjs`.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const net = require('node:net');
const os = require('node:os');
const zlib = require('node:zlib');

// liederbuch.json aus der hochgeladenen ZIP lesen
function bookJson(zip) {
  let e = zip.length - 22;
  while (zip.readUInt32LE(e) !== 0x06054b50) e--;
  let p = zip.readUInt32LE(e + 16);
  for (let i = 0; i < zip.readUInt16LE(e + 10); i++) {
    const method = zip.readUInt16LE(p + 10), size = zip.readUInt32LE(p + 20), nl = zip.readUInt16LE(p + 28), el = zip.readUInt16LE(p + 30), cl = zip.readUInt16LE(p + 32), off = zip.readUInt32LE(p + 42);
    if (zip.subarray(p + 46, p + 46 + nl).toString() === 'liederbuch.json') {
      const start = off + 30 + zip.readUInt16LE(off + 26) + zip.readUInt16LE(off + 28), raw = zip.subarray(start, start + size);
      return JSON.parse((method ? zlib.inflateRawSync(raw) : raw).toString());
    }
    p += 46 + nl + el + cl;
  }
  throw new Error('liederbuch.json fehlt in der ZIP');
}

const ROOT = path.dirname(__dirname);
const CLIENT = '123456789012-test.apps.googleusercontent.com';
const DIR = 'application/vnd.google-apps.folder';
const XML = title => `<?xml version="1.0" encoding="UTF-8"?><score-partwise version="3.1"><work><work-title>${title}</work-title></work><part-list><score-part id="P1"><part-name>Klavier</part-name></score-part></part-list><part id="P1"><measure number="1"><attributes><divisions>1</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>${['C', 'D', 'E', 'F'].map(s => `<note><pitch><step>${s}</step><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>`).join('')}</measure></part></score-partwise>`;

// ---------- Nachgebautes Drive: ein Konto, die App sieht nur Dateien mit visible = true (wie drive.file) ----------
function fakeDrive() {
  const files = new Map();
  let seq = 0;
  const d = { files, log: [], fail: null, tokensSeen: new Set(), validTokens: null };
  d.add = (name, parent, data = null, extra = {}) => {
    const id = 'f' + (++seq), now = new Date(Date.now() + seq).toISOString();
    const f = { id, name, parents: parent ? [parent] : ['root'], mimeType: data ? 'application/octet-stream' : DIR, data, createdTime: now, modifiedTime: now, trashed: false, visible: true, ...extra };
    files.set(id, f); return f;
  };
  const meta = f => ({ id: f.id, name: f.name, size: f.data ? String(f.data.length) : undefined, modifiedTime: f.modifiedTime, createdTime: f.createdTime,
    md5Checksum: f.data ? crypto.createHash('md5').update(f.data).digest('hex') : undefined });
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': 'Location' };
  const send = (route, status, body, headers = {}) => route.fulfill({ status, headers: { ...cors, 'content-type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });
  const err = (route, status, reason) => send(route, status, { error: { code: status, message: reason, errors: [{ reason }] } });
  const sessions = new Map();
  d.handle = async route => {
    const req = route.request(), url = new URL(req.url()), method = req.method();
    if (method === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    d.log.push(`${method} ${url.pathname}${url.searchParams.get('uploadType') ? ' ' + url.searchParams.get('uploadType') : ''}`);
    if (d.fail === 'offline') return route.abort('internetdisconnected');
    const tokenOf = (req.headers().authorization || '').replace('Bearer ', '');
    d.tokensSeen.add(tokenOf);
    if (d.validTokens && !d.validTokens.has(tokenOf)) return err(route, 401, 'authError');
    const up = url.pathname.startsWith('/upload/drive/v3/files'), m = /\/files\/([^/]+)(\/copy)?$/.exec(url.pathname), f = m && files.get(m[1]);
    if (m && (!f || !f.visible || f.trashed)) return err(route, 404, 'notFound');
    if (url.pathname === '/drive/v3/about') return send(route, 200, { user: { displayName: 'Test', emailAddress: 'marian@example.com' } });
    if (up) {
      if (d.fail === 'quota') return err(route, 403, 'storageQuotaExceeded');
      const buf = req.postDataBuffer() || Buffer.alloc(0);
      const put = (info, data) => {
        const t = f || d.add(info.name, info.parents?.[0], data);
        Object.assign(t, { data, name: info.name || t.name, modifiedTime: new Date().toISOString() });
        return send(route, 200, meta(t));
      };
      if (url.searchParams.get('uploadType') === 'resumable') {
        const sid = 's' + (++seq);
        sessions.set(sid, { info: JSON.parse(buf.toString()), id: f?.id });
        return send(route, 200, '', { location: `https://www.googleapis.com/upload/drive/v3/session/${sid}` });
      }
      const sess = /\/session\/(\w+)$/.exec(url.pathname);
      if (sess) { const s = sessions.get(sess[1]); const t = s.id ? files.get(s.id) : d.add(s.info.name, s.info.parents?.[0], buf); Object.assign(t, { data: buf, modifiedTime: new Date().toISOString() }); return send(route, 200, meta(t)); }
      // multipart: Grenze aus dem Kopf, erster Teil JSON, zweiter Teil die Bytes
      const boundary = /boundary=(.+)$/.exec(req.headers()['content-type'])[1];
      const parts = [], mark = Buffer.from('--' + boundary);
      let at = buf.indexOf(mark);
      while (at >= 0) { const next = buf.indexOf(mark, at + mark.length); if (next < 0) break; parts.push(buf.subarray(at + mark.length + 2, next - 2)); at = next; }
      assert.equal(parts.length, 2, 'multipart hat zwei Teile');
      assert.equal(buf.subarray(buf.length - mark.length - 2).toString(), '--' + boundary + '--');
      const body = p => p.subarray(p.indexOf('\r\n\r\n') + 4);
      return put(JSON.parse(body(parts[0]).toString()), Buffer.from(body(parts[1])));
    }
    if (url.pathname.includes('/session/')) { const s = sessions.get(url.pathname.split('/').pop()); const buf = req.postDataBuffer(); const t = s.id ? files.get(s.id) : d.add(s.info.name, s.info.parents?.[0], buf); Object.assign(t, { data: buf, modifiedTime: new Date().toISOString() }); return send(route, 200, meta(t)); }
    if (url.pathname === '/drive/v3/files' && method === 'GET') {
      const q = url.searchParams.get('q'), name = /name='([^']+)'/.exec(q)?.[1], parent = /'([^']+)' in parents/.exec(q)?.[1];
      const wantDir = /mimeType='/.test(q), noDir = /mimeType!='/.test(q);
      let list = [...files.values()].filter(x => x.visible && !x.trashed && (!name || x.name === name) && (!parent || x.parents.includes(parent))
        && (!wantDir || x.mimeType === DIR) && (!noDir || x.mimeType !== DIR));
      list.sort((a, b) => (url.searchParams.get('orderBy') === 'createdTime' ? a.createdTime.localeCompare(b.createdTime) : b.modifiedTime.localeCompare(a.modifiedTime)));
      return send(route, 200, { files: list.map(meta) });
    }
    if (url.pathname === '/drive/v3/files' && method === 'POST') { const b = JSON.parse(req.postData()); return send(route, 200, meta(d.add(b.name, b.parents?.[0]))); }
    if (m?.[2]) { const b = JSON.parse(req.postData()); return send(route, 200, meta(d.add(b.name, b.parents?.[0], f.data))); }
    if (f && method === 'PATCH') { Object.assign(f, JSON.parse(req.postData())); return send(route, 200, meta(f)); }
    if (f && url.searchParams.get('alt') === 'media') return route.fulfill({ status: 200, headers: { ...cors, 'content-type': 'application/octet-stream' }, body: f.data });
    return err(route, 400, 'badRequest ' + url.pathname);
  };
  d.live = (parent, pred = () => true) => [...files.values()].filter(x => !x.trashed && x.parents.includes(parent) && pred(x));
  d.byName = name => [...files.values()].find(x => x.name === name && !x.trashed);
  return d;
}

// Nachgebaute Anmeldung (läuft im Browser, vor den Skripten der Seite)
function fakeGoogle() {
  const g = { mode: 'ok', count: 0, last: null, picked: [], pickerArgs: null, expires: 3600 };
  window.__g = g;
  window.google = { accounts: { oauth2: {
    initTokenClient: cfg => ({ requestAccessToken: () => {
      g.count++; g.last = { client_id: cfg.client_id, scope: cfg.scope, prompt: cfg.prompt, login_hint: cfg.login_hint };
      setTimeout(() => {
        if (g.mode === 'popup') cfg.error_callback({ type: 'popup_failed_to_open', message: 'Failed to open popup window' });
        else if (g.mode === 'closed') cfg.error_callback({ type: 'popup_closed' });
        else if (g.mode === 'denied') cfg.callback({ error: 'access_denied' });
        else if (g.mode === 'noscope') cfg.callback({ access_token: 'x', expires_in: 3600, scope: 'openid' });
        else cfg.callback({ access_token: 'tok' + g.count, expires_in: g.expires, scope: cfg.scope, token_type: 'Bearer' });
      }, 5);
    } }),
    revoke: (t, done) => { g.revoked = t; done?.({ successful: true }); },
  } } };
  // Picker
  const chain = o => new Proxy(o, { get: (t, k) => (k in t ? t[k] : (...a) => { t.calls.push([k, ...a]); return p; }) });
  let p;
  window.gapi = { load: (what, o) => { g.gapiLoaded = what; (o.callback || o)(); } };
  window.google.picker = {
    ViewId: { DOCS: 'all' }, DocsViewMode: { LIST: 'list' }, Feature: { MULTISELECT_ENABLED: 'multi' },
    Response: { ACTION: 'action', DOCUMENTS: 'docs' }, Action: { PICKED: 'picked', CANCEL: 'cancel' }, Document: { ID: 'id', NAME: 'name' },
    DocsView: function () { const v = { calls: [] }; const pr = new Proxy(v, { get: (t, k) => (k in t ? t[k] : (...a) => { t.calls.push([k, ...a]); return pr; }) }); g.view = v; return pr; },
    PickerBuilder: function () {
      const b = { calls: [] }; g.pickerArgs = b.calls;
      p = chain({ calls: b.calls, build: () => ({ setVisible: () => {
        const cb = b.calls.find(c => c[0] === 'setCallback')[1];
        g.dialogsOpen = document.querySelectorAll('dialog[open]').length;
        setTimeout(() => cb(g.picked.length ? { action: 'picked', docs: g.picked } : { action: 'cancel' }), 5);
      } }) });
      return p;
    },
  };
}

const freePort = () => new Promise(res => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => res(p)); }); });
const step = async (name, fn) => { try { await fn(); console.log('ok   ' + name); } catch (e) { console.log('FEHL ' + name + '\n' + (e.stack || e)); process.exitCode = 1; throw e; } };

(async () => {
  const port = await freePort();
  const server = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const browser = await chromium.launch();
  const drive = fakeDrive();
  const errors = [];
  // Ein „Gerät“: eigener Browser-Kontext (eigene IndexedDB, eigener localStorage), dasselbe Drive
  async function device({ clientId = CLIENT, clock = false } = {}) {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    if (clock) await page.clock.install({ time: new Date('2026-12-19T10:00:00') });
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errors.push(m.text()); });
    await page.addInitScript(fakeGoogle);
    await ctx.route(/googleapis\.com\/(drive|upload)\//, drive.handle);
    await ctx.route(/fonts\.(googleapis|gstatic)\.com|accounts\.google\.com|apis\.google\.com/, r => r.abort());
    if (clientId) await page.addInitScript(id => { if (!localStorage.getItem('musiktool:v1:drive')) localStorage.setItem('musiktool:v1:drive', JSON.stringify({ clientId: id })); }, clientId);
    await page.goto(`http://127.0.0.1:${port}/index.html`);
    await page.waitForFunction(() => document.getElementById('driveState')?.textContent);
    return page;
  }
  const note = page => page.locator('#driveNote').textContent();
  const titles = page => page.evaluate(async () => (await (await import('./js/storage.js')).library.all()).map(e => e.title).sort());
  const settle = async (page, text, timeout = 15000) => { await page.waitForFunction(t => new RegExp(t).test(document.getElementById('driveNote').textContent), text, { timeout }); return note(page); };
  const openSettings = async page => { await page.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); document.getElementById('settingsBtn').click(); }); };

  try {
    let a;
    await step('ohne Client-ID: alles ausgegraut, Hinweis auf die Anleitung, kein Knopf in der Bibliothek', async () => {
      const p = await device({ clientId: '' });
      await openSettings(p);
      assert.match(await p.locator('#driveState').textContent(), /Client-ID/);
      for (const id of ['driveConnect', 'driveBackup', 'driveRestore', 'driveOpen', 'driveAuto']) assert.ok(await p.locator('#' + id).isDisabled(), id);
      assert.match(await p.locator('#driveBackup').getAttribute('title'), /einrichten/);
      assert.ok(await p.locator('#libDrive').isHidden());
      assert.ok(await p.locator('#driveSetup').evaluate(e => e.open));
      // falscher Wert (Clientschlüssel statt ID): Hinweis; richtige ID: Knöpfe gehen an, Projektnummer wird erkannt
      await p.fill('#driveClientId', 'GOCSPX-abc'); await p.dispatchEvent('#driveClientId', 'change');
      assert.match(await note(p), /nicht wie eine Client-ID/);
      await p.fill('#driveClientId', CLIENT); await p.dispatchEvent('#driveClientId', 'change');
      assert.ok(await p.locator('#driveBackup').isEnabled());
      assert.equal(await p.locator('#driveAppId').getAttribute('placeholder'), '123456789012');
      assert.equal(drive.log.length, 0, 'ohne Klick keine Anfrage an Google');
      await p.context().close();
    });

    await step('verbinden: drive.file, Konto wird gemerkt, Token nicht im localStorage', async () => {
      a = await device();
      await a.setInputFiles('#file', path.join(ROOT, 'songs/ode-an-die-freude.json'));
      await a.waitForFunction(() => /Ode/.test(document.getElementById('songTitle').textContent));
      await openSettings(a);
      await a.click('#driveConnect');
      await a.waitForFunction(() => /Verbunden als marian@example.com/.test(document.getElementById('driveState').textContent));
      const g = await a.evaluate(() => window.__g.last);
      assert.equal(g.scope, 'https://www.googleapis.com/auth/drive.file');
      assert.equal(g.client_id, CLIENT);
      assert.ok(!/tok1/.test(await a.evaluate(() => JSON.stringify(localStorage))), 'Token nicht gespeichert');
      assert.equal(await a.locator('#driveConnect').textContent(), 'Trennen');
    });

    let root, inbox;
    await step('Jetzt sichern: Ordner „Musik Tool“ mit „Eingang“, aktuelle Sicherung und Tageskopie, Datum vermerkt', async () => {
      await a.click('#driveBackup');
      assert.match(await settle(a, 'In Drive gesichert'), /Musik Tool/);
      root = drive.byName('Musik Tool'); inbox = drive.byName('Eingang');
      assert.ok(root && inbox && inbox.parents[0] === root.id);
      const main = drive.byName('musik-tool-sicherung.zip');
      assert.equal(main.data.subarray(0, 2).toString(), 'PK');
      const book = bookJson(main.data);
      assert.equal(book.format, 'musiktool-liederbuch');
      assert.deepEqual(book.songs.map(x => x.title), ['Ode an die Freude']);
      const copies = drive.live(root.id, f => /sicherung-\d{4}-\d\d-\d\d\.zip$/.test(f.name));
      assert.equal(copies.length, 1);
      assert.ok(copies[0].data.equals(main.data));
      const last = await a.evaluate(() => JSON.parse(localStorage.getItem('musiktool:v1:backup') || '{}').last);
      assert.ok(Date.now() - Date.parse(last) < 60000, 'Datum der letzten Sicherung gesetzt (storage.backupDone)');
      assert.match(await a.locator('#driveState').textContent(), /Letzte Sicherung in Drive/);
    });

    await step('noch einmal sichern: Datei wird ersetzt (kein Duplikat), weiter eine Tageskopie; von 7 alten bleiben 5 Tage', async () => {
      for (let i = 1; i <= 7; i++) drive.add(`musik-tool-sicherung-2026-11-0${i}.zip`, root.id, Buffer.from('alt'), { createdTime: `2026-11-0${i}T10:00:00.000Z` });
      const mainId = drive.byName('musik-tool-sicherung.zip').id;
      const before = await a.evaluate(() => window.__g.count);
      await a.evaluate(() => { document.getElementById('driveNote').textContent = ''; });
      await a.click('#driveBackup');
      await settle(a, 'In Drive gesichert');
      assert.equal(await a.evaluate(() => window.__g.count), before, 'gültiges Token: keine neue Anmeldung');
      assert.equal(drive.live(root.id, f => f.name === 'musik-tool-sicherung.zip').length, 1);
      assert.equal(drive.byName('musik-tool-sicherung.zip').id, mainId);
      const days = drive.live(root.id, f => /sicherung-\d{4}/.test(f.name)).map(f => f.name).sort();
      assert.equal(days.length, 5, days.join());
      assert.deepEqual(days.slice(0, 4), [4, 5, 6, 7].map(n => `musik-tool-sicherung-2026-11-0${n}.zip`));
      assert.ok(!/zusammengeführt/.test(await note(a)), 'eigene Sicherung wird nicht erneut zusammengeführt');
    });

    await step('Bibliothek: Knopf „In Drive sichern“ sichert und meldet dort', async () => {
      await a.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); document.getElementById('songsBtn').click(); });
      await a.waitForSelector('#libDrive', { state: 'visible' });
      const n = drive.log.filter(l => /upload/.test(l)).length;
      await a.click('#libDrive');
      await a.waitForFunction(() => /In Drive gesichert/.test(document.getElementById('libMsg').textContent));
      assert.equal(drive.log.filter(l => /upload/.test(l)).length, n + 1);
    });

    let b;
    await step('zweites Gerät (iPad): Liste mit Datum, Wiederherstellen führt zusammen', async () => {
      b = await device();
      assert.deepEqual(await titles(b), []);
      await openSettings(b);
      await b.click('#driveRestore');
      await b.waitForSelector('#driveBackups button');
      const rows = await b.locator('#driveBackups li').allTextContents();
      assert.equal(rows.length, 6);
      assert.match(rows[0], /Aktuelle Sicherung\d\d?\.\d\d?\.\d{4} \d\d:\d\d · \d+ KB/);
      assert.ok(rows.some(r => /Tageskopie 07\.11\.2026/.test(r)));
      await b.locator('#driveBackups button').first().click();
      await b.waitForFunction(() => /Wiederhergestellt\. Eingelesen: 1 neues Lied/.test(document.getElementById('driveDlgMsg').textContent));
      assert.deepEqual(await titles(b), ['Ode an die Freude']);
    });

    await step('Eingang: Datei auflisten, per Klick einlesen, danach als eingelesen markiert; fremde Datei ist unsichtbar', async () => {
      drive.add('Abendlied.musicxml', inbox.id, Buffer.from(XML('Abendlied')));
      drive.add('notizen.pdf', inbox.id, Buffer.from('pdf'));
      const hidden = drive.add('Vom Scanner.musicxml', inbox.id, Buffer.from(XML('Vom Scanner')), { visible: false });
      await b.click('#driveReload');
      await b.waitForSelector('#driveInbox button');
      assert.deepEqual(await b.locator('#driveInbox li b').allTextContents(), ['Abendlied.musicxml']);
      await b.locator('#driveInbox button').click();
      await b.waitForFunction(() => /„Abendlied“ gespeichert/.test(document.getElementById('driveDlgMsg').textContent));
      await b.waitForFunction(() => /schon eingelesen/.test(document.getElementById('driveInbox').textContent));
      assert.deepEqual(await titles(b), ['Abendlied', 'Ode an die Freude']);

      // Picker im Eingang: gibt die fremde Datei frei (wie Google es nach der Auswahl tut) und liest sie ein
      hidden.visible = true;
      await b.evaluate(id => { window.__g.picked = [{ id, name: 'Vom Scanner.musicxml' }]; }, hidden.id);
      await b.click('#driveInboxPick');
      await b.waitForFunction(() => /„Vom Scanner“ gespeichert/.test(document.getElementById('driveDlgMsg').textContent));
      const g = await b.evaluate(() => ({ args: window.__g.pickerArgs.map(c => c[0] + ':' + (typeof c[1] === 'string' ? c[1] : '')), view: window.__g.view.calls, open: window.__g.dialogsOpen, loaded: window.__g.gapiLoaded }));
      assert.equal(g.open, 0, 'eigene Dialoge sind zu, während Googles Auswahl offen ist');
      assert.ok(g.args.includes('setAppId:123456789012') && g.args.some(x => x.startsWith('setOAuthToken:tok')));
      assert.ok(!g.args.some(x => x.startsWith('setDeveloperKey')), 'ohne API-Schlüssel kein setDeveloperKey');
      assert.deepEqual(g.view.find(c => c[0] === 'setParent'), ['setParent', inbox.id]);
      assert.deepEqual(await titles(b), ['Abendlied', 'Ode an die Freude', 'Vom Scanner']);
    });

    await step('„Aus Drive öffnen“ mit API-Schlüssel; Abbruch der Auswahl ändert nichts', async () => {
      await b.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); window.__g.picked = []; document.getElementById('settingsBtn').click(); document.getElementById('driveSetup').open = true; });
      await b.fill('#driveApiKey', 'AIzaTest'); await b.dispatchEvent('#driveApiKey', 'change');
      await b.click('#driveOpen');
      await b.waitForFunction(() => /Nichts gewählt/.test(document.getElementById('driveDlgMsg').textContent));
      const args = await b.evaluate(() => window.__g.pickerArgs.map(c => c[0] + ':' + (typeof c[1] === 'string' ? c[1] : '')));
      assert.ok(args.includes('setDeveloperKey:AIzaTest'));
      assert.equal(await b.evaluate(() => window.__g.view.calls.some(c => c[0] === 'setParent')), false);
    });

    await step('Sichern vom zweiten Gerät; das erste führt die fremde Sicherung erst zusammen und überschreibt nichts', async () => {
      await b.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
      await openSettings(b);
      await b.click('#driveBackup');
      await settle(b, 'In Drive gesichert');
      await a.setInputFiles('#file2', { name: 'Nur am Laptop.musicxml', mimeType: 'text/xml', buffer: Buffer.from(XML('Nur am Laptop')) });
      await a.waitForFunction(() => /Nur am Laptop/.test(document.getElementById('songTitle').textContent));
      await openSettings(a);
      await a.evaluate(() => { document.getElementById('driveNote').textContent = ''; });
      await a.click('#driveBackup');
      assert.match(await settle(a, 'In Drive gesichert'), /vom anderen Gerät zusammengeführt: Eingelesen: 2 neue Lieder/);
      assert.deepEqual(await titles(a), ['Abendlied', 'Nur am Laptop', 'Ode an die Freude', 'Vom Scanner']);
      assert.deepEqual(bookJson(drive.byName('musik-tool-sicherung.zip').data).songs.map(x => x.title).sort(), ['Abendlied', 'Nur am Laptop', 'Ode an die Freude', 'Vom Scanner']);
    });

    await step('große Sicherung (über 5 MB) geht fortsetzbar hoch', async () => {
      await a.evaluate(async () => {
        const raw = new Uint8Array(6 * 1024 * 1024); for (let i = 0; i < raw.length; i += 65536) crypto.getRandomValues(raw.subarray(i, i + 65536));
        let s = ''; for (let i = 0; i < raw.length; i += 32768) s += String.fromCharCode(...raw.subarray(i, i + 32768));
        await (await import('./js/storage.js')).bookShelf.save({ name: 'Großes Buch', cover: 'data:image/png;base64,' + btoa(s) });
        document.getElementById('driveNote').textContent = '';
      });
      drive.log.length = 0;
      await a.click('#driveBackup');
      assert.match(await settle(a, 'In Drive gesichert', 60000), /MB/);
      assert.ok(drive.log.some(l => /resumable/.test(l)) && drive.log.some(l => /session/.test(l)), drive.log.join(' | '));
      assert.ok(drive.byName('musik-tool-sicherung.zip').data.length > 5 * 1024 * 1024);
      await a.evaluate(async () => { await (await import('./js/storage.js')).bookShelf.remove('Großes Buch'); });
    });

    await step('wie bisher: „Liederbuch herunterladen“ und „Liederbuch einlesen“ (jetzt über dieselben Funktionen wie Drive)', async () => {
      await a.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); document.getElementById('songsBtn').click(); });
      await a.waitForSelector('#libExport', { state: 'visible' });
      const [dl] = await Promise.all([a.waitForEvent('download'), a.click('#libExport')]);
      assert.match(dl.suggestedFilename(), /^liederbuch-\d{4}-\d\d-\d\d\.zip$/);
      const file = path.join(os.tmpdir(), 'drive-e2e-' + process.pid + '.zip');
      await dl.saveAs(file);
      assert.match(await a.locator('#libMsg').textContent(), /Heruntergeladen \(\d+ KB, 4 Liedpakete\)/);
      const p = await device({ clientId: '' });
      await p.setInputFiles('#libImport', file);
      await p.waitForFunction(() => /Eingelesen: 4 neue Lieder, 4 neue Versionen/.test(document.getElementById('libMsg').textContent));
      await p.setInputFiles('#libImport', { name: 'Einzeln.musicxml', mimeType: 'text/xml', buffer: Buffer.from(XML('Einzeln')) });
      await p.waitForFunction(() => /„Einzeln“ gespeichert/.test(document.getElementById('libMsg').textContent));
      await p.setInputFiles('#libImport', { name: 'quatsch.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') });
      await p.waitForFunction(() => /Konnte die Datei nicht einlesen/.test(document.getElementById('libMsg').textContent));
      assert.equal((await titles(p)).length, 5);
      fs.unlinkSync(file);
      await p.context().close();
    });

    await step('Fehler verständlich: Speicher voll, offline, Token abgelaufen (still neu angefragt)', async () => {
      await openSettings(a);
      const again = async () => { await a.evaluate(() => { document.getElementById('driveNote').textContent = ''; }); await a.click('#driveBackup'); };
      drive.fail = 'quota'; await again();
      assert.match(await settle(a, 'Speicher ist voll'), /nicht hochgeladen/);
      drive.fail = 'offline'; await again();
      await settle(a, 'Keine Verbindung zu Google');
      drive.fail = null;
      // Google lehnt das alte Token ab (401): einmal still neu anfragen, dann klappt es
      const count = await a.evaluate(() => window.__g.count);
      drive.validTokens = new Set(['tok' + (count + 1)]);
      await again();
      await settle(a, 'In Drive gesichert');
      const g = await a.evaluate(() => window.__g);
      assert.equal(g.count, count + 1);
      assert.equal(g.last.prompt, '', 'ohne erneute Zustimmung');
      assert.equal(g.last.login_hint, 'marian@example.com');
      drive.validTokens = null;
    });

    await step('Fehler bei der Anmeldung: Pop-up blockiert, Fenster geschlossen, Zugriff verweigert, Häkchen fehlt', async () => {
      const p = await device();
      await openSettings(p);
      for (const [mode, text] of [['popup', 'Pop-ups'], ['closed', 'geschlossen'], ['denied', 'nicht erlaubt'], ['noscope', 'nicht erlaubt']]) {
        await p.evaluate(m => { window.__g.mode = m; document.getElementById('driveNote').textContent = ''; }, mode);
        await p.click('#driveConnect');
        await settle(p, text);
        assert.match(await p.locator('#driveState').textContent(), /Nicht verbunden/);
      }
      assert.equal(await p.evaluate(() => window.__g.last.prompt), 'select_account', 'erstes Mal: Konto wählen');
      // „Jetzt sichern“ ohne Verbindung meldet sich selbst an
      await p.evaluate(() => { window.__g.mode = 'ok'; });
      await p.click('#driveBackup');
      await settle(p, 'In Drive gesichert');
      // Trennen: Token zurückgeben, Konto vergessen
      await p.click('#driveConnect');
      await settle(p, 'Getrennt');
      assert.ok(await p.evaluate(() => /^tok/.test(window.__g.revoked) && !JSON.parse(localStorage.getItem('musiktool:v1:drive')).hint));
      await p.context().close();
    });

    await step('Automatisch sichern: gebündelt, höchstens alle 10 Minuten, ohne Fenster; abgelaufen = vorgemerkt', async () => {
      const p = await device({ clock: true });
      await openSettings(p);
      await p.click('#driveConnect');
      await p.waitForFunction(() => /Verbunden als/.test(document.getElementById('driveState').textContent));
      await p.check('#driveAuto');
      const uploads = () => drive.log.filter(l => /^(POST|PATCH) \/upload/.test(l)).length;
      const change = (t, n) => p.evaluate(async ([t, n]) => { const { progress } = await import('./js/storage.js'); for (let i = 0; i < n; i++) progress.add(t, { date: new Date().toISOString() + i, hits: 1, wrong: 0 }); }, [t, n]);
      const until = async (want, what) => { for (let i = 0; i < 100 && uploads() < want; i++) await new Promise(r => setTimeout(r, 50)); await p.waitForFunction(() => !/vorgemerkt/.test(document.getElementById('driveState').textContent)); assert.equal(uploads(), want, what); };
      let n = uploads();
      await change('Ode an die Freude', 5); // fünf Änderungen kurz nacheinander
      assert.match(await p.locator('#driveState').textContent(), /vorgemerkt/);
      await p.clock.fastForward(10000);
      assert.equal(uploads(), n, 'noch in der Wartezeit');
      await p.clock.fastForward(15000);
      await until(n + 1, 'fünf Änderungen, eine Sicherung');
      n = uploads();
      await change('Ode an die Freude', 1);
      await p.clock.fastForward(5 * 60e3);
      assert.equal(uploads(), n, 'nach 5 Minuten noch keine zweite Sicherung');
      await p.clock.fastForward(5 * 60e3 + 5000);
      await until(n + 1, 'nach 10 Minuten die zweite');
      // Token abgelaufen: nichts hochladen, kein Anmeldefenster, Hinweis
      n = uploads();
      const tokens = await p.evaluate(() => window.__g.count);
      await p.clock.fastForward(61 * 60e3);
      await change('Ode an die Freude', 1);
      await p.clock.fastForward(11 * 60e3);
      await settle(p, 'Sicherung steht aus');
      assert.equal(uploads(), n);
      assert.equal(await p.evaluate(() => window.__g.count), tokens, 'kein Anmeldefenster ohne Klick');
      // wieder verbinden: die vorgemerkte Sicherung läuft
      await p.click('#driveConnect');
      await p.waitForFunction(() => /Verbunden als/.test(document.getElementById('driveState').textContent));
      await p.clock.fastForward(1000);
      await until(n + 1, 'nach dem Verbinden läuft die vorgemerkte Sicherung');
      // aus: Änderungen lösen nichts mehr aus
      await p.uncheck('#driveAuto');
      n = uploads();
      await change('Ode an die Freude', 1);
      await p.clock.fastForward(15 * 60e3);
      assert.equal(uploads(), n);
      await p.context().close();
    });

    assert.deepEqual(errors, [], 'keine Fehler in der Konsole');
    console.log('\nAlle Schritte bestanden.');
  } finally {
    await browser.close();
    server.kill();
  }
})().catch(() => { process.exitCode = 1; });
