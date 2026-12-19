// Auswertung der Durchgänge (Erfolge): Problemstellen je Takt, Verlauf je Übungstag, Übungszeit, Vorschläge
// „Heute üben“ und das Begrenzen der gespeicherten Durchgänge. Reine Funktionen ohne Browser.
// Tests: node --test tests/*.test.mjs
//
// Ein Durchgang: {date, mode, hands, level, instrument, scale, tempo, seconds, hits, wrong, misses, …}
//   bars: {Takt-Index (0 = erster Takt): [richtig, daneben, verpasst]}  Zählung je Takt
//   part: 1     nicht bis zum Ende gespielt (aufgehört, Schleife, Lied gewechselt)
//   loop: [a,b] in einer Schleife geübt (Takt-Indizes)
//   n, all      Zusammenfassung älterer Durchgänge: n = so viele stecken darin, all = [richtig, daneben, verpasst]
//               aller zusammen; hits/wrong/misses sind dann die des besten Durchgangs, seconds die Summe.

const total = r => (r.hits || 0) + (r.wrong || 0) + (r.misses || 0);
const acc = r => (total(r) ? Math.round(100 * (r.hits || 0) / total(r)) : 0);
const sums = r => r.all || [r.hits || 0, r.wrong || 0, r.misses || 0];
const instOf = r => r.instrument || 'klavier';
// Passt der Durchgang zur Stufe (Komplexität 1–10) und zum Instrument? Ohne Angabe passt alles.
const matches = (r, f = {}) => (f.level == null || (r.level === f.level && r.scale === 10)) && (!f.instrument || instOf(r) === f.instrument);
// Kalendertag in Ortszeit, z. B. „2026-12-19“
export function localDay(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const dayStart = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
// Anzahl Durchgänge (Zusammenfassungen zählen mit allen, die darin stecken)
export const runCount = runs => (runs || []).reduce((s, r) => s + (r.n || 1), 0);

// ---------- Problemstellen ----------
// Die Abschnitte (1–2 zusammenhängende Takte) mit der höchsten Fehlerquote aus den letzten Durchgängen einer Stufe.
// Neuere Durchgänge zählen mehr (jeder ältere mit Faktor decay). Fehler = daneben + verpasst.
// Ergebnis: [{a, b, rate, acc, runs}] mit Takt-Indizes a ≤ b, rate = Fehlerquote 0–1, acc = Trefferquote in Prozent,
// schlechteste zuerst.
export function problemSpots(runs, { level, instrument, max = 5, recent = 12, decay = 0.8, minRate = 0.1 } = {}) {
  const used = (runs || []).filter(r => r.bars && matches(r, { level, instrument })).slice(-recent).reverse();
  const w = new Map(); // Takt -> [richtig, Fehler, Ereignisse ungewichtet]
  used.forEach((r, i) => {
    const k = decay ** i;
    for (const [m, [h = 0, x = 0, s = 0]] of Object.entries(r.bars)) {
      const e = w.get(+m) || [0, 0, 0];
      e[0] += k * h; e[1] += k * (x + s); e[2] += h + x + s;
      w.set(+m, e);
    }
  });
  const rate = m => { const e = w.get(m); return e && e[0] + e[1] ? e[1] / (e[0] + e[1]) : 0; };
  // Ein einzelner alter Ausrutscher zählt nicht mehr: gewichtet mindestens ein halber Fehler
  const bad = [...w.keys()].filter(m => w.get(m)[1] >= 0.5 && w.get(m)[2] >= 2 && rate(m) >= minRate).sort((a, b) => rate(b) - rate(a) || a - b);
  const taken = new Set(), out = [];
  for (const m of bad) {
    if (taken.has(m)) continue;
    if (out.length >= max) break;
    // Ist der Nachbartakt auch eine Problemstelle, gehören beide zusammen
    const nb = [m - 1, m + 1].filter(x => bad.includes(x) && !taken.has(x)).sort((a, b) => rate(b) - rate(a))[0];
    const a = nb == null ? m : Math.min(m, nb), b = nb == null ? m : Math.max(m, nb);
    let ok = 0, err = 0;
    for (let i = a; i <= b; i++) { taken.add(i); ok += w.get(i)[0]; err += w.get(i)[1]; }
    out.push({ a, b, rate: err / (ok + err), acc: Math.round(100 * ok / (ok + err)), runs: used.length });
  }
  return out.sort((x, y) => y.rate - x.rate || x.a - y.a);
}

// ---------- Verlauf ----------
// Trefferquote je Übungstag (alle Anschläge des Tags zusammen), älteste zuerst, höchstens die letzten days Tage.
// Ergebnis: [{day: 'JJJJ-MM-TT', acc, seconds, runs}]
export function dailyAccuracy(runs, filter = {}, { days = 14 } = {}) {
  const by = new Map();
  for (const r of runs || []) {
    if (!r.date || !matches(r, filter)) continue;
    const [h, x, s] = sums(r);
    if (!(h + x + s)) continue;
    const day = localDay(r.date);
    const e = by.get(day) || { day, hits: 0, all: 0, seconds: 0, runs: 0 };
    e.hits += h; e.all += h + x + s; e.seconds += r.seconds || 0; e.runs += r.n || 1;
    by.set(day, e);
  }
  return [...by.values()].sort((a, b) => a.day.localeCompare(b.day)).slice(-days)
    .map(e => ({ day: e.day, acc: Math.round(100 * e.hits / e.all), seconds: e.seconds, runs: e.runs }));
}

// Übungszeit in Sekunden: heute und in dieser Woche (ab Montag), über alle Lieder
export function practiceTime(all, now = new Date()) {
  const today = dayStart(now);
  const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7)).getTime();
  let t = 0, w = 0;
  for (const runs of Object.values(all || {})) for (const r of runs) {
    const at = new Date(r.date).getTime();
    if (at >= weekStart) w += r.seconds || 0;
    if (at >= today) t += r.seconds || 0;
  }
  return { today: t, week: w };
}

