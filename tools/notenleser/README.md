# Notenleser

Werkzeuge, um Noten aus PDFs in das Liedformat des Spielers zu bringen. Es werden keine Noten
mitgeliefert: Vorlagen und fertige Lieder bleiben privat und gehören nicht ins Repo.

## Vektor-PDFs (Notensatz als Pfade, z. B. Klavier/Gesang/Gitarre-Ausgaben)

```
pip install pymupdf
python3 tools/notenleser/notenleser.py noten.pdf takte.json
```

- `vektor.py` erkennt Notenzeilen, Köpfe, Hälse, Balken, Fähnchen, Punkte, Pausen, Vorzeichen, Schlüssel,
  Taktangaben, Taktstriche und Bögen. Die Zeichenformen sind an einem verbreiteten Notensatz geeicht;
  passt eine Vorlage nicht, zeigt `python3 tools/notenleser/vektor.py noten.pdf 1` die Rohdaten einer Seite.
- `takte.py` macht daraus Takte mit Tonhöhen (Tonart und Vorzeichen eingerechnet), Einsätzen,
  Haltebögen und Akkordsymbolen. Takte mit `warn` und Töne mit `?` sollte man mit der Vorlage vergleichen.
- `musicxml.py` schreibt Takte als MusicXML (zwei Notenzeilen, Haltebögen je Ton, Takt-/Tonartwechsel,
  Akkordsymbole, Dynamik, Teilmarken).

## Eingescannte Leadsheets (Bild in der PDF)

```
pip install opencv-python-headless numpy
pdfimages -png noten.pdf seite
python3 tools/notenleser/raster.py seite-001.png
```

Gibt je Notenzeile die Taktstriche und gefüllten Notenköpfe mit Tonhöhe aus; Rhythmus und hohle Köpfe
liest man beim Abschreiben aus dem Bild.

## Vom Lesen zum Lied

Ein kleines Lied-Skript legt fest, in welcher Reihenfolge die Takte gespielt werden (Wiederholungen,
Volten, D.S., Coda), welche Zeile rechts gespielt wird (Gesang oder Klavier) und wie die Stufen 1–4
vereinfacht werden. `musicxml.build()` erzeugt je Stufe die MusicXML; das Paket entsteht wie in
`tools/liedpaket.py` beschrieben.
