# Arealwerk Plus UG (haftungsbeschränkt) – Webseite

Statische Firmenwebseite (reines HTML, CSS, JavaScript – kein Framework, keine Build-Tools) für
**Arealwerk Plus UG (haftungsbeschränkt)**, Rodgau · Marke „AREALWERK PLUS Dienstleistungen“ · *„Qualität, die überzeugt.“*

> **Testversion:** Alle Seiten tragen `noindex` und `robots.txt` sperrt Suchmaschinen. Zum Start in `js/config.js` `"indexierung": true` setzen und `python3 tools/apply-config.py` ausführen.

## 0. Zentrale Konfiguration – `js/config.js`

Alle Firmendaten stehen an **einer** Stelle: `js/config.js`. Jede Seite liest die Datei beim Laden und trägt die Werte ein.

| Schlüssel | Bedeutung |
|---|---|
| `firma`, `marke`, `slogan` | Volle Firmierung (Footer, Impressum, Schema.org), Marke (Hero/Logo), Claim |
| `inGruendung` | `true` = Zusatz „i. G.“ überall, Impressum zeigt „Eintragung beantragt“ + Haftungshinweis. Nach HR-Eintragung `false` |
| `geschaeftsfuehrer`, `registergericht`, `hrb`, `ustId` | Impressum / AGB / Datenschutz |
| `strasse`, `plz`, `ort`, `bundesland`, `region`, `einzugsgebiet` | Adresse, Region in Texten, Ortsliste |
| `telefonAnzeige`, `telefonLink`, `email`, `whatsappNummer`, `instagram` | Alle Kontaktlinks und -buttons |
| `oeffnungszeiten` | Tabelle „Erreichbarkeit“ |
| `web3formsKey` | Formular-Schlüssel; solange `TODO…`, öffnet sich beim Absenden das E-Mail-Programm |
| `googleBewertungLink`, `calendlyLink`, `flyerPfad` | Buttons/Links erscheinen **erst**, wenn ein echter Wert eingetragen ist |
| `winterdienst` | `false` = Winterdienst erscheint im Winter nicht unter „Was gerade ansteht“ (stattdessen „Fenster“). Erst auf `true`, wenn die Kapazität geklärt ist |
| `stichworte` | Suchfeld im Startbild: Stichwort → Leistung (`garten-hecke`), Bereich (`bereich:garten`) oder Seite (`seite:kontakt/`). Neue Wörter einfach in die passende Liste schreiben. Unbekanntes landet als Text unter „Etwas anderes“ in der Anfrage. Eingaben werden nicht gespeichert |
| `saison` | „Was gerade ansteht“ auf der Startseite: je Jahreszeit drei Vorschläge (`titel`, `bereich`, `leistung` oder `anderes`). Winter = Dez–Feb, Frühling = März–Mai, Sommer = Juni–Aug, Herbst = Sep–Nov |
| `preise` | Ab-Preis je Leistung (`ab`, `einheit`). Leer = „Preis auf Anfrage“, sonst z. B. „ab 35 € pro Stunde, inkl. MwSt.“ auf den Leistungsseiten |
| `indexierung` | `false` = Testphase (noindex, nofollow); `true` = Suchmaschinen erlaubt |
| `baseUrl` | Adresse der Webseite (für Canonical, Open Graph, Sitemap) |

**Wichtig:** Suchmaschinen lesen einige Dinge ohne JavaScript (meta robots, robots.txt, sitemap.xml, Schema.org). Deshalb nach einer Änderung an `js/config.js` einmal im Hauptordner ausführen:

```
python3 tools/apply-config.py
```

Das Skript überträgt die Konfiguration in diese statischen Dateien (nur Python 3 nötig, keine Pakete). Wer es nicht ausführen kann: Die Seite funktioniert trotzdem – nur die Umschaltung von noindex auf index muss dann per Suchen & Ersetzen in allen HTML-Dateien und in `robots.txt` erfolgen.

Live (GitHub Pages): **https://najeeb96-png.github.io/Arealwerke/**

> Alle offenen Platzhalter stehen in **[TODO.md](TODO.md)** (mit Datei und Zeile). Im Code sind sie einheitlich mit `TODO` markiert.

---

## 1. Veröffentlichung (GitHub Pages)

Pages ist eingerichtet (Settings → Pages → Source: **GitHub Actions**). Der Workflow `.github/workflows/pages.yml` veröffentlicht jede Änderung auf `main` nach etwa einer Minute unter `https://najeeb96-png.github.io/Arealwerke/`. Es wird nichts gebaut; Dateien und Ordner, die mit einem Punkt beginnen (z. B. `.claude/`), werden nicht veröffentlicht.

**Arbeitsweise:** Änderungen auf einem eigenen Branch, dann Pull Request – nie direkt auf `main` pushen (siehe `CLAUDE.md`).

