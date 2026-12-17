// Ton zum Vorhören: entweder ein einfacher Klang im Browser oder MIDI an einen anderen Ausgang,
// zum Beispiel den IAC-Bus am Mac, damit ein Instrument in GarageBand die Noten spielt.
export class Sound {
  constructor() {
    this.target = 'browser'; // 'off', 'browser' oder der Name eines MIDI-Ausgangs
    this.output = null;      // MIDIOutput, wenn target ein MIDI-Ausgang ist
    this.ctx = null;
    this.voices = new Map(); // pitch -> {stop} für den Browser-Klang
    this.midiOn = new Set();
    this.volume = 0.8;
  }

  setTarget(target, output = null) {
    this.allOff();
    this.target = target;
    this.output = output;
  }

  get active() { return this.target === 'browser' || (this.target !== 'off' && !!this.output); }

  // Ton anschlagen; ms = Dauer in Millisekunden
  play(pitch, ms, velocity = 80) {
    if (this.target === 'off') return;
    if (this.target === 'browser') return this.#beep(pitch, ms, velocity);
    if (!this.output) return;
    try {
      if (this.midiOn.has(pitch)) this.output.send([0x80, pitch, 0]);
      this.output.send([0x90, pitch, velocity]);
      this.output.send([0x80, pitch, 0], performance.now() + Math.max(30, ms - 15));
      this.midiOn.add(pitch);
      setTimeout(() => this.midiOn.delete(pitch), ms);
    } catch (e) { console.warn('MIDI-Ausgang:', e); }
  }

  // Haltepedal an den MIDI-Ausgang weitergeben (der Browser-Klang kennt kein Pedal)
  sustain(down) {
    if (this.output && this.target !== 'browser' && this.target !== 'off') {
      try { this.output.send([0xB0, 64, down ? 127 : 0]); } catch (e) { /* Ausgang weg */ }
    }
  }

  allOff() {
    for (const v of this.voices.values()) v.stop();
    this.voices.clear();
    if (this.output) {
      try {
        if (this.output.clear) this.output.clear(); // geplante Note-Offs verwerfen, dann alles aus
        for (const p of this.midiOn) this.output.send([0x80, p, 0]);
        this.output.send([0xB0, 123, 0]);
      } catch (e) { /* Ausgang weg */ }
    }
    this.midiOn.clear();
  }

  // Einfacher, klavierähnlicher Klang: zwei Oszillatoren mit abklingender Lautstärke
  #beep(pitch, ms, velocity) {
    if (!this.ctx) this.ctx = new AudioContext();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.voices.get(pitch)?.stop();
    const ctx = this.ctx, now = ctx.currentTime;
    const f = 440 * 2 ** ((pitch - 69) / 12);
    const g = ctx.createGain();
    const peak = 0.18 * this.volume * (velocity / 127);
    const len = Math.min(Math.max(ms / 1000, 0.12), 3);
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(peak, now + 0.005);
    g.gain.exponentialRampToValueAtTime(peak * 0.35, now + Math.min(0.4, len));
    g.gain.setValueAtTime(peak * 0.35, now + len);
    g.gain.exponentialRampToValueAtTime(0.0001, now + len + 0.25);
    g.connect(ctx.destination);
    const oscs = [['triangle', 1, 1], ['sine', 2, 0.25]].map(([type, mult, amp]) => {
      const o = ctx.createOscillator(), a = ctx.createGain();
      o.type = type; o.frequency.value = f * mult; a.gain.value = amp;
      o.connect(a).connect(g); o.start(now); o.stop(now + len + 0.3);
      return o;
    });
    const voice = {
      stop: () => {
        const t = ctx.currentTime;
        g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        for (const o of oscs) { try { o.stop(t + 0.06); } catch (e) { /* schon gestoppt */ } }
      },
    };
    this.voices.set(pitch, voice);
    oscs[0].onended = () => { if (this.voices.get(pitch) === voice) this.voices.delete(pitch); };
  }
}