// ---------- Heute üben ----------
// Höchstens max Vorschläge aus allen Liedern. levels: {Titel: {instrument: [vorhandene Stufen]}} für die Lieder,
// die sich öffnen lassen (Bibliothek); andere Titel werden übergangen.
//   {kind: 'spot',  title, instrument, level, a, b, acc}   Problemstelle der zuletzt geübten Stufe
//   {kind: 'next',  title, instrument, level, from, acc}   Stufe from sitzt (≥ 90 %): nächste Stufe level probieren
//   {kind: 'stale', title, instrument, level, days}        seit days Tagen nicht geübt
export function suggestions(all, { now = new Date(), levels = {}, max = 3 } = {}) {
  const today = dayStart(now);
  const songs = Object.entries(all || {}).filter(([t, runs]) => levels[t] && runs.length).map(([title, runs]) => {
    const last = runs[runs.length - 1];
    return { title, runs, last, instrument: instOf(last), level: last.scale === 10 ? last.level : null,
      days: Math.max(0, Math.round((today - dayStart(new Date(last.date))) / 864e5)) };
  }).sort((a, b) => (b.last.date || '').localeCompare(a.last.date || ''));
  const out = [], has = t => out.some(s => s.title === t);

  // Problemstelle: unter den drei zuletzt geübten Liedern (höchstens zwei Wochen her) die schlechteste Stelle
  const spot = songs.filter(s => s.days <= 14 && s.level != null).slice(0, 3)
    .map(s => ({ s, p: problemSpots(s.runs, { level: s.level, instrument: s.instrument, max: 1 })[0] }))
    .filter(x => x.p && x.p.acc < 85).sort((x, y) => x.p.acc - y.p.acc)[0];
  if (spot) out.push({ kind: 'spot', title: spot.s.title, instrument: spot.s.instrument, level: spot.s.level, a: spot.p.a, b: spot.p.b, acc: spot.p.acc });

  // Nächste Stufe: der letzte ganze Durchgang der zuletzt geübten Stufe hat mindestens 90 %, die nächste ist noch offen
  const nexts = [];
  for (const s of songs) {
    if (s.level == null) continue;
    const full = s.runs.filter(r => !r.part && !r.drill && matches(r, s));
    const lastFull = full[full.length - 1];
    const higher = (levels[s.title][s.instrument] || []).filter(l => l > s.level).sort((a, b) => a - b)[0];
    if (!lastFull || acc(lastFull) < 90 || higher == null) continue;
    if (s.runs.some(r => !r.part && matches(r, { level: higher, instrument: s.instrument }) && acc(r) >= 90)) continue;
    nexts.push({ kind: 'next', title: s.title, instrument: s.instrument, level: higher, from: s.level, acc: acc(lastFull) });
  }
  const next = nexts.find(x => !has(x.title)) || nexts[0];
  if (next) out.push(next);

  // Liegen gelassen: mindestens zweimal geübt, seit 3 bis 90 Tagen nicht mehr
  const stales = songs.filter(s => s.days >= 3 && s.days <= 90 && runCount(s.runs) >= 2)
    .map(s => ({ kind: 'stale', title: s.title, instrument: s.instrument, level: s.level, days: s.days }));
  const stale = stales.find(x => !has(x.title));
  if (stale) out.push(stale);
  return out.slice(0, max);
}

