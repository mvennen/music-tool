// Sicherung in Google Drive, ohne Server: Anmeldung über Google Identity Services (Token-Modell), Drive REST v3 per fetch.
// Zugriff nur „drive.file“: Die App sieht ausschließlich Dateien, die sie selbst angelegt hat oder die im Google Picker
// für sie gewählt wurden (gilt je Google-Konto und je Cloud-Projekt, also auf Laptop und iPad mit derselben Client-ID gleich).
//   Mein Drive/Musik Tool/musik-tool-sicherung.zip             aktuelle Sicherung (Liederbuch-ZIP wie „Liederbuch herunterladen“)
//   Mein Drive/Musik Tool/musik-tool-sicherung-JJJJ-MM-TT.zip  Tageskopien, die letzten 5 bleiben
//   Mein Drive/Musik Tool/Eingang/                             Dateien zum Einlesen (.mxl, .mxlbook, .musicxml, .zip)
// Das Zugriffstoken liegt nur im Speicher (gilt etwa eine Stunde). Die Google-Skripte werden erst geladen, wenn Drive benutzt wird.
// Einrichtung: README „Google Drive einrichten“.

// Hier kann die OAuth-Client-ID (und der API-Schlüssel für den Picker) fest eingetragen werden; die Einstellungen haben Vorrang.
export const CLIENT_ID = '';
export const API_KEY = '';

export const SCOPE = 'https://www.googleapis.com/auth/drive.file';
export const FOLDER = 'Musik Tool', INBOX = 'Eingang', MAIN = 'musik-tool-sicherung.zip';
export const KEEP = 5;            // so viele Tageskopien bleiben
export const MIN_GAP = 10 * 60e3; // automatisch höchstens alle 10 Minuten sichern
export const SETTLE = 20e3;       // nach der letzten Änderung so lange warten (bündelt mehrere Änderungen)
const GIS = 'https://accounts.google.com/gsi/client', GAPI = 'https://apis.google.com/js/api.js';
const API = 'https://www.googleapis.com/drive/v3', UPLOAD = 'https://www.googleapis.com/upload/drive/v3';
const DIR_TYPE = 'application/vnd.google-apps.folder';
const FIELDS = 'id,name,size,modifiedTime,createdTime,md5Checksum';
const SMALL = 5 * 1024 * 1024;    // bis hier in einer Anfrage (multipart), darüber fortsetzbares Hochladen

// ---------- Reine Hilfsfunktionen (Tests: tests/drive.test.mjs) ----------
const pad = n => String(n).padStart(2, '0');
const DATED = /^musik-tool-sicherung-(\d{4}-\d{2}-\d{2})\.zip$/;
// Name der Tageskopie (Datum in Ortszeit)
export const datedName = (d = new Date()) => `musik-tool-sicherung-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.zip`;
export const isBackupName = n => n === MAIN || DATED.test(n || '');
export const isInboxFile = n => /\.(mxl|mxlbook|musicxml|xml|zip)$/i.test(n || '');
// Die App-ID des Pickers ist die Projektnummer; sie steht vorn in der Client-ID (123456789012-abc.apps.googleusercontent.com)
export const appIdFrom = clientId => (/^(\d+)-/.exec((clientId || '').trim()) || [])[1] || '';
export const looksLikeClientId = s => /^\d+-[\w-]+\.apps\.googleusercontent\.com$/.test((s || '').trim());
export const tokenValid = (t, now = Date.now()) => !!t && t.exp - now > 60e3;

