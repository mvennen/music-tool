// Leeres Notensystem ausblenden: Hat eine Hand in dieser Stufe gar keine Noten (z. B. Stufe „Melodie“: unten nur
// Pausen), zeigt das Notenblatt nur das System der anderen Hand. Das spart auf kleinen Bildschirmen die halbe Höhe.
// Nur für ein Klavier-Part mit zwei Systemen; alles andere (mehrere Stimmen, Tabulatur) bleibt, wie es ist.
// Gibt { xml, only } zurück: only = 'R' oder 'L', wenn nur noch diese Hand zu sehen ist, sonst null.

const child = (el, tag) => [...el.children].find(c => c.tagName === tag);
const text = (el, tag) => child(el, tag)?.textContent.trim();

export function dropEmptyStaff(xml) {
  const same = { xml, only: null };
  if (!xml || !/<staves>\s*2\s*<\/staves>/.test(xml) || /<sign>\s*TAB\s*<\/sign>/.test(xml)) return same;
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  if (doc.querySelector('parsererror') || doc.querySelectorAll('score-partwise > part').length !== 1) return same;
  const notes = [...doc.querySelectorAll('note')];
  const staffOf = n => text(n, 'staff') || '1';
  if (notes.some(n => !['1', '2'].includes(staffOf(n)))) return same;
  const sounding = st => notes.some(n => staffOf(n) === st && !child(n, 'rest'));
  const has1 = sounding('1'), has2 = sounding('2');
  if (has1 === has2) return same; // beide Hände spielen (oder gar nichts): nichts zu tun
  const drop = has1 ? '2' : '1';

  const make = (tag, dur) => { const el = doc.createElementNS(null, tag); const d = doc.createElementNS(null, 'duration'); d.textContent = String(dur); el.appendChild(d); return el; };
  for (const meas of doc.querySelectorAll('part > measure')) {
    // t: Zeit im Takt laut Datei, out: Zeit im bereinigten Takt. Die <backup>/<forward> der Datei fallen weg und
    // werden nur dort neu gesetzt, wo das verbleibende System sie braucht.
    let t = 0, out = 0;
    const sync = before => {
      if (t === out) return;
      meas.insertBefore(make(t > out ? 'forward' : 'backup', Math.abs(t - out)), before);
      out = t;
    };
    for (const el of [...meas.children]) {
      const tag = el.tagName;
      if (tag === 'backup' || tag === 'forward') { t += (tag === 'backup' ? -1 : 1) * +(text(el, 'duration') || 0); el.remove(); continue; }
      if (tag === 'note') {
        const chord = !!child(el, 'chord');
        const dur = child(el, 'grace') ? 0 : +(text(el, 'duration') || 0);
        if (staffOf(el) === drop) { if (!chord) t += dur; el.remove(); continue; }
        if (!chord) sync(el);
        const st = child(el, 'staff'); if (st) st.textContent = '1';
        if (!chord) { t += dur; out = t; }
        continue;
      }
      if (tag === 'attributes') {
        child(el, 'staves')?.remove();
        for (const c of [...el.children]) {
          const num = c.getAttribute('number');
          if (!num || !['clef', 'staff-details', 'measure-style'].includes(c.tagName)) continue;
          if (num === drop) c.remove(); else c.removeAttribute('number');
        }
        if (!el.children.length) { el.remove(); continue; }
        sync(el);
        continue;
      }
      if (tag === 'print') { for (const sl of el.querySelectorAll('staff-layout')) sl.remove(); continue; }
      if (tag === 'barline') continue;
      // Vortragszeichen, Akkordsymbole …: was nur zum leeren System gehört, fällt weg (Akkordsymbole bleiben)
      const st = child(el, 'staff');
      if (st && st.textContent.trim() === drop && tag !== 'harmony') { el.remove(); continue; }
      if (st) st.textContent = '1';
      sync(el);
    }
  }
  return { xml: new XMLSerializer().serializeToString(doc), only: drop === '2' ? 'R' : 'L' };
}
