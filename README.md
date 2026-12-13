# Musik Tool – Spieler

Übungs-Spieler für das Novation SL MkIII (61 Tasten) im Browser. Läuft in Chrome über Web MIDI, ohne Installation.

- **Lernen:** wartet, bis du die richtigen Tasten drückst.
- **Spielen:** läuft im eingestellten Tempo weiter und zählt Treffer.
- **Fußschalter** (Buchse „Sustain“), Pfeil links oder Rewind am Keyboard: einen Takt zurück.
- Die nächsten Noten leuchten auf der Bildschirm-Klaviatur, auf den Tasten-LEDs (wenn das Keyboard im InControl-Modus ist) und das Display zeigt Titel und Takt.
- Lieder als `.json` (eigenes Format, siehe `songs/`) oder unkomprimiertes MusicXML (`.musicxml`/`.xml`).

Noten einscannen und vereinfachen passiert im Claude-Artefakt; der Austausch läuft später über Google Drive.
Fotos und Noten aus Büchern gehören nicht in dieses Repository.

## Lokal starten

```
python3 -m http.server 8000
```
und in Chrome `http://localhost:8000` öffnen.

## FM-1-Synth

Unter `fm1/` läuft die Klang-Engine des M-VAVE FM-1 plus ein Supersaw-/8-Bit-Synth, voll gemappt auf das SL MkIII. Details in [fm1/README.md](fm1/README.md).
