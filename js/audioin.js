// Audio-Eingang (Mikrofon oder Audio-Interface) für Gitarre, Cajón usw.
// Ohne Echo-Unterdrückung, Rauschfilter und Pegelautomatik, sonst verschwinden Töne. Die Samples landen
// in einem Ringpuffer (4 s); Zeiten sind Sample-Nummern im Takt des AudioContext (frame / sampleRate = ctx.currentTime).
const KEY = 'musiktool:v1:audio';

export const loadAudioPrefs = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
export const saveAudioPrefs = p => localStorage.setItem(KEY, JSON.stringify({ ...loadAudioPrefs(), ...p }));

export async function listInputs() {
  const all = await navigator.mediaDevices.enumerateDevices();
  return all.filter(d => d.kind === 'audioinput').map(d => ({ id: d.deviceId, label: d.label || 'Eingang ' + d.deviceId.slice(0, 6) }));
}

export class AudioIn extends EventTarget {
  constructor({ seconds = 4 } = {}) {
    super();
    this.seconds = seconds;
    this.ctx = null;
  }
  get running() { return !!this.ctx && this.ctx.state === 'running'; }
  get sampleRate() { return this.ctx?.sampleRate || 48000; }

  async start({ deviceId, channel = -1 } = {}) {
    await this.stop();
    const audio = { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: { ideal: 2 } };
    if (deviceId) audio.deviceId = { exact: deviceId };
    this.stream = await navigator.mediaDevices.getUserMedia({ audio });
    this.ctx = new AudioContext({ latencyHint: 0 });
    await this.ctx.audioWorklet.addModule(new URL('./capture-worklet.js', import.meta.url));
    this.src = this.ctx.createMediaStreamSource(this.stream);
    this.node = new AudioWorkletNode(this.ctx, 'capture', { numberOfInputs: 1, numberOfOutputs: 0, channelCount: 2, channelCountMode: 'explicit' });
    this.node.port.postMessage({ channel });
    this.ring = new Float32Array(2 ** Math.ceil(Math.log2(this.seconds * this.ctx.sampleRate)));
    this.end = 0; // Sample-Nummer hinter dem letzten Sample
    this.node.port.onmessage = e => {
      const { frame, data } = e.data;
      const r = this.ring, m = r.length - 1;
      for (let i = 0; i < data.length; i++) r[(frame + i) & m] = data[i];
      this.end = frame + data.length;
      this.dispatchEvent(new CustomEvent('data', { detail: { frame, data } }));
    };
    this.src.connect(this.node);
    const track = this.stream.getAudioTracks()[0];
    this.settings = track.getSettings();
    this.label = track.label;
    return this.settings;
  }

  setChannel(channel) { this.node?.port.postMessage({ channel }); }

  async stop() {
    this.stream?.getTracks().forEach(t => t.stop());
    if (this.ctx) await this.ctx.close().catch(() => {});
    this.ctx = null; this.stream = null;
  }

  // Die letzten n Samples (oder n Samples ab Sample-Nummer from)
  read(n, from = this.end - n) {
    const out = new Float32Array(n), r = this.ring, m = r.length - 1;
    for (let i = 0; i < n; i++) out[i] = from + i >= 0 && from + i < this.end ? r[(from + i) & m] : 0;
    return out;
  }

  // Latenzen, die der Browser selbst meldet (Sekunden); die echte Gesamtlatenz misst measureLatency
  get reported() {
    return { base: this.ctx?.baseLatency || 0, output: this.ctx?.outputLatency || 0, input: this.settings?.latency || 0 };
  }

  // Kurzer Klick über die Lautsprecher zur Zeit t (AudioContext-Sekunden)
  click(t, { freq = 1800, gain = 0.8, dur = 0.012 } = {}) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'square'; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.ctx.destination);
    o.start(t); o.stop(t + dur + 0.01);
  }
}
