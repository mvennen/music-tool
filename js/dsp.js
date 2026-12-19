// Audio-Auswertung ohne Abhängigkeiten: Tonhöhe (McLeod), Spektrum, Tonklassen (Chroma), Prüfung erwarteter Töne,
// Anschlag-Erkennung (Onset) und Klangfarben-Merkmale für Schlagarten. Reine Funktionen, auch in Node testbar.

export const A4 = 440;
export const midiToHz = (m, a4 = A4) => a4 * 2 ** ((m - 69) / 12);
export const hzToMidi = (f, a4 = A4) => 69 + 12 * Math.log2(f / a4);
const NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'H'];
export const pcName = pc => NAMES[((pc % 12) + 12) % 12];
export const midiName = m => pcName(m) + (Math.floor(m / 12) - 1);

export function rms(buf) {
  let s = 0;
  for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
  return Math.sqrt(s / buf.length);
}

// Tonhöhe eines Einzeltons nach McLeod (normalisierte Quadratdifferenz, NSDF).
// Gibt {hz, clarity} zurück; clarity 0..1 (über ~0.9 = klarer Ton). Bereich fmin..fmax in Hz.
export function detectPitch(buf, sampleRate, { fmin = 60, fmax = 4200, threshold = 0.9 } = {}) {
  const n = buf.length;
  const maxLag = Math.min(n - 1, Math.floor(sampleRate / fmin));
  const minLag = Math.max(2, Math.floor(sampleRate / fmax));
  if (rms(buf) < 1e-4 || maxLag <= minLag) return { hz: 0, clarity: 0 };
  const nsdf = new Float32Array(maxLag + 2);
  for (let tau = 0; tau <= maxLag + 1; tau++) {
    let acf = 0, m = 0;
    for (let i = 0; i < n - tau; i++) { const a = buf[i], b = buf[i + tau]; acf += a * b; m += a * a + b * b; }
    nsdf[tau] = m > 0 ? 2 * acf / m : 0;
  }
  // Schlüsselmaxima: je positive Zone nach dem ersten Nulldurchgang das höchste Maximum
  const peaks = [];
  let tau = 1;
  while (tau < maxLag && nsdf[tau] > 0) tau++;
  while (tau < maxLag) {
    while (tau < maxLag && nsdf[tau] <= 0) tau++;
    let best = -1;
    while (tau < maxLag && nsdf[tau] > 0) {
      if (nsdf[tau] > nsdf[tau - 1] && nsdf[tau] >= nsdf[tau + 1] && (best < 0 || nsdf[tau] > nsdf[best])) best = tau;
      tau++;
    }
    if (best > 0) peaks.push(best);
  }
  if (!peaks.length) return { hz: 0, clarity: 0 };
  const top = Math.max(...peaks.map(p => nsdf[p]));
  const pick = peaks.find(p => p >= minLag && nsdf[p] >= threshold * top);
  if (!pick) return { hz: 0, clarity: 0 };
  // Parabel durch die drei Punkte um das Maximum
  const a = nsdf[pick - 1], b = nsdf[pick], c = nsdf[pick + 1];
  const d = a - 2 * b + c;
  const shift = d ? 0.5 * (a - c) / d : 0;
  const clarity = d ? b - 0.25 * (a - c) * shift : b;
  return { hz: sampleRate / (pick + shift), clarity: Math.min(1, clarity) };
}

// Reelle FFT (Radix 2) mit Hann-Fenster; gibt Beträge 0..n/2 zurück. n = Zweierpotenz.
const hannCache = new Map();
export function magnitudes(buf, n = buf.length) {
  let win = hannCache.get(n);
  if (!win) { win = new Float32Array(n); for (let i = 0; i < n; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (n - 1)); hannCache.set(n, win); }
  const re = new Float64Array(n), im = new Float64Array(n);
  const off = Math.max(0, buf.length - n);
  for (let i = 0; i < n && off + i < buf.length; i++) re[i] = buf[off + i] * win[i];
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const a = i + k, b = a + len / 2;
        const tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
  const mag = new Float32Array(n / 2 + 1);
  for (let k = 0; k <= n / 2; k++) mag[k] = Math.hypot(re[k], im[k]);
  return mag;
}

