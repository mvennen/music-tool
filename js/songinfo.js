// Angaben zu einem Lied (Titel, Originaltitel, Übersetzung, Komponist, Texter, Stichwörter, Notizen, Seite):
// reine Funktionen ohne Browser, damit sie sich in Node testen lassen (tests/songinfo.test.mjs).
// Die Angaben stehen im Paket (pkg) und damit auch in musiktool.json (.mxl) und lied.json (Buchpaket).
// Sie gelten für alle Versionen eines Lieds: applyInfoToEntry schreibt sie in jede Version und merkt sie
// zusätzlich am Eintrag (shared), damit eine später eingelesene Version sie übernimmt.

export const INFO_FIELDS = ['titleOriginal', 'titleTranslation', 'composer', 'lyricist', 'tags', 'info', 'page'];

// „Weihnachten, Gitarre ,, leicht“ -> ['Weihnachten', 'Gitarre', 'leicht'] (ohne Doppelte)
export function parseTags(s) {
  const out = [];
  for (const t of String(s || '').split(/[,;\n]/).map(x => x.trim()).filter(Boolean)) if (!out.some(x => x.toLowerCase() === t.toLowerCase())) out.push(t);
  return out;
}

// Eingaben aus dem Dialog aufräumen: Texte ohne Leerraum am Rand, Stichwörter als Liste, Seite als Zahl oder null
export function cleanInfo(raw = {}) {
  const s = k => String(raw[k] ?? '').trim();
  const page = Math.round(+raw.page);
  return {
    title: s('title'), titleOriginal: s('titleOriginal'), titleTranslation: s('titleTranslation'), composer: s('composer'), lyricist: s('lyricist'),
    tags: Array.isArray(raw.tags) ? parseTags(raw.tags.join(',')) : parseTags(raw.tags),
    info: s('info'), page: raw.page !== '' && raw.page != null && page > 0 ? page : null,
  };
}

// Angaben in ein Paket schreiben. Leere Angaben werden entfernt (dann gilt z. B. wieder der Komponist aus den Noten).
export function applyInfo(pkg, info) {
  const out = { ...pkg };
  if (info.title) out.title = info.title;
  for (const k of INFO_FIELDS) {
    if (!(k in info)) continue;
    const v = info[k];
    if (v == null || v === '' || (Array.isArray(v) && !v.length)) delete out[k]; else out[k] = v;
  }
  return out;
}

// Angaben in einen Eintrag der Ablage schreiben: aktives Paket und alle Versionen, dazu der neue Titel
export function applyInfoToEntry(entry, info) {
  const shared = Object.fromEntries(INFO_FIELDS.filter(k => k in info).map(k => [k, info[k]]));
  const title = info.title || entry.title;
  const put = p => (p ? applyInfo(p, { ...shared, title }) : p);
  return { ...entry, title, pkg: put(entry.pkg), versions: (entry.versions || []).map(v => ({ ...v, pkg: put(v.pkg) })), shared: { ...(entry.shared || {}), ...shared } };
}

// Zeile unter dem Titel: Originaltitel („Übersetzung“) · Komponist
export function songSubtitle(p = {}) {
  const tr = p.titleTranslation ? `„${p.titleTranslation}“` : '';
  const orig = p.titleOriginal ? p.titleOriginal + (tr ? ` (${tr})` : '') : tr;
  return [orig, p.composer].filter(Boolean).join(' · ');
}

// Link zum Übersetzen des Originaltitels (die Seite selbst kann nicht übersetzen: kein Server, keine KI)
export const translateUrl = (text, to = 'de') => `https://translate.google.com/?sl=auto&tl=${encodeURIComponent(to)}&text=${encodeURIComponent(String(text || '').trim())}&op=translate`;

// Schlüssel in einer Tabelle Titel -> Wert umbenennen. merge(alt, vorhanden) führt zusammen, falls es den neuen schon gibt.
export function renameKey(obj, from, to, merge = (a, b) => ({ ...a, ...b })) {
  if (from === to || !(from in obj)) return obj;
  const { [from]: val, ...rest } = obj;
  return { ...rest, [to]: to in rest ? merge(val, rest[to]) : val };
}
// Durchgänge zweier Lieder zusammenlegen (nach Datum, ohne Doppelte)
export function mergeRuns(a = [], b = []) {
  const have = new Set(b.map(r => r.date));
  return [...b, ...a.filter(r => !have.has(r.date))].sort((x, y) => (x.date || '').localeCompare(y.date || ''));
}

// Alter Titel -> heutiger Titel (nach Umbenennen), damit ein erneut eingelesenes Lied beim umbenannten landet.
// Ketten (A -> B, später B -> C) werden aufgelöst; der neue Titel selbst ist kein alter Name mehr.
export function addAlias(aliases, from, to) {
  const out = {};
  for (const [k, v] of Object.entries(aliases)) if (k !== to) out[k] = v === from ? to : v;
  if (from !== to) out[from] = to;
  return out;
}

// Ist eine Sicherung fällig? last: Datum der letzten Sicherung (ISO) oder null; oldest: ältestes Lied (ISO);
// snooze: „später erinnern“ bis (ISO). Ohne Lieder gibt es nichts zu sichern.
export function backupDue({ last = null, oldest = null, songs = 0, now = Date.now(), snooze = null, days = 14 } = {}) {
  if (!songs) return null;
  if (snooze && Date.parse(snooze) > now) return null;
  const since = Date.parse(last || oldest || '');
  if (!Number.isFinite(since)) return null;
  const age = Math.floor((now - since) / 864e5);
  return age >= days ? { days: age, never: !last } : null;
}

// 1536 -> „1,5 KB“, für die Anzeige der Speicherbelegung
export function fmtBytes(n) {
  if (!Number.isFinite(n)) return '?';
  const u = ['B', 'KB', 'MB', 'GB', 'TB'];
  let i = 0;
  while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
  return (i && n < 10 ? n.toFixed(1).replace('.', ',') : String(Math.round(n))) + ' ' + u[i];
}
