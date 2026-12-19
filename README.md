# Musik Tool – Spieler

Übungs-Spieler für das Novation SL MkIII (61 Tasten) im Browser. Läuft in Chrome über Web MIDI, ohne Installation.

- **Lernen:** wartet, bis du die richtigen Tasten drückst.
- **Spielen:** läuft im eingestellten Tempo weiter und zählt Treffer.
- **Melodie, Bass oder beides:** Die Auswahl „Melodie (rechts) / Beide / Bass (links)“ legt fest, was du übst. Mit „Andere Hand mitspielen“ (an/aus) spielt der Computer die andere Hand über den gewählten Ton, z. B. GarageBand: beim Spielen im Tempo, beim Lernen ab deinem Anschlag bis zum nächsten Schritt im eingestellten Tempo wie beim Anhören (optional „Begleitung folgt meinem Tempo“: passt sich deinem Spieltempo an, nie schneller als eingestellt), leicht gebunden (legato), mit Betonung auf den Zählzeiten und leicht schwankender Lautstärke wie von Hand. Am SL wechselst du mit Track ◀/▶.
- **Zieltempo:** Pro Lied stellst du unter „Ziel … BPM“ das Tempo ein, das du erreichen willst. Die Vorgabe kommt aus dem Lied (Tempozahl oder Tempowort wie Moderato). Der Regler „Tempo“ ist dein Übungstempo in Prozent davon, daneben steht das tatsächliche Tempo. Tempowechsel im Lied werden mitgerechnet.
- **Bögen und Dynamik:** Lieder können Binde- und Haltebögen sowie Dynamik (pp … ff, Crescendo/Diminuendo) enthalten. Das Notenblatt zeigt sie, und die Begleitung spielt entsprechend leiser oder lauter.
- **Tasten-LEDs beim Lernen mit Begleitung:** Nach deinem Anschlag leuchtet der Ton, solange er klingen soll. Die nächsten Tasten leuchten erst, wenn die Begleitung dort angekommen ist.
- **Pedale:** In den Einstellungen wählbar, was das Pedal in der Buchse „Sustain“ und in der Buchse „Footswitch“ tut: Takt zurück, zur Marke, zum Anfang, zum Schleifenanfang, Start/Stopp, Haltepedal (der Spieler ignoriert es) oder nichts. Die Footswitch-Buchse wird einmal angelernt.
- Tasten am Keyboard: Zurück = Takt zurück, Vor = Takt vor, Stop = anhalten bzw. zum Anfang, Play = Spielen/Anhören starten, Loop = Modus wechseln. Pfeil links: Takt zurück.
- **Zum Anfang:** Knopf, Pos1 oder zweimal Stop am Keyboard (Stop, wenn es schon steht).
- **Sprungmarken:** Knopf „Marke“ oder Taste M setzt bzw. entfernt eine Marke am aktuellen Takt. Über die Auswahl daneben springst du hin, ein Pedal kann „Zur Marke davor“: einmal treten = zurück zur letzten Marke, zweimal schnell = zur Marke davor. Marken werden mit dem Lied in „Meine Lieder“ gespeichert.
- **Schleife (A–B):** Der Knopf „Schleife“ in der Übungsleiste oder die Taste L wiederholt einen Taktbereich: 1. Mal = Anfang beim aktuellen Takt, 2. Mal = Ende beim aktuellen Takt, 3. Mal = aus. Der Knopf zeigt den Bereich („Schleife T. 5–8“), das Notenblatt hinterlegt die Takte. Beim Lernen geht es nach dem letzten Ton des Bereichs an seinem Anfang weiter, beim Spielen und Anhören läuft es ohne Pause durch. Ein Pedal kann „Zum Schleifenanfang“ (ohne Schleife: zum Anfang).
- **Problemstellen:** Beim Lernen und Spielen zählt der Spieler je Takt mit: richtig, daneben, verpasst. Aus den letzten Durchgängen einer Stufe (neuere zählen mehr) sucht er die Abschnitte von 1–2 Takten mit den meisten Fehlern (`js/practice.js`, Tests in `tests/practice.test.mjs`). Sie stehen in der Seitenleiste „Lied anpassen“ und unter „Erfolge“; „üben“ setzt die Stelle im Lernmodus als Schleife.
- **Erfolge:** oben die Übungszeit heute und in dieser Woche (gezählt wird die Zeit zwischen Anschlägen, Pausen höchstens 30 Sekunden) und unter „Heute üben“ bis zu drei Vorschläge: die schlechteste Problemstelle, ein Lied, bei dem die nächste Stufe dran ist (letzter ganzer Durchgang mindestens 90 %), und ein Lied, das seit Tagen liegt. Je Lied Durchgänge, beste Trefferquote, eine kleine Verlaufsgrafik (Trefferquote je Übungstag der zuletzt geübten Stufe, gestrichelt 90 %) und die Problemstellen.
- **Durchgänge speichern:** Gespeichert wird am Liedende und auch, wenn du mittendrin aufhörst (zum Anfang, Modus, Hände, Stufe oder Lied wechseln, Schleife setzen oder lösen, Seite verlassen), sofern mindestens 8 Anschläge gezählt wurden. Solche Durchgänge zählen als Teil: für Verlauf und Problemstellen, aber nicht für „beste Trefferquote“ und „geschafft“. Je Lied bleiben höchstens 200 Einträge, die Zählung je Takt in den letzten 30; ältere Durchgänge werden je Tag zusammengefasst (Anzahl, Zeit und bestes Ergebnis bleiben). `progress.rename(alt, neu)` in `js/storage.js` nimmt die Erfolge beim Umbenennen eines Lieds mit.
- **Pads am SL:** Die 16 Pads sind Speicherplätze für Sprungmarken (keine Töne). Länger als 3 Sekunden halten speichert den aktuellen Takt auf dem Pad, kurz drücken springt hin. Belegte Pads leuchten, das Pad des aktuellen Abschnitts hell. Mit den Pfeiltasten links neben den Pads wechselst du zwischen 8 Bänken (128 Plätze). Die Pads werden mit dem Lied gespeichert.
- **Versionen:** Lädst du ein Lied mit gleichem Titel, aber anderem Inhalt, wird es eine neue Version. Unter „Details und Versionen“ wählst du die aktive oder löschst alte. Marken, Buch und Erfolge gehören zum Lied und bleiben.
- **Liederbuch sichern:** „Liederbuch herunterladen“ speichert alle Lieder mit Versionen, Marken, Bücher mit Covern und Erfolge in einer ZIP-Datei (`liederbuch-Datum.zip`: `liederbuch.json` mit Büchern, Marken, Erfolgen und je Liedversion ein Liedpaket `.mxl`). Ältere `.json.gz`-Dateien lassen sich weiter einlesen. „Liederbuch einlesen“ führt so eine Datei mit dem Vorhandenen zusammen, z. B. auf einem anderen Rechner.
- **Sicherung in Google Drive:** In den Einstellungen unter „Google Drive“ verbindest du die App mit deinem Google-Konto. „Jetzt sichern“ (oder „In Drive sichern“ in der Bibliothek) legt das ganze Liederbuch als `musik-tool-sicherung.zip` im Drive-Ordner „Musik Tool“ ab, dazu eine Tageskopie (`musik-tool-sicherung-JJJJ-MM-TT.zip`, die letzten 5 Tage bleiben). „Automatisch sichern“ tut das nach Änderungen von selbst, höchstens alle 10 Minuten und nur, solange du verbunden bist. „Wiederherstellen …“ zeigt die Sicherungen mit Datum und führt die gewählte mit dem Vorhandenen zusammen; so bekommt das iPad dieselben Lieder. Im Unterordner „Musik Tool/Eingang“ abgelegte Noten (`.mxl`, `.mxlbook`, `.musicxml`, `.zip`) liest du per Klick ein. Einmalige Einrichtung: siehe „Google Drive einrichten“.
- **Buchpaket:** Ein ganzes Notenbuch als eine Datei `.mxlbook` (ZIP mit Cover, Buchangaben, alle Lieder mit ihren Stufen, siehe unten). „Lied öffnen“ oder „Liederbuch einlesen“ erkennt es, legt das Buch an und speichert alle Lieder darin, in der Reihenfolge des Buchs mit Seitenzahl. „Buch bearbeiten“ › „Buch herunterladen“ packt ein Buch wieder als Buchpaket.
- **Bibliothek** (Knopf „Lieder“): links die Bücher mit Cover, Liedzahl, vorhandenen Instrumenten und Komplexität, Fortschritt (Anteil Lieder mit mindestens 90 %), dazu „Alle Lieder“, „Zuletzt geübt“, „Favoriten“, „Ohne Buch“. Bücher sortierst du nach Name, Komplexität, zuletzt geübt oder Fortschritt. In der Mitte die Lieder des Buchs mit Seitenzahl und je Instrument einer Punktreihe 1–10 (vorhandene Stufen, Ring = Original), sortierbar nach Buchreihenfolge, Titel, Komplexität, zuletzt geübt oder bester Quote. Rechts die Infos: Stufen zum Auswählen und Öffnen, Länge, Noten, Erfolge, Quelle, Liedtext, Buch, Favorit, Herunterladen, Löschen, Versionen. Die Suche (Taste `/`) durchsucht alle Bücher: Titel, Originaltitel, Komponist, Liedtext, Buch. Filter nach Instrument und höchster Komplexität. Auf schmalen Bildschirmen zeigt sie eine Spalte nach der anderen.
- **Bücher:** Jedes Buch hat Name, Infos (z. B. Autor, Verlag, Notizen), Stichwörter und optional ein Cover-Bild; ohne Cover zeigt die Bibliothek ein farbiges Titelfeld.
- **Angaben zum Lied:** In der Bibliothek rechts öffnet „Angaben bearbeiten“ einen Dialog für Titel, Originaltitel (z. B. japanisch), Übersetzung des Originaltitels, Komponist, Texter, Stichwörter, Notizen, Buch und Seite. Die Angaben gelten für alle Versionen des Lieds, auch für später eingelesene, und stehen beim Herunterladen in der Datei (`musiktool.json` bzw. `lied.json`). Die Übersetzung erscheint unter dem Titel („Original („Übersetzung“) · Komponist“) und wird mit durchsucht. Übersetzen kann die Seite nicht selbst (kein Server, keine KI): „Übersetzen ↗“ öffnet den Google Übersetzer mit dem Originaltitel, das Ergebnis trägst du ein. Ein neuer Titel benennt das Lied um: Versionen, Marken, Pads, Favorit, Buch, Erfolge, Stufe/Tonart/Zieltempo und „zuletzt geöffnet“ ziehen mit. Gibt es den Titel schon, kommt eine Meldung. Der alte Titel bleibt als Verweis gespeichert: Liest du das Lied später unter dem alten Titel wieder ein (z. B. mit einem überarbeiteten Buch), landet es als neue Version beim umbenannten Lied.
- **Speicher und Sicherung:** Die Lieder liegen nur im Browser. Die Seite bittet den Browser um dauerhaften Speicher (beim ersten gespeicherten Lied und beim Start, wenn schon Lieder da sind); Chrome entscheidet das selbst und fragt nicht nach. In den Einstellungen steht „Speicher: dauerhaft“ oder „kann vom Browser gelöscht werden“, dazu die Belegung und das Datum der letzten Sicherung. „Liederbuch herunterladen“ gilt als Sicherung. Nach 14 Tagen ohne Sicherung erscheint über dem Notenblatt ein kleiner Hinweis mit „Jetzt sichern“, „Später“ (eine Woche Ruhe) und „Nicht mehr erinnern“ (in den Einstellungen wieder einschaltbar).
- **Ohne Internet:** Nach dem ersten Besuch läuft der Spieler auch offline, ebenso jede Übungsseite, die schon einmal offen war (siehe „Offline“ unten). Nur die Kopplung mit dem iPad und die Schriftart brauchen Netz.
- **Handy und iPad:** Unter 1100 px Breite steht die Kopfzeile in einer Zeile (unter 900 px nur Symbole; „Keyboard verbinden“, Hilfe und „Üben“ stehen im Menü, der MIDI-Status ist ein Punkt). In der Übungsleiste klappt „⋯“ Tempo, Marken und „Sprünge üben“ auf. Auf dem Handy ist die Leiste zwei Zeilen hoch und die Klaviatur niedriger, das Notenblatt bekommt den Rest. Ab 1100 px bleibt alles wie am Laptop.
- **Leeres System ausblenden:** Hat eine Hand in einer Stufe gar keine Noten (z. B. Stufe „Melodie“: unten nur Pausen), zeigt das Notenblatt nur das System der anderen Hand (`js/onestaff.js`). Auf schmalen Bildschirmen (unter 900 px) ist das die Vorgabe, am Laptop lässt es sich unter „Lied anpassen“ einschalten.
- **Instrumente und Komplexität:** Jedes Arrangement gehört zu einem Instrument (Klavier, Gitarre, Cajón) und hat eine Komplexität 1–10 (1 Melodie in Fünftonlage … 5 leichte Begleitung … 8 voller Klaviersatz). Hat ein Lied Arrangements für mehrere Instrumente, wählst du das Instrument über dem Stufen-Slider. Ältere Lieder mit Stufen 1–5 werden beim Laden umgerechnet: die App schätzt die Komplexität jeder Stufe aus den Noten (Töne pro Anschlag, beide Hände, Dichte, kurze Noten, Sprünge, Umfang; `js/complexity.js`), Fortschritt und gewählte Stufe bleiben erhalten.
- **iPad/iPhone:** „iPad koppeln“ zeigt einen QR-Code. Mit der Kamera scannen, dann erscheint dasselbe Notenblatt auf dem iPad oder iPhone und läuft live mit (Stufe, Tonart, Position). Tippen auf eine Note dort springt am Laptop hin. Die Verbindung vermittelt der kostenlose PeerJS-Dienst, die Noten laufen direkt zwischen den Geräten (WebRTC).
- **Fingersätze:** werden für das ganze Lied optimiert (Daumen-Untersatz, Übersetzen, Spreizungen, schwarze Tasten). Bei großen Sprüngen setzt die Hand um (Lagenwechsel), statt sich zu verbiegen; das kostet umso mehr, je weniger Zeit dafür bleibt. Fingersätze aus der Lied-Datei haben Vorrang. Tests: `node --test tests/*.test.mjs`.
- **Handlagen vorab:** Bevor die Hand umsetzen muss, leuchten die fünf Tasten der nächsten Lage weiß (Tasten-LEDs und gestrichelt über der Bildschirm-Klaviatur, Fingerzahlen dazu). Beim Spielen etwa 1 Sekunde vorher (einstellbar, mindestens ein Schlag), beim Lernen ab dem letzten Ton der alten Lage. Die aktuelle Lage leuchtet schwach weiß (abschaltbar). Das SL-Display zeigt „Neue Lage / Daumen …“. Die Handspanne (Standard Oktave) stellst du in den Einstellungen ein.
- **Sprünge üben:** Der Knopf „Sprünge üben“ in der Übungsleiste spielt nur die Lagenwechsel: den letzten Ton vor und den ersten Ton nach jedem Sprung der Hand (Daumen wandert mindestens eine Quarte), im Lernmodus und in Schleife, ohne Begleitung. In allen Modi zählt der Spieler, wie viele Sprünge sauber waren (ohne Fehlton davor bzw. nicht verpasst), und zeigt es neben den Treffern; die Zahl wird mit dem Übungsfortschritt gespeichert.
- Fehlt ein Ton, der zusammen mit anderen angeschlagen werden soll (Akkord), blinkt seine Tasten-LED.
- Die nächsten Noten leuchten auf der Bildschirm-Klaviatur, auf den Tasten-LEDs (wenn das Keyboard im InControl-Modus ist) und das Display zeigt Titel und Takt.
- **Notenblatt, Kombiniert oder Notenbahn** (umschaltbar): Im Notenblatt läuft ein Cursor mit, die Noten zum Anschlagen sind blau (rechts) bzw. grün (links). „Kombiniert“ zeigt beide Hände in einem Notensystem: die linke Hand wahlweise kompakt eine Oktave höher (Hinweis 8vb) oder in echter Tonhöhe. „Hände farbig“ färbt alle Noten zart in der Farbe ihrer Hand.
- **Gitarre:** Ist ein Arrangement für Gitarre, zeigt der Spieler statt der Klaviatur ein Griffbrett (hohe e oben wie in der Tabulatur) mit den Tönen, die jetzt dran sind (Bundnummer im Punkt, leere Saite als Ring), dazu das Griffbild des aktuellen Akkords und klein den nächsten. Saite und Bund kommen aus der Tabulatur der Datei, sonst wählt der Spieler die Lage nahe der Hand. Gitarrennoten stehen wie üblich im Violinschlüssel mit 8 (klingen eine Oktave tiefer, MusicXML `<transpose>`); ein Tab-System darunter wird angezeigt, aber nicht doppelt gezählt. Tonart und Lage bleiben wie notiert. Eine MusicXML mit Tabulatur oder einer Stimme „Gitarre“/„Guitar“ wird beim Einlesen als Gitarre erkannt. Übung zum Ausprobieren: `songs/gitarre-erste-griffe.musicxml` (`python3 tools/gitarre_uebung.py`).
- **Mikrofon:** Der Knopf „Mikrofon“ nimmt Gitarre (oder ein anderes Instrument) über Mikrofon bzw. Audio-Interface als Eingabe. Nach jedem Anschlag prüft der Spieler, ob die erwarteten Töne klingen (einzelner Ton: Tonhöhe, Oktavfehler werden verziehen; Griff: jeder Ton einzeln im Spektrum, bei 5–6 Saiten darf eine fehlen) und geht dann im Lernmodus weiter. Unter dem Griffbrett steht, was gehört wurde. Eingang, Kanal und Strenge stellst du auf der Audio-Testseite ein, sie gelten auch hier.
- **Stufen-Slider:** wechselt zwischen den Arrangements des gewählten Instruments, von leicht bis zum Original (z. B. Melodie, Melodie + Bass, Melodie + Akkorde, Leichte Begleitung, Original). Beim Wechsel (auch mit ↑/↓) bleibt man im selben Takt.
- **Tonart:** Neben dem Original bietet der Spieler jede Tonart an, die auf die 61 Tasten passt, die leichteren (weniger schwarze Tasten) zuerst, und transponiert selbst.
- **Lage:** beide Hände oder eine Hand eine Oktave höher oder tiefer, Hände näher zusammen oder weiter auseinander. Angeboten wird nur, was auf die Tasten passt.
- **Anhören:** spielt das Lied im eingestellten Tempo vor. Beim **Spielen** erklingt die Hand, die du gerade nicht spielst, als Begleitung.
- **Ton:** im Browser oder als MIDI an einen anderen Ausgang. Am Mac geht das über den IAC-Treiber: Audio-MIDI-Setup öffnen, Fenster › MIDI-Studio einblenden, IAC-Treiber doppelklicken, „Gerät ist online“ ankreuzen. GarageBand empfängt den IAC-Bus dann automatisch und spielt die Noten mit dem gewählten Instrument.
- **Klick auf eine Note** im Notenblatt: ab dort geht es weiter.
- **Meine Lieder:** Jedes geöffnete Lied bleibt im Browser gespeichert (IndexedDB) und lässt sich dort wieder öffnen oder löschen. Ein Lied mit gleichem Titel wird eine neue Version (siehe Versionen).
- Lieder als Liedpaket `.mxl` (siehe unten), als älteres `.json` (siehe `songs/`) oder als MusicXML (`.musicxml`/`.xml`, auch fremde `.mxl`). In „Meine Lieder“ lädt „Herunterladen“ ein Lied als `.mxl`.

