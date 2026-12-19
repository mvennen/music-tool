// Lernmodus (wartet auf dich), Spielmodus (läuft im Tempo weiter) und Anhören (spielt das Lied vor, ohne Wertung)
import { buildSteps, measureOf, songLength, bpmAt } from './song.js';

export class Player extends EventTarget {
  constructor() {
    super();
    this.song = null;
    this.mode = 'learn';
    this.hands = ['R', 'L'];
    this.tempo = 1; // Übungstempo: Faktor auf das Zieltempo
    this.target = null; // Zieltempo in BPM für das Grundtempo des Lieds (null = wie im Lied)
    this.pos = 0; // aktuelle Position in Vierteln
    this.stepIndex = 0;
    this.steps = [];
    this.pressed = new Set();
    this.running = false;
    this.stats = { hits: 0, misses: 0, wrong: 0, jumps: 0, jumpsClean: 0 };
    this.done = new Set();
    // Sprungstellen (Lagenwechsel): jumps = [{hand, t, before}] für die Zählung; drill = nur diese Stellen üben
    this.jumps = [];
    this.jumpKeys = new Set(); // "R@12.5": erster Ton einer neuen Lage
    this.drill = false;
    this.jumpDirty = false;
    // Zählung je Takt: {Takt-Index: [richtig, daneben, verpasst]}, wird mit dem Durchgang gespeichert
    this.bars = {};
    // A–B-Schleife: {a, b} Takt-Indizes (einschließlich), null = aus. Am Ende von Takt b geht es bei Takt a weiter.
    this.loop = null;
    this._raf = 0;
  }

  load(song) {
    this.stop();
    this.song = song;
    this.rebuild();
    this.seek(0);
  }

  rebuild() {
    if (!this.song) return;
    this.steps = buildSteps(this.song, this.hands);
    this.jumpKeys = new Set(this.jumps.filter(j => this.hands.includes(j.hand)).map(j => `${j.hand}@${j.t}`));
    if (this.drill) {
      // Nur der letzte Ton vor und der erste nach jedem Lagenwechsel der geübten Hände
      const keep = new Set(this.jumps.filter(j => this.hands.includes(j.hand)).flatMap(j => [j.before, j.t]).map(t => t.toFixed(4)));
      this.steps = this.steps.filter(s => keep.has(s.t.toFixed(4)));
    }
    this.length = songLength(this.song);
  }

  setHands(hands) { this.hands = hands; this.rebuild(); this.seek(this.pos); }
  setJumps(jumps) { this.jumps = jumps || []; this.rebuild(); }
  setDrill(on) { this.drill = on; if (on) { this.stop(); this.mode = 'learn'; this.loop = null; } this.rebuild(); this.seek(on ? 0 : this.pos); }
  isJump(n) { return this.jumpKeys.has(`${n.hand}@${n.t}`); }
  setMode(mode) { this.stop(); this.mode = mode; this.seek(this.pos); }

  // Zählung je Takt: i = 0 richtig, 1 daneben, 2 verpasst
  #count(t, i) { (this.bars[measureOf(this.song, t)] ||= [0, 0, 0])[i]++; }
  resetStats() { this.stats = { hits: 0, misses: 0, wrong: 0, jumps: 0, jumpsClean: 0 }; this.bars = {}; }

