// Einfache automatische Fingersätze, falls das Lied keine mitbringt.
// 1 = Daumen ... 5 = kleiner Finger. Nur ein Vorschlag, echte Fingersätze kommen später aus dem Scan.
const isBlack = p => [1, 3, 6, 8, 10].includes(((p % 12) + 12) % 12);
const white = p => { let n = 0; for (let i = 0; i < p; i++) if (!isBlack(i)) n++; return n; };

export function addFingering(song) {
  for (const hand of ['R', 'L']) {
    const notes = song.notes.filter(n => n.hand === hand);
    // nach Zeitpunkt gruppieren
    const groups = [];
    for (const n of notes) {
      const g = groups[groups.length - 1];
      if (g && Math.abs(g.t - n.t) < 1e-6) g.notes.push(n); else groups.push({ t: n.t, notes: [n] });
    }
    let anchor = null; // weiße Taste unter dem Daumen (R) bzw. dem kleinen Finger (L)
    for (const g of groups) {
      const ps = g.notes.map(n => n.pitch).sort((a, b) => a - b);
      if (g.notes.every(n => n.finger)) continue;
      if (ps.length > 1) {
        const lo = white(ps[0]), span = Math.max(1, white(ps[ps.length - 1]) - lo);
        for (const n of g.notes) {
          const rel = (white(n.pitch) - lo) / span; // 0 = tiefste, 1 = höchste Note
          let f = 1 + Math.round(rel * Math.min(4, span));
          if (hand === 'L') f = 6 - f;
          n.finger = n.finger || f;
        }
        anchor = hand === 'R' ? lo : lo;
        continue;
      }
      const n = g.notes[0], w = white(n.pitch);
      if (anchor === null) anchor = w - 2; // Start: Mittelfinger
      let d = w - anchor;
      if (d < 0) anchor = w; else if (d > 4) anchor = w - 4;
      d = w - anchor;
      n.finger = n.finger || (hand === 'R' ? d + 1 : 5 - d);
    }
  }
  return song;
}