## Google Drive einrichten

Die App hat keinen Server. Sie meldet sich direkt im Browser bei Google an und darf nur das Nötigste (`drive.file`): Sie sieht ausschließlich Dateien, die sie selbst angelegt hat oder die du für sie auswählst, nie dein übriges Drive. Dafür braucht sie einmal eine eigene „Client-ID“ aus der Google Cloud Console. Das kostet nichts und dauert etwa 10 Minuten. Die Konsole steht je nach Spracheinstellung auf Deutsch oder Englisch; die englischen Namen stehen in Klammern.

1. **Projekt anlegen:** <https://console.cloud.google.com/> öffnen, mit deinem Google-Konto anmelden, oben in der Projektauswahl „Neues Projekt“ (New project), Name z. B. „Musik Tool“, „Erstellen“. Danach das Projekt oben auswählen.
2. **APIs aktivieren:** Menü ☰ › „APIs und Dienste“ (APIs & Services) › „Bibliothek“ (Library). Nach **Google Drive API** suchen, öffnen, „Aktivieren“ (Enable). Dasselbe für **Google Picker API** (nur nötig für „Aus Drive öffnen“ und fremde Dateien im Eingang).
3. **Zustimmungsbildschirm:** Menü ☰ › „Google Auth Platform“ › „Branding“ › „Erste Schritte“ (Get started).
   - App-Informationen: App-Name „Musik Tool“, Support-E-Mail: deine Adresse, „Weiter“.
   - Zielgruppe (Audience): **Extern** (External), „Weiter“.
   - Kontaktdaten: deine Adresse, „Weiter“, Richtlinie bestätigen, „Fortfahren“, „Erstellen“.
   - Danach „Google Auth Platform“ › „Zielgruppe“ (Audience): Der Veröffentlichungsstatus bleibt „Test“ (Testing). Unter „Testnutzer“ (Test users) › „Nutzer hinzufügen“ (Add users) deine eigene Google-Adresse eintragen, „Speichern“. Nur eingetragene Testnutzer können sich anmelden.
   - „Google Auth Platform“ › „Datenzugriff“ (Data Access) › „Bereiche hinzufügen oder entfernen“ (Add or remove scopes): `https://www.googleapis.com/auth/drive.file` ankreuzen (steht unter den nicht vertraulichen Bereichen), „Aktualisieren“, „Speichern“.