  // A–B-Schleife über die Takte a bis b setzen (null = aus) und an ihren Anfang springen. Gibt false zurück,
  // wenn die geübten Hände dort nichts zu spielen haben.
  setLoop(a, b = a) {
    if (a == null || !this.song) { this.loop = null; this.#emit(); return a == null; }
    const loop = { a: Math.max(0, Math.min(a, b)), b: Math.max(a, b) };
    const [from, to] = this.#range(loop);
    if (!this.song.notes.some(n => this.hands.includes(n.hand) && n.t >= from - 1e-6 && n.t < to - 1e-6)) return false;
    if (this.drill) this.setDrill(false);
    this.loop = loop;
    this.seek(from);
    return true;
  }
  // Anfang und Ende eines Taktbereichs in Vierteln
  #range(loop) { const bpmM = this.song.beatsPerMeasure; return [loop.a * bpmM, Math.min((loop.b + 1) * bpmM, this.length)]; }
  get loopRange() { return this.loop && this.song ? this.#range(this.loop) : null; }
  toLoopStart() { if (this.loopRange) this.seek(this.loopRange[0]); }

  // Tatsächliches Tempo an Position t: Liedtempo (mit Tempowechseln) × Zieltempo/Grundtempo × Übungstempo
  bpmAt(t) {
    if (!this.song) return 90;
    const scale = this.target ? this.target / this.song.bpm : 1;
    return bpmAt(this.song, t) * scale * this.tempo;
  }
  msPerBeat(t) { return 60000 / this.bpmAt(t); }

  get currentStep() { return this.steps[this.stepIndex] || null; }

  // Noten, die jetzt angeschlagen werden müssen
  get expected() {
    if (this.mode === 'learn') return this.currentStep ? this.currentStep.notes : [];
    if (!this.song) return [];
    if (this.mode === 'listen') return this.song.notes.filter(n => this.hands.includes(n.hand) && n.t <= this.pos && this.pos < n.t + Math.min(n.dur, 0.5));
    return this.song.notes.filter(n => this.hands.includes(n.hand) && !this.done.has(n) && n.t <= this.pos && this.pos < n.t + Math.min(n.dur, 0.5));
  }

  // Noten, die zusammen mit anderen angeschlagen werden sollen, aber fehlen: Lernen = andere Töne des
  // Akkords sind gedrückt, diese nicht; Spielen = ein Ton mit gleicher Startzeit ist schon getroffen, dieser nicht
  get missing() {
    const exp = this.expected;
    if (exp.length < 2) return [];
    if (this.mode === 'learn') {
      if (!exp.some(n => this.pressed.has(n.pitch))) return [];
      return exp.filter(n => !this.pressed.has(n.pitch));
    }
    if (this.mode !== 'play') return [];
    return exp.filter(n => this.song.notes.some(m => m !== n && m.t === n.t && this.done.has(m)));
  }

  // Noten, die schon angeschlagen sind und noch gehalten werden sollen
  get held() {
    if (!this.song) return [];
    const exp = new Set(this.expected);
    return this.song.notes.filter(n => this.hands.includes(n.hand) && !exp.has(n) && n.t < this.pos - 1e-6 && n.t + n.dur > this.pos + 1e-6);
  }

  seek(t) {
    const want = Math.max(0, t);
    this.pos = want;
    this.stepIndex = this.steps.findIndex(s => s.t >= this.pos - 1e-6);
    if (this.stepIndex < 0) this.stepIndex = this.steps.length;
    if (this.mode === 'learn' && this.currentStep) this.pos = this.currentStep.t;
    this.done = new Set();
    this.jumpDirty = false;
    // Lernen: gesprungen von want bis zum ersten eigenen Schritt (dazwischen liegen evtl. Töne der anderen Hand)
    this.dispatchEvent(new CustomEvent('seeked', { detail: { from: want, to: this.pos } }));
    this.#emit();
  }

  // Ein Takt zurück (Fußschalter). Steht man am Taktanfang, geht es in den vorherigen Takt.
  back() {
    if (!this.song) return;
    const bpmM = this.song.beatsPerMeasure;
    let m = measureOf(this.song, this.pos);
    const atStart = this.pos - m * bpmM < 0.5;
    if (atStart || this.mode !== 'learn') m = Math.max(0, m - 1);
    this.seek(m * bpmM);
  }

  // Ein Takt vor (Vorspul-Taste am Keyboard)
  forward() {
    if (!this.song) return;
    const bpmM = this.song.beatsPerMeasure;
    const next = (measureOf(this.song, this.pos) + 1) * bpmM;
    if (next < this.length) this.seek(next);
  }

  noteOn(pitch) {
    if (!this.song || this.mode === 'listen') return;
    if (this.mode === 'learn') {
      const step = this.currentStep;
      if (!step) return;
      if (step.notes.some(n => n.pitch === pitch)) {
        this.pressed.add(pitch);
        if (step.notes.every(n => this.pressed.has(n.pitch))) {
          this.stats.hits++; this.#count(step.t, 0);
          if (step.notes.some(n => this.isJump(n))) { this.stats.jumps++; if (!this.jumpDirty) this.stats.jumpsClean++; }
          this.jumpDirty = false;
          this.stepIndex++;
          this.pressed.clear();
          this.pos = this.currentStep ? this.currentStep.t : this.length;
          // Schleife: liegt der nächste Schritt hinter ihrem Ende, geht es an ihrem Anfang weiter
          const lr = this.loopRange;
          const first = lr ? this.steps.findIndex(s => s.t >= lr[0] - 1e-6 && s.t < lr[1] - 1e-6) : -1;
          const wrap = first >= 0 && this.pos >= lr[1] - 1e-6;
          // Schritt geschafft: von step.t bis zur nächsten Position (für die Begleitung der anderen Hand)
          this.dispatchEvent(new CustomEvent('step', { detail: { from: step.t, to: wrap ? Math.max(step.t, lr[1]) : this.pos } }));
          if (wrap) {
            this.stepIndex = first; this.pos = this.currentStep.t;
            this.dispatchEvent(new Event('looped'));
          } else if (!this.currentStep) this.dispatchEvent(new Event('finished'));
        }
      } else {
        this.stats.wrong++; this.#count(step.t, 1);
        if (step.notes.some(n => this.isJump(n))) this.jumpDirty = true;
        this.dispatchEvent(new CustomEvent('wrong', { detail: pitch }));
      }
    } else {
      const hit = this.song.notes.find(n => this.hands.includes(n.hand) && n.pitch === pitch && !this.done.has(n) && Math.abs(n.t - this.pos) < 0.35 * this.tempo + 0.15);
      if (hit) { this.done.add(hit); this.stats.hits++; this.#count(hit.t, 0); if (this.isJump(hit)) { this.stats.jumps++; this.stats.jumpsClean++; } }
      else { this.stats.wrong++; this.#count(Math.min(this.pos, this.length - 1e-6), 1); this.dispatchEvent(new CustomEvent('wrong', { detail: pitch })); }
    }
    this.#emit();
  }

  noteOff(pitch) { if (this.pressed.delete(pitch)) this.#emit(); }

  play() {
    if (this.mode === 'learn' || !this.song || this.running) return;
    this.running = true;
    let last = performance.now();
    const tick = now => {
      if (!this.running) return;
      const beats = (now - last) / 60000 * this.bpmAt(this.pos);
      last = now;
      const before = this.pos;
      this.pos += beats;
      for (const n of this.song.notes) {
        if (this.mode === 'play' && this.hands.includes(n.hand) && n.t + 0.5 > before && n.t + 0.5 <= this.pos && !this.done.has(n)) { this.stats.misses++; this.#count(n.t, 2); if (this.isJump(n)) this.stats.jumps++; }
      }
      // Schleife: am Ende des Bereichs ohne Pause wieder an seinen Anfang
      const lr = this.loopRange;
      if (lr && this.pos >= lr[1] && lr[1] > lr[0]) { this.seek(lr[0]); this.dispatchEvent(new Event('looped')); }
      else if (this.pos >= this.length) { this.pos = this.length; this.stop(); if (this.mode === 'play') this.dispatchEvent(new Event('finished')); }
      this.#emit();
      this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
    this.#emit();
  }

  stop() { this.running = false; cancelAnimationFrame(this._raf); this.#emit(); }
  toggle() { this.running ? this.stop() : this.play(); }

  #emit() { this.dispatchEvent(new Event('change')); }
}
