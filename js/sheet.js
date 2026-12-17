// Notenblatt mit OpenSheetMusicDisplay (vendor/osmd): Cursor läuft mit, aktuelle Noten werden farbig.
const COLORS = { R: '#3b7bf0', L: '#2fae6b', Rhold: '#8fb0f0', Lhold: '#7fcfa3' };

export class SheetView {
  constructor(el) {
    this.el = el;
    this.osmd = null;
    this.stops = [];    // Cursor-Positionen in Vierteln
    this.at = -1;       // aktueller Cursor-Index
    this.byTime = new Map(); // "t|pitch" -> grafische Noten
    this.colored = [];
    this.xml = null;
    this.ready = false;
    this.visible = false;
    this.targets = [];  // [{el, t}] Notenköpfe für den Klick
    this.onSeek = null; // Klick ins Notenblatt: onSeek(t in Vierteln)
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

  async load(xml) {
    if (xml === this.xml) return;
    this.xml = xml; this.ready = false;
    if (!xml) { this.osmd?.clear(); return; }
    this.#create();
    await this.osmd.load(xml);
    if (this.xml !== xml) return; // inzwischen ein anderes Lied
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
    this.byTime.clear(); this.colored = []; this.at = -1; this.stops = []; this.targets = []; this.lastSig = null; this.sysTop = null;
    const sheet = this.osmd.GraphicSheet;
    for (const row of sheet?.MeasureList || []) for (const m of row) {
      if (!m) continue;
      for (const se of m.staffEntries) for (const ve of se.graphicalVoiceEntries) for (const gn of ve.notes) {
        const n = gn.sourceNote;
        if (!n || n.isRest()) continue;
        const t = +(n.getAbsoluteTimestamp().RealValue * 4).toFixed(4);
        const key = t + '|' + (n.halfTone + 12);
        if (!this.byTime.has(key)) this.byTime.set(key, []);
        this.byTime.get(key).push(gn);
        const el = gn.getSVGGElement?.();
        if (el) this.targets.push({ el, t });
      }
    }
    const c = this.osmd.cursor;
    if (!c) return;
    c.reset();
    while (!c.Iterator.EndReached) { this.stops.push(c.Iterator.CurrentSourceTimestamp.RealValue * 4); c.next(); }
    c.reset(); this.at = 0;
    c.show();
    this.lastSig = null;
    const r0 = c.cursorElement?.getBoundingClientRect(), b0 = this.el.getBoundingClientRect();
    this.firstTop = r0?.height ? r0.top - b0.top + this.el.scrollTop : null; // erstes System: ganz nach oben scrollen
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
    const want = new Map();
    for (const n of held) for (const g of this.#notesOf(n)) want.set(g, COLORS[n.hand + 'hold']);
    for (const n of expected) for (const g of this.#notesOf(n)) want.set(g, COLORS[n.hand]);
    for (const g of this.colored) if (!want.has(g)) g.setColor('#000000', { applyToStem: true, applyToFlag: true, applyToModifiers: true });
    for (const [g, col] of want) g.setColor(col, { applyToStem: true, applyToFlag: true, applyToModifiers: true });
    this.colored = [...want.keys()];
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
