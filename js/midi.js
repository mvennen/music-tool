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
    this.setupScreens();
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

  // Bildschirme über den Drehreglern auf "Box"-Layout stellen (8 Spalten mit je 3 Kästen à 2 Zeilen)
  setupScreens() {
    if (!this.sysex) return;
    this.#send([...HDR, 0x01, 0x02, 0xF7]);
    this._screenCache = {};
  }

  // Eine Spalte (0 = ganz links, 7 = ganz rechts) mit 3 Kästen beschreiben.
  // rows: 6 Textzeilen (oben 1-2, Mitte 1-2, unten 1-2), color: Palettenindex, highlight: mittlerer Kasten gefüllt
  screenColumn(col, rows, color, highlight) {
    if (!this.sysex) return;
    const key = JSON.stringify([rows, color, highlight]);
    this._screenCache ??= {};
    if (this._screenCache[col] === key) return;
    this._screenCache[col] = key;
    const txt = s => [...ascii(s).slice(0, 9)].map(c => c.charCodeAt(0) & 0x7F);
    const props = [];
    rows.forEach((r, i) => props.push(col, 0x01, i, ...txt(r || ''), 0));
    for (let i = 0; i < 3; i++) props.push(col, 0x02, i, color);
    props.push(col, 0x03, 0, 0, col, 0x03, 1, highlight ? 1 : 0, col, 0x03, 2, 0);
    this.#send([...HDR, 0x02, ...props, 0xF7]);
  }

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

// Novation-Palette: je Farbe vier Stufen (hell, voll, gedimmt, schwach), Stufe 4 = aus
const BASE = { right: 44, left: 20, wrong: 4 };
export const LEVELS = ['Hell', 'Voll', 'Gedimmt', 'Schwach', 'Aus'];
export const ledColor = (kind, level) => (level >= 4 ? 0 : BASE[kind] + level);
export const COLORS = { off: 0, right: 45, left: 21, wrong: 5 };