4. **Client-ID:** „Google Auth Platform“ › „Clients“ › „Client erstellen“ (Create client). Anwendungstyp **Webanwendung** (Web application), Name beliebig. Unter „Autorisierte JavaScript-Quellen“ (Authorized JavaScript origins) zwei Einträge, jeweils ohne Pfad und ohne Schrägstrich am Ende:
   - `https://mvennen.github.io`
   - `http://localhost:8000` (nur für Tests am eigenen Rechner)

   „Autorisierte Weiterleitungs-URIs“ bleiben leer. „Erstellen“. Die **Client-ID** kopieren (endet auf `.apps.googleusercontent.com`). Den Clientschlüssel (Client secret) braucht die App nicht.
5. **API-Schlüssel für die Dateiauswahl** (nur für „Aus Drive öffnen“): Menü ☰ › „APIs und Dienste“ › „Anmeldedaten“ (Credentials) › „Anmeldedaten erstellen“ (Create credentials) › „API-Schlüssel“ (API key). Danach den Schlüssel bearbeiten und einschränken:
   - Anwendungseinschränkungen: „Websites“ (HTTP referrers) mit `https://mvennen.github.io/*`, `http://localhost:8000/*` und `https://docs.google.com/*` (ohne den letzten meldet Googles Auswahl „API developer key is invalid“).
   - API-Einschränkungen: „Schlüssel einschränken“ auf **Google Picker API**.
