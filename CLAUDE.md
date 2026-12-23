# Arealwerk Plus – Regeln für dieses Projekt

Statische Webseite (HTML, CSS, JavaScript, kein Framework, kein Build) für einen neu gegründeten Haus- und Objektservice in Rodgau. Technik und Ordner: `README.md`. Offene Angaben: `TODO.md`.

## Arbeitsweise
- Mit dem Inhaber Deutsch und einfach sprechen; er arbeitet nur am Handy und programmiert nicht.
- Änderungen auf einem eigenen Branch, dann Pull Request. Nie direkt auf `main` pushen: `main` wird sofort veröffentlicht.
- Für Gestaltung den Skill `frontend-design` nutzen, für GSAP-Fragen `context7`, zum Prüfen `playwright`. Fehlt ein Plug-in oder verlangt es eine Anmeldung, ohne es weiterarbeiten und das am Ende kurz sagen.

## Design
- Vorbild ist die Ruhe von Apple-Produktseiten: eine Aussage pro Abschnitt, große Typografie, große Bilder, viel Freiraum. Keine Apple-Inhalte, -Schriften oder -Layouts kopieren.
- Schwarz/Gold, Archivo und IBM Plex bleiben. Farben nur über die CSS-Variablen in `css/style.css`. Blau, Grün, Gold kennzeichnen Reinigung, Garten, Handwerk.
- In den ersten Sekunden muss klar sein: Dienstleistungen rund ums Haus.
- Wenige Kästen, Linien und Chips. Animationen ruhig, keine Knall-Effekte.
- Mobile zuerst (390 px), danach 1440 px.

## Technik
- Animationen mit GSAP + ScrollTrigger aus `js/vendor/`. Nichts von einem CDN laden, keine Tracker, keine Cookies.
- Ohne JavaScript und bei `prefers-reduced-motion` muss jeder Inhalt sichtbar sein.
- Firmendaten nur in `js/config.js`; danach `python3 tools/apply-config.py` ausführen.
- Nach Änderungen an CSS oder JS die Versionsnummer `?v=` in allen HTML-Dateien erhöhen.
- `indexierung` bleibt `false`, bis der Inhaber den Start freigibt.

## Inhalte
- Nichts erfinden: keine Rezensionen, Kundenlogos, Preise, Zahlen oder Projekte.
- Führungszeugnisse, feste Anstellung und Betriebshaftpflicht sind nicht bestätigt. Solche Aussagen nicht zeigen, bis der Inhaber sie bestätigt.
- Keine sichtbaren `TODO`-Texte oder eckigen Platzhalter. Ausnahme: fehlende Pflichtangaben in Impressum, Datenschutz und AGB nicht ausblenden, sondern in `TODO.md` führen.
- Fotos nur mit Einverständnis der Kunden; Kennzeichen und Firmenschilder unkenntlich machen.
- Ansprache: Sie.