// ---------- Speicher begrenzen ----------
// Mehrere Durchgänge zu einem zusammenfassen: der beste bleibt stehen (so bleiben beste Trefferquote und
// „geschafft“ erhalten), dazu Anzahl, Zeit und Anschläge aller.
function mergeRuns(list) {
  const best = [...list].sort((a, b) => (a.part ? 1 : 0) - (b.part ? 1 : 0) || acc(b) - acc(a) || (b.date || '').localeCompare(a.date || ''))[0];
  const { bars, ...base } = best;
  const all = [0, 0, 0];
  for (const r of list) sums(r).forEach((v, i) => { all[i] += v; });
  return { ...base, date: list.reduce((m, r) => ((r.date || '') > m ? r.date : m), ''), n: runCount(list),
    seconds: list.reduce((s, r) => s + (r.seconds || 0), 0), all };
}
// Durchgänge eines Lieds begrenzen, ohne Ergebnisse zu verlieren: Die Zählung je Takt bleibt nur in den letzten
// bars Durchgängen (mehr braucht die Auswertung nicht). Sind es mehr als max, werden die älteren je Tag und Stufe
// zusammengefasst, notfalls je Monat und zuletzt je Stufe; die neuere Hälfte bleibt einzeln.
export function compactRuns(runs, { max = 200, bars = 30 } = {}) {
  let out = runs || [], seen = 0;
  for (let i = out.length - 1; i >= 0; i--) {
    if (!out[i].bars || ++seen <= bars) continue;
    if (out === runs) out = [...runs];
    const { bars: _, ...rest } = out[i];
    out[i] = rest;
  }
  if (out.length <= max) return out;
  const keep = Math.floor(max / 2);
  const recent = out.slice(out.length - keep);
  let old = out.slice(0, out.length - keep);
  const variant = r => [r.level, r.scale, instOf(r), r.mode, r.hands, r.drill ? 1 : 0].join('|');
  for (const span of [r => localDay(r.date), r => localDay(r.date).slice(0, 7), () => '']) {
    const groups = new Map();
    for (const r of old) { const k = span(r) + '|' + variant(r); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r); }
    old = [...groups.values()].map(g => (g.length > 1 ? mergeRuns(g) : g[0])).sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    if (old.length + recent.length <= max) break;
  }
  return [...old, ...recent];
}
