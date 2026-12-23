# Auftrag: Redesign

Reihenfolge einhalten. Es gelten die Regeln in `CLAUDE.md`.

## 1. Startseite
Am Handy (390 × 844) höchstens 8 Bildschirmhöhen, zurzeit sind es rund 22. Abschnitte:

1. **Hero:** bildschirmfüllendes Foto `images/hero.jpg`, dunkler Verlauf für lesbaren Text. Überschrift „Alles rund ums Haus. Ein Ansprechpartner.“, ein kurzer Satz mit Reinigung, Garten, Handwerk und Rodgau, ein Hauptbutton. Der Button ist am Handy ohne Scrollen sichtbar und wird nicht von der unteren Leiste verdeckt. Großes Logo und Schnellkontakt-Box entfallen.
2. **Drei Leistungen:** große Bildflächen mit Titel, einem Satz und Link zur Unterseite. Keine langen Listen.
3. **Vorher/Nachher:** ein großer Vergleich, beim Scrollen mit ScrollTrigger gesteuert, zusätzlich per Regler bedienbar.
4. **Ablauf:** vier kurze Schritte.
5. **Ansprechpartner:** erst sichtbar, wenn Name und Foto vorliegen.
6. **Kontakt:** Anrufen, WhatsApp, Rückruf. Das ausführliche Formular bleibt auf `kontakt/`.

Pakete stehen nur auf `servicepakete/`, die FAQ nur auf `kontakt/`; von der Startseite dorthin verlinken. FAQ-Inhalte und das FAQ-Schema mit umziehen, nichts verlieren. Anker und interne Links anpassen.

## 2. Fotos
Liegen Fotos in `images/`, diese nutzen (WebP, passende Größen, `width`/`height`, Alt-Texte). Fehlt ein Foto, eine ruhige, neutrale Fläche in den Markenfarben ohne Aufschrift „Beispielbild“ zeigen. Vorher/Nachher und Galerie ohne echte Fotos ausblenden. Benötigte Dateinamen in `TODO.md` auflisten.

## 3. Alle Unterseiten
- Hero, Abstände, Karten und Typografie an die Startseite angleichen, Texte kürzen.
- Ausblenden, bis echte Daten vorliegen: „ab TODO €“ (stattdessen „Preis auf Anfrage“), Rezensionen, Kundenlogos, „Vertrauen uns“, Öffnungszeiten.
- Badge „Beliebt“ entfernen.
- Aussagen zu Führungszeugnis, fester Anstellung und Versicherung ausblenden, auch in der FAQ und im FAQ-Schema.

## 4. Prüfen
- Alle Seiten bei 390 px und 1440 px per Screenshot ansehen und Auffälliges beheben.
- Menü, Formulare, Regler und alle internen Links testen; keine Konsolenfehler, kein seitliches Scrollen.
- Mit `prefers-reduced-motion` und ohne JavaScript prüfen.
- Sichtbaren Text aller Seiten nach „TODO“, „[“ und „Beispielbild“ durchsuchen (Ausnahme Rechtstexte).
- Geänderten Code vereinfachen, `README.md` und `TODO.md` aktualisieren.

## 5. Abschluss
Pull Request erstellen. Dem Inhaber Screenshots der Startseite (Handy und Desktop) zeigen und höchstens fünf Dinge nennen, die er noch liefern muss.
