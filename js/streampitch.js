// Live-Tonerkennung mit Basic Pitch (Spotify): das Modell sieht immer die letzten 2 s Audio (22050 Hz) und liefert
// je 256 Samples (11,6 ms) einen Frame mit Wahrscheinlichkeiten für 88 Töne (A0–C8): frames (Ton klingt),
// onsets (Ton beginnt), contours (feinere Tonhöhe). Nach jedem Lauf werden nur die neuen Frames übernommen;
// die letzten 15 Frames eines Fensters sind unsicher (Rand) und kommen erst im nächsten Lauf.
// tf und model werden übergeben (Browser: vendor/basicpitch/basic-pitch.mjs, Node-Tests: npm-Pakete).
export const SR = 22050, HOP = 256, WIN = SR * 2 - HOP, EDGE = 15, OUT = 172;
export const FPS = SR / HOP;

export class StreamPitch {
  constructor(tf, model) {
    this.tf = tf; this.model = model;
    this.audio = new Float32Array(SR * 8); // Ringpuffer reicht für ein Fenster plus Rückstau
    this.end = 0;          // Samples insgesamt
    this.next = 0;         // nächster fehlender Frame (global)
    this.frames = []; this.onsets = []; this.contours = [];
  }

  push(x) { // Float32Array bei 22050 Hz
    const r = this.audio, n = r.length;
    for (let i = 0; i < x.length; i++) r[(this.end + i) % n] = x[i];
    this.end += x.length;
  }

  // Ein Modelllauf über das jüngste Fenster. Fest übernommen werden Frames bis 15 Frames vor dem Fensterende
  // (sicher); die Frames danach bis PROV Frames vor dem Audio-Ende kommen als vorläufig zurück (schnelle Anzeige,
  // werden im nächsten Lauf ersetzt). Gibt {added, prov} zurück: Zahl neuer fester Frames, vorläufige Frames.
  async step(prov = 3) {
    const s0 = Math.max(0, Math.floor((this.end - WIN) / HOP) * HOP);
    const base = s0 / HOP;
    const last = Math.min(base + OUT - EDGE, Math.floor(this.end / HOP) - EDGE); // fest bis hier (exklusiv)
    const lastProv = Math.min(base + OUT - prov, Math.floor(this.end / HOP) - prov);
    if (lastProv <= this.next) return { added: 0, prov: [] };
    const win = new Float32Array(WIN), r = this.audio, n = r.length;
    for (let i = 0; i < WIN; i++) { const k = s0 + i; win[i] = k < this.end ? r[k % n] : 0; }
    const tf = this.tf;
    const from = Math.max(this.next, s0 === 0 ? 0 : base + EDGE); // Rückstau: Lücke überspringen
    while (this.next < from) { this.frames.push(ZERO); this.onsets.push(ZERO); this.contours.push(ZERO264); this.next++; }
    const out = tf.tidy(() => {
      const res = this.model.execute(tf.tensor(win, [1, WIN, 1]), ['Identity_1', 'Identity_2', 'Identity']);
      return res.map(t => tf.squeeze(tf.slice(t, [0, from - base, 0], [1, lastProv - from, -1]), [0]));
    });
    const [f, o, c] = await Promise.all(out.map(t => t.array()));
    out.forEach(t => t.dispose());
    const nFix = Math.max(0, last - from);
    for (let i = 0; i < nFix; i++) { this.frames.push(f[i]); this.onsets.push(o[i]); this.contours.push(c[i]); }
    this.next = from + nFix;
    return { added: nFix, prov: f.slice(nFix), provOn: o.slice(nFix) };
  }
}
const ZERO = new Array(88).fill(0), ZERO264 = new Array(264).fill(0);

// 48 kHz (oder andere Rate) -> 22050 Hz: Mittelwert über das Quellintervall (einfacher Tiefpass) und lineare Interpolation
export class Resampler {
  constructor(from) { this.ratio = from / SR; this.pos = 0; this.prev = 0; this.lastY = 0; }
  push(x) {
    const out = [], r = this.ratio;
    // Eingabe leicht glätten (3-Punkt), damit Höhen über 11 kHz nicht zurückspiegeln
    const y = new Float32Array(x.length);
    for (let i = 0; i < x.length; i++) y[i] = 0.25 * (i ? x[i - 1] : this.prev) + 0.5 * x[i] + 0.25 * (x[i + 1] ?? x[i]);
    this.prev = x[x.length - 1] || 0;
    const at = j => (j < 0 ? this.lastY : y[j]); // j = -1: letztes Sample des vorigen Stücks
    while (this.pos < y.length - 1) { const j = Math.floor(this.pos), f = this.pos - j; out.push(at(j) * (1 - f) + at(j + 1) * f); this.pos += r; }
    this.pos -= y.length;
    this.lastY = y[y.length - 1];
    return Float32Array.from(out);
  }
}
