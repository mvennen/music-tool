// AudioWorklet: reicht die Samples eines Eingangskanals in Stücken von 512 an die Seite weiter,
// zusammen mit der Sample-Nummer (currentFrame) des ersten Samples. Kanal per Nachricht {channel}.
class Capture extends AudioWorkletProcessor {
  constructor() {
    super();
    this.channel = -1; // -1 = Mittel aller Kanäle
    this.buf = new Float32Array(512);
    this.n = 0;
    this.start = 0;
    this.port.onmessage = e => { if ('channel' in e.data) this.channel = e.data.channel; };
  }
  process(inputs) {
    const inp = inputs[0];
    if (!inp || !inp.length) return true;
    const len = inp[0].length;
    for (let i = 0; i < len; i++) {
      let v;
      if (this.channel >= 0 && this.channel < inp.length) v = inp[this.channel][i];
      else { v = 0; for (const ch of inp) v += ch[i]; v /= inp.length; }
      if (this.n === 0) this.start = currentFrame + i;
      this.buf[this.n++] = v;
      if (this.n === this.buf.length) {
        this.port.postMessage({ frame: this.start, data: this.buf }, [this.buf.buffer]);
        this.buf = new Float32Array(512);
        this.n = 0;
      }
    }
    return true;
  }
}
registerProcessor('capture', Capture);
