# TODO – offene Punkte

Stand nach dem Redesign. Oben die Punkte für den Inhaber, unten alle `TODO`-Stellen im Code (Datei:Zeile, automatisch erzeugt).

## ⚠️ Vor dem Livegang klären (Inhaber prüft noch)

Aussagen dazu sind **aus der Seite entfernt**, bis sie bestätigt sind:

- [ ] **Betriebshaftpflicht:** Besteht sie? Erst dann wieder einfügen: Karte in „Sicherheit & Verlässlichkeit“ (`servicepakete/`), FAQ „Sind Sie versichert?“ samt FAQ-Schema (`kontakt/`), Abschnitt im Impressum, AGB § 8 (1).
- [ ] **Polizeiliches Führungszeugnis** und **feste Anstellung** der Mitarbeiter: Liegt beides vor? Erst dann wieder „Feste, geprüfte Mitarbeiter“ und „Kein wechselndes Personal“ zeigen.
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

- [ ] **Preise:** überall „Preis auf Anfrage“. Richtpreise je Leistung und Paketpreise eintragen, sobald festgelegt (danach kann der Umschalter Privat/Gewerbe zurückkommen – siehe Git-Verlauf).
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
- [ ] **SEPA-Lastschrift**, **Kleinunternehmerregelung**, **Winterdienst-Kapazität** klären.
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
- [ ] Zeile 96: TODO: bei anderem E-Mail-Anbieter anpassen
- [ ] Zeile 108: TODO: Abschnitt entfernen, falls Calendly nicht genutzt wird (Link ist ausgeblendet, solange calendlyLink in js/config.js "TODO" ist)
- [ ] Zeile 127: TODO: Angaben prüfen

### `favicon.svg`
- [ ] Zeile 2: TODO: Vorläufiges Logo (AR-Monogramm). Durch das Original-Logo ersetzen (gleicher Dateiname).

### `garten/index.html`
- [ ] Zeile 50: "TODO"
- [ ] Zeile 305: TODO: Richtpreise je Leistung ergänzen, sobald festgelegt (früher: <p class="price-line">)
- [ ] Zeile 307: TODO: Winterdienst-Kapazität und Einsatzgebiet bestätigen

### `gewerbe/index.html`
- [ ] Zeile 50: "TODO"
- [ ] Zeile 311: TODO: Winterdienst-Kapazität bestätigen
- [ ] Zeile 313: TODO: Prüfen, ob Kleinunternehmerregelung gilt
- [ ] Zeile 338: TODO: Laufzeit bestätigen
- [ ] Zeile 349: TODO: Laufzeit bestätigen
- [ ] Zeile 361: TODO: Laufzeit bestätigen

### `handwerk/index.html`
- [ ] Zeile 50: "TODO"
- [ ] Zeile 305: TODO: Richtpreise je Leistung ergänzen, sobald festgelegt (früher: <p class="price-line">)
- [ ] Zeile 307: TODO: Partnerbetriebe benennen und Formulierung rechtlich prüfen
- [ ] Zeile 307: TODO: Partnerbetriebe benennen
- [ ] Zeile 307: TODO: Partnerbetriebe benennen
- [ ] Zeile 308: TODO: Partnerbetriebe benennen; Abgrenzung zu zulassungspflichtigem Handwerk rechtlich prüfen (Handwerkskammer Frankfurt-Rhein-Main)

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
- [ ] Zeile 396: "TODO_WEB3FORMS_ACCESS_KEY"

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
- [ ] Zeile 21: "TODO"
- [ ] Zeile 33: "TODO [Text]"
- [ ] Zeile 33: "TODO"
- [ ] Zeile 34: "TODO"
- [ ] Zeile 265: "TODO…"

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
- [ ] Zeile 305: TODO: Richtpreise je Leistung ergänzen, sobald festgelegt (früher: <p class="price-line">)

### `servicepakete/index.html`
- [ ] Zeile 50: "TODO"
- [ ] Zeile 330: TODO: Vertragskonditionen (Intervalle, Laufzeiten, Kündigungsfristen) festlegen und eintragen
- [ ] Zeile 336: TODO: Kündigungsfrist festlegen; Verlängerungsregel rechtlich prüfen lassen
- [ ] Zeile 355: TODO: Laufzeit bestätigen
- [ ] Zeile 366: TODO: Laufzeit bestätigen
- [ ] Zeile 378: TODO: Laufzeit bestätigen
- [ ] Zeile 384: TODO: Preise und Kündigungsfrist eintragen, sobald festgelegt
- [ ] Zeile 397: TODO: SEPA-Lastschriftverfahren bestätigen
- [ ] Zeile 400: TODO: Prüfen, ob Kleinunternehmerregelung gilt
- [ ] Zeile 415: TODO: Prüfen, ob Kleinunternehmerregelung gilt
- [ ] Zeile 439: "TODO_WEB3FORMS_ACCESS_KEY"

### `ueber-uns/index.html`
- [ ] Zeile 50: "TODO"
- [ ] Zeile 303: TODO: Gründungsgeschichte in eigenen Worten ergänzen (Gründungsjahr, Motivation, Erfahrung)
