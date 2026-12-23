# Auftrag V2: „Wobei können wir helfen?“

Baut auf dem Redesign auf diesem Branch auf. Es gelten die Regeln in `CLAUDE.md`. Aus den Vorbildern (Thermondo, Taskrabbit, Urban Company, Apple) übernehmen wir nur Ideen, keine Texte, Bilder, Farben oder Layouts.

Ziel: Ein Kunde versteht in 5 Sekunden, was ihr macht, und schickt in 30 Sekunden eine Anfrage, ohne lange zu tippen.

## 1. Anfrage zum Antippen (wichtigster Teil)

Neuer Abschnitt `#hilfe` direkt unter dem Hero, Überschrift „Wobei können wir helfen?“. Der Hero-Button, „Anfrage“ im Menü und in der unteren Handy-Leiste führen dorthin (auf Unterseiten zu `/#hilfe`, mit passender Vorauswahl).

Ein Schritt pro Ansicht, kleine Fortschrittsanzeige, „Zurück“ jederzeit möglich, Auswahl bleibt erhalten:

1. **Bereich:** drei große Flächen mit Symbol: Reinigung (blau), Garten (grün), Handwerk (gold). Dazu ein Textlink „Ich bin nicht sicher“.
2. **Was genau?** Antippbare Punkte, Mehrfachauswahl, dazu „Etwas anderes“ mit kurzem Textfeld. Nur Leistungen verwenden, die auf den Unterseiten schon stehen:
   - Reinigung: Büro, Unterhaltsreinigung, Fenster, Treppenhaus, Böden, Sanitär
   - Garten: Hecke schneiden, Rasen, Unkraut, Einfahrt & Wege, Laub, Außenreinigung, Winterdienst
   - Handwerk: Kleinreparatur, Montage, Instandhaltung, Hausmeisterservice
3. **Wo und wann?** Ort oder PLZ; dazu „So bald wie möglich“, „In den nächsten Wochen“ oder „Regelmäßig“. Orte aus `einzugsgebiet` in `js/config.js` vorschlagen. Steht der Ort in der Liste: „Hier sind wir im Einsatz.“ Sonst freundlich: „Fragen Sie gern an, wir prüfen das.“ Nie abweisen.
4. **Kontakt:** Name, Telefonnummer, Einwilligung. Zwei Wege:
   - **„Per WhatsApp senden“:** öffnet `wa.me` mit fertigem Text aus allen Angaben. Hinweis: „Fotos können Sie dort direkt anhängen.“ Funktioniert schon ohne Web3Forms-Schlüssel. Nur zeigen, wenn eine WhatsApp-Nummer eingetragen ist.
   - **„Rückruf anfordern“:** sendet über den bestehenden Formularweg (Web3Forms; ohne Schlüssel wie bisher per E-Mail-Programm).

Danach eine kurze Zusammenfassung und „Wir melden uns innerhalb von 24 Stunden an Werktagen.“

Technik: reines JavaScript ohne neue Bibliothek. Bedienbar per Tastatur und Screenreader (echte Buttons/Checkboxen, Fokus auf die neue Schrittüberschrift), Tippflächen mindestens 48 px. Kein Dateiupload. Eingaben nicht speichern und nichts in die Adresszeile schreiben. Ohne JavaScript erscheint stattdessen das vorhandene Rückruf-Formular. Die Datenschutzerklärung um den WhatsApp-Weg und die Anfrage ergänzen, als Entwurf markiert in `TODO.md`.

Das bisherige Rückruf-Formular auf der Startseite entfällt dadurch; „Anrufen“ und „WhatsApp“ bleiben am Seitenende. Das ausführliche Formular bleibt auf `kontakt/`.

## 2. Neue Reihenfolge der Startseite

