# Musik Tool – Spieler

Übungs-Spieler für das Novation SL MkIII (61 Tasten) im Browser. Läuft in Chrome über Web MIDI, ohne Installation.

- **Lernen:** wartet, bis du die richtigen Tasten drückst.
- **Spielen:** läuft im eingestellten Tempo weiter und zählt Treffer.
- **Melodie, Bass oder beides:** Die Auswahl „Melodie (rechts) / Beide / Bass (links)“ legt fest, was du übst. Mit „Andere Hand mitspielen“ (an/aus) spielt der Computer die andere Hand über den gewählten Ton, z. B. GarageBand: beim Spielen im Tempo, beim Lernen ab deinem Anschlag bis zum nächsten Schritt im eingestellten Tempo wie beim Anhören (optional „Begleitung folgt meinem Tempo“: passt sich deinem Spieltempo an, nie schneller als eingestellt), leicht gebunden (legato), mit Betonung auf den Zählzeiten und leicht schwankender Lautstärke wie von Hand. Am SL wechselst du mit Track ◀/▶.
- **Zieltempo:** Pro Lied stellst du unter „Ziel … BPM“ das Tempo ein, das du erreichen willst. Die Vorgabe kommt aus dem Lied (Tempozahl oder Tempowort wie Moderato). Der Regler „Tempo“ ist dein Übungstempo in Prozent davon, daneben steht das tatsächliche Tempo. Tempowechsel im Lied werden mitgerechnet.
- **Bögen und Dynamik:** Lieder können Binde- und Haltebögen sowie Dynamik (pp … ff, Crescendo/Diminuendo) enthalten. Das Notenblatt zeigt sie, und die Begleitung spielt entsprechend leiser oder lauter.
- **Tasten-LEDs beim Lernen mit Begleitung:** Nach deinem Anschlag leuchtet der Ton, solange er klingen soll. Die nächsten Tasten leuchten erst, wenn die Begleitung dort angekommen ist.
- **Pedale:** In den Einstellungen wählbar, was das Pedal in der Buchse „Sustain“ und in der Buchse „Footswitch“ tut: Takt zurück, zum Anfang, Start/Stopp, Haltepedal (der Spieler ignoriert es) oder nichts. Die Footswitch-Buchse wird einmal angelernt.
- Tasten am Keyboard: Zurück = Takt zurück, Vor = Takt vor, Stop = anhalten bzw. zum Anfang, Play = Spielen/Anhören starten, Loop = Modus wechseln. Pfeil links: Takt zurück.
- **Zum Anfang:** Knopf, Pos1 oder zweimal Stop am Keyboard (Stop, wenn es schon steht).
- **Sprungmarken:** Knopf „Marke“ oder Taste M setzt bzw. entfernt eine Marke am aktuellen Takt. Über die Auswahl daneben springst du hin, ein Pedal kann „Zur Marke davor“: einmal treten = zurück zur letzten Marke, zweimal schnell = zur Marke davor. Marken werden mit dem Lied in „Meine Lieder“ gespeichert.
- **Pads am SL:** Die 16 Pads sind Speicherplätze für Sprungmarken (keine Töne). Länger als 3 Sekunden halten speichert den aktuellen Takt auf dem Pad, kurz drücken springt hin. Belegte Pads leuchten, das Pad des aktuellen Abschnitts hell. Mit den Pfeiltasten links neben den Pads wechselst du zwischen 8 Bänken (128 Plätze). Die Pads werden mit dem Lied gespeichert.
- **Versionen:** Lädst du ein Lied mit gleichem Titel, aber anderem Inhalt, wird es eine neue Version. Unter „Details und Versionen“ wählst du die aktive oder löschst alte. Marken, Buch und Erfolge gehören zum Lied und bleiben.
- **Liederbuch sichern:** „Liederbuch herunterladen“ speichert alle Lieder mit Versionen, Marken, Bücher mit Covern und Erfolge in einer ZIP-Datei (`liederbuch-Datum.zip`: `liederbuch.json` mit Büchern, Marken, Erfolgen und je Liedversion ein Liedpaket `.mxl`). Ältere `.json.gz`-Dateien lassen sich weiter einlesen. „Liederbuch einlesen“ führt so eine Datei mit dem Vorhandenen zusammen, z. B. auf einem anderen Rechner.
- **Buchpaket:** Ein ganzes Notenbuch als eine Datei `.mxlbook` (ZIP mit Cover, Buchangaben, alle Lieder mit ihren Stufen, siehe unten). „Lied öffnen“ oder „Liederbuch einlesen“ erkennt es, legt das Buch an und speichert alle Lieder darin, in der Reihenfolge des Buchs mit Seitenzahl. „Buch bearbeiten“ › „Buch herunterladen“ packt ein Buch wieder als Buchpaket.
- **Bücher:** In „Meine Lieder“ wählst du neben jedem Lied ein Buch aus oder legst dort gleich ein neues an. Jedes Buch hat Name, Infos (z. B. Autor, Verlag, Notizen) und optional ein Cover-Bild. Die Liste ist nach Büchern gruppiert, „Details“ zeigt pro Lied Takte, Länge, Noten, Stufen, wie oft gespielt, beste Trefferquote, Übungszeit und Marken.
- **iPad/iPhone:** „iPad koppeln“ zeigt einen QR-Code. Mit der Kamera scannen, dann erscheint dasselbe Notenblatt auf dem iPad oder iPhone und läuft live mit (Stufe, Tonart, Position). Tippen auf eine Note dort springt am Laptop hin. Die Verbindung vermittelt der kostenlose PeerJS-Dienst, die Noten laufen direkt zwischen den Geräten (WebRTC).
- **Fingersätze:** werden für das ganze Lied optimiert (Daumen-Untersatz, Übersetzen, Spreizungen, schwarze Tasten). Bei großen Sprüngen setzt die Hand um (Lagenwechsel), statt sich zu verbiegen; das kostet umso mehr, je weniger Zeit dafür bleibt. Fingersätze aus der Lied-Datei haben Vorrang. Tests: `node --test tests/*.test.mjs`.
- **Handlagen vorab:** Bevor die Hand umsetzen muss, leuchten die fünf Tasten der nächsten Lage weiß (Tasten-LEDs und gestrichelt über der Bildschirm-Klaviatur, Fingerzahlen dazu). Beim Spielen etwa 1 Sekunde vorher (einstellbar, mindestens ein Schlag), beim Lernen ab dem letzten Ton der alten Lage. Die aktuelle Lage leuchtet schwach weiß (abschaltbar). Das SL-Display zeigt „Neue Lage / Daumen …“. Die Handspanne (Standard Oktave) stellst du in den Einstellungen ein.
- Fehlt ein Ton, der zusammen mit anderen angeschlagen werden soll (Akkord), blinkt seine Tasten-LED.
- Die nächsten Noten leuchten auf der Bildschirm-Klaviatur, auf den Tasten-LEDs (wenn das Keyboard im InControl-Modus ist) und das Display zeigt Titel und Takt.
- **Notenblatt, Kombiniert oder Notenbahn** (umschaltbar): Im Notenblatt läuft ein Cursor mit, die Noten zum Anschlagen sind blau (rechts) bzw. grün (links). „Kombiniert“ zeigt beide Hände in einem Notensystem: die linke Hand wahlweise kompakt eine Oktave höher (Hinweis 8vb) oder in echter Tonhöhe. „Hände farbig“ färbt alle Noten zart in der Farbe ihrer Hand.
- **Stufen-Slider:** Lieder bringen bis zu 5 vorab berechnete Stufen mit (1 Melodie, 2 Melodie + Bass, 3 Melodie + Akkorde, 4 Leichte Begleitung, 5 Original). Beim Wechsel (auch mit ↑/↓) bleibt man im selben Takt.
- **Tonart:** Neben dem Original bietet der Spieler jede Tonart an, die auf die 61 Tasten passt, die leichteren (weniger schwarze Tasten) zuerst, und transponiert selbst.
- **Lage:** beide Hände oder eine Hand eine Oktave höher oder tiefer, Hände näher zusammen oder weiter auseinander. Angeboten wird nur, was auf die Tasten passt.
- **Anhören:** spielt das Lied im eingestellten Tempo vor. Beim **Spielen** erklingt die Hand, die du gerade nicht spielst, als Begleitung.
- **Ton:** im Browser oder als MIDI an einen anderen Ausgang. Am Mac geht das über den IAC-Treiber: Audio-MIDI-Setup öffnen, Fenster › MIDI-Studio einblenden, IAC-Treiber doppelklicken, „Gerät ist online“ ankreuzen. GarageBand empfängt den IAC-Bus dann automatisch und spielt die Noten mit dem gewählten Instrument.
- **Klick auf eine Note** im Notenblatt: ab dort geht es weiter.
- **Meine Lieder:** Jedes geöffnete Lied bleibt im Browser gespeichert (IndexedDB) und lässt sich dort wieder öffnen oder löschen. Ein Lied mit gleichem Titel wird eine neue Version (siehe Versionen).
- Lieder als Liedpaket `.mxl` (siehe unten), als älteres `.json` (siehe `songs/`) oder als MusicXML (`.musicxml`/`.xml`, auch fremde `.mxl`). In „Meine Lieder“ lädt „Herunterladen“ ein Lied als `.mxl`.