---

## 2. Ordnerstruktur

```
index.html              Startseite: Hero, drei Leistungen (#leistungen), Vorher/Nachher (#vorher-nachher, bis Fotos da sind ausgeblendet), Ablauf (#ablauf), Ansprechpartner (#ansprechpartner, ausgeblendet), Kontakt (#kontakt)
reinigung/  garten/  handwerk/            Leistungsbereiche (je eigene Akzentfarbe)
servicepakete/  gewerbe/                  Verträge, Pakete, Vertragsanfrage, Geschäftskunden
referenzen/  ueber-uns/  kontakt/         Referenzen (folgen), Firma, Kontakt inkl. FAQ (#faq)
impressum/  datenschutz/  agb/            Rechtstexte (ENTWURF – rechtlich prüfen lassen!)
danke/  sitemap/  404.html                Danke-Seite nach Formularversand, HTML-Sitemap, Fehlerseite
css/style.css           Gesamtes Design – alle Farben als CSS-Variablen ganz oben
js/config.js            ZENTRALE KONFIGURATION – Firmendaten, Schalter, Schlüssel (siehe Abschnitt 0)
js/main.js              Menü, Animationen, Vorher/Nachher, Kontakt-Auswahl, Karte, Formulare
js/vendor/              GSAP + ScrollTrigger (lokal, kein CDN) – siehe js/vendor/README.md
tools/apply-config.py   überträgt js/config.js in robots.txt, sitemap.xml, meta robots, Schema.org
fonts/                  Schriften (lokal, keine Verbindung zu Google)
images/                 Logo, Vorschaubild; Fotos kommen hierher (Dateinamen: TODO.md)
CLAUDE.md, docs/        Projektregeln und Aufträge
favicon.svg, favicon-32.png, favicon.ico, apple-touch-icon.png
sitemap.xml, robots.txt
```

Jede Seite ist eine eigene `index.html` in ihrem Ordner – dadurch gibt es saubere URLs wie `/reinigung/`.
Kopf (Navigation) und Fußzeile stehen in jeder Datei. **Änderungen daran (z. B. Adresse im Footer) bitte in allen Seiten machen** – am einfachsten mit „Suchen & Ersetzen in Dateien“ (z. B. in VS Code: `Strg+Umschalt+H`).

---

## 3. Was tausche ich wo aus?

### Texte
Direkt in der jeweiligen `index.html` bearbeiten. Die Abschnitte sind über Überschriften leicht zu finden.
FAQ: nur in `kontakt/index.html` (Abschnitt „Häufige Fragen“, Anker `#faq`; im `<head>` steht dieselbe FAQ als JSON-LD für Google – bei Änderungen mitpflegen).

### Kontaktdaten, Firmierung, Adresse, Erreichbarkeit, Einzugsgebiet
Alles in `js/config.js` (siehe Abschnitt 0). Nichts davon muss noch in den HTML-Dateien gesucht werden.

### Logo
- `images/logo.svg` – Logo mit Schriftzug
- `images/logo-mark.svg` – nur das AR-Monogramm (Kopfzeile, Footer)
- `favicon.svg`, `favicon-32.png`, `favicon.ico`, `apple-touch-icon.png` (180×180) – Browser-/Handy-Symbole
- `images/og-image.png` (1200×630) – Vorschaubild beim Teilen in WhatsApp, Facebook usw.

Einfach die Dateien mit **gleichem Namen** überschreiben. Ist Ihr Logo kein SVG, z. B. `logo.png` hochladen und in den HTML-Dateien `logo.svg` → `logo.png` ersetzen.

### Fotos
Erste echte Fotos liegen in `images/bereiche/` und `images/referenzen/` (Startseite, `garten/`, `referenzen/`). Vorher/Nachher und Ansprechpartner sind noch ausgeblendet. Welche Dateien gebraucht werden, steht in `TODO.md` („Fotos, die noch fehlen“). Fotos nur mit Einverständnis der Kunden, Kennzeichen und Firmenschilder unkenntlich machen.

So kommen Fotos auf die Seite (das übernimmt Claude, sobald die Dateien im Ordner `images/` liegen):
- **Hero (Startseite):** `<img class="hero-photo" src="images/hero.jpg" alt="…" width="…" height="…">` als erstes Element in `<section class="hero-full">`. Der dunkle Verlauf für lesbaren Text kommt automatisch.
- **Leistungsflächen:** `<img src="images/bereiche/reinigung.webp" alt="…" loading="lazy">` in das jeweilige `<span class="tile-media">`.
- **Vorher/Nachher:** Dateien `images/referenzen/vorher.webp` und `nachher.webp` ablegen und beim Abschnitt `#vorher-nachher` das Attribut `hidden` entfernen. Der Vergleich folgt dann beim Scrollen und ist zusätzlich per Regler bedienbar.
- **Ansprechpartner:** Name in `js/config.js` (`geschaeftsfuehrer`), Foto als `images/team/geschaeftsfuehrer.webp`, dann `hidden` bei `#ansprechpartner` entfernen.