// Körper für uploadType=multipart: erst die Angaben als JSON, dann der Inhalt
export function multipartBody(meta, bytes, type = 'application/zip', boundary = 'musiktool' + Math.random().toString(36).slice(2) + Date.now().toString(36)) {
  const enc = new TextEncoder();
  const head = enc.encode(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${boundary}\r\nContent-Type: ${type}\r\n\r\n`);
  const tail = enc.encode(`\r\n--${boundary}--`);
  const body = new Uint8Array(head.length + bytes.length + tail.length);
  body.set(head); body.set(bytes, head.length); body.set(tail, head.length + bytes.length);
  return { body, contentType: `multipart/related; boundary=${boundary}` };
}

// Welche Tageskopien weg können: je Tag bleibt die neueste, insgesamt die letzten `keep` Tage. Die aktuelle Sicherung
// und fremde Dateien werden nie angefasst. files: [{id, name, createdTime}] -> [id]
export function prune(files, keep = KEEP) {
  const byDay = new Map(), out = [];
  const dated = files.filter(f => DATED.test(f.name)).sort((a, b) => (b.createdTime || '').localeCompare(a.createdTime || ''));
  for (const f of dated) {
    const day = DATED.exec(f.name)[1];
    if (byDay.has(day)) out.push(f.id); else byDay.set(day, f.id);
  }
  [...byDay.keys()].sort().reverse().slice(keep).forEach(day => out.push(byDay.get(day)));
  return out;
}

// Reihenfolge der Liste: aktuelle Sicherung zuerst, dann die Tageskopien, neueste zuerst
export const backupOrder = (a, b) => (b.name === MAIN) - (a.name === MAIN) || b.name.localeCompare(a.name) || (b.createdTime || '').localeCompare(a.createdTime || '');

// Wartezeit in ms bis zur nächsten automatischen Sicherung; null = nichts zu tun
export function autoDelay({ now, changedAt, lastBackup = 0, minGap = MIN_GAP, settle = SETTLE }) {
  if (!changedAt) return null;
  return Math.max(0, changedAt + settle - now, lastBackup + minGap - now);
}

export class DriveError extends Error {
  constructor(code, detail = '') { super(explain({ code, detail })); this.name = 'DriveError'; this.code = code; this.detail = detail; }
}
// Verständlicher Text zu einem Fehler
export function explain(e) {
  const d = e?.detail ? ` (${e.detail})` : '';
  switch (e?.code) {
    case 'config': return 'Es ist keine Client-ID eingetragen. Trage sie in den Einstellungen unter „Google Drive“ ein (Anleitung im README).';
    case 'popup': return 'Der Browser hat das Anmeldefenster von Google blockiert. Erlaube Pop-ups für diese Seite und klicke noch einmal.';
    case 'closed': return 'Das Anmeldefenster wurde geschlossen, bevor die Anmeldung fertig war.';
    case 'denied': return 'Der Zugriff auf Google Drive wurde nicht erlaubt. Ohne das Häkchen bei Google Drive kann die App nicht sichern.';
    case 'auth': return 'Die Anmeldung bei Google hat nicht geklappt' + d + '. Prüfe Client-ID und die erlaubten Adressen (README).';
    case 'offline': return 'Keine Verbindung zu Google. Bist du online?' + d;
    case 'expired': return 'Die Anmeldung ist abgelaufen. Klicke auf „Mit Google verbinden“.';
    case 'quota': return 'Dein Google-Speicher ist voll. Die Sicherung wurde nicht hochgeladen.';
    case 'rate': return 'Google nimmt gerade zu viele Anfragen an. Bitte in ein paar Minuten noch einmal versuchen.';
    case 'disabled': return 'Die Google Drive API ist im Google-Cloud-Projekt nicht aktiviert (README, Schritt 2).' + d;
    case 'forbidden': return 'Google verweigert den Zugriff auf diese Datei' + d + '.';
    case 'notfound': return 'Die Datei oder der Ordner wurde in Drive nicht gefunden (gelöscht, oder die App darf sie nicht sehen).';
    case 'picker': return 'Die Dateiauswahl von Google ließ sich nicht öffnen' + d + '. Prüfe API-Schlüssel und Projektnummer (README).';
    case 'busy': return 'Es läuft gerade schon eine Sicherung.';
    default: return 'Google Drive meldet einen Fehler' + (d || (e?.message ? ` (${e.message})` : '')) + '.';
  }
}
// Fehlerantwort der Drive-API (Status und JSON-Körper) -> DriveError
export function errorFor(status, body) {
  const reason = body?.error?.errors?.[0]?.reason || body?.error?.status || '', msg = body?.error?.message || '';
  if (status === 401) return new DriveError('expired');
  if (status === 404) return new DriveError('notfound');
  if (status === 429 || /rateLimitExceeded/i.test(reason)) return new DriveError('rate');
  if (status === 403 && /storageQuotaExceeded|teamDriveFileLimit/i.test(reason)) return new DriveError('quota');
  if (status === 403 && /accessNotConfigured|SERVICE_DISABLED/i.test(reason + msg)) return new DriveError('disabled');
  if (status === 403) return new DriveError('forbidden', msg);
  return new DriveError('api', msg || 'Status ' + status);
}

// ---------- Einstellungen (localStorage; das Token gehört nicht dazu) ----------
const KEY = 'musiktool:v1:drive', BACKUP_KEY = 'musiktool:v1:lastBackup';
const store = () => (typeof localStorage === 'undefined' ? null : localStorage);
export function config() {
  let c = {};
  try { c = JSON.parse(store()?.getItem(KEY) || '{}') || {}; } catch { /* leer */ }
  return { clientId: '', apiKey: '', appId: '', auto: false, hint: '', known: '', lastDrive: '', seen: {}, ...c };
}
export function setConfig(patch) {
  const c = { ...config(), ...patch };
  try { store()?.setItem(KEY, JSON.stringify(c)); } catch { /* Speicher voll: dann eben nicht */ }
  emit();
  return c;
}
export const clientId = () => (config().clientId || CLIENT_ID).trim();
export const apiKey = () => (config().apiKey || API_KEY).trim();
export const appId = () => config().appId.trim() || appIdFrom(clientId());
export const configured = () => !!clientId();

// ---------- Zustand ----------
let tok = null;          // {access_token, exp}
let tokWait = null;      // laufende Anmeldung
let dirs = null;         // {root, inbox}: Ordner-IDs dieser Sitzung
let busy = false, changedAt = 0, timer = null, autoNote = '';
const listeners = new Set();
export function onState(fn) { listeners.add(fn); }
function emit() { for (const fn of listeners) { try { fn(state()); } catch { /* Anzeige darf nichts kaputt machen */ } } }
export function state() {
  const c = config();
  return { configured: configured(), connected: tokenValid(tok), remembered: !!c.hint, user: c.hint, auto: c.auto, busy,
    pending: !!changedAt, note: autoNote, lastDrive: c.lastDrive };
}

// ---------- Anmeldung ----------
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = () => resolve();
    s.onerror = () => { s.remove(); reject(new DriveError('offline', 'Google-Skript nicht ladbar')); };
    document.head.append(s);
  });
}
const gis = () => globalThis.google?.accounts?.oauth2;
// Google-Skript vorab laden, damit das Anmeldefenster direkt im Klick aufgeht (sonst blockiert der Browser es eher)
export function preload() { if (configured() && !gis()) loadScript(GIS).catch(() => {}); }

function requestToken() {
  tokWait ??= new Promise((resolve, reject) => {
    if (!configured()) { reject(new DriveError('config')); return; }
    const go = () => {
      try {
        const hint = config().hint;
        gis().initTokenClient({
          client_id: clientId(), scope: SCOPE,
          // '' fragt nur beim ersten Mal nach Zustimmung; mit login_hint schließt sich das Fenster danach von selbst
          prompt: hint ? '' : 'select_account', ...(hint ? { login_hint: hint } : {}),
          callback: r => {
            if (r?.error) { reject(new DriveError(r.error === 'access_denied' ? 'denied' : 'auth', r.error_description || r.error)); return; }
            if (!(r?.scope || '').split(' ').includes(SCOPE)) { reject(new DriveError('denied')); return; }
            tok = { access_token: r.access_token, exp: Date.now() + (+r.expires_in || 3600) * 1000 };
            resolve(tok.access_token);
          },
          error_callback: e => reject(new DriveError(e?.type === 'popup_failed_to_open' ? 'popup' : e?.type === 'popup_closed' ? 'closed' : 'auth', e?.message || e?.type || '')),
        }).requestAccessToken();
      } catch (err) { reject(new DriveError('auth', err.message)); }
    };
    if (gis()) go(); else loadScript(GIS).then(go, reject);
  }).finally(() => { tokWait = null; });
  return tokWait;
}
// Gültiges Token; interactive = false: niemals ein Fenster öffnen (automatische Sicherung)
function token(interactive) {
  if (tokenValid(tok)) return Promise.resolve(tok.access_token);
  if (!interactive) return Promise.reject(new DriveError('expired'));
  return requestToken();
}

// Anmelden (aus einem Klick heraus aufrufen). Merkt sich die Mail-Adresse des Kontos für die Anzeige und spätere Anmeldungen.
export async function connect() {
  await token(true);
  try {
    const me = await json(`${API}/about?fields=user(displayName,emailAddress)`);
    if (me.user?.emailAddress) setConfig({ hint: me.user.emailAddress });
  } catch { /* Anzeige des Kontos ist nicht nötig */ }
  emit();
  if (changedAt) plan();
  return state();
}
// Trennen: Token zurückgeben und vergessen. Die Dateien in Drive bleiben.
export function disconnect() {
  const t = tok?.access_token;
  tok = null; dirs = null;
  try { if (t) gis()?.revoke?.(t, () => {}); } catch { /* egal */ }
  setConfig({ hint: '' });
}

// ---------- Drive-Aufrufe ----------
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function call(url, opt = {}, interactive = true) {
  for (let attempt = 0; ; attempt++) {
    const t = await token(interactive);
    let res;
    try { res = await fetch(url, { ...opt, headers: { ...opt.headers, Authorization: 'Bearer ' + t } }); }
    catch { throw new DriveError('offline'); }
    if (res.ok) return res;
    if (res.status === 401 && attempt === 0) { tok = null; emit(); continue; } // abgelaufen: einmal neu anfragen
    if ((res.status === 429 || res.status >= 500) && attempt < 2) { await sleep(700 * (attempt + 1)); continue; }
    let body = null;
    try { body = await res.json(); } catch { /* kein JSON */ }
    throw errorFor(res.status, body);
  }
}
const json = async (url, opt, interactive) => (await call(url, opt, interactive)).json();
const post = (body, method = 'POST') => ({ method, headers: { 'Content-Type': 'application/json; charset=UTF-8' }, body: JSON.stringify(body) });
const quote = s => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

async function list(q, interactive, orderBy = 'modifiedTime desc') {
  const out = [];
  let page = '';
  do {
    const r = await json(`${API}/files?q=${encodeURIComponent(q)}&fields=${encodeURIComponent(`nextPageToken,files(${FIELDS})`)}&orderBy=${encodeURIComponent(orderBy)}&pageSize=200&spaces=drive${page ? '&pageToken=' + encodeURIComponent(page) : ''}`, {}, interactive);
    out.push(...(r.files || []));
    page = r.nextPageToken || '';
  } while (page);
  return out;
}
// Ordner finden oder anlegen. Gibt es ihn mehrfach (zwei Geräte gleichzeitig), gilt der älteste.
async function folder(name, parent, interactive) {
  const found = await list(`name='${quote(name)}' and mimeType='${DIR_TYPE}' and trashed=false` + (parent ? ` and '${parent}' in parents` : ''), interactive, 'createdTime');
  if (found[0]) return found[0].id;
  return (await json(`${API}/files?fields=id`, post({ name, mimeType: DIR_TYPE, ...(parent ? { parents: [parent] } : {}) }), interactive)).id;
}
async function folders(interactive = true) {
  if (!dirs) {
    const root = await folder(FOLDER, null, interactive);
    dirs = { root, inbox: await folder(INBOX, root, interactive) };
  }
  return dirs;
}
// Ist ein gemerkter Ordner inzwischen gelöscht, einmal neu suchen
async function withFolders(interactive, fn) {
  try { return await fn(await folders(interactive)); }
  catch (err) { if (err.code !== 'notfound') throw err; dirs = null; return fn(await folders(interactive)); }
}

// Sicherungen im Ordner, neueste zuerst: [{id, name, size, modifiedTime, createdTime, md5Checksum, main}]
export function listBackups(interactive = true) {
  return withFolders(interactive, async d => (await list(`'${d.root}' in parents and trashed=false and mimeType!='${DIR_TYPE}'`, interactive))
    .filter(f => isBackupName(f.name)).map(f => ({ ...f, size: +f.size || 0, main: f.name === MAIN })).sort(backupOrder));
}
// Dateien im Eingang, die die App sehen darf: [{id, name, size, modifiedTime, seen}]
export function listInbox(interactive = true) {
  const seen = config().seen;
  return withFolders(interactive, async d => (await list(`'${d.inbox}' in parents and trashed=false and mimeType!='${DIR_TYPE}'`, interactive))
    .filter(f => isInboxFile(f.name)).map(f => ({ ...f, size: +f.size || 0, seen: seen[f.id] === f.modifiedTime })));
}
export function markSeen(file) { if (file?.id) setConfig({ seen: { ...config().seen, [file.id]: file.modifiedTime || '1' } }); }
export async function inboxId() { return (await folders()).inbox; }

export async function download(id, interactive = true) {
  return new Uint8Array(await (await call(`${API}/files/${id}?alt=media`, {}, interactive)).arrayBuffer());
}

// Datei anlegen (id leer) oder ihren Inhalt ersetzen
async function upload(id, meta, bytes, interactive) {
  const url = kind => `${UPLOAD}/files${id ? '/' + id : ''}?uploadType=${kind}&fields=${FIELDS}`, method = id ? 'PATCH' : 'POST';
  if (bytes.length > SMALL) {
    // fortsetzbar: erst die Angaben, Google antwortet mit der Adresse für den Inhalt
    const start = await call(url('resumable'), { ...post(meta, method), headers: { 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Type': 'application/zip' } }, interactive);
    const where = start.headers.get('Location');
    if (where) return json(where, { method: 'PUT', headers: { 'Content-Type': 'application/zip' }, body: bytes }, interactive);
  }
  const { body, contentType } = multipartBody(meta, bytes);
  return json(url('multipart'), { method, headers: { 'Content-Type': contentType }, body }, interactive);
}
const trash = (id, interactive) => json(`${API}/files/${id}?fields=id`, post({ trashed: true }, 'PATCH'), interactive);

// Zeitpunkt der letzten Sicherung festhalten: storage.js backupDone(), falls es das gibt, sonst der Schlüssel direkt
let storageMod = null;
async function backupDone() {
  try { storageMod ??= await import('./storage.js'); } catch { storageMod = {}; }
  if (typeof storageMod.backupDone === 'function') { try { storageMod.backupDone(); return; } catch { /* dann direkt */ } }
  try { store()?.setItem(BACKUP_KEY, JSON.stringify(new Date().toISOString())); } catch { /* egal */ }
}

// Sichern. hooks: makeZip() -> Blob (Liederbuch-ZIP), importBytes(name, bytes) -> Text (zusammenführen), say(Text).
// Liegt in Drive eine Sicherung, die dieser Browser nicht kennt (anderes Gerät), wird sie zuerst zusammengeführt,
// damit keine Seite die andere überschreibt. Gibt {size, merged} zurück.
export async function saveBackup({ makeZip, importBytes, say = () => {}, interactive = true }) {
  if (busy) throw new DriveError('busy');
  await token(interactive); // zuerst: das Anmeldefenster muss direkt im Klick aufgehen
  busy = true; emit();
  const mark = changedAt;
  try {
    say('Suche den Ordner „Musik Tool“ in Drive …');
    let files = await listBackups(interactive), main = files.find(f => f.main), merged = '';
    if (main && main.md5Checksum !== config().known) {
      say('In Drive liegt eine Sicherung von einem anderen Gerät: führe sie zuerst zusammen …');
      merged = await importBytes(main.name, await download(main.id, interactive));
    }
    const blob = await makeZip(say);
    const bytes = new Uint8Array(await blob.arrayBuffer());
    say(`Lade die Sicherung hoch (${Math.round(bytes.length / 1024)} KB) …`);
    const { root } = await folders(interactive);
    main = await upload(main?.id, main ? { name: MAIN } : { name: MAIN, parents: [root] }, bytes, interactive);
    setConfig({ known: main.md5Checksum || '', lastDrive: new Date().toISOString() });
    await backupDone();
    // Tageskopie in Drive kopieren (kein zweites Hochladen), ältere aufräumen; scheitert das, ist die Sicherung trotzdem da
    try {
      const copy = await json(`${API}/files/${main.id}/copy?fields=${FIELDS}`, post({ name: datedName(), parents: [root] }), interactive);
      files = [...files.filter(f => !f.main), { createdTime: new Date().toISOString(), ...copy }];
      for (const id of prune(files)) await trash(id, interactive);
    } catch (err) { autoNote = 'Tageskopie nicht angelegt: ' + err.message; }
    if (changedAt === mark) changedAt = 0; // Änderungen während des Sicherns bleiben vorgemerkt
    return { size: bytes.length, merged };
  } finally { busy = false; emit(); if (changedAt) plan(); }
}

// Wiederherstellen = herunterladen und zusammenführen (nichts wird gelöscht)
export async function restore(file, importBytes) {
  const text = await importBytes(file.name, await download(file.id));
  if (file.main) setConfig({ known: file.md5Checksum || '' });
  return text;
}

// ---------- Automatisch sichern ----------
let autoHooks = null;
export function setAutoHooks(h) { autoHooks = h; }
// Von der App bei jeder Änderung an Liedern, Büchern, Erfolgen aufrufen
export function changed() {
  if (busy || !config().auto || !configured()) return;
  changedAt = Date.now();
  plan();
}
function plan() {
  clearTimeout(timer);
  const wait = autoDelay({ now: Date.now(), changedAt, lastBackup: Date.parse(config().lastDrive) || 0 });
  if (wait == null) return;
  timer = setTimeout(runAuto, wait);
  emit();
}
async function runAuto() {
  if (!changedAt || !autoHooks || !config().auto) return;
  if (busy) { timer = setTimeout(runAuto, SETTLE); return; }
  // ohne gültiges Token kein Fenster aufmachen: die Sicherung bleibt vorgemerkt, bis wieder verbunden ist
  if (!tokenValid(tok)) { autoNote = 'Sicherung steht aus: nicht mit Google verbunden.'; emit(); return; }
  try { await saveBackup({ ...autoHooks, interactive: false }); autoNote = ''; }
  catch (err) { autoNote = 'Automatische Sicherung fehlgeschlagen: ' + err.message; }
  emit();
}

// ---------- Google Picker: Dateien freigeben, die die App nicht selbst angelegt hat ----------
// Gibt [{id, name}] zurück (leer bei Abbruch). parent: Ordner, in dem die Auswahl startet (z. B. der Eingang).
export async function pick({ parent = null } = {}) {
  const t = await token(true);
  try {
    if (!globalThis.gapi?.load) await loadScript(GAPI);
    if (!globalThis.google?.picker) await new Promise((resolve, reject) => globalThis.gapi.load('picker', { callback: resolve, onerror: () => reject(new Error('Picker nicht ladbar')), timeout: 15000, ontimeout: () => reject(new Error('Zeit abgelaufen')) }));
  } catch (err) { throw err instanceof DriveError ? err : new DriveError('picker', err.message); }
  const P = globalThis.google.picker;
  return new Promise((resolve, reject) => {
    try {
      const view = new P.DocsView(P.ViewId.DOCS).setMode(P.DocsViewMode.LIST).setIncludeFolders(true);
      if (parent) view.setParent(parent);
      const b = new P.PickerBuilder().addView(view).setOAuthToken(t).enableFeature(P.Feature.MULTISELECT_ENABLED)
        .setTitle('Noten oder Sicherung wählen (.mxl, .mxlbook, .musicxml, .zip)').setLocale('de')
        .setCallback(data => {
          const action = data[P.Response.ACTION];
          if (action === P.Action.PICKED) resolve((data[P.Response.DOCUMENTS] || []).map(d => ({ id: d[P.Document.ID], name: d[P.Document.NAME] })));
          else if (action === P.Action.CANCEL) resolve([]);
          else if (action === 'error') reject(new DriveError('picker'));
        });
      // App-ID = Projektnummer: erst damit darf die App (drive.file) die gewählten Dateien auch lesen
      if (appId()) b.setAppId(appId());
      if (apiKey()) b.setDeveloperKey(apiKey());
      b.build().setVisible(true);
    } catch (err) { reject(new DriveError('picker', err.message)); }
  });
}
