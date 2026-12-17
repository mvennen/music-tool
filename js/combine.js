// Kombinierter Modus: beide Hände in einem Notensystem (Violinschlüssel).
// Rechte Hand = Stimmen mit Hals nach oben, linke Hand = Stimmen mit Hals nach unten.
// compact: Die linke Hand steht so viele Oktaven höher, dass möglichst wenige Hilfslinien nötig sind
// (Hinweis „8vb“ bzw. „15mb“). Sonst echte Tonhöhe mit Hilfslinien.
// Gibt { xml, shiftL } zurück: shiftL = Halbtöne, um die die linke Hand höher notiert ist.

const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const child = (el, tag) => [...el.children].find(c => c.tagName === tag);
const text = (el, tag) => child(el, tag)?.textContent.trim();

function pitchOf(note) {
  const p = child(note, 'pitch'); if (!p) return null;
  return 12 * (+text(p, 'octave') + 1) + STEP[text(p, 'step')] + Math.round(+(text(p, 'alter') || 0));
}

function make(doc, tag, content) { const el = doc.createElementNS(null, tag); if (content != null) el.textContent = content; return el; }

// Kindelement an der laut MusicXML-Schema richtigen Stelle der note einfügen
const NOTE_ORDER = ['grace', 'cue', 'chord', 'pitch', 'unpitched', 'rest', 'duration', 'tie', 'instrument', 'footnote', 'level',
  'voice', 'type', 'dot', 'accidental', 'time-modification', 'stem', 'notehead', 'notehead-text', 'staff', 'beam', 'notations', 'lyric', 'play', 'listen'];
function setNoteChild(doc, note, tag, value) {
  let el = child(note, tag);
  if (!el) {
    el = make(doc, tag);
    const idx = NOTE_ORDER.indexOf(tag);
    const after = [...note.children].find(c => NOTE_ORDER.indexOf(c.tagName) > idx);
    note.insertBefore(el, after || null);
  }
  el.textContent = value;
}

// Bei Liedern mit zwei Stimmen (part) die zweite als Notensystem 2 in die erste übernehmen
function mergeParts(doc) {
  const parts = [...doc.querySelectorAll('score-partwise > part')];
  if (parts.length < 2) return;
  const [p1, p2] = parts;
  const m1 = [...p1.querySelectorAll(':scope > measure')], m2 = [...p2.querySelectorAll(':scope > measure')];
  let div1 = 1, div2 = 1;
  m1.forEach((meas, i) => {
    // Länge des Takts in Teil 1 (in dessen divisions)
    let pos = 0;
    for (const el of meas.children) {
      const d = text(el, 'divisions'); if (el.tagName === 'attributes' && d) div1 = +d;
      if (el.tagName === 'backup') pos -= +text(el, 'duration');
      else if (el.tagName === 'forward') pos += +text(el, 'duration');
      else if (el.tagName === 'note' && !child(el, 'chord') && !child(el, 'grace')) pos += +(text(el, 'duration') || 0);
    }
    const other = m2[i]; if (!other) return;
    // zurück an den Taktanfang
    if (pos > 0) { const b = make(doc, 'backup'); b.appendChild(make(doc, 'duration', String(pos))); meas.appendChild(b); }
    for (const el of [...other.children]) {
      const d = el.tagName === 'attributes' && text(el, 'divisions'); if (d) div2 = +d;
      if (el.tagName === 'attributes') continue; // Takt/Tonart kommen aus Teil 1, Schlüssel brauchen wir nicht
      const dur = child(el, 'duration');
      if (dur && div1 !== div2) dur.textContent = String(Math.round(+dur.textContent * div1 / div2));
      if (el.tagName === 'note') setNoteChild(doc, el, 'staff', '2');
      meas.appendChild(el);
    }
  });
  p2.remove();
  doc.querySelector('part-list > score-part:nth-of-type(2)')?.remove();
}

export function combineXml(xml, { compact = true } = {}) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  if (doc.querySelector('parsererror')) return { xml, shiftL: 0 };
  mergeParts(doc);
  const notes = [...doc.querySelectorAll('note')];
  const isLeft = n => text(n, 'staff') === '2';
  const left = notes.filter(isLeft);
  if (!left.length) return { xml, shiftL: 0 }; // nur eine Hand: nichts zu tun

  // Lage der linken Hand: eine Oktave höher, sobald sie unter das Violinsystem fällt; zwei nur, wenn sie
  // dann immer noch überwiegend tief liegt (die tiefsten 10 % unter C3). Zu hoch würde sie die rechte Hand überdecken.
  let shiftL = 0;
  if (compact) {
    const ps = left.map(pitchOf).filter(p => p != null).sort((a, b) => a - b);
    if (ps.length && ps[0] < 55) shiftL = 12;
    if (ps.length && ps[Math.floor(ps.length * 0.1)] + 12 < 48) shiftL = 24;
  }

  for (const n of notes) {
    const L = isLeft(n);
    const staff = child(n, 'staff'); if (staff) staff.textContent = '1';
    // Stimmen der linken Hand von denen der rechten trennen (MusicXML üblich: 1-4 oben, 5-8 unten)
    const v = +(text(n, 'voice') || 1);
    setNoteChild(doc, n, 'voice', String(L ? (v < 5 ? v + 4 : v) : (v > 4 ? v - 4 : v)));
    if (child(n, 'rest')) {
      // Pausen der linken Hand würden zwischen die Noten der rechten fallen
      if (L) n.setAttribute('print-object', 'no');
      continue;
    }
    if (child(n, 'grace') && !child(n, 'stem')) continue;
    setNoteChild(doc, n, 'stem', L ? 'down' : 'up');
    if (L && shiftL) { const o = n.querySelector('pitch > octave'); if (o) o.textContent = String(+o.textContent + shiftL / 12); }
    for (const f of n.querySelectorAll('technical > fingering')) f.setAttribute('placement', L ? 'below' : 'above');
  }
  for (const s of doc.querySelectorAll('direction > staff, forward > staff, harmony > staff')) s.textContent = '1';
  for (const s of doc.querySelectorAll('attributes > staves')) s.remove();
  for (const c of doc.querySelectorAll('attributes > clef')) {
    const num = c.getAttribute('number');
    if (num && num !== '1') c.remove(); else c.removeAttribute('number');
  }
  // Erster Takt: Violinschlüssel sicherstellen und Hinweis für die linke Hand
  const first = doc.querySelector('part > measure');
  if (first) {
    let attr = child(first, 'attributes');
    if (attr && !child(attr, 'clef')) {
      const clef = make(doc, 'clef'); clef.appendChild(make(doc, 'sign', 'G')); clef.appendChild(make(doc, 'line', '2'));
      attr.appendChild(clef);
    }
    if (shiftL) {
      const dir = make(doc, 'direction'); dir.setAttribute('placement', 'below');
      const dt = make(doc, 'direction-type'); const w = make(doc, 'words', `linke Hand ${shiftL === 24 ? '15mb' : '8vb'}`);
      w.setAttribute('font-size', '9'); w.setAttribute('color', '#2a8a57');
      dt.appendChild(w); dir.appendChild(dt); dir.appendChild(make(doc, 'staff', '1'));
      const firstNote = child(first, 'note');
      first.insertBefore(dir, firstNote || null);
    }
  }
  return { xml: new XMLSerializer().serializeToString(doc), shiftL };
}
