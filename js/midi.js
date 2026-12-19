// MIDI-Anbindung für das Novation SL MkIII (Web MIDI in Chrome)
const HDR = [0xF0, 0x00, 0x20, 0x29, 0x02, 0x0A, 0x01];
// Noten der 16 Pads im InControl-Modus: obere Reihe 96-103, untere 112-119
export const PAD_NOTES = [96, 97, 98, 99, 100, 101, 102, 103, 112, 113, 114, 115, 116, 117, 118, 119];
const RESYNC_AFTER_MS = 20000;
export const PAD_LED = 38, PADS_UP_LED = 0, PADS_DOWN_LED = 1;

export class Midi extends EventTarget {
  constructor() {
    super();
    this.access = null;
    this.inControl = null;
    this.sysex = false;
    this.lowestKey = 36; // tiefste Taste des 61er-Keyboards ohne Oktavverschiebung (C2)
    this.outId = null;
    this.diag = []; // Protokoll der Port-Ereignisse, in der Konsole: __midi.diag
  }

  get supported() { return !!navigator.requestMIDIAccess; }

  // Darf ohne Klick aufgerufen werden: Hat Chrome MIDI einmal erlaubt, verbindet es sofort.
  async connect() {
    if (!this.supported) throw new Error('Dieser Browser kann kein Web MIDI. Bitte Chrome verwenden.');
    if (this.access) { this.#wire(); return; }
    try {
      this.access = await navigator.requestMIDIAccess({ sysex: true });
      this.sysex = true;
    } catch (e) {
      this.log('SysEx abgelehnt', e.name);
      this.access = await navigator.requestMIDIAccess();
      this.sysex = false;
    }
    this.access.onstatechange = e => this.#wire(e);
    this.#wire();
  }

  log(what, extra = '') {
    this.diag.push(`${new Date().toISOString().slice(11, 23)} ${what} ${extra}`.trim());
    if (this.diag.length > 300) this.diag.splice(0, this.diag.length - 300);
  }

  // Ausgänge für den Ton (nicht der InControl-Port, der steuert nur Lichter und Displays)
  get outputs() {
    if (!this.access) return [];
    return [...this.access.outputs.values()].filter(o => o.state === 'connected' && !/incontrol/i.test(o.name));
  }

  get ports() {
    if (!this.access) return [];
    return [...this.access.inputs.values()].filter(p => p.state === 'connected').map(p => p.name);
  }

  // Ein- und Ausgänge verbinden. Wie im FM-1-Projekt (sl.js): nur angeschlossene Ports nehmen und das
  // Keyboard nur neu einrichten, wenn der InControl-Ausgang wirklich gewechselt hat. macOS meldet bei
  // jeder MIDI-Änderung im System ein statechange, und Chrome kann dabei neue Port-Objekte liefern.
  #wire(e) {
    if (e?.port) this.log('statechange', `${e.port.type} "${e.port.name}" ${e.port.state}/${e.port.connection}`);
    for (const input of this.access.inputs.values()) {
      input.onmidimessage = null;
      if (input.state !== 'connected' || /din/i.test(input.name)) continue;
      input.onmidimessage = ev => this.#onMessage(ev.data, input.name, ev.timeStamp);
    }
    const out = [...this.access.outputs.values()].find(o => o.state === 'connected' && /incontrol/i.test(o.name)) || null;
    const changed = (out?.id ?? null) !== this.outId;
    if (changed) this.log('InControl-Ausgang', out ? `"${out.name}" (${out.id})` : 'weg');
    this.inControl = out; this.outId = out?.id ?? null;
    if (changed && out) { this._ledCache = {}; this.setLightGuide(true); this.setupScreens(); }
    this.dispatchEvent(new CustomEvent('ports', { detail: { inputs: this.ports, sl: !!out, changed } }));
    // Meldet sich ein Port des SL neu an, ohne dass der Ausgang wechselt (z. B. nach dem Standby), trotzdem neu einrichten
    if (!changed && out && e?.port && e.port.state === 'connected' && /sl mkiii|incontrol/i.test(e.port.name)) this.resync('Port neu angemeldet');
  }

  // Keyboard komplett neu einrichten: Lichtführung an, Displays, alle LEDs neu senden.
  // Nötig nach dem Standby des SL: Es wacht mit ausgeschalteter Lichtführung auf (alle Tasten in der
  // Zonenfarbe, blau), meldet sich bei Chrome aber nicht ab und wieder an.
  resync(why) {
    if (!this.inControl) return;
    clearTimeout(this._resyncTimer);
    this._resyncTimer = setTimeout(() => {
      this.log('neu eingerichtet', why);
      this._ledCache = {}; this._screenCache = {};
      this.setLightGuide(true); this.setupScreens();
      this.dispatchEvent(new CustomEvent('ports', { detail: { inputs: this.ports, sl: true, changed: true } }));
    }, 300);
  }

