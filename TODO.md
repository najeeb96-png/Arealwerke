# TODO – offene Punkte

Stand nach Startseite V2 (Anfrage „Wobei können wir helfen?“). Oben die Punkte für den Inhaber, unten alle `TODO`-Stellen im Code (Datei:Zeile, automatisch erzeugt).

## ⚠️ Vor dem Livegang klären (Inhaber prüft noch)

Aussagen dazu sind **aus der Seite entfernt**, bis sie bestätigt sind:

- [ ] **Betriebshaftpflicht:** Besteht sie? Erst dann wieder einfügen: Karte in „Sicherheit & Verlässlichkeit“ (`servicepakete/`), FAQ „Sind Sie versichert?“ samt FAQ-Schema (`kontakt/`), Abschnitt im Impressum, AGB § 8 (1).
- [ ] **Polizeiliches Führungszeugnis** und **feste Anstellung** der Mitarbeiter: Liegt beides vor? Erst dann wieder „Feste, geprüfte Mitarbeiter“ und „Kein wechselndes Personal“ zeigen.
- [x] **Drei Versprechen auf der Startseite** („Antwort in 24 Stunden“, „Festpreis vor Beginn“, „Nicht zufrieden? Wir bessern nach.“): vom Inhaber am 23.12.2026 bestätigt.
- [x] **Firmenname:** „Arealwerk Plus“ bleibt (Entscheidung des Inhabers, 23.12.2026).
- [ ] **Handelsregister- und Umsatzsteuernummer:** beantragt, noch nicht da. Danach `hrb`, `ustId` und `inGruendung` in `js/config.js` anpassen.
- [ ] **Datenschutz-Entwurf zur neuen Anfrage prüfen lassen:** Abschnitt „Anfrage ‚Wobei können wir helfen?‘“ (unter 4.) und der Absatz zu „Per WhatsApp senden“ (unter 6.) in `datenschutz/` sind Entwürfe.
- [ ] Erst danach `"indexierung": true` in `js/config.js` setzen und `python3 tools/apply-config.py` ausführen.

## 📷 Fotos, die noch fehlen

Vorhanden: Reinigung, Garten, Galerie auf `referenzen/`. **Einverständnis der Kunden (Garten, Geschäftseingang) und des Mitarbeiters vor dem Livegang schriftlich festhalten.** Vorher/Nachher (Keller, Dachzimmer) ist eingebaut, auch hier gilt das Einverständnis. Der Ansprechpartner ist noch ausgeblendet.
Fotos nur mit Einverständnis der Kunden, Kennzeichen und Firmenschilder unkenntlich machen.

| Datei | Wofür | Format |
|---|---|---|
| `images/hero.jpg` (+ `hero.webp`) | Startseite, bildschirmfüllend | quer, mind. 2400 × 1600 px |
| `images/bereiche/handwerk.webp` | Leistungsfläche Handwerk | hochkant, 1200 × 1500 px |
| `images/team/geschaeftsfuehrer.webp` | Block „Ansprechpartner“ (Startseite) | 900 × 1100 px |

## Ausgeblendet, bis echte Daten vorliegen

- [ ] **Preise:** überall „Preis auf Anfrage“. Ab-Preise je Leistung in `js/config.js` unter `preise` eintragen (z. B. `"ab": "35"`), dann `python3 tools/apply-config.py` – die Leistungsseiten zeigen dann „ab 35 € pro Stunde, inkl. MwSt.“. Paketpreise folgen separat.
- [ ] **Kündigungsfrist** der Verträge (zurzeit: „die Frist steht im Vertrag“) und **Umfang der Kleinreparaturen** im Premium-Paket.
- [ ] **Rezensionen**, **Kundenlogos** („Vertrauen uns“), **Google-Bewertungsbutton** (`googleBewertungLink`).
- [ ] **Ansprechpartner:** Namen sind eingetragen (David Holzknecht, Yeimes Terziqi). Es fehlen Foto und 2–3 persönliche Sätze; danach Abschnitt `#ansprechpartner` auf der Startseite einblenden.
- [ ] **Gründungsgeschichte** auf `ueber-uns/` in eigenen Worten.

## Weitere Punkte

- [x] **Web3Forms-Schlüssel** (`web3formsKey`) eingetragen. Foto-Upload braucht einen Bezahltarif, deshalb Hinweis auf WhatsApp. Bei Web3Forms noch: Löschfrist verkürzen (Standard drei Jahre) und AVV (DPA) abschließen.
- [ ] **„i. G.“ ausschalten** nach HR-Eintragung: `"inGruendung": false` + HRB-Nummer (`hrb`), USt-IdNr. (`ustId`).
- [ ] **Datenschutz & AGB rechtlich prüfen lassen**; im Impressum fehlende Pflichtangaben ergänzen.
- [ ] **Handwerk:** Partnerbetriebe benennen; Abgrenzung mit der Handwerkskammer Frankfurt-Rhein-Main klären.
- [ ] **Entrümpelungen:** klären, ob für den Abfalltransport eine Anzeige bzw. Erlaubnis nötig ist (§§ 53, 54 KrWG).
- [ ] **Stand der UG-Gründung:** „i. G.“ und „Eintragung beantragt“ im Impressum stimmen nur nach dem Notartermin.
- [ ] **SEPA-Lastschrift**, **Kleinunternehmerregelung** klären. Winterdienst ist vom Inhaber bestätigt und eingeschaltet.
- [ ] **„Was gerade ansteht“:** Vorschläge je Jahreszeit stehen in `js/config.js` unter `saison` – bei Bedarf anpassen.
- [ ] **WhatsApp-Nummer** prüfen (`whatsappNummer`), **Calendly** (`calendlyLink`) und **Flyer** (`flyerPfad`) – Buttons erscheinen erst mit echtem Wert.
- [x] **Karte:** Marker sitzt auf der Firmenadresse.
- [ ] **Google-Eintrag:** Webseite (sobald die Domain läuft) und weitere Kategorien eintragen.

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
- [x] Original-Logo (AP) eingebaut, aus der Bilddatei vektorisiert

### `garten/index.html`
- [ ] Zeile 50: "TODO"

### `gewerbe/index.html`
- [ ] Zeile 50: "TODO"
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
- [x] Original-Logo (AP) eingebaut, aus der Bilddatei vektorisiert

### `images/logo.svg`
- [x] Original-Logo (AP) eingebaut, aus der Bilddatei vektorisiert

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
- [ ] Zeile 28: "TODO"
- [ ] Zeile 29: "TODO"
- [ ] Zeile 43: TODO: prüfen, ob die Mobilnummer für WhatsApp genutzt wird."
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