// Energie (Spitzenwert) um eine Frequenz herum, ±halber Halbton
function bandPeak(mag, sampleRate, n, hz) {
  const bin = hz * n / sampleRate;
  const w = Math.max(1, bin * 0.028); // ≈ ±0,5 Halbtöne
  let m = 0;
  for (let k = Math.max(1, Math.floor(bin - w)); k <= Math.min(mag.length - 1, Math.ceil(bin + w)); k++) m = Math.max(m, mag[k]);
  return m;
}

// Tonklassen-Profil (12 Werte, Summe 1) aus dem Spektrum, nur Grundtonbereich fmin..fmax
export function chroma(mag, sampleRate, n, { fmin = 70, fmax = 1400 } = {}) {
  const c = new Float64Array(12);
  for (let m = Math.ceil(hzToMidi(fmin)); m <= Math.floor(hzToMidi(fmax)); m++) {
    const e = bandPeak(mag, sampleRate, n, midiToHz(m));
    c[m % 12] += e * e;
  }
  const sum = c.reduce((a, b) => a + b, 0) || 1;
  return Array.from(c, v => v / sum);
}

// Wie deutlich klingt ein bestimmter Ton (MIDI)? Spitze am Grundton geteilt durch das untere Viertel des Spektrums
// im Umkreis von ±2 Halbtönen (mindestens ±12 Frequenzstufen) (Grundrauschen dort). Sehr tiefe Töne (bis A2) bringen Laptop-Mikrofone kaum
// über den Grundton, dort zählt ersatzweise der erste Oberton.
function localRatio(mag, sampleRate, n, hz) {
  const bin = hz * n / sampleRate, w = Math.max(12, bin * 0.12); // ±2 Halbtöne, mindestens ±12 Bins
  const lo = Math.max(1, Math.floor(bin - w)), hi = Math.min(mag.length - 1, Math.ceil(bin + w));
  const vals = Array.from(mag.subarray(lo, hi + 1)).sort((a, b) => a - b);
  const med = vals[Math.floor(vals.length / 4)] || 1e-9; // unteres Viertel: Nachbartöne heben es kaum
  return bandPeak(mag, sampleRate, n, hz) / (med + 1e-9);
}
export function noteSalience(mag, sampleRate, n, midi) {
  const f = midiToHz(midi);
  const r1 = localRatio(mag, sampleRate, n, f);
  return midi <= 45 ? Math.max(r1, 0.8 * localRatio(mag, sampleRate, n, 2 * f)) : r1;
}

// Prüft, ob die erwarteten Töne (MIDI-Nummern) gerade klingen. Gibt je Ton ok/fehlt und eine Gesamtnote 0..1:
// Anteil der Tonklassen-Energie, der auf erwartete Tonklassen fällt, mal Anteil der gefundenen Töne.
export function checkNotes(mag, sampleRate, n, expected, { minSalience = 4 } = {}) {
  const notes = expected.map(m => {
    const s = noteSalience(mag, sampleRate, n, m);
    return { midi: m, salience: s, ok: s >= minSalience };
  });
  const c = chroma(mag, sampleRate, n);
  const pcs = new Set(expected.map(m => m % 12));
  const inChord = [...pcs].reduce((a, pc) => a + c[pc], 0);
  const found = notes.filter(x => x.ok).length / (notes.length || 1);
  return { notes, chroma: c, inChord, score: inChord * found };
}

// Bester Akkord aus einer Liste von Vorlagen {name, pcs:[…]} für ein Chroma-Profil (Kosinus-Ähnlichkeit)
export function matchChord(c, templates) {
  let best = null;
  const norm = Math.hypot(...c) || 1;
  for (const t of templates) {
    const v = new Array(12).fill(0);
    for (const pc of t.pcs) v[pc] = 1;
    v[t.pcs[0]] = 1.3; // Grundton etwas stärker
    const sim = v.reduce((a, x, i) => a + x * c[i], 0) / (norm * Math.hypot(...v));
    if (!best || sim > best.sim) best = { ...t, sim };
  }
  return best;
}