6. **In der App eintragen:** Musik Tool öffnen › Menü › „Einstellungen“ › „Google Drive“ › „Zugangsdaten“: Client-ID einfügen, bei Bedarf den API-Schlüssel. Die Projektnummer (App-ID) liest die App aus der Client-ID (die Zahl vor dem ersten Bindestrich); das Feld bleibt normalerweise leer. Dann „Mit Google verbinden“. Google zeigt im Testmodus „Google hat diese App nicht überprüft“: „Weiter“ wählen und den Zugriff auf Google Drive erlauben (Häkchen setzen, falls eines angeboten wird).
7. **iPad:** In Safari dieselbe Seite öffnen, dieselbe Client-ID (und denselben API-Schlüssel) eintragen, verbinden, „Wiederherstellen …“ › „Aktuelle Sicherung“. Weil der Zugriff je Google-Konto und Cloud-Projekt gilt, sieht das iPad dieselben Dateien wie der Laptop.

Die Client-ID lässt sich auch fest eintragen: Konstante `CLIENT_ID` (und `API_KEY`) oben in `js/drive.js`. Beide Werte sind nicht geheim, sie gelten nur für die eingetragenen Adressen.

**Gut zu wissen**

- **Anmeldung gilt etwa eine Stunde.** Das Zugriffstoken liegt nur im Speicher der Seite, nie auf der Platte. Nach dem Neuladen oder nach einer Stunde genügt ein Klick auf „Mit Google verbinden“ oder „Jetzt sichern“; dabei geht kurz ein Google-Fenster auf und schließt sich wieder. „Automatisch sichern“ öffnet nie von selbst ein Fenster: Ist die Anmeldung abgelaufen, bleiben die Änderungen vorgemerkt und werden gesichert, sobald du wieder verbunden bist.
- **Testmodus:** Google lässt die Zustimmung von Testnutzern nach 7 Tagen verfallen; dann kann das Anmeldefenster einmal neu nachfragen. Wer das nicht möchte, kann die App unter „Zielgruppe“ veröffentlichen („In Produktion“; `drive.file` zählt bei Google zu den nicht vertraulichen Bereichen, ob eine Prüfung verlangt wird, zeigt die Konsole dabei an) oder beim Anlegen statt „Extern“ den neuen Typ „Persönlich“ (Personal) wählen, falls Google ihn anbietet: Dann darf sich nur das eigene Konto anmelden, ohne Warnhinweis und ohne 7-Tage-Grenze. Die Wahl „Persönlich“ lässt sich später nicht ändern.
- **Zwei Geräte:** Vor dem Sichern prüft die App, ob in Drive eine Sicherung liegt, die sie nicht kennt (vom anderen Gerät). Die führt sie zuerst mit den eigenen Liedern zusammen und sichert dann beides. Kein Gerät überschreibt so die Lieder des anderen. Gelöschte Lieder kommen dadurch aber vom anderen Gerät zurück; dann dort ebenfalls löschen.
- **Eingang und fremde Dateien:** Mit `drive.file` sieht die App im Eingang nur Dateien, die sie (oder ein anderes Programm mit einer Client-ID aus **demselben** Cloud-Projekt und demselben Google-Konto) dort angelegt hat. Was du selbst in den Ordner ziehst oder was ein Programm mit einem anderen Zugang ablegt, gibst du einmal frei: „Aus Drive …“ › „Dateien im Eingang freigeben …“ öffnet Googles Dateiauswahl im Eingang, mehrere Dateien auf einmal sind möglich. Einen ganzen Ordner freizugeben reicht nicht, Google gibt damit nicht dessen Dateien frei.
- **Aufräumen:** Ältere Tageskopien legt die App in den Papierkorb von Drive (dort 30 Tage wiederherstellbar). Den Ordner „Musik Tool“ kannst du in Drive verschieben; umbenennen solltest du ihn und die Sicherungsdateien nicht.
- **Fehler:** „Pop-up blockiert“: Pop-ups für die Seite erlauben und noch einmal klicken. „origin_mismatch“ oder Fehler 400 im Google-Fenster: Die Adresse fehlt unter „Autorisierte JavaScript-Quellen“ (Änderungen brauchen einige Minuten). „Zugriff blockiert“ (403 access_denied): Dein Konto fehlt unter „Testnutzer“.
- Test ohne echte Anmeldung: `node tests/drive.e2e.cjs` (Playwright, Google ist nachgebaut); die Hilfsfunktionen prüft `node --test tests/*.test.mjs`.

