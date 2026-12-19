// Mikrofon oder Audio-Interface als Eingabe für den Spieler (Gitarre, auch akustisches Klavier).
// Prüfen statt erkennen: nach jedem Anschlag (Onset) wird geprüft, ob die erwarteten Töne klingen;
// gefundene Töne gehen wie Tastenanschläge an player.noteOn. Einstellungen (Eingang, Kanal, Strenge)
// kommen von der Audio-Testseite (localStorage musiktool:v1:audio).
import { AudioIn, loadAudioPrefs } from './audioin.js';
import { OnsetDetector, detectPitch, magnitudes, checkNotes, hzToMidi, midiName } from './dsp.js';

const LOOKS = [0.09, 0.2]; // Sekunden nach dem Anschlag: früh (Einschwingen vorbei) und spät (Akkord ganz da)

export class MicListener extends EventTarget {
  constructor(player) {
    super();
    this.player = player;
    this.audio = new AudioIn({ seconds: 4 });
    this.pending = []; // [{frame, look, exp}]
    this.heard = '';
    this.level = 0;
  }
  get running() { return this.audio.running; }

  async start() {
    const p = loadAudioPrefs();
    await this.audio.start({ deviceId: p.deviceId || undefined, channel: p.channel ?? -1 });
    this.sr = this.audio.sampleRate;
    this.strict = p.strict ?? 4; // Mindest-Deutlichkeit je Ton (siehe dsp.checkNotes)
    this.onsets = new OnsetDetector(this.sr, { sensitivity: p.sensitivity || 1 });
    this.audio.addEventListener('data', e => {
      if (this.onsets.frame === 0) this.onsets.frame = e.detail.frame; // gleiche Zählung wie der Ringpuffer
      this.#data(e.detail.data);
    });
    this.#say('Mikrofon hört zu');
  }

  async stop() { await this.audio.stop(); this.pending = []; this.#say(''); }

  #say(text) { this.heard = text; this.dispatchEvent(new CustomEvent('heard', { detail: text })); }

  #data(chunk) {
    let e = 0; for (let i = 0; i < chunk.length; i++) e += chunk[i] * chunk[i];
    this.level = Math.sqrt(e / chunk.length);
    for (const o of this.onsets.push(chunk)) {
      // neuer Anschlag: halbe Griffe von vorher vergessen
      for (const p of [...this.player.pressed]) this.player.noteOff(p);
      const exp = this.player.expected.map(n => n.pitch);
      LOOKS.forEach((s, i) => this.pending.push({ frame: o.frame + Math.round(s * this.sr), look: i, exp }));
    }
    const end = this.audio.end;
    while (this.pending.length && this.pending[0].frame <= end) this.#check(this.pending.shift());
  }

  #check({ frame, look, exp }) {
    const player = this.player;
    if (!player.song || player.mode === 'listen' || !exp.length) return;
    // Spieler schon weiter (früher Blick hat gereicht)? Dann nichts mehr tun.
    const now = player.expected.map(n => n.pitch);
    if (now.join() !== exp.join()) return;
    const n = 8192, buf = this.audio.read(n, frame - n);
    if (exp.length === 1) {
      const { hz, clarity } = detectPitch(buf.subarray(n - 4096), this.sr, { fmin: 70, threshold: 0.85 });
      if (!hz) return;
      const m = hzToMidi(hz), want = exp[0], d = m - want;
      // Oktavfehler der Tonhöhenerkennung verzeihen (Gitarre: kräftiger Oberton)
      const ok = Math.abs(d) < 0.5 || (clarity > 0.85 && Math.abs(Math.abs(d) - 12) < 0.5);
      this.#say(`gehört: ${midiName(Math.round(m))}${ok ? ' ✓' : ''}`);
      if (ok) this.#press(exp);
      else if (look === LOOKS.length - 1 && clarity > 0.92) player.noteOn(Math.round(m)); // klar falscher Ton zählt als daneben
      return;
    }
    const r = checkNotes(magnitudes(buf), this.sr, n, exp, { minSalience: this.strict });
    const found = r.notes.filter(x => x.ok).length;
    this.#say(`gehört: ${found} von ${exp.length} Tönen${found === exp.length ? ' ✓' : ''}`);
    // Lernen: alle Töne des Griffs müssen klingen; eine Saite darf bei großen Griffen (≥ 5 Töne) fehlen
    const need = exp.length >= 5 ? exp.length - 1 : exp.length;
    if (found >= need) this.#press(exp);
    else if (player.mode === 'play') this.#press(r.notes.filter(x => x.ok).map(x => x.midi));
  }

  #press(pitches) {
    for (const p of pitches) this.player.noteOn(p);
    setTimeout(() => pitches.forEach(p => this.player.noteOff(p)), 120);
  }
}
