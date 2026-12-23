# TODO – offene Punkte

Stand nach Startseite V2 (Anfrage „Wobei können wir helfen?“). Oben die Punkte für den Inhaber, unten alle `TODO`-Stellen im Code (Datei:Zeile, automatisch erzeugt).

## ⚠️ Vor dem Livegang klären (Inhaber prüft noch)

Aussagen dazu sind **aus der Seite entfernt**, bis sie bestätigt sind:

- [ ] **Betriebshaftpflicht:** Besteht sie? Erst dann wieder einfügen: Karte in „Sicherheit & Verlässlichkeit“ (`servicepakete/`), FAQ „Sind Sie versichert?“ samt FAQ-Schema (`kontakt/`), Abschnitt im Impressum, AGB § 8 (1).
- [ ] **Polizeiliches Führungszeugnis** und **feste Anstellung** der Mitarbeiter: Liegt beides vor? Erst dann wieder „Feste, geprüfte Mitarbeiter“ und „Kein wechselndes Personal“ zeigen.
- [ ] **Drei Versprechen auf der Startseite – vom Inhaber zu bestätigen:** „Antwort in 24 Stunden“, „Festpreis vor Beginn“, „Nicht zufrieden? Wir bessern nach.“ Passt eines nicht, in `index.html` (Abschnitt „Drei Versprechen“) ändern oder entfernen.
- [ ] **Datenschutz-Entwurf zur neuen Anfrage prüfen lassen:** Abschnitt „Anfrage ‚Wobei können wir helfen?‘“ (unter 4.) und der Absatz zu „Per WhatsApp senden“ (unter 6.) in `datenschutz/` sind Entwürfe.
- [ ] Erst danach `"indexierung": true` in `js/config.js` setzen und `python3 tools/apply-config.py` ausführen.

## 📷 Fotos, die noch fehlen

Ohne Fotos zeigt die Seite ruhige Flächen in den Markenfarben; Vorher/Nachher, Galerie und Ansprechpartner sind ausgeblendet.
Fotos nur mit Einverständnis der Kunden, Kennzeichen und Firmenschilder unkenntlich machen.

| Datei | Wofür | Format |
|---|---|---|
| `images/hero.jpg` (+ `hero.webp`) | Startseite, bildschirmfüllend | quer, mind. 2400 × 1600 px |
| `images/bereiche/reinigung.webp`, `garten.webp`, `handwerk.webp` | Die drei großen Leistungsflächen | hochkant, 1200 × 1500 px |
| `images/referenzen/vorher.webp`, `nachher.webp` | Großer Vorher/Nachher-Vergleich (Startseite) | 1600 × 1200 px, gleicher Bildausschnitt |
| `images/team/geschaeftsfuehrer.webp` | Block „Ansprechpartner“ (Startseite) | 900 × 1100 px |
| `images/referenzen/<bereich>-<projekt>.webp` | Galerie auf `referenzen/` (wird mit den Fotos neu aufgebaut) | 1600 × 1200 px |

## Ausgeblendet, bis echte Daten vorliegen

- [ ] **Preise:** überall „Preis auf Anfrage“. Ab-Preise je Leistung in `js/config.js` unter `preise` eintragen (z. B. `"ab": "35"`), dann `python3 tools/apply-config.py` – die Leistungsseiten zeigen dann „ab 35 € pro Stunde, inkl. MwSt.“. Paketpreise folgen separat.
- [ ] **Kündigungsfrist** der Verträge (zurzeit: „die Frist steht im Vertrag“) und **Umfang der Kleinreparaturen** im Premium-Paket.
- [ ] **Rezensionen**, **Kundenlogos** („Vertrauen uns“), **Google-Bewertungsbutton** (`googleBewertungLink`).
- [ ] **Öffnungszeiten** (`oeffnungszeiten` in `js/config.js`) – der Kasten erscheint automatisch, sobald alle Zeiten eingetragen sind.
- [ ] **Ansprechpartner:** Name (`geschaeftsfuehrer`) + Foto, 2–3 persönliche Sätze; Abschnitt `#ansprechpartner` auf der Startseite einblenden.
- [ ] **Straße** (`strasse`) – erscheint dann automatisch im Footer.
- [ ] **Gründungsgeschichte** auf `ueber-uns/` in eigenen Worten.

## Weitere Punkte

