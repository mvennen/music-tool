// MIDI-Anbindung für das Novation SL MkIII (Web MIDI in Chrome)
const HDR = [0xF0, 0x00, 0x20, 0x29, 0x02, 0x0A, 0x01];

export class Midi extends EventTarget {
  constructor() {
    super();
    this.access = null;
    this.inControl = null;
    this.sysex = false;
    this.lowestKey = 36; // tiefste Taste des 61er-Keyboards ohne Oktavverschiebung (C2)
    this.pedalDown = false;
  }

  get supported() { return !!navigator.requestMIDIAccess; }

  async connect() {
    if (!this.supported) throw new Error('Dieser Browser kann kein Web MIDI. Bitte Chrome verwenden.');
    try {
      this.access = await navigator.requestMIDIAccess({ sysex: true });
      this.sysex = true;
    } catch {
      this.access = await navigator.requestMIDIAccess();
    }
    this.access.onstatechange = () => this.#wire();
    this.#wire();
  }

  get ports() {
    if (!this.access) return [];
    return [...this.access.inputs.values()].map(p => p.name);
  }

  #wire() {
    for (const input of this.access.inputs.values()) {
      if (/din/i.test(input.name)) { input.onmidimessage = null; continue; }
      input.onmidimessage = e => this.#onMessage(e.data, input.name);
    }
    this.inControl = [...this.access.outputs.values()].find(o => /incontrol/i.test(o.name)) || null;
    this.setLightGuide(true);
    this.dispatchEvent(new CustomEvent('ports', { detail: this.ports }));
  }

  #onMessage(data, port) {
    const [status, a, b] = data;
    const type = status & 0xF0;
    const fromInControl = /incontrol/i.test(port);
    if (type === 0x90 && b > 0 && !fromInControl) {
      this.dispatchEvent(new CustomEvent('noteon', { detail: { pitch: a, velocity: b } }));
    } else if ((type === 0x80 || (type === 0x90 && b === 0)) && !fromInControl) {
      this.dispatchEvent(new CustomEvent('noteoff', { detail: { pitch: a } }));
    } else if (type === 0xB0 && a === 64 && !fromInControl) {
      const down = b >= 64;
      if (down !== this.pedalDown) {
        this.pedalDown = down;
        if (down) this.dispatchEvent(new Event('pedal'));
      }
    } else if (type === 0xB0 && fromInControl && b > 0) {
      // Knöpfe im InControl-Modus (z. B. Transport) als Bedienelemente
      this.dispatchEvent(new CustomEvent('button', { detail: { cc: a } }));
    }
  }

  #send(bytes) {
    if (!this.inControl) return;
    try { this.inControl.send(bytes); } catch (e) { console.warn('MIDI senden fehlgeschlagen', e); }
  }

  // Tasten-LEDs freischalten: ohne diesen Befehl ignoriert das Keyboard die LED-Noten
  // (Befehl 0x05, gefunden im Quelltext von DrivenByMoss/SLMkIIILightGuide)
  setLightGuide(on) {
    if (this.sysex) this.#send([...HDR, 0x05, on ? 1 : 0, 0xF7]);
  }

  // Tasten-LED: index 0-60 = Taste von links. color = Index aus Novations Farbpalette, 0 = aus
  keyLed(pitch, color) {
    const i = pitch - this.lowestKey;
    if (i < 0 || i > 60) return;
    this.#send([0x9F, i, color]);
  }

  clearKeyLeds() { for (let i = 0; i <= 60; i++) this.#send([0x9F, i, 0]); }

  // Zwei Zeilen Text kurz auf dem mittleren Display (je max. 18 Zeichen, nur ASCII)
  notify(line1, line2 = '') {
    if (!this.sysex) return;
    const txt = s => [...ascii(s).slice(0, 18)].map(c => c.charCodeAt(0) & 0x7F);
    this.#send([...HDR, 0x04, ...txt(line1), 0, ...txt(line2), 0, 0xF7]);
  }
}

function ascii(s) {
  return String(s).normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss').replace(/[^\x20-\x7E]/g, '?');
}

// Novation-Palette: je Farbe hell, voll, gedimmt, schwach gedimmt
export const COLORS = { off: 0, right: 45, rightHold: 47, left: 21, leftHold: 23, wrong: 5 };