// Anschlag-Erkennung über spektralen Fluss. Ein Objekt pro Eingang; push() mit beliebig großen Stücken,
// gibt erkannte Anschläge zurück: [{frame, strength}] (frame = Sample-Index seit Start, Anfang des Blocks).
export class OnsetDetector {
  constructor(sampleRate, { hop = 256, size = 1024, sensitivity = 1, minGapMs = 90 } = {}) {
    Object.assign(this, { sampleRate, hop, size, sensitivity });
    this.minGap = Math.round(minGapMs / 1000 * sampleRate);
    this.ring = new Float32Array(size); // Ringpuffer der letzten size Samples
    this.win = new Float32Array(size);
    this.frame = 0; // Samples insgesamt
    this.prev = null;
    this.hist = []; // letzte Flusswerte für die Schwelle
    this.last = -Infinity;
    this.pending = 0;
  }
  push(chunk) {
    const out = [];
    for (let i = 0; i < chunk.length; i++) {
      this.ring[this.frame % this.size] = chunk[i];
      this.frame++;
      if (++this.pending < this.hop) continue;
      this.pending = 0;
      const o = this._step();
      if (o) out.push(o);
    }
    return out;
  }
  _step() {
    const start = this.frame % this.size;
    this.win.set(this.ring.subarray(start), 0);
    this.win.set(this.ring.subarray(0, start), this.size - start);
    const mag = magnitudes(this.win, this.size);
    // logarithmisch gestaucht, damit leise und laute Schläge vergleichbar sind und Schwebungen langer Töne kaum zählen
    for (let k = 0; k < mag.length; k++) mag[k] = Math.log1p(20 * mag[k]);
    let flux = 0;
    if (this.prev) for (let k = 1; k < mag.length; k++) { const d = mag[k] - this.prev[k]; if (d > 0) flux += d; }
    flux /= mag.length;
    this.prev = mag;
    const h = this.hist;
    h.push(flux); if (h.length > 24) h.shift();
    const sorted = [...h].sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)] || 0;
    const thresh = (median * 2 + 0.08) / this.sensitivity;
    const at = this.frame - this.hop; // Anfang des neuen Hops
    // zweites Merkmal: Lautstärkesprung im neuesten Hop (fängt tiefe, schmalbandige Schläge wie den Cajón-Bass)
    let e = 0;
    for (let i = this.size - this.hop; i < this.size; i++) e += this.win[i] * this.win[i];
    const db = 10 * Math.log10(e / this.hop + 1e-12);
    const rise = db - Math.max(this.prevDb ?? -120, -60);
    this.prevDb = this.prevDb == null ? db : Math.max(db, this.prevDb - 3); // langsam abfallende Hüllkurve
    this.trace?.push([flux, rise]);
    const strength = Math.max(flux / thresh, db > -50 ? rise / (9 / this.sensitivity) : 0);
    if (strength > 1.1 && at - this.last > this.minGap) {
      this.last = at;
      return { frame: at, strength };
    }
    return null;
  }
}

// Klangfarben-Merkmale eines Schlags (z. B. Cajón Bass/Slap/Tip): log. Energie in 10 Bändern,
// relativ zur Gesamtenergie, plus Schwerpunkt. buf = ca. 40 ms ab dem Anschlag.
const BANDS = [40, 80, 150, 250, 400, 650, 1000, 1600, 2500, 4000, 8000];
export function hitFeatures(buf, sampleRate) {
  const n = 2 ** Math.ceil(Math.log2(Math.max(256, buf.length)));
  const mag = magnitudes(buf, n);
  const e = [];
  let tot = 0, cen = 0;
  for (let b = 0; b < BANDS.length - 1; b++) {
    let s = 0;
    for (let k = Math.floor(BANDS[b] * n / sampleRate); k < Math.min(mag.length, BANDS[b + 1] * n / sampleRate); k++) s += mag[k] * mag[k];
    e.push(s); tot += s;
  }
  for (let k = 1; k < mag.length; k++) cen += k * mag[k] * mag[k];
  const all = mag.reduce((a, v) => a + v * v, 0) || 1;
  const centroid = cen / all * sampleRate / n;
  return [...e.map(x => Math.log10((x + 1e-12) / (tot + 1e-12))), Math.log2(centroid / 500)];
}

// Nächste-Nachbarn-Klassifikation: examples = {klasse: [merkmale…]}; gibt {label, dist, margin}
export function classify(feat, examples, k = 3) {
  const d = [];
  for (const [label, list] of Object.entries(examples)) for (const f of list) d.push({ label, dist: Math.hypot(...f.map((v, i) => v - feat[i])) });
  if (!d.length) return null;
  d.sort((a, b) => a.dist - b.dist);
  const votes = {};
  for (const x of d.slice(0, k)) votes[x.label] = (votes[x.label] || 0) + 1 / (x.dist + 1e-3);
  const [label] = Object.entries(votes).sort((a, b) => b[1] - a[1])[0];
  const other = d.find(x => x.label !== label);
  return { label, dist: d[0].dist, margin: other ? other.dist - d[0].dist : Infinity };
}
