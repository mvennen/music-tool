// Handlagen: wo die Hand liegt (Taste je Finger 1-5) und wann sie umsetzen muss.
// Grundlage ist der Fingersatz (fingering.js). Eine Lage hält, solange jeder Finger auf seiner Taste bleibt
// und die Reihenfolge der Finger zu den Tasten passt. Ein neuer Lagenwechsel beginnt, wenn
// die Fingersatz-Automatik umsetzen gewählt hat (note.shift), ein Finger eine andere Taste braucht oder
// die Lage breiter als die Handspanne würde.
// Ergebnis je Lage: { hand, t, lastOnset, end, keys: [Taste für Finger 1..5], fingers: {Finger: Taste}, small }
// small = nur um höchstens einen Ganzton verschoben, ohne Umsetzen: die Hand rutscht nur nach, dafür gibt es keine Vorschau.

// Tonleiter der Vorzeichen (fifths: Kreuze positiv, Be negativ); Moll nutzt dieselben Töne wie Dur
const scaleOf = fifths => { const root = ((fifths * 7) % 12 + 12) % 12; return new Set([0, 2, 4, 5, 7, 9, 11].map(i => (root + i) % 12)); };
const C_MAJOR = scaleOf(0);
const nextInScale = (p, dir, scale) => { let q = p + dir; while (!scale.has(((q % 12) + 12) % 12)) q += dir; return q; };

// Passt die Zuordnung Finger -> Taste in eine Hand? Rechts: höherer Finger = höhere Taste, links umgekehrt.
function fits(map, hand, span) {
  const fs = Object.keys(map).map(Number).sort((a, b) => a - b);
  const dir = hand === 'R' ? 1 : -1;
  for (let i = 1; i < fs.length; i++) if ((map[fs[i]] - map[fs[i - 1]]) * dir <= 0) return false;
  const ps = Object.values(map);
  return Math.max(...ps) - Math.min(...ps) <= span;
}

// Alle fünf Finger auf Tasten legen: fehlende Finger auf die nächsten Töne der Tonart neben den bekannten
export function fillKeys(map, hand, scale = C_MAJOR) {
  const step = (p, d) => nextInScale(p, d, scale);
  const dir = hand === 'R' ? 1 : -1, keys = [null, null, null, null, null];
  for (let f = 1; f <= 5; f++) if (map[f] != null) keys[f - 1] = map[f];
  const first = keys.findIndex(k => k != null);
  if (first < 0) return keys;
  for (let i = first - 1; i >= 0; i--) keys[i] = step(keys[i + 1], -dir);
  for (let i = first + 1; i < 5; i++) {
    if (keys[i] != null) continue;
    const j = keys.findIndex((k, x) => x > i && k != null); // nächster bekannter Finger
    let k = step(keys[i - 1], dir);
    // passt die nächste weiße Taste nicht mehr vor den bekannten Finger: gleichmäßig dazwischen
    if (j > 0 && (keys[j] - k) * dir <= 0) k = Math.round(keys[i - 1] + (keys[j] - keys[i - 1]) / (j - i + 1));
    keys[i] = k;
  }
  return keys;
}

export function handPositions(song, { span = 12 } = {}) {
  const out = { R: [], L: [] };
  for (const hand of ['R', 'L']) {
    const notes = song.notes.filter(n => n.hand === hand && n.finger).sort((a, b) => a.t - b.t || a.pitch - b.pitch);
    let cur = null;
    const keyAt = t => { let k = song.keys?.[0]; for (const x of song.keys || []) if (x.t <= t + 1e-6) k = x; return scaleOf(k?.fifths || 0); };
    const close = () => { if (cur) { cur.keys = fillKeys(cur.fingers, hand, keyAt(cur.t)); out[hand].push(cur); } };
    for (const n of notes) {
      if (cur && !(n.shift && n.t > cur.t + 1e-6)) {
        const map = { ...cur.fingers, [n.finger]: n.pitch };
        const moved = cur.fingers[n.finger] != null && cur.fingers[n.finger] !== n.pitch;
        if (!moved && fits(map, hand, span)) {
          cur.fingers = map; cur.lastOnset = n.t; cur.end = Math.max(cur.end, n.t + n.dur); cur.notes++;
          continue;
        }
      }
      close();
      cur = { hand, t: n.t, lastOnset: n.t, end: n.t + n.dur, fingers: { [n.finger]: n.pitch }, notes: 1, shift: !!n.shift };
    }
    close();
    out[hand].forEach((p, i) => {
      const prev = out[hand][i - 1];
      p.small = !!prev && !p.shift && Math.abs(p.keys[0] - prev.keys[0]) <= 2;
    });
  }
  return out;
}

// Welche Lage gilt jetzt, welche kommt als nächste (und soll vorab gezeigt werden)?
// pos: aktuelle Position in Vierteln. aheadBeats: Vorlauf (Infinity = sobald der letzte Ton der alten Lage dran ist).
export function positionsAt(list, pos, aheadBeats) {
  let i = -1;
  for (let k = 0; k < list.length; k++) { if (list[k].t <= pos + 1e-6) i = k; else break; }
  const current = i >= 0 ? list[i] : null;
  const next = list[i + 1] && !list[i + 1].small ? list[i + 1] : null;
  if (!next) return { current, next: null };
  // vor dem ersten Ton des Lieds bzw. nach einer Pause, in der die alte Lage nichts mehr spielt: gleich zeigen
  const from = Math.max(current ? current.lastOnset : -Infinity, next.t - aheadBeats);
  return { current, next: pos + 1e-6 >= from ? next : null };
}

// Sprungstellen: echte Lagenwechsel (nicht nur Nachrutschen), bei denen der Daumen mindestens minJump Halbtöne
// weit wandert. before = letzter Anschlag der alten Lage, t = erster Ton der neuen, lead = Vorlauf in Vierteln.
export function jumpSpots(handPos, hands = ['R', 'L'], { minJump = 5 } = {}) {
  const out = [];
  for (const hand of hands) {
    const list = handPos?.[hand] || [];
    list.forEach((p, i) => {
      const prev = list[i - 1];
      if (!prev || p.small) return;
      const dist = Math.abs(p.keys[0] - prev.keys[0]);
      if (dist >= minJump) out.push({ hand, t: p.t, before: prev.lastOnset, dist, lead: p.t - prev.lastOnset });
    });
  }
  return out.sort((a, b) => a.t - b.t);
}