Bilder als **WebP** (z. B. mit [squoosh.app](https://squoosh.app)), immer mit `width`, `height`, `alt` und – außer im Hero – `loading="lazy"`.

### Preise, Pakete, Laufzeiten
- Bis Preise feststehen, steht überall „Preis auf Anfrage“. Ab-Preise je Leistung in `js/config.js` unter `preise` eintragen und `python3 tools/apply-config.py` ausführen – keine Beispielpreise eintragen. Pakete (Basis / Komfort / Premium) in `servicepakete/` und `gewerbe/`.
- Kündigung: „zum Ende der Laufzeit, die Frist steht im Vertrag“ – die konkrete Frist ergänzen, sobald festgelegt (auch in `agb/` § 6).
- Der frühere Umschalter Privat/Gewerbe und die Galerie mit Lightbox sind im Git-Verlauf (vor dem Redesign) und kommen mit echten Preisen bzw. Fotos zurück.

### Anfrage „Wobei können wir helfen?“ (Startseite, `#hilfe`)
Vier Schritte zum Antippen: Bereich → Was genau? → Wo und wann? → Kontakt. Senden per WhatsApp (fertiger Text, Fotos dort anhängbar; nur wenn `whatsappNummer` gesetzt ist) oder „Rückruf anfordern“ (Web3Forms, ohne Schlüssel E-Mail-Programm). Nichts wird gespeichert oder in die Adresszeile geschrieben. Ohne JavaScript erscheint stattdessen ein einfaches Rückruf-Formular.
- Hero-Button, „Anfrage“ im Menü und in der unteren Leiste führen dorthin. Von den Leistungsseiten mit Vorauswahl: `?bereich=reinigung#hilfe` (auch `garten`, `handwerk`).
- Die Punkte je Bereich stehen in `index.html` (Abschnitt „Anfrage zum Antippen“), die Logik in `js/main.js` (Abschnitt 9).
- Orte für den Hinweis „Hier sind wir im Einsatz.“ kommen aus `einzugsgebiet`, `einzugsgebietOrte` und `einzugsgebietPlz` (rund 50 km Luftlinie um Rodgau); andere Orte bekommen „Fragen Sie gern an, wir prüfen das.“

### Kontakt
Startseite (Seitenende): Anrufen und WhatsApp. Kontaktseite: Auswahl „Sofort anrufen/WhatsApp“, „Rückruf“, „Anfrage mit Details“ (nur eine Karte gleichzeitig offen). Links wie `kontakt/?bereich=garten#anfrage` öffnen direkt die Detail-Anfrage mit vorgewähltem Bereich; `kontakt/?besichtigung=1#anfrage` öffnet zusätzlich „Besichtigungstermin wünschen“.

### Kundenstimmen, Kundenlogos, Öffnungszeiten
Ausgeblendet, bis echte Inhalte vorliegen. Öffnungszeiten in `js/config.js` (`oeffnungszeiten`) eintragen – der Kasten erscheint dann automatisch. Google-Bewertungslink: `googleBewertungLink`. Google-Eintrag: `googleProfil` (Link auf der Kontaktseite und in den Suchmaschinen-Daten). Öffnungszeiten bei Google und hier gleich halten.

### Formular-Schlüssel (Web3Forms)
1. Auf [web3forms.com](https://web3forms.com) mit `arealwerkplus@icloud.com` kostenlos einen *Access Key* anfordern.
2. In `js/config.js` bei `web3formsKey` eintragen – gilt für alle Formulare (Anfrage, Rückruf, Besichtigung, Vertragsanfrage).
3. Jedes Formular hat ein unsichtbares Honeypot-Feld gegen Spam und leitet nach dem Absenden auf die Danke-Seite mit „Was passiert jetzt“.

Solange der Schlüssel fehlt, öffnet das Formular beim Absenden das **E-Mail-Programm** des Besuchers mit allen Angaben (mailto-Fallback).
Hinweis: Datei-Uploads (Fotos) sind bei Web3Forms je nach Tarif kostenpflichtig – ggf. das Foto-Feld in `contact_form` entfernen.

### Farben & Schrift
Ganz oben in `css/style.css` unter „Design-Tokens“: `--c-gold`, `--c-blue` (Reinigung), `--c-green` (Garten), Hintergrundfarben usw.
Schriften: Archivo (Überschriften), IBM Plex Sans (Text) und IBM Plex Mono (kleine Labels), lokal in `fonts/`.
Icons: Phosphor Icons (MIT-Lizenz, Stil „Light“), als Inline-SVG in den Seiten.

### Karte
Die OpenStreetMap-Karte (Zentrum Rodgau) wird erst nach Klick geladen (datenschutzfreundlich). Marker/Ausschnitt ändern: auf openstreetmap.org Ort suchen → *Teilen* → *HTML* → den `src`-Link in `data-map-src="…"` einsetzen (`kontakt/index.html`).

---

## 4. Eigene Domain verbinden (z. B. `www.arealwerkplus.de`)

1. **Domain kaufen** (z. B. bei IONOS, Strato, INWX, Namecheap).
2. Bei GitHub: **Settings → Pages → Custom domain** → `www.arealwerkplus.de` eintragen → **Save**. (GitHub legt dabei eine Datei `CNAME` im Repository an.)
3. Beim Domain-Anbieter im **DNS** eintragen:
   - `www` → **CNAME** → `najeeb96-png.github.io`
   - für die Domain ohne www (`@`) vier **A-Records**: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Warten (bis zu 24 h), dann bei GitHub **Enforce HTTPS** aktivieren.
5. **Adressen in der Webseite anpassen:**
   - in `js/config.js` `baseUrl` auf `https://www.arealwerkplus.de/` setzen und `python3 tools/apply-config.py` ausführen (robots.txt, sitemap.xml, Schema.org)
   - per Suchen & Ersetzen in allen HTML-Dateien: `https://najeeb96-png.github.io/Arealwerke/` → `https://www.arealwerkplus.de/` (Canonical, Open Graph, Formular-`redirect`)
   - in `404.html`: `<base href="/Arealwerke/">` → `<base href="/">`
6. Optional: Seite in der [Google Search Console](https://search.google.com/search-console) anmelden und `sitemap.xml` einreichen; Google Unternehmensprofil anlegen.

Hinweis: `robots.txt` wirkt nur im Hauptverzeichnis einer Domain – also erst mit eigener Domain.

---

## 5. Technik & Qualität

- **Datenschutz:** keine Cookies, keine Tracker, kein Consent-Banner nötig. Schriften lokal, Karte erst nach Klick.
- **SEO:** eigener Titel + Beschreibung je Seite, Open-Graph-Tags, `LocalBusiness`-Schema (JSON-LD) mit allen Leistungsbereichen, FAQ-Schema (Kontaktseite), Breadcrumb-Schema, `sitemap.xml`, `robots.txt`, 404-Seite. Testphase: `noindex`, bis `indexierung` in `js/config.js` auf `true` steht.
- **Barrierefreiheit:** Sprunglink „Zum Inhalt“, Alt-Texte, sichtbare Fokus-Rahmen, Tastaturbedienung (Menü, Anfrage, Vorher/Nachher-Regler), Fokus springt in der Anfrage auf die Überschrift des neuen Schritts, Tap-Flächen mind. 48 px, hohe Kontraste.
- **Überschriften:** keine automatische Silbentrennung (`hyphens: manual`); lange Wörter haben gezielte Trennstellen mit `&shy;`.
- **Seitenlängen (Handy, 390 px):** Startseite ≤ 8, Servicepakete ≤ 9, Gewerbe ≤ 7, Leistungsseiten ≤ 6 Bildschirmhöhen.
- **Animationen:** GSAP + ScrollTrigger aus `js/vendor/`, ruhig (sanftes Einblenden, Vorher/Nachher beim Scrollen). Ohne JavaScript und bei „Bewegung reduzieren“ ist jeder Inhalt sofort sichtbar.
- **Versionsnummer:** Nach Änderungen an CSS oder JS die Zahl `?v=` in allen HTML-Dateien erhöhen, damit Browser die neue Fassung laden.
- **Mobil:** Mobile-first, Burger-Menü, feste Leiste unten (Anrufen / WhatsApp / Anfrage), Back-to-top.
- **Icons:** Phosphor Icons, Stil „Light“ (MIT-Lizenz), als Inline-SVG.

Lokal ansehen: Ordner öffnen und im Terminal `python3 -m http.server` starten, dann `http://localhost:8000` aufrufen.

---

## 6. Rechtlicher Hinweis

Impressum, Datenschutzerklärung und AGB sind **Entwürfe mit Platzhaltern** und auf der Seite deutlich so markiert. Vor dem offiziellen Start bitte rechtlich prüfen lassen und die Hinweisboxen „Entwurf“ entfernen. Der Handwerkerservice ist bewusst auf Kleinreparaturen, Montage, Instandhaltung und Wartung beschränkt; zulassungspflichtige Arbeiten werden an Partnerbetriebe vermittelt – die Abgrenzung bitte mit der Handwerkskammer Frankfurt-Rhein-Main klären.