- [ ] **Web3Forms-Schlüssel** (`web3formsKey`) – bis dahin öffnet jedes Formular das E-Mail-Programm.
- [ ] **„i. G.“ ausschalten** nach HR-Eintragung: `"inGruendung": false` + HRB-Nummer (`hrb`), USt-IdNr. (`ustId`).
- [ ] **Datenschutz & AGB rechtlich prüfen lassen**; im Impressum fehlende Pflichtangaben ergänzen.
- [ ] **Handwerk:** Partnerbetriebe benennen; Abgrenzung mit der Handwerkskammer Frankfurt-Rhein-Main klären.
- [ ] **SEPA-Lastschrift**, **Kleinunternehmerregelung**, **Winterdienst-Kapazität** klären. Winterdienst erscheint im Winter unter „Was gerade ansteht“ erst mit `"winterdienst": true` in `js/config.js` (bis dahin steht dort „Fenster“).
- [ ] **„Was gerade ansteht“:** Vorschläge je Jahreszeit stehen in `js/config.js` unter `saison` – bei Bedarf anpassen.
- [ ] **WhatsApp-Nummer** prüfen (`whatsappNummer`), **Calendly** (`calendlyLink`) und **Flyer** (`flyerPfad`) – Buttons erscheinen erst mit echtem Wert.
- [ ] **Karte:** Marker auf die Firmenadresse setzen.

## Alle `TODO`-Stellen im Code


### `404.html`
- [ ] Zeile 5: TODO: Bei eigener Domain base href auf "/" ändern

### `agb/index.html`
- [ ] Zeile 61: TODO: AGB vollständig prüfen lassen und Datum eintragen
- [ ] Zeile 71: TODO: Bindefrist festlegen
- [ ] Zeile 75: TODO: rechtlich prüfen
- [ ] Zeile 79: TODO: bei Kleinunternehmerregelung anpassen
- [ ] Zeile 80: TODO: Zahlungsziel, SEPA und Abrechnungsmodus festlegen
- [ ] Zeile 85: TODO: Ausfallregelung festlegen
- [ ] Zeile 89: TODO: Laufzeiten festlegen
- [ ] Zeile 90: TODO: Kündigungsfristen/Verlängerung rechtlich prüfen
- [ ] Zeile 92: TODO: ggf. Preisanpassungsklausel ergänzen
- [ ] Zeile 99: TODO: Satz zur Betriebshaftpflicht erst einfügen, wenn die Police vorliegt
- [ ] Zeile 104: TODO: Vollständige Widerrufsbelehrung + Muster-Widerrufsformular erstellen lassen

### `datenschutz/index.html`
- [ ] Zeile 61: TODO: Datum eintragen
- [ ] Zeile 74: TODO: prüfen
- [ ] Zeile 88: TODO: Zertifizierungsstatus aktuell prüfen; bei Domainwechsel/anderem Hoster Abschnitt anpassen
- [ ] Zeile 91: TODO: Anbieterangaben (Firmenname, Anschrift, Sitz) von Web3Forms prüfen und eintragen
- [ ] Zeile 91: TODO: Angaben zu Web3Forms (Sitz, Speicherdauer, AVV) prüfen
- [ ] Zeile 92: TODO: Auftragsverarbeitungsvertrag (AVV) mit Web3Forms prüfen
- [ ] Zeile 96: TODO: Entwurf – Abschnitt zur Anfrage auf der Startseite rechtlich prüfen lassen
- [ ] Zeile 100: TODO: bei anderem E-Mail-Anbieter anpassen
- [ ] Zeile 104: TODO: Entwurf – WhatsApp-Weg der Anfrage rechtlich prüfen lassen
- [ ] Zeile 113: TODO: Abschnitt entfernen, falls Calendly nicht genutzt wird (Link ist ausgeblendet, solange calendlyLink in js/config.js "TODO" ist)
- [ ] Zeile 132: TODO: Angaben prüfen

### `favicon.svg`
- [ ] Zeile 2: TODO: Vorläufiges Logo (AR-Monogramm). Durch das Original-Logo ersetzen (gleicher Dateiname).

### `garten/index.html`
- [ ] Zeile 50: "TODO"
- [ ] Zeile 305: TODO: Winterdienst-Kapazität und Einsatzgebiet bestätigen

### `gewerbe/index.html`
- [ ] Zeile 50: "TODO"
- [ ] Zeile 307: TODO: Winterdienst-Kapazität bestätigen
- [ ] Zeile 307: TODO: Prüfen, ob Kleinunternehmerregelung gilt
- [ ] Zeile 323: TODO: Laufzeit bestätigen
- [ ] Zeile 334: TODO: Laufzeit bestätigen
- [ ] Zeile 346: TODO: Laufzeit bestätigen

### `handwerk/index.html`
- [ ] Zeile 50: "TODO"
- [ ] Zeile 305: TODO: Partnerbetriebe benennen und Formulierung rechtlich prüfen
- [ ] Zeile 305: TODO: Partnerbetriebe benennen
- [ ] Zeile 305: TODO: Partnerbetriebe benennen
- [ ] Zeile 307: TODO: Partnerbetriebe benennen; Abgrenzung zu zulassungspflichtigem Handwerk rechtlich prüfen (Handwerkskammer Frankfurt-Rhein-Main)