## Noten scannen

Menü › „Noten scannen ↗“ öffnet den [Noten-Scanner](https://claude.ai/artifact/Jw5fGpbhedzRFzwMdY3N6z), eine Seite in Claude (läuft über das eigene Claude-Abo). Fotos einer Notenseite wählen, die Seite findet die Notenzeilen, Claude liest Zeile für Zeile, du vergleichst Foto und Noten, hörst an und korrigierst einzelne Takte. „Liedpaket speichern“ lädt `Titel.mxl.zip`, das du hier mit „Lied öffnen“ einliest; das Lied steht dann „wie eingelesen“ als Original in der Bibliothek. „Für Claude im Projekt“ packt Fotos, Notation und MusicXML für die Überarbeitung (Stufen, Dynamik) im Projekt-Chat.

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

## Buchpaket (.mxlbook, Version 2)

Ein Notenbuch zum Weitergeben: Buchangaben, Cover und je Lied ein Ordner, darin je Instrument die Arrangements als einzelne MusicXML-Dateien. Die Zahl vorn im Dateinamen ist die Komplexität 1–10. Die Datei ist ein ZIP mit der Endung `.mxlbook`; `.zip` wird ebenso gelesen.

```
buch.json                         {"format": "musiktool-buch", "version": 2, "title": "…",
                                   "short", "subtitle", "author", "publisher", "number", "year", "ismn", "language",
                                   "tags", "info" (alle optional), "cover": "cover.jpg",
                                   "songs": [{"dir": "lieder/01-…", "title": "…", "page": 4}, …]}
cover.jpg                         Titelbild (jpg, png oder webp)
lieder/01-titel/lied.json         Titel, Komponist, Tempo, Info, Liedtext …,
                                  "arrangements": [{"instrument": "klavier", "level": 6, "kind": "original",
                                                    "name": "Original", "file": "klavier/06-original.musicxml"}, …]
lieder/01-titel/original.musicxml die Vorlage, wie im Buch
lieder/01-titel/klavier/02-melodie.musicxml, klavier/06-original.musicxml …
lieder/01-titel/gitarre/03-akkorde.musicxml …
lieder/01-titel/vorschau.png, vorlage/… optional: Vorschaubild, Fotos der Vorlage
```

Hat ein Lied mehrere Fassungen (z. B. den Satz aus dem Buch und eine gemeinfreie Fassung), steht es nur einmal in `songs`: `{"dir": "lieder/01-…", "title": "…", "page": 4, "note": "Satz aus dem Buch", "versions": [{"dir": "lieder/01-…-gemeinfrei", "note": "Gemeinfreie Fassung"}]}`. Beim Einlesen werden die Fassungen Versionen desselben Lieds (aktiv bleibt die erste); die Bibliothek zeigt sie als „Fassung“ zum Umschalten über den Stufen. „Buch herunterladen“ schreibt alle Versionen eines Lieds wieder als Fassungen.

`kind` ist `original`, `vereinfacht` (führt zum Original hin) oder `ausgebaut` (z. B. zusätzliche Begleitung). Bücher der Version 1 (`lieder/*.mxl`, je Lied ein Liedpaket) werden weiter gelesen; „Buch herunterladen“ schreibt Version 2.

Steht ein Lied mit gleichem Titel schon in einem anderen Buch, wird es beim Einlesen ein eigenes Lied mit dem Kurznamen des Buchs im Titel, z. B. „Leise rieselt der Schnee (Weihnachtslieder 1)“; `short` ist dieser Kurzname (sonst der Buchtitel).

Im `musiktool.json` eines Lieds sind zusätzlich erlaubt: `titleTranslation` (Übersetzung des Originaltitels), `info` (Text zum Stück), `lyrics` (weitere Strophen), `tags` (Stichwörter als Liste), `page`, `book`, `origin`, `lyricist`. Dasselbe gilt für `lied.json` im Buchpaket. Die erste Strophe steht als `<lyric>` direkt in der MusicXML.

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

Der Service Worker (siehe „Offline“) ist auf `localhost` aus, damit beim Entwickeln nie ein alter Stand aus dem Cache kommt. Zum Testen `http://localhost:8000/?sw=1` öffnen (bleibt an, `?sw=0` schaltet ihn wieder ab und räumt den Cache weg).

## Offline (Service Worker)

`sw.js` im Wurzelverzeichnis, angemeldet von `js/offline.js` auf allen Seiten. Gespeichert wird nur, was von der eigenen Adresse kommt (nie Google-Schriften, Google-Anmeldung/Drive oder PeerJS):

- **Seiten (HTML) und `version.json`:** erst Netz, ohne Netz aus dem Cache. Mit Netz gibt es also immer den neuesten Stand.
- **Dateien mit `?v=<hash>`** (CSS, JS, vendor; den Anhang schreibt `tools/version.py` bei jedem Push): erst Cache. Der Hash ändert sich mit jedem Stand, eine solche Adresse ist nie veraltet; ältere Hashes derselben Datei werden gelöscht.
- **JS/CSS ohne `?v=`** (`fm1/`, `sl-mk3.html`, Worker): erst Netz, ohne Netz aus dem Cache.
- **Alles Übrige** (Lieder in `songs/`, Bilder, WASM, das KI-Modell in `vendor/basicpitch`): sofort aus dem Cache und im Hintergrund auffrischen. Das KI-Modell (etwa 3 MB) wird erst gespeichert, wenn „Aufnehmen“ geöffnet wurde.

Bei der Installation liest der Service Worker `index.html` und lädt alles vor, was der Spieler braucht (samt Beispiellied); beim ersten Besuch einer Seite nennt sie ihm außerdem, was sie schon geladen hat. `tools/version.py` und der Workflow bleiben unverändert: neue Dateien in `js/` kommen von selbst in die Import-Map.

## Speicher im Browser

Lieder und Bücher liegen in IndexedDB (`musiktool`), der Rest im localStorage unter `musiktool:v1:…`: `settings`, `progress` (Erfolge je Titel), `songPrefs` (Stufe, Tonart, Zieltempo je Titel), `aliases` (alter Titel → heutiger Titel nach dem Umbenennen), `backup` (Datum der letzten Sicherung). Alles, was nach Titel abgelegt ist, schlüsselt `renameSongKeys(alt, neu)` in `js/storage.js` um. Wer an anderer Stelle sichert (z. B. Google Drive), ruft danach `backupDone()` aus `js/storage.js` auf: das merkt das Datum und meldet es der Seite über das Ereignis `musiktool:backup`.

## SL MK3 Testseite

`sl-mk3.html` (im Menü „SL MK3 Testseite“) zeigt das SL MkIII 61 mit allen Bedienelementen, zeigt eingehende MIDI-Daten live an und kann alles ansteuern: LED-Farben (Palette per Note/CC oder RGB per SysEx), Tasten-LEDs, Displays, Hinweistexte, rohe Nachrichten, dazu ein MIDI-Protokoll und ein LED-Nummern-Scanner. Nur zum Ausprobieren, unabhängig vom Spieler.

## Audio-Testseite

`audio.html` (im Menü „Audio-Testseite“) probiert die Erkennung über Mikrofon oder Audio-Interface aus, als Vorstufe für Gitarre, Cajón und Xylophon im Spieler: Eingang und Kanal wählen (Echo-Unterdrückung, Rauschfilter und Pegelautomatik aus), Stimmgerät (McLeod-Tonhöhe), Griff prüfen (die Seite kennt den erwarteten Gitarrengriff und prüft nach jedem Anschlag Saite für Saite, dazu freie Akkorderkennung über Tonklassen), Schläge erkennen und nach Anlernen als Bass, Slap oder Tip einordnen, Rhythmus zum Metronom (zu früh / zu spät) und Latenz messen. Einstellungen, Angelerntes und Latenz bleiben im Browser (`musiktool:v1:audio`). Die Auswertung steckt in `js/dsp.js` (ohne Abhängigkeiten, Tests in `tests/dsp.test.mjs`), Griffe in `js/guitar.js`, der Eingang in `js/audioin.js`.

## Grundlagen üben

`uebungen.html` (Menü › „Grundlagen üben“) trainiert kurze Grundlagen, unabhängig von Liedern (`js/drills.js`, Tests in `tests/drills.test.mjs`):

- **Takt:** 12 Muster von Vierteln bis Sechzehntel, Synkopen, Grundgroove, Walzer und 6/8, jeweils ein Takt Einzählen mit Metronom. Geschlagen wird mit den **Drum-Pads** am SL (untere Reihe tief/Bass, obere hoch; InControl- und Drum-Modus), mit Klaviertasten, der Tastatur (F tief, J hoch) oder per Mikrofon (Cajón, Klatschen; Latenz von der Audio-Testseite wird abgezogen). Das Lauflicht zeigt Ziele und Schläge: grün genau (±40 ms), gelb gut (±90 ms), orange knapp, rot daneben; die Pads blinken in derselben Farbe. Ab 90 % steigt das Tempo beim nächsten Mal um 5 BPM.
- **Cajón:** 10 Grooves mit Bass, Slap und Tip (von „Bass 1 + 3, Slap 2 + 4“ über Pop, Rock, 6/8 und 3-3-2 bis Sechzehntel-Tips und Funk), drei Spuren im Lauflicht. Ein Schlag zählt nur, wenn Zeitpunkt und Schlagart stimmen; das Ergebnis nennt die Trefferquote je Schlagart. „Anhören“ spielt den Groove mit einfachen synthetischen Cajón-Klängen vor. Erkannt wird per Mikrofon: Zeitpunkt über den Anschlag, Schlagart über Klangfarbe (10 Frequenzbänder + Schwerpunkt, `hitFeatures`) und nächste Nachbarn zu je 8 angelernten Beispielen (geteilt mit der Audio-Testseite). Ohne Anlernen nur Bass/Slap über den Klangschwerpunkt. Ohne Cajón: Drum-Pads (untere Reihe Bass, obere Reihe links Slap, rechts Tip) oder Tastatur F/J/K.
- **Cajón mit Kamera (Test):** Unter „Kamera“ ein iPhone (am Mac als Integrationskamera) oder eine andere Kamera wählen, die vier Ecken der Schlagfläche einmal anklicken. Die Handerkennung MediaPipe läuft lokal (`js/handcam.js`, `vendor/mediapipe/`, etwa 22 MB, erst beim Einschalten geladen). Der Ton bestimmt den Zeitpunkt des Schlags, die Kamera die schlagende Hand (die sich davor am meisten bewegt hat) und die Stelle auf der Schlagfläche (Kante, Mitte, Rand). Das ergibt ein Trefferbild, Technik-Tipps wie „Bass weiter in die Mitte“, die Handverteilung im Ergebnis und auf Wunsch automatisches Anlernen (Mitte = Bass, Kante laut = Slap, leise = Tip). „Versatz“ gleicht die Kameraverzögerung aus, „Hände vertauscht“ die Seiten.
- **Akkorde, Keyboard:** Akkordsätze (C/F/G, Moll, Kadenz, Septakkorde, alle Dur/Moll), Umkehrung egal, fest oder wechselnd. Frei (misst die Zeit bis zum richtigen Griff) oder im Takt (neuer Akkord jeden Takt, geprüft auf der Eins). Tasten und Tasten-LEDs zeigen den Griff auf Wunsch, falsche Töne werden genannt.
- **Akkorde, Gitarre:** „Eine Minute Wechsel“ zwischen zwei Griffen (z. B. Em ↔ Am, C ↔ G); das Mikrofon zählt saubere Anschläge.
- **Finger, Keyboard:** Fünftonübungen, Terzen, Stärkung von 4 und 5, Sprünge und die C-Dur-Tonleiter mit Daumenuntersatz, rechts oder links, in den Lagen C, G, F, D. Nächste Taste mit Fingerzahl am Bildschirm und als LED; gemessen werden falsche Töne und die Gleichmäßigkeit (Schwankung der Abstände, Ziel unter 10 %).
- **Finger, Gitarre:** „Spinne“ (Bünde 1–4 auf jeder Saite) per Mikrofon.

Bestwerte stehen im Browser (`musiktool:v1:uebungen`).

## Aufnehmen (Live-Tonerkennung mit lokaler KI)

`aufnehmen.html` (Menü › „Aufnehmen“) hört über Mikrofon oder Audio-Interface zu und zeigt live, welche Töne klingen, auch Akkorde: Notenbahn der letzten 8 Sekunden, darüber die Töne und der Akkordname. Die Erkennung macht das Modell **Basic Pitch** von Spotify (Apache 2.0) mit TensorFlow.js, komplett im Browser (`vendor/basicpitch/`, etwa 2 MB, siehe README dort). Nichts geht ins Netz.

- **Schnell:** Das Modell läuft in einem Hintergrund-Thread ohne Pause über die jeweils letzten 2 Sekunden. Vorläufige Ergebnisse bis 35 ms vor dem Ende erscheinen sofort (blass) und werden im nächsten Lauf bestätigt. Beim Start misst die Seite WebGL (Grafikkarte) und WASM und nimmt das schnellere. Einzeltöne zeigt zusätzlich die schnelle Tonhöhenerkennung aus `js/dsp.js` (gelber Rahmen). Die aktuelle Verzögerung steht oben (im Test-Container ohne Grafikkarte etwa 210 ms).
- **Noten aufnehmen:** Tempo, Takt und Raster wählen, mit Metronom und Einzählen oder frei (dann schätzt die App das Tempo). Nach dem Stopp werden doppelte Töne zusammengefasst, Obertöne ausgefiltert (schwächere Töne eine Oktave, Duodezime … über einem gleichzeitigen kräftigeren Ton), Akkordanschläge innerhalb von 70 ms zusammengelegt und alles ins Raster eingerastet (`js/transcribe.js`). Das Ergebnis erscheint als Notenblatt und geht als MusicXML in die Bibliothek, direkt in den Spieler oder als Download. Gitarre wird wie üblich eine Oktave höher notiert.
- **Kalibrierung:** Latenz per Lautsprecher-Klicks (verschiebt die Aufnahme passend zum Metronom) und Ruhepegel (leiser gilt als Stille). Beides teilt sich die Seite mit der Audio-Testseite.
- Läuft auch auf dem iPad (Safari oder Chrome); WebGL macht es dort schnell.

## FM-1-Synth

Unter `fm1/` läuft die Klang-Engine des M-VAVE FM-1 plus ein Supersaw-/8-Bit-Synth, voll gemappt auf das SL MkIII. Details in [fm1/README.md](fm1/README.md).