  #onMessage(data, port, time = performance.now()) {
    const [status, a, b] = data;
    // Erste Eingabe nach einer längeren Pause: Das SL kann inzwischen im Standby gewesen sein
    const now = performance.now();
    if (this._lastIn && now - this._lastIn > RESYNC_AFTER_MS) this.resync('Eingabe nach Pause');
    this._lastIn = now;
    const type = status & 0xF0;
    const fromInControl = /incontrol/i.test(port);
    if ((type === 0x90 || type === 0x80) && !fromInControl && (status & 0x0F) === 9 && a >= 36 && a < 52) {
      // Pads ohne InControl (Drum-Modus, Kanal 10, Noten 36–51) wie die InControl-Pads behandeln
      this.dispatchEvent(new CustomEvent('pad', { detail: { pad: a < 44 ? a - 36 + 8 : a - 44, row: a < 44 ? 'unten' : 'oben', down: type === 0x90 && b > 0, velocity: b, time } })); // untere Reihe 36–43
    } else if (type === 0x90 && b > 0 && !fromInControl) {
      this.dispatchEvent(new CustomEvent('noteon', { detail: { pitch: a, velocity: b, time } }));
    } else if ((type === 0x80 || (type === 0x90 && b === 0)) && !fromInControl) {
      this.dispatchEvent(new CustomEvent('noteoff', { detail: { pitch: a } }));
    } else if (type === 0xB0 && !fromInControl) {
      // Pedale: Sustain-Buchse sendet CC64, die Footswitch-Buchse eine Nummer, die der Spieler anlernt
      this.#pedal(String(a), b);
    } else if ((type === 0x90 || type === 0x80) && fromInControl && PAD_NOTES.includes(a)) {
      // Die 16 Pads (InControl-Port) sind Speicherplätze für Sprungmarken, keine Töne
      this.dispatchEvent(new CustomEvent('pad', { detail: { pad: PAD_NOTES.indexOf(a), row: PAD_NOTES.indexOf(a) < 8 ? 'oben' : 'unten', down: type === 0x90 && b > 0, velocity: b, time } }));
    } else if (type === 0xB0 && fromInControl) {
      // Knöpfe im InControl-Modus (z. B. Transport) als Bedienelemente
      if (b > 0) this.dispatchEvent(new CustomEvent('button', { detail: { cc: a } }));
      this.#pedal('ic' + a, b);
    }
  }

  // Pedal-Ereignis nur bei Wechsel zwischen getreten und losgelassen. key: CC-Nummer, 'ic…' = vom InControl-Port
  #pedal(key, value) {
    this.pedalState ??= {};
    const down = value >= 64;
    if (down === !!this.pedalState[key]) return;
    this.pedalState[key] = down;
    this.dispatchEvent(new CustomEvent('pedal', { detail: { key, down } }));
  }

  #send(bytes) {
    if (!this.inControl) return;
    // Für die Fehlersuche: was an das Keyboard geht (SysEx gekürzt)
    this.sent ??= [];
    this.sent.push(`${(performance.now() / 1000).toFixed(2)} ${bytes.length > 8 ? bytes.slice(0, 8).map(b => b.toString(16)).join(' ') + ' …' : bytes.map(b => b.toString(16)).join(' ')}`);
    if (this.sent.length > 400) this.sent.splice(0, this.sent.length - 400);
    try { this.inControl.send(bytes); } catch (e) { this.log('Sendefehler', e.message); console.warn('MIDI senden fehlgeschlagen', e); }
  }

  // RGB-LED per SysEx (LED-Index laut Programmer's Guide: Pads 38-53, Pads hoch/runter 0/1), Werte 0-127
  rgbLed(id, [r, g, b], behaviour = 1) {
    if (!this.sysex) return;
    this._ledCache ??= {};
    const key = `${r},${g},${b},${behaviour}`;
    if (this._ledCache[id] === key) return;
    this._ledCache[id] = key;
    this.#send([...HDR, 0x03, id, behaviour, r & 127, g & 127, b & 127, 0xF7]);
  }

  // Tasten-LEDs freischalten: ohne diesen Befehl ignoriert das Keyboard die LED-Noten
  // (Befehl 0x05, gefunden im Quelltext von DrivenByMoss/SLMkIIILightGuide)
  setLightGuide(on) {
    if (this.sysex) this.#send([...HDR, 0x05, on ? 1 : 0, 0xF7]);
  }

  // Tasten-LED: index 0-60 = Taste von links. color = Index aus Novations Farbpalette, 0 = aus
  // flash: blinken (Kanal 2); zum Blinken zwischen Farbe und aus wird die feste Farbe (Kanal 16) auf aus gesetzt
  keyLed(pitch, color, flash = false) {
    const i = pitch - this.lowestKey;
    if (i < 0 || i > 60) return;
    if (flash) { this.#send([0x9F, i, 0]); this.#send([0x91, i, color]); }
    else this.#send([0x9F, i, color]);
  }

  clearKeyLeds() { for (let i = 0; i <= 60; i++) { this.#send([0x9F, i, 0]); this.#send([0x91, i, 0]); } }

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

  // Mitteldisplay dauerhaft beschreiben (bleibt stehen, anders als notify): bis zu 4 Zeilen à 9 Zeichen,
  // rgb = Farbe der drei Balken. Gleicher Inhalt wird nicht erneut gesendet.
  centerScreen(lines, rgb = [40, 40, 40]) {
    if (!this.sysex) return;
    const key = JSON.stringify(['c', lines, rgb]);
    this._screenCache ??= {};
    if (this._screenCache[8] === key) return;
    this._screenCache[8] = key;
    const txt = s => [...ascii(s).slice(0, 9)].map(c => c.charCodeAt(0) & 0x7F);
    const props = [];
    lines.forEach((l, i) => props.push(8, 0x01, i, ...txt(l || ''), 0));
    for (let i = 0; i < 3; i++) props.push(8, 0x04, i, ...rgb.map(c => c & 0x7F));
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
// Handlagen in Weiß/Grau aus der Novation-Palette: 3 = weiß, 1 = dunkelgrau
export const HAND_LED = { next: 3, now: 1 };
