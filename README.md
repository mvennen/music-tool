# Musik Tool – Spieler

Übungs-Spieler für das Novation SL MkIII (61 Tasten) im Browser. Läuft in Chrome über Web MIDI, ohne Installation.

- **Lernen:** wartet, bis du die richtigen Tasten drückst.
- **Spielen:** läuft im eingestellten Tempo weiter und zählt Treffer.
- **Fußschalter** (Buchse „Sustain“), Pfeil links oder Rewind am Keyboard: einen Takt zurück.
- Die nächsten Noten leuchten auf der Bildschirm-Klaviatur, auf den Tasten-LEDs (wenn das Keyboard im InControl-Modus ist) und das Display zeigt Titel und Takt.
- **Notenblatt oder Notenbahn** (umschaltbar): Im Notenblatt läuft ein Cursor mit, die Noten zum Anschlagen sind blau (rechts) bzw. grün (links).
- **Stufen-Slider:** Lieder bringen bis zu 5 vorab berechnete Stufen mit (1 Melodie, 2 Melodie + Bass, 3 Melodie + Akkorde, 4 Leichte Begleitung, 5 Original). Beim Wechsel (auch mit ↑/↓) bleibt man im selben Takt.
- **Tonart:** Neben dem Original bietet der Spieler Tonarten mit weniger schwarzen Tasten an und transponiert selbst.
- Lieder als `.json` (eigenes Format, siehe unten und `songs/`) oder unkomprimiertes MusicXML (`.musicxml`/`.xml`).

## Liedformat (Version 2)

```json
{
  "format": "musiktool-lied", "version": 2,
  "title": "Deutscher Titel", "titleOriginal": "Originaltitel", "composer": "…", "source": "…", "bpm": 90,
  "levels": [
    { "level": 1, "name": "Melodie", "description": "…", "musicxml": "<?xml …?><score-partwise>…</score-partwise>" },
    …
    { "level": 5, "name": "Original", "description": "So wie im Buch.", "musicxml": "…" }
  ]
}
```

Jede Stufe ist eine vollständige MusicXML-Partitur (ein Klavier-Part mit zwei Systemen, Akkordsymbole als `<harmony>`).
Alle Stufen müssen dieselbe Taktanzahl haben, sonst zeigt der Spieler eine Warnung.
`tools/liedpaket.py` baut daraus das Beispiellied.

Noten einscannen und vereinfachen passiert im Claude-Artefakt; der Austausch läuft später über Google Drive.
Fotos und Noten aus Büchern gehören nicht in dieses Repository.

## Lokal starten

```
python3 -m http.server 8000
```
und in Chrome `http://localhost:8000` öffnen.
