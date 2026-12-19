// Notenblatt mit OpenSheetMusicDisplay (vendor/osmd): Cursor läuft mit, aktuelle Noten werden farbig.
// layout: 'staves' = wie gedruckt (zwei Systeme), 'compact' / 'real' = kombiniert in einem System (siehe combine.js).
// colors: alle Noten zart in der Farbe ihrer Hand (wie die LEDs), die aktuellen kräftig.
// hideEmpty: bei 'staves' ein System ohne Noten (nur Pausen) weglassen (siehe onestaff.js).
import { combineXml } from './combine.js';
import { dropEmptyStaff } from './onestaff.js';

const COLORS = { R: '#3b7bf0', L: '#2fae6b', Rhold: '#8fb0f0', Lhold: '#7fcfa3' };
const TINTED = { R: '#1f5fe0', L: '#168a4e', Rhold: '#5d8be8', Lhold: '#4fb57e', Rbase: '#a3bef3', Lbase: '#9dd6b6' };
const OPTS = { applyToStem: true, applyToFlag: true, applyToModifiers: true, applyToBeams: true };

export class SheetView {
  constructor(el) {
    this.el = el;
    this.osmd = null;
    this.stops = [];    // Cursor-Positionen in Vierteln
    this.at = -1;       // aktueller Cursor-Index
    this.byTime = new Map(); // "t|pitch" -> grafische Noten
    this.colored = [];
    this.xml = null;     // MusicXML wie im Lied
    this.layout = 'staves'; this.colors = false;
    this.hideEmpty = false; this.only = null; // leeres System ausblenden; only: 'R' | 'L', wenn nur diese Hand zu sehen ist
    this.key = null;     // was zuletzt geladen wurde (Lied + Darstellung)
    this.shiftL = 0;     // so viele Halbtöne steht die linke Hand höher als gespielt
    this.handOf = new Map(); // grafische Note -> 'R' | 'L'
    this.ready = false;
    this.visible = false;
    this.targets = [];  // [{el, t}] Notenköpfe für den Klick
    this.onSeek = null; // Klick ins Notenblatt: onSeek(t in Vierteln)
    this.loop = null;   // A–B-Schleife: [von, bis) in Vierteln, die Takte darin werden hinterlegt
    el.addEventListener('click', e => this.#click(e));
  }

  #create() {
    if (this.osmd) return;
    const OSMD = window.opensheetmusicdisplay?.OpenSheetMusicDisplay;
    if (!OSMD) throw new Error('Die Notenblatt-Bibliothek wurde nicht geladen.');
    this.osmd = new OSMD(this.el, {
      autoResize: true, autoBeam: true, backend: 'svg', drawTitle: false, drawSubtitle: false, drawComposer: false, drawCredits: false,
      drawPartNames: false, drawMeasureNumbers: true, followCursor: false, drawFingerings: true,
      cursorsOptions: [{ type: 0, color: '#4fc1c6', alpha: 0.35, follow: false }],
      onRender: () => this.#index(),
    });
    // Ohne Titelzeile kein Leerraum oben
    const rules = this.osmd.EngravingRules;
    rules.PageTopMargin = 1; rules.PageTopMarginNarrow = 1; rules.TitleTopDistance = 0; rules.SheetTitleHeight = 0;
  }

