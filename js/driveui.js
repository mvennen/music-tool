// Oberfläche für die Sicherung in Google Drive: Abschnitt in den Einstellungen, Knöpfe in der Bibliothek,
// Dialog mit Sicherungen und Eingang. Die Drive-Aufrufe selbst stehen in drive.js.
import * as drive from './drive.js';

const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const when = iso => { const d = new Date(iso); return isNaN(d) ? '' : `${d.toLocaleDateString('de-DE')} ${d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}`; };
const kb = n => (n >= 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');

// hooks: makeZip(say) -> Blob, importBytes(name, bytes, say) -> Text, refresh() nach dem Einlesen,
// watch: [[Objekt, [Methoden]]] aus storage.js, deren Aufruf eine Änderung bedeutet (für „Automatisch sichern“)
export function initDriveUi({ makeZip, importBytes, refresh = () => {}, watch = [] }) {
  if (!$('driveBox')) return;
  let msg = ''; // letzte Meldung, steht in den Einstellungen, im Drive-Dialog und in der Bibliothek
  const say = text => { msg = text; if (text && $('songsDlg').open) $('libMsg').textContent = text; show(); };
  const fail = err => say(err?.name === 'DriveError' ? err.message : 'Das hat nicht geklappt: ' + (err?.message || err));
  const hooks = { makeZip, importBytes: async (name, bytes) => { const t = await importBytes(name, bytes, say); refresh(); return t; }, say };
  drive.setAutoHooks({ ...hooks, say: () => {} });

  // Änderungen an Liedern, Büchern, Erfolgen mitbekommen, ohne storage.js anzufassen
  for (const [obj, names] of watch) {
    for (const k of names) {
      const f = obj[k];
      if (typeof f !== 'function') continue;
      obj[k] = function (...a) { const r = f.apply(this, a); Promise.resolve(r).then(drive.changed, () => {}); return r; };
    }
  }

  function show() {
    const s = drive.state();
    const status = !s.configured ? 'Noch nicht eingerichtet: Es fehlt die Client-ID (unten unter „Zugangsdaten“, Anleitung im README).'
      : s.connected ? `Verbunden${s.user ? ' als ' + s.user : ''}.`
        : s.remembered ? `Nicht verbunden (zuletzt ${s.user}). Die Anmeldung gilt etwa eine Stunde.` : 'Nicht verbunden.';
    const last = s.lastDrive ? ` Letzte Sicherung in Drive: ${when(s.lastDrive)}.` : '';
    $('driveState').textContent = status + last + (s.auto && s.pending && !s.busy ? ' Änderungen sind zum Sichern vorgemerkt.' : '');
    $('driveNote').textContent = [msg, s.note].filter(Boolean).join(' ');
    $('driveDlgMsg').textContent = msg;
    $('driveConnect').textContent = s.connected ? 'Trennen' : 'Mit Google verbinden';
    $('driveAuto').checked = s.auto;
    for (const id of ['driveConnect', 'driveBackup', 'driveRestore', 'driveOpen', 'driveAuto', 'libDrive', 'libDriveOpen']) $(id).disabled = !s.configured || (s.busy && id !== 'driveAuto');
    for (const id of ['driveBackup', 'driveRestore', 'driveOpen', 'libDrive', 'libDriveOpen']) $(id).title = s.configured ? $(id).dataset.title : 'Erst einrichten: Einstellungen › Google Drive (Anleitung im README)';
    $('libDrive').hidden = $('libDriveOpen').hidden = !s.configured;
  }
  for (const id of ['driveBackup', 'driveRestore', 'driveOpen', 'libDrive', 'libDriveOpen']) $(id).dataset.title = $(id).title;
  drive.onState(show);

  // ---------- Zugangsdaten ----------
  const c = drive.config();
  $('driveClientId').value = c.clientId; $('driveApiKey').value = c.apiKey; $('driveAppId').value = c.appId;
  if (drive.CLIENT_ID) $('driveClientId').placeholder = 'fest eingetragen: ' + drive.CLIENT_ID;
  $('driveClientId').onchange = e => {
    const v = e.target.value.trim();
    drive.setConfig({ clientId: v });
    say(!v || drive.looksLikeClientId(v) ? '' : 'Das sieht nicht wie eine Client-ID aus. Sie endet auf „.apps.googleusercontent.com“ (nicht der Clientschlüssel).');
    $('driveAppId').placeholder = drive.appIdFrom(drive.clientId()) || 'steht vorn in der Client-ID';
    drive.preload();
  };
  $('driveApiKey').onchange = e => drive.setConfig({ apiKey: e.target.value.trim() });
  $('driveAppId').onchange = e => drive.setConfig({ appId: e.target.value.trim() });
  $('driveAppId').placeholder = drive.appIdFrom(drive.clientId()) || 'steht vorn in der Client-ID';
  if (!drive.configured()) $('driveSetup').open = true;
  // Google-Skript laden, sobald Einstellungen oder Bibliothek aufgehen (nur wenn Drive eingerichtet ist)
  for (const id of ['settingsBtn', 'songsBtn']) $(id).addEventListener('click', () => drive.preload());

  // ---------- Verbinden, sichern ----------
  $('driveConnect').onclick = async () => {
    if (drive.state().connected) { drive.disconnect(); say('Getrennt. Die Dateien in Drive bleiben.'); return; }
    try { say('Anmeldung bei Google …'); await drive.connect(); say(''); } catch (err) { fail(err); }
  };
  async function backup() {
    try {
      const r = await drive.saveBackup(hooks); // meldet sich zuerst an, falls nötig (Fenster geht im Klick auf)
      if (!drive.state().user) drive.connect().catch(() => {});
      say(`In Drive gesichert (${kb(r.size)}), Ordner „${drive.FOLDER}“.` + (r.merged ? ' Vorher die Sicherung vom anderen Gerät zusammengeführt: ' + r.merged : ''));
    } catch (err) { fail(err); }
  }
  $('driveBackup').onclick = $('libDrive').onclick = backup;
  $('driveAuto').onchange = e => {
    drive.setConfig({ auto: e.target.checked });
    say(e.target.checked ? 'Automatisch sichern ist an: nach Änderungen, höchstens alle 10 Minuten, solange du verbunden bist.' : '');
  };

  // ---------- Dialog: Sicherungen und Eingang ----------
  let inbox = null;
  const row = (title, sub, label, run) => {
    const b = el('button', { className: 'small', textContent: label });
    b.onclick = async () => { b.disabled = true; try { await run(); } catch (err) { fail(err); } b.disabled = false; };
    return el('li', {}, el('div', {}, el('b', { textContent: title }), el('span', { className: 'mute', textContent: sub })), b);
  };
  const empty = text => el('li', {}, el('span', { className: 'mute', textContent: text }));
  async function fill() {
    $('driveBackups').replaceChildren(empty('Lade …')); $('driveInbox').replaceChildren();
    const backups = await drive.listBackups();
    inbox = await drive.listInbox();
    $('driveBackups').replaceChildren(...(backups.length ? backups.map(f => row(
      f.main ? 'Aktuelle Sicherung' : 'Tageskopie ' + f.name.slice(-14, -4).split('-').reverse().join('.'), `${when(f.modifiedTime)} · ${kb(f.size)}`, 'Wiederherstellen',
      async () => { say('Lade die Sicherung …'); say('Wiederhergestellt. ' + await drive.restore(f, hooks.importBytes)); },
    )) : [empty('Noch keine Sicherung in Drive. „Jetzt sichern“ legt die erste an.')]));
    $('driveInbox').replaceChildren(...(inbox.length ? inbox.map(f => row(
      f.name, `${when(f.modifiedTime)} · ${kb(f.size)}${f.seen ? ' · schon eingelesen' : ''}`, 'Einlesen',
      async () => { await readFiles([f]); fill().catch(fail); },
    )) : [empty('Im Eingang liegt nichts, was die App sehen darf.')]));
  }
  async function readFiles(files) {
    const out = [];
    for (const [i, f] of files.entries()) {
      say(`Lese „${f.name}“ (${i + 1} von ${files.length}) …`);
      try { out.push(await hooks.importBytes(f.name, await drive.download(f.id))); drive.markSeen(f); }
      catch (err) { out.push(`„${f.name}“: ${err.message}`); }
    }
    say(out.join(' '));
  }
  async function openDlg() {
    try {
      await drive.connect(); // zuerst, damit das Anmeldefenster im Klick aufgeht
      if (!$('driveDlg').open) $('driveDlg').showModal();
      say('');
      await fill();
    } catch (err) { fail(err); }
  }
  $('driveRestore').onclick = $('libDriveOpen').onclick = $('driveReload').onclick = openDlg;

  // Google Picker: Der Dialog von Google liegt unter unseren Dialogen, deshalb vorher alle schließen
  async function pickFiles(inInbox) {
    try {
      await drive.connect();
      const parent = inInbox ? await drive.inboxId() : null;
      document.querySelectorAll('dialog[open]').forEach(d => d.close());
      const files = await drive.pick({ parent });
      $('driveDlg').showModal();
      if (files.length) await readFiles(files); else say('Nichts gewählt.');
      await fill();
    } catch (err) { if (!$('driveDlg').open) $('driveDlg').showModal(); fail(err); }
  }
  $('driveOpen').onclick = $('drivePick').onclick = () => pickFiles(false);
  $('driveInboxPick').onclick = () => pickFiles(true);

  show();
}