## Liedpaket (.mxl, Version 3)

Ein Liedpaket ist ein MusicXML-Container (ZIP, wie `.mxl`), den auch MuseScore & Co. öffnen: sie zeigen die Originalstufe.

```
mimetype                       application/vnd.recordare.musicxml (unkomprimiert, zuerst)
META-INF/container.xml         rootfiles: Original zuerst, dann Stufen 1–4
stufen/stufe-5-original.musicxml
stufen/stufe-1-melodie.musicxml …
musiktool.json                 Titel, Übersetzung, Tempo, Marken, Stufen-Namen und -Dateien
Thumbnails/thumbnail.png       Vorschau der ersten Seite
cover.jpg, bilder/…            optional: Cover, Fotos der Vorlage
```

`python3 tools/liedpaket.py --mxl lied.json lied.mxl [vorschau.png] [bilder…]` wandelt ein JSON-Lied in ein Paket.

## Buchpaket (.mxlbook, Version 1)

Ein Notenbuch zum Weitergeben: Buchangaben, Cover und je Lied ein Liedpaket. Die Datei ist ein ZIP mit der Endung `.mxlbook`; `.zip` wird ebenso gelesen.

```
buch.json      {"format": "musiktool-buch", "version": 1, "title": "…",
                "short", "subtitle", "author", "publisher", "number", "year", "ismn", "language", "info" (alle optional),
                "cover": "cover.jpg",
                "songs": [{"file": "lieder/01-….mxl", "title": "…", "page": 4}, …]}
cover.jpg      Titelbild (jpg, png oder webp)
lieder/*.mxl   Liedpakete (siehe oben), Reihenfolge wie in "songs"
```