  // opts: { layout, colors, hideEmpty }; ohne Angabe bleibt die bisherige Darstellung
  async load(xml, opts = {}) {
    if (opts.layout) this.layout = opts.layout;
    if (opts.colors != null) this.colors = !!opts.colors;
    if (opts.hideEmpty != null) this.hideEmpty = !!opts.hideEmpty;
    const key = [xml, this.layout, this.hideEmpty];
    if (this.key && xml === this.key[0] && this.layout === this.key[1] && this.hideEmpty === this.key[2]) { this.#paint(); return; }
    this.xml = xml; this.key = key; this.ready = false;
    if (!xml) { this.osmd?.clear(); return; }
    this.#create();
    let shown = xml; this.shiftL = 0; this.only = null;
    // Gitarre & Co. klingen anders als notiert (<transpose>): Notenköpfe stehen um so viel höher als die gespielten Töne
    const tp = xml.match(/<transpose>([\s\S]*?)<\/transpose>/)?.[1] || '';
    this.shift = +(tp.match(/<chromatic>(-?\d+)/)?.[1] || 0) + 12 * +(tp.match(/<octave-change>(-?\d+)/)?.[1] || 0);
    if (this.layout !== 'staves') ({ xml: shown, shiftL: this.shiftL } = combineXml(xml, { compact: this.layout === 'compact' }));
    else if (this.hideEmpty) ({ xml: shown, only: this.only } = dropEmptyStaff(xml));
    await this.osmd.load(shown);
    if (this.key !== key) return; // inzwischen ein anderes Lied oder eine andere Darstellung
    this.ready = true;
    if (this.visible) this.render();
  }

  show(on) {
    this.visible = on;
    if (on && this.ready) this.render();
  }

  render() {
    if (!this.ready) return;
    this.osmd.render();
  }

  // Nach jedem Rendern: Zuordnung Zeit/Tonhöhe -> Notenkopf und Cursor-Stopps neu aufbauen
  #index() {
    this.byTime.clear(); this.colored = []; this.handOf.clear(); this.at = -1; this.stops = []; this.targets = []; this.lastSig = null; this.sysTop = null;
    const sheet = this.osmd.GraphicSheet;
    for (const row of sheet?.MeasureList || []) for (const m of row) {
      if (!m) continue;
      for (const se of m.staffEntries) for (const ve of se.graphicalVoiceEntries) for (const gn of ve.notes) {
        const n = gn.sourceNote;
        if (!n || n.isRest()) continue;
        if (m.ParentStaff?.isTab) continue; // Tabulatur: Ziffern bleiben schwarz, gespielt wird nach dem Notensystem
        const left = this.layout === 'staves' ? (this.only ? this.only === 'L' : m.ParentStaff?.idInMusicSheet > 0) : (n.ParentVoiceEntry?.ParentVoice?.VoiceId || 1) >= 5;
        this.handOf.set(gn, left ? 'L' : 'R');
        const t = +(n.getAbsoluteTimestamp().RealValue * 4).toFixed(4);
        const key = t + '|' + (n.halfTone + 12 + (this.shift || 0) - (left ? this.shiftL : 0));
        if (!this.byTime.has(key)) this.byTime.set(key, []);
        this.byTime.get(key).push(gn);
        const el = gn.getSVGGElement?.();
        if (el) this.targets.push({ el, t });
      }
    }
    this.#paint();
    const c = this.osmd.cursor;
    if (!c) return;
    c.reset();
    while (!c.Iterator.EndReached) { this.stops.push(c.Iterator.CurrentSourceTimestamp.RealValue * 4); c.next(); }
    c.reset(); this.at = 0;
    c.show();
    this.lastSig = null;
    const r0 = c.cursorElement?.getBoundingClientRect(), b0 = this.el.getBoundingClientRect();
    this.firstTop = r0?.height ? r0.top - b0.top + this.el.scrollTop : null; // erstes System: ganz nach oben scrollen
    this.#drawLoop();
  }