### `images/logo-mark.svg`
- [ ] Zeile 2: TODO: Vorläufiges Logo (AR-Monogramm). Durch das Original-Logo ersetzen (gleicher Dateiname).

### `images/logo.svg`
- [ ] Zeile 2: TODO: Vorläufiges Logo (AR-Monogramm + Schriftzug). Durch das Original-Logo ersetzen (gleicher Dateiname).

### `impressum/index.html`
- [ ] Zeile 79: TODO: Formulierung rechtlich prüfen
- [ ] Zeile 88: TODO: USt-IdNr. in js/config.js eintragen (oder Abschnitt entfernen, falls noch nicht vergeben)
- [ ] Zeile 95: TODO: Nur ausfüllen, falls eine Eintragung bei der Handwerkskammer erfolgt; sonst Abschnitt entfernen
- [ ] Zeile 99: TODO: Abschnitt „Betriebshaftpflichtversicherung“ (Versicherer, Geltungsbereich) erst einfügen, wenn die Police vorliegt
- [ ] Zeile 112: TODO: Bildnachweise ergänzen

### `index.html`
- [ ] Zeile 49: "TODO"
- [ ] Zeile 309: "TODO_WEB3FORMS_ACCESS_KEY"

### `js/config.js`
- [ ] Zeile 11: "TODO"
- [ ] Zeile 26: "TODO [Vorname Nachname]"
- [ ] Zeile 28: "TODO"
- [ ] Zeile 29: "TODO"
- [ ] Zeile 31: "TODO [Straße Hausnummer]"
- [ ] Zeile 43: TODO: prüfen, ob die Mobilnummer für WhatsApp genutzt wird."
- [ ] Zeile 48: "TODO [Zeiten folgen]"
- [ ] Zeile 49: "TODO [Zeiten folgen]"
- [ ] Zeile 50: "TODO [Zeiten folgen]"
- [ ] Zeile 53: "TODO_WEB3FORMS_ACCESS_KEY"
- [ ] Zeile 55: "TODO"
- [ ] Zeile 56: "TODO"

### `js/main.js`
- [ ] Zeile 22: "TODO"
- [ ] Zeile 34: "TODO [Text]"
- [ ] Zeile 34: "TODO"
- [ ] Zeile 35: "TODO"
- [ ] Zeile 280: "TODO…"

### `kontakt/index.html`
- [ ] Zeile 52: "TODO"
- [ ] Zeile 332: "TODO_WEB3FORMS_ACCESS_KEY"
- [ ] Zeile 375: "TODO_WEB3FORMS_ACCESS_KEY"
- [ ] Zeile 419: TODO: Datei-Upload benötigt bei Web3Forms ggf. einen kostenpflichtigen Tarif – prüfen oder Feld entfernen
- [ ] Zeile 475: TODO: Marker auf die genaue Firmenadresse setzen (data-map-src, Parameter marker=lat,lon)
- [ ] Zeile 488: TODO: Anfahrtsregelung bestätigen
- [ ] Zeile 488: TODO: Kündigungsfrist festlegen
- [ ] Zeile 488: TODO: SEPA-Lastschrift und Zahlungsziel bestätigen
- [ ] Zeile 488: TODO: Notdienst-Regelung festlegen

### `referenzen/index.html`
- [ ] Zeile 50: "TODO"

### `reinigung/index.html`
- [ ] Zeile 50: "TODO"

### `servicepakete/index.html`
- [ ] Zeile 50: "TODO"
- [ ] Zeile 309: TODO: Vertragskonditionen (Intervalle, Laufzeiten, Kündigungsfristen) festlegen und eintragen
- [ ] Zeile 311: TODO: Kündigungsfrist festlegen; Verlängerungsregel rechtlich prüfen lassen
- [ ] Zeile 328: TODO: Laufzeit bestätigen
- [ ] Zeile 337: TODO: Laufzeit bestätigen
- [ ] Zeile 347: TODO: Laufzeit bestätigen
- [ ] Zeile 354: TODO: SEPA-Lastschriftverfahren bestätigen
- [ ] Zeile 357: TODO: Prüfen, ob Kleinunternehmerregelung gilt
- [ ] Zeile 367: TODO: Prüfen, ob Kleinunternehmerregelung gilt
- [ ] Zeile 385: "TODO_WEB3FORMS_ACCESS_KEY"

### `ueber-uns/index.html`
- [ ] Zeile 50: "TODO"
- [ ] Zeile 303: TODO: Gründungsgeschichte in eigenen Worten ergänzen (Gründungsjahr, Motivation, Erfahrung)
