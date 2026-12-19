// Gitarre im Spieler: Griffbrett mit den Tönen, die jetzt dran sind, und Akkordbild des aktuellen Akkords.
import { STANDARD, STRING_NAMES, chordByName, chordSvg } from './guitar.js';

const ROOT = ['C', 'Cis', 'D', 'Es', 'E', 'F', 'Fis', 'G', 'As', 'A', 'B', 'H'];
const SUFFIX = { major: '', minor: 'm', dominant: '7', 'major-seventh': 'maj7', 'minor-seventh': 'm7', 'suspended-second': 'sus2', 'suspended-fourth': 'sus4' };
const FRETS = 12;

// Akkordsymbol aus dem Lied -> Griff aus guitar.js (oder null)
export function guitarChord(c) {
  if (!c) return null;
  if (c.root != null) {
    const name = ROOT[c.root] + (SUFFIX[c.kind] ?? '');
    return chordByName(name) || chordByName(name.replace('maj7', '')) || null;
  }
  return chordByName(c.name) || null;
}

// Saite (0 = tiefe E) und Bund für jede Note. Vorgaben aus der Datei (MusicXML <string> zählt 1 = hohe e) haben Vorrang,
// sonst die Lage nahe der Hand: möglichst tiefe Bünde, gleichzeitige Töne auf verschiedenen Saiten.
export function placeNotes(notes, hand = 0, tuning = STANDARD) {
  const used = new Set(), out = [];
  for (const n of [...notes].sort((a, b) => b.pitch - a.pitch)) {
    if (n.string) { const s = 6 - n.string; used.add(s); out.push({ note: n, string: s, fret: n.fret }); continue; }
    let best = null;
    for (let s = 0; s < 6; s++) {
      const f = n.pitch - tuning[s];
      if (f < 0 || f > FRETS || used.has(s)) continue;
      const cost = (f === 0 ? 0 : Math.abs(f - Math.max(1, hand)) + f * 0.15);
      if (!best || cost < best.cost) best = { string: s, fret: f, cost };
    }
    if (best) { used.add(best.string); out.push({ note: n, string: best.string, fret: best.fret }); }
  }
  return out;
}

export class FretboardView {
  constructor(el) {
    this.el = el; this.hand = 0; this.sig = '';
    el.innerHTML = '<div class="gchord" aria-live="polite"></div><div class="gnext"></div><svg class="fb" viewBox="0 0 760 170" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Griffbrett"></svg><div class="gheard"></div>';
    this.chordEl = el.querySelector('.gchord'); this.nextEl = el.querySelector('.gnext');
    this.svg = el.querySelector('.fb'); this.heardEl = el.querySelector('.gheard');
  }

  // Bundposition x (Bünde rücken nach rechts zusammen, wie auf der echten Gitarre)
  #x(f) { const x0 = 54, x12 = 748; return x0 + (x12 - x0) * 2 * (1 - Math.pow(2, -f / 12)); }

  draw(player, song, heard = '') {
    if (!song) return;
    const exp = player.expected, held = player.held;
    const chord = (song.chords || []).find(c => c.t <= player.pos + 1e-6 && player.pos < c.t + c.dur);
    const next = chord && (song.chords || []).find(c => c.t > chord.t + 1e-6);
    const sig = exp.map(n => n.t + ':' + n.pitch).join(',') + '|' + held.map(n => n.pitch).join(',') + '|' + (chord?.t ?? '') + '|' + heard;
    if (sig === this.sig) return;
    this.sig = sig;
    const pe = placeNotes(exp, this.hand), ph = placeNotes(held.filter(n => !exp.includes(n)), this.hand);
    const fr = pe.filter(p => p.fret > 0).map(p => p.fret);
    if (fr.length) this.hand = Math.round(fr.reduce((a, b) => a + b, 0) / fr.length);
    const gc = guitarChord(chord);
    this.chordEl.innerHTML = gc ? chordSvg(gc) : chord ? `<div class="cname">${chord.name}</div>` : '';
    const gn = guitarChord(next);
    this.nextEl.innerHTML = next && next.name !== chord?.name ? `<span>danach</span>${gn ? chordSvg(gn, { size: 0.75 }) : `<b>${next.name}</b>`}` : '';
    this.heardEl.textContent = heard;
    this.svg.innerHTML = this.#board(pe, ph);
  }

  #board(pe, ph) {
    const y = s => 20 + (5 - s) * 26; // hohe e oben wie in der Tabulatur
    let g = `<rect x="${this.#x(0)}" y="10" width="${this.#x(FRETS) - this.#x(0)}" height="150" rx="4" class="wood"/>`;
    for (const f of [3, 5, 7, 9]) g += `<circle cx="${(this.#x(f - 1) + this.#x(f)) / 2}" cy="85" r="6" class="inlay"/>`;
    g += `<circle cx="${(this.#x(11) + this.#x(12)) / 2}" cy="59" r="6" class="inlay"/><circle cx="${(this.#x(11) + this.#x(12)) / 2}" cy="111" r="6" class="inlay"/>`;
    for (let f = 0; f <= FRETS; f++) g += `<line x1="${this.#x(f)}" y1="10" x2="${this.#x(f)}" y2="160" class="${f ? 'fret' : 'nut'}"/>`;
    for (let f = 1; f <= FRETS; f++) if ([1, 3, 5, 7, 9, 12].includes(f)) g += `<text x="${(this.#x(f - 1) + this.#x(f)) / 2}" y="170" class="fno">${f}</text>`;
    for (let s = 0; s < 6; s++) {
      g += `<line x1="${this.#x(0)}" y1="${y(s)}" x2="${this.#x(FRETS)}" y2="${y(s)}" class="str" style="stroke-width:${1 + (5 - s) * 0.35}"/>`;
      g += `<text x="12" y="${y(s) + 5}" class="sname">${STRING_NAMES[s]}</text>`;
    }
    const dot = (p, cls) => {
      const cx = p.fret === 0 ? this.#x(0) - 14 : (this.#x(p.fret - 1) + this.#x(p.fret)) / 2;
      return p.fret === 0
        ? `<circle cx="${cx}" cy="${y(p.string)}" r="9" class="${cls} open"/>`
        : `<circle cx="${cx}" cy="${y(p.string)}" r="11" class="${cls}"/><text x="${cx}" y="${y(p.string) + 4.5}" class="dtxt">${p.fret}</text>`;
    };
    for (const p of ph) g += dot(p, 'held');
    for (const p of pe) g += dot(p, 'now');
    return g;
  }
}