1. Hero: Hauszeichnung (später Foto), „Alles rund ums Haus. Ein Ansprechpartner.“, ein Button über die volle Breite am Handy
2. „Wobei können wir helfen?“
3. **Drei Versprechen**, je Symbol und kurzer Satz: „Antwort in 24 Stunden“, „Festpreis vor Beginn“, „Nicht zufrieden? Wir bessern nach.“ Diese Zusagen in `TODO.md` als „vom Inhaber zu bestätigen“ führen.
4. Leistungen: die drei Flächen; direkt darunter „Was gerade ansteht“ mit 3 Punkten passend zur Jahreszeit (siehe 3)
5. Vorher/Nachher (ausgeblendet bis Fotos da sind)
6. Ablauf in vier Schritten
7. Ansprechpartner (ausgeblendet bis Name und Foto da sind)
8. „Kommen Sie auch zu mir?“: Orte als ruhige Textzeile
9. Kontakt: Anrufen und WhatsApp

Am Handy (390 × 844) insgesamt höchstens 8 Bildschirmhöhen. Wird es länger, zuerst Texte kürzen, dann Punkt 8 weglassen.

## 3. „Was gerade ansteht“

Drei Vorschläge je Jahreszeit, pflegbar in `js/config.js`, Auswahl nach dem Datum des Besuchers. Ein Tipp öffnet die Anfrage mit Vorauswahl.
- Winter: Winterdienst, Treppenhaus, Kleinreparaturen im Haus
- Frühling: Fenster, Hecke & Beete, Einfahrt reinigen
- Sommer: Rasen, Hecke schneiden, Fenster
- Herbst: Laub, Garten winterfest machen, Außenreinigung

Keine Preise oder Rabatte. Winterdienst nur zeigen, solange der Schalter `winterdienst` in `js/config.js` auf `true` steht (Kapazität ist laut `TODO.md` noch offen, deshalb Standard `false`; dann stattdessen Fenster).

## 4. Preise vorbereiten

Je Leistung ein optionales Feld für einen Ab-Preis in `js/config.js`. Leer = „Preis auf Anfrage“. Mit Wert erscheint „ab X €“ mit Einheit und „inkl. MwSt.“. Keine Beispielpreise eintragen.

## 5. Unterseiten

- Reinigung, Garten und Handwerk bekommen oben je eine eigene Linienzeichnung im Stil des Hauses (z. B. Fenster mit Abzieher, Hecke mit Schere, Werkzeug) in ihrer Farbe.
- Hauptbutton öffnet die Anfrage mit Vorauswahl.
- `servicepakete/` höchstens 9, `gewerbe/` höchstens 7, Leistungsseiten höchstens 6 Bildschirmhöhen am Handy. Doppeltes streichen, Verträge und Rechtliches vollständig erhalten.
- Überschriften ohne unschöne Trennung („Rei-nigung“, „Handwerkerser-vice“): `hyphens: manual`, passende Schriftgröße, bei Bedarf gezielte Umbrüche.
- `images/og-image.png` im neuen Look neu erstellen (1200 × 630, „Alles rund ums Haus. Ein Ansprechpartner.“, Hauszeichnung, Logo).

## 6. Bewusst nicht einbauen

Suchfeld, Bilder-Karussell, Pop-ups, Chat-Fenster, Countdown, Zähler, erfundene Bewertungen, Videos mit Ton, Scroll-Effekte, die das Lesen aufhalten.

## 7. Prüfen

- Alle Seiten bei 320, 390 und 1440 px ansehen: keine Konsolenfehler, kein seitliches Scrollen, alle internen Links und Anker funktionieren.
- Anfrage komplett durchspielen: jeder Bereich, „nicht sicher“, zurück und ändern, leere Pflichtfelder, Ort innerhalb und außerhalb, WhatsApp-Text mit Umlauten und `&`, Vorauswahl von Unterseiten, nur Tastatur, ohne JavaScript, reduzierte Bewegung. Keine echte Nachricht absenden.
- Jahreszeiten durch Verstellen des Datums testen.
- Sichtbaren Text nach „TODO“, „[“ und unbestätigten Aussagen durchsuchen (Ausnahme Rechtstexte).

## 8. Abschluss

`README.md` und `TODO.md` aktualisieren, `?v=` erhöhen. Pull Request gegen `main`, der Pull Request Nr. 3 ersetzt; nicht selbst mergen. Dem Inhaber Handy-Screenshots von Startseite, allen vier Anfrageschritten und den drei Leistungsseiten zeigen, dazu höchstens fünf Dinge, die er liefern muss.
