# FM-1 + SAW·CHIP am Novation SL MkIII

Die Seite `fm1/` lässt die **originale Klang-Engine des M-VAVE FM-1** im Browser laufen
(offizielle Open-Source-Firmware *FM1 Open V14*, nach WebAssembly kompiliert) und ergänzt
**SAW·CHIP**, einen eigenen Synth mit 7-fach-Supersaw, NES-artigem 8-Bit-Puls, Bitcrusher,
Arpeggiator und Akkord-Pads. Alles wird vom SL MkIII im InControl-Modus gesteuert.
Es braucht nur Chrome, sonst keine Software.

## Benutzen
1. `fm1/index.html` in Chrome öffnen (GitHub Pages oder `python3 -m http.server` im Repo-Ordner).
2. Die Seite startet von selbst und verbindet das SL MkIII (beim ersten Mal fragt Chrome nach MIDI-Zugriff). Chrome gibt den Ton erst nach einer ersten Eingabe frei: einmal eine Taste am Laptop drücken. Am SL MkIII die Taste **InControl** einschalten. Danach geht alles am Keyboard; das mittlere Display zeigt Spur, Seite und Projekt.
3. Einen Schnellstart wählen: *8-Bit-Demo*, *Supersaw spielen* oder *8-Bit-Arp + FM-1-Groove*.

Die Seite zeigt ein virtuelles SL MkIII, das live spiegelt, was auf Displays und LEDs steht.
Man kann es auch mit der Maus bedienen. Die Projekte des FM-1 (16 Speicherplätze, Samples,
DX7-Bibliothek) werden im Browser gespeichert (IndexedDB).

## Belegung
| SL MkIII | FM-1-Modus (Scene ▲) | SAW·CHIP-Modus (Scene ▼) |
|---|---|---|
| Knobs 1–4 | K1–K4 des FM-1 (Funktion steht im Display) | Detune/Duty, Mix/Crush, Cutoff, Reso |
| Knobs 5–8 | Zusatz-Parameter der aktuellen FM-1-Seite (z. B. ALGORITHM, FEEDBACK, VOICE MODE, LFO WAVE), sonst SELECT, ALGORITHM, PRESETS, MASTER; Shift + Knob 8 = Master | Attack, Release, Filter-Env, Arp-Rate |
| Fader 1–8 | Lautstärke Spur 1–8 | Volume, Sub, Decay, Sustain, Glide, Vibrato, Delay, Reverb |
| Buttons unter Fadern | Mute (Shift: Solo) Spur 1–8 | – |
| Soft-Reihe 1 | HOME FX SEL ENV LFO EDIT GLO SAVE | 8 Presets |
| Soft-Reihe 2 | ARP SEQ OCT− OCT+ MONO POLY PITCH GLOBAL | Welle, Mono, Arp, Arp-Oktaven, Arp-Modus, Tonart −/+, Dur/Moll |
| Pads | Bank A: 16 Schritte/Noten · Bank B: OP1–6, Tap, Panic, Spur 1–8 | Akkorde der Tonart (oben Dreiklänge, unten Vierklänge mit Bass) |
| Track ◀ ▶ | Spur wählen | Tonart |
| Screen ▲▼ | weitere Zusatz-Parameter blättern (sonst ALGORITHM) | – |
| ◀◀ ▶▶ | Projekt zurück/vor; mit Shift: 16 Demo-Songs laden | dito |
| Play / Stop / Record / Loop | Sequencer, REC, Tap-Tempo | |
| Options | Layer: Tastatur spielt beide Engines | |
| Clear | Panic | |
| Duplicate | Song-Speicher: Pad = Song laden, Shift + Pad = Song speichern (16 Plätze, FM-1-Projekt + SAW·CHIP-Sound + Tonart) | |

Die Tastatur spielt die ausgewählte FM-1-Spur (Kanal wird automatisch umgesetzt) oder SAW·CHIP.
Arpeggiator und Delay von SAW·CHIP laufen im Tempo des FM-1.

## Bauen
`fm1/fm1.wasm` ist fertig gebaut eingecheckt. Neu bauen (Linux/macOS, WASI SDK 27):
```
WASI_SDK=/pfad/zu/wasi-sdk-27.0 ./fm1/build.sh
```

## Lizenz
Die FM-1-Teile (`vendor/fm1_open/`, `fm1-worklet.js`, `src/sl_bridge.c`, `fm1.wasm`) stehen unter
GPLv3 mit der FM1-SDK-Linking-Ausnahme von M-VAVE (`vendor/fm1_open/LICENSE.md`, `COPYING-GPL-3.txt`);
Drittkomponenten (MSFA/Dexed, Open303, DaisySP, emu2149 …) siehe `vendor/fm1_open/THIRD_PARTY.md`.
Quelle: https://github.com/m-vave/fm1_open, Commit 4c7496daac04a95ff10d1afdcc8f9ead2dbabc41.
Der proprietäre Binär-SDK-Teil von M-VAVE ist nicht enthalten und wird für die Browser-Version nicht gebraucht.
