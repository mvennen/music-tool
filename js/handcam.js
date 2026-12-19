// Kamera + Handerkennung für das Cajón: Wo und mit welcher Hand wurde geschlagen?
// Der Ton liefert den genauen Zeitpunkt (Anschlag), die Kamera den Ort. Die Handerkennung ist MediaPipe Hand
// Landmarker (Google, Apache 2.0), lokal im Browser (vendor/mediapipe, ca. 22 MB, wird erst beim Einschalten geladen).
//
// Ablauf: start(deviceId) → Videobilder laufen durch die Erkennung, die letzten 2 s Handpositionen werden gemerkt.
// Die vier Ecken der Schlagfläche (oben links, oben rechts, unten rechts, unten links; oben = Kante zum Sitz)
// werden einmal im Bild markiert. hitAt(zeit) sucht die schlagende Hand zum Anschlag und gibt die Stelle auf der
// Schlagfläche zurück (u 0…1 von links nach rechts, v 0…1 von der Kante nach unten).

const BASE = new URL('../vendor/mediapipe/', import.meta.url).href;
const HISTORY_MS = 2000;
// Punkte der Hand (MediaPipe-Nummern): 0 Handgelenk, 9 Mittelfinger-Grundgelenk, 10 Mittelfinger-Mittelgelenk
const PALM = 9, FINGER = 10;

// Projektive Abbildung von vier Bildpunkten auf das Einheitsquadrat
export function homography(corners) {
  const dst = [[0, 0], [1, 0], [1, 1], [0, 1]], A = [], b = [];
  corners.forEach(([x, y], i) => {
    const [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
  });
  // Gauß-Elimination
  for (let c = 0; c < 8; c++) {
    let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
    if (Math.abs(A[c][c]) < 1e-12) return null;
    for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; b[r] -= f * b[c]; }
  }
  const h = b.map((x, i) => x / A[i][i]);
  return ([x, y]) => { const w = h[6] * x + h[7] * y + 1; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]; };
}

// Zone auf der Schlagfläche: Kante (Slap/Tip) oben, Mitte (Bass), sonst daneben
export function zoneOf(u, v) {
  if (u < -0.1 || u > 1.1 || v < -0.15 || v > 1.1) return 'daneben';
  if (v < 0.22) return 'kante';
  if (v > 0.3 && v < 0.75 && u > 0.2 && u < 0.8) return 'mitte';
  return 'rand';
}

// Aus dem Verlauf (Bilder mit Zeit und Händen) die schlagende Hand zum Zeitpunkt t: die Hand, die sich in den
// 120 ms davor am stärksten bewegt hat; Ort = ihre Stellung im Bild, das t am nächsten liegt.
export function pickHit(history, t) {
  if (!history.length) return null;
  let at = history[0];
  for (const f of history) if (Math.abs(f.t - t) < Math.abs(at.t - t)) at = f;
  // Toleranz: mindestens 150 ms, bei wenigen Bildern pro Sekunde anderthalb Bildabstände
  const gap = history.length > 1 ? (history.at(-1).t - history[0].t) / (history.length - 1) : 33;
  if (Math.abs(at.t - t) > Math.max(150, 1.5 * gap) || !at.hands.length) return null;
  const before = history.filter(f => f.t >= t - Math.max(160, 1.5 * gap) && f.t <= t);
  let best = null;
  for (const h of at.hands) {
    let move = 0;
    for (const f of before) { const o = f.hands.find(x => x.side === h.side); if (o) move = Math.max(move, Math.hypot(o.pts[PALM][0] - h.pts[PALM][0], o.pts[PALM][1] - h.pts[PALM][1])); }
    if (!best || move > best.move) best = { hand: h, move };
  }
  return best && { side: best.hand.side, pts: best.hand.pts, move: best.move, frameT: at.t };
}

export class HandCam extends EventTarget {
  video = null; stream = null; landmarker = null; history = []; corners = null; map = null; mirrorHands = false;
  offsetMs = 40; // Bilder tragen ihren Zeitstempel so viel später als der Moment, den sie zeigen (einstellbar)
  fps = 0;

  static async cameras() {
    const all = await navigator.mediaDevices.enumerateDevices();
    return all.filter(d => d.kind === 'videoinput').map(d => ({ id: d.deviceId, label: d.label || 'Kamera' }));
  }

  async load() {
    if (this.landmarker) return;
    const { HandLandmarker } = await import(BASE + 'vision_bundle.mjs');
    const fileset = { wasmLoaderPath: BASE + 'wasm/vision_wasm_internal.js', wasmBinaryPath: BASE + 'wasm/vision_wasm_internal.wasm' };
    const opts = d => ({ baseOptions: { modelAssetPath: BASE + 'hand_landmarker.task', delegate: d }, runningMode: 'VIDEO', numHands: 2, minHandDetectionConfidence: 0.4, minTrackingConfidence: 0.4 });
    try { this.landmarker = await HandLandmarker.createFromOptions(fileset, opts('GPU')); }
    catch { this.landmarker = await HandLandmarker.createFromOptions(fileset, opts('CPU')); }
  }

  async start(video, deviceId) {
    this.video = video;
    await this.load();
    this.stream = await navigator.mediaDevices.getUserMedia({ video: { deviceId: deviceId ? { exact: deviceId } : undefined, width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 60 } }, audio: false });
    video.srcObject = this.stream; video.muted = true; video.playsInline = true;
    await video.play();
    this.label = this.stream.getVideoTracks()[0]?.label || '';
    this.running = true;
    let last = -1, n = 0, t0 = performance.now();
    const step = (now, meta) => {
      if (!this.running) return;
      const ts = meta?.mediaTime ?? video.currentTime;
      if (ts !== last && video.videoWidth) {
        last = ts;
        const t = meta?.captureTime ?? performance.now();
        const res = this.landmarker.detectForVideo(video, performance.now());
        const hands = (res.landmarks || []).map((lm, i) => {
          let side = res.handedness?.[i]?.[0]?.categoryName === 'Left' ? 'L' : 'R';
          // MediaPipe nimmt ein gespiegeltes Bild an; eine Kamera, die auf dich schaut, spiegelt nicht
          if (!this.mirrorHands) side = side === 'L' ? 'R' : 'L';
          return { side, pts: lm.map(p => [p.x, p.y]) };
        });
        this.history.push({ t, hands });
        while (this.history.length && this.history[0].t < t - HISTORY_MS) this.history.shift();
        n++;
        if (performance.now() - t0 > 1000) { this.fps = n * 1000 / (performance.now() - t0); n = 0; t0 = performance.now(); }
        this.dispatchEvent(new CustomEvent('frame', { detail: { t, hands } }));
      }
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(step); else requestAnimationFrame(() => step(performance.now()));
    };
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(step); else requestAnimationFrame(() => step(performance.now()));
  }

  stop() {
    this.running = false;
    this.stream?.getTracks().forEach(t => t.stop());
    this.stream = null; this.history = [];
  }

  setCorners(c) { this.corners = c; this.map = c && c.length === 4 ? homography(c) : null; }

  // Schlag zum Zeitpunkt t (performance.now des Anschlags): {side, u, v, zone, img:[x,y]} oder null
  hitAt(t) {
    const h = pickHit(this.history, t + this.offsetMs);
    if (!h) return null;
    const p = h.pts[FINGER], q = h.pts[PALM];
    const img = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    if (!this.map) return { side: h.side, img, zone: null };
    const [u, v] = this.map(img);
    return { side: h.side, img, u, v, zone: zoneOf(u, v) };
  }
}