  // A–B-Schleife: die Takte von range[0] bis vor range[1] (in Vierteln) farbig hinterlegen; null = keine
  setLoop(range) {
    const sig = range ? range.join('|') : '';
    if (sig === (this.loop ? this.loop.join('|') : '')) return;
    this.loop = range;
    this.#drawLoop();
  }
  #drawLoop() {
    this.el.querySelectorAll('rect.loopmark').forEach(r => r.remove());
    const svg = this.el.querySelector('svg');
    if (!this.loop || !this.ready || !svg) return;
    try {
      for (const row of this.osmd.GraphicSheet?.MeasureList || []) {
        const ms = row.filter(Boolean);
        const t = ms[0]?.parentSourceMeasure?.AbsoluteTimestamp?.RealValue * 4;
        if (!(t >= this.loop[0] - 1e-6 && t < this.loop[1] - 1e-6)) continue;
        const staves = ms.map(m => m.getVFStave?.()).filter(Boolean);
        if (!staves.length) continue;
        const top = staves[0].getYForLine(0) - 16, bottom = staves[staves.length - 1].getYForLine(4) + 16;
        const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        r.setAttribute('class', 'loopmark');
        for (const [k, v] of [['x', staves[0].getX()], ['y', top], ['width', staves[0].getWidth()], ['height', bottom - top]]) r.setAttribute(k, v);
        svg.insertBefore(r, svg.firstChild);
      }
    } catch { /* ohne Markierung weiter */ }
  }

  // Cursor auf die Position (in Vierteln) setzen und die zu spielenden Noten einfärben
  update(pos, expected, held) {
    if (!this.ready || !this.visible || !this.osmd?.cursor || !this.stops.length) return;
    let idx = 0;
    while (idx + 1 < this.stops.length && this.stops[idx + 1] <= pos + 1e-4) idx++;
    const sig = idx + '|' + expected.map(n => n.t + ':' + n.pitch).join(',') + '|' + held.map(n => n.t + ':' + n.pitch).join(',');
    if (sig === this.lastSig) return;
    this.lastSig = sig;
    const c = this.osmd.cursor;
    if (idx !== this.at) {
      if (idx < this.at) { c.reset(); this.at = 0; }
      while (this.at < idx) { c.next(); this.at++; }
      this.#scrollTo(c.cursorElement);
    }
    const pal = this.colors ? TINTED : COLORS;
    const want = new Map();
    for (const n of held) for (const g of this.#notesOf(n)) want.set(g, pal[n.hand + 'hold']);
    for (const n of expected) for (const g of this.#notesOf(n)) want.set(g, pal[n.hand]);
    for (const g of this.colored) if (!want.has(g)) g.setColor(this.#base(g), OPTS);
    for (const [g, col] of want) g.setColor(col, OPTS);
    this.colored = [...want.keys()];
  }

  // Farben ein/aus, ohne neu zu laden
  setColors(on) {
    if (this.colors === !!on) return;
    this.colors = !!on; this.#paint();
  }

  #base(g) { return this.colors ? TINTED[this.handOf.get(g) + 'base'] : '#000000'; }

  // Alle Noten in ihre Grundfarbe (zart je Hand oder schwarz), danach die aktuellen neu einfärben
  #paint() {
    if (!this.ready && !this.handOf.size) return;
    for (const g of this.handOf.keys()) g.setColor(this.#base(g), OPTS);
    this.colored = []; this.lastSig = null;
  }

  // Klick: die nächste Note suchen, waagerecht genau, senkrecht nur im selben Notensystem
  #click(e) {
    if (!this.onSeek || !this.targets.length) return;
    let best = null, bestD = Infinity;
    for (const x of this.targets) {
      const r = x.el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
      const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      const d = dx + 4 * dy;
      if (d < bestD || (d === bestD && x.t < best.t)) { best = x; bestD = d; }
    }
    if (best && bestD < 400) this.onSeek(best.t);
  }

  #notesOf(n) { return this.byTime.get(+n.t.toFixed(4) + '|' + n.pitch) || []; }

  // Ganze Systeme zeigen: Das Blatt steht still, solange der Cursor im selben System bleibt. Wechselt er in ein
  // anderes System (der Cursor ist so hoch wie das ganze System), gleitet dieses nach oben, mit etwas Luft für
  // Akkordsymbole und Fingersätze darüber. Darunter bleibt das nächste System als Vorschau sichtbar.
  #scrollTo(el) {
    if (!el) return;
    const box = this.el.getBoundingClientRect(), r = el.getBoundingClientRect();
    if (!r.height) return;
    const top = r.top - box.top + this.el.scrollTop; // Lage im Blatt, unabhängig vom Scrollen
    const visible = r.top >= box.top && r.bottom <= box.bottom;
    if (this.sysTop !== null && Math.abs(top - this.sysTop) < 4 && visible) return;
    this.sysTop = top;
    const first = this.firstTop != null && Math.abs(top - this.firstTop) < 4;
    const air = Math.min(80, r.height * 0.4);
    this.el.scrollTo({ top: first ? 0 : Math.max(0, top - air), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
}