Steht ein Lied mit gleichem Titel schon in einem anderen Buch, wird es beim Einlesen ein eigenes Lied mit dem Kurznamen des Buchs im Titel, z. B. „Leise rieselt der Schnee (Weihnachtslieder 1)“; `short` ist dieser Kurzname (sonst der Buchtitel).

Im `musiktool.json` eines Lieds sind zusätzlich erlaubt: `info` (Text zum Stück), `lyrics` (weitere Strophen), `page`, `book`, `origin`, `lyricist`. Die erste Strophe steht als `<lyric>` direkt in der MusicXML.

## Liedformat (JSON, Version 2)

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
Der Spieler liest daraus auch Tempo (`<sound tempo>` oder Tempowörter wie Moderato, Tempowechsel inklusive), Dynamik (`<dynamics>`, `<wedge>`) sowie Bögen (`<slur>`, `<tie>`). Beim Scan sollen Bögen und Dynamik aus den Noten übernommen werden; fehlen sie im Buch, schlägt die KI eine passende Dynamik vor.
`tools/liedpaket.py` baut daraus das Beispiellied.

### Handlage in den Stufen

Wie in Klavier- und Keyboardschulen bleibt die linke Hand in den leichten Stufen in einer zusammenhängenden Grundposition, statt zwischen tiefem Bass und Akkord zu springen:

- **Stufe 2:** ein Basston in der Fünftonlage G2–G3, möglichst nah am vorigen: Grundton, sonst die Quinte.
- **Stufe 3:** Dreiklänge in der nächstliegenden Umkehrung (kaum Bewegung zwischen I, IV und V).
- **Stufe 4:** Bass und Akkord zusammen innerhalb einer Oktave (eine Handlage); Akkord in nächstliegender Umkehrung, als Bass der Grundton oder, wenn die Hand sonst springen müsste, Quinte oder Terz.
- **Stufe 5:** wie die Vorlage, auch mit gespreizter Begleitung.

`tools/liedpaket.py` hat dafür `lh_bass` und `lh_chord` (Test: `python3 -m doctest tools/liedpaket.py`).

Noten einscannen und vereinfachen passiert im Claude-Artefakt; der Austausch läuft später über Google Drive.
Fotos und Noten aus Büchern gehören nicht in dieses Repository.

## Lokal starten

```
python3 -m http.server 8000
```
und in Chrome `http://localhost:8000` öffnen.

## SL MK3 Testseite

`sl-mk3.html` (im Menü „SL MK3 Testseite“) zeigt das SL MkIII 61 mit allen Bedienelementen, zeigt eingehende MIDI-Daten live an und kann alles ansteuern: LED-Farben (Palette per Note/CC oder RGB per SysEx), Tasten-LEDs, Displays, Hinweistexte, rohe Nachrichten, dazu ein MIDI-Protokoll und ein LED-Nummern-Scanner. Nur zum Ausprobieren, unabhängig vom Spieler.

## Audio-Testseite

`audio.html` (im Menü „Audio-Testseite“) probiert die Erkennung über Mikrofon oder Audio-Interface aus, als Vorstufe für Gitarre, Cajón und Xylophon im Spieler: Eingang und Kanal wählen (Echo-Unterdrückung, Rauschfilter und Pegelautomatik aus), Stimmgerät (McLeod-Tonhöhe), Griff prüfen (die Seite kennt den erwarteten Gitarrengriff und prüft nach jedem Anschlag Saite für Saite, dazu freie Akkorderkennung über Tonklassen), Schläge erkennen und nach Anlernen als Bass, Slap oder Tip einordnen, Rhythmus zum Metronom (zu früh / zu spät) und Latenz messen. Einstellungen, Angelerntes und Latenz bleiben im Browser (`musiktool:v1:audio`). Die Auswertung steckt in `js/dsp.js` (ohne Abhängigkeiten, Tests in `tests/dsp.test.mjs`), Griffe in `js/guitar.js`, der Eingang in `js/audioin.js`.

## FM-1-Synth

Unter `fm1/` läuft die Klang-Engine des M-VAVE FM-1 plus ein Supersaw-/8-Bit-Synth, voll gemappt auf das SL MkIII. Details in [fm1/README.md](fm1/README.md).
