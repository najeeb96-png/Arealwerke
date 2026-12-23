/* ==========================================================================
   ZENTRALE KONFIGURATION – Arealwerk Plus
   --------------------------------------------------------------------------
   Hier pflegen Sie alle Firmendaten an EINER Stelle. Alle Seiten lesen diese
   Datei beim Laden aus und tragen die Werte ein (Firmierung, Adresse,
   Telefon, E-Mail, WhatsApp, Öffnungszeiten, Formular-Schlüssel, Links).

   Regeln:
   - Der Block zwischen den geschweiften Klammern ist reines JSON:
     Anführungszeichen beibehalten, nach dem letzten Eintrag kein Komma.
   - Leerer Text "" oder ein Wert, der mit "TODO" beginnt, gilt als
     „noch nicht vorhanden“ – zugehörige Buttons/Links werden ausgeblendet.
   - Dinge, die Suchmaschinen OHNE JavaScript lesen (meta robots, robots.txt,
     sitemap.xml, Schema.org-Daten), stehen zusätzlich fest in den Dateien.
     Dafür einmal `python3 tools/apply-config.py` ausführen (siehe README) –
     das Skript überträgt diese Konfiguration in die statischen Dateien.
   ========================================================================== */
window.SITE_CONFIG = {
  "firma": "Arealwerk Plus UG (haftungsbeschränkt)",
  "marke": "AREALWERK PLUS Haus- & Objektservice",
  "slogan": "Qualität, die überzeugt.",

  "inGruendung": true,
  "_inGruendung": "true = Zusatz „i. G.“ anzeigen, Impressum: „Eintragung beantragt“ + Haftungshinweis. Nach HR-Eintragung auf false setzen.",

  "geschaeftsfuehrer": "David Holzknecht, Yeimes Terziqi",
  "registergericht": "Amtsgericht Offenbach am Main",
  "hrb": "TODO",
  "ustId": "TODO",

  "strasse": "Philipp-Reis-Straße 17",
  "plz": "63110",
  "ort": "Rodgau",
  "bundesland": "Hessen",
  "region": "Rodgau, Kreis Offenbach und Rhein-Main-Gebiet",
  "einzugsgebiet": ["Rodgau", "Rödermark", "Dietzenbach", "Heusenstamm", "Obertshausen", "Seligenstadt", "Hainburg",
                    "Mühlheim am Main", "Offenbach am Main", "Hanau", "Dreieich", "Langen", "Frankfurt am Main"],

  "telefonAnzeige": "0151 14964367",
  "telefonLink": "+4915114964367",
  "email": "arealwerkplus@icloud.com",
  "whatsappNummer": "4915114964367",
  "_whatsappNummer": "Ländervorwahl ohne + und ohne führende 0. TODO: prüfen, ob die Mobilnummer für WhatsApp genutzt wird.",
  "instagram": "https://www.instagram.com/arealwerke_plus",
  "instagramHandle": "@arealwerke_plus",

  "oeffnungszeiten": [
    ["Mo – Fr", "10:00 – 17:00 Uhr"],
    ["Sa", "12:00 – 16:00 Uhr"],
    ["So & Feiertage", "geschlossen"]
  ],

  "web3formsKey": "TODO_WEB3FORMS_ACCESS_KEY",
  "_web3formsKey": "Kostenlos unter https://web3forms.com anfordern. Solange TODO, öffnet sich beim Absenden das E-Mail-Programm.",
  "googleBewertungLink": "TODO",
  "calendlyLink": "TODO",
  "flyerPfad": "",
  "_flyerPfad": "z. B. \"downloads/flyer.pdf\" – solange leer, sind alle Flyer-Buttons ausgeblendet.",

  "einzugsgebietPlz": ["63110", "63322", "63128", "63150", "63179", "63500", "63512", "63165", "6306", "6307", "6345", "63303", "63225",
                       "603", "604", "605", "6592", "6593"],
  "_einzugsgebietPlz": "Postleitzahlen (oder deren Anfang) passend zu einzugsgebiet, für die Anfrage „Wo und wann?“. Bei neuen Orten hier mit ergänzen.",
  "ortsteile": ["Jügesheim", "Nieder-Roden", "Dudenhofen", "Hainhausen", "Weiskirchen"],

  "winterdienst": true,
  "_winterdienst": "true = Winterdienst erscheint im Winter unter „Was gerade ansteht“ (sonst stattdessen Fenster). Erst einschalten, wenn die Kapazität geklärt ist (TODO.md).",

  "stichworte": {
    "_hinweis": "Suchfeld im Startbild: Stichwort → vorausgewählte Leistung, Bereich oder Seite. Wortanfänge genügen („montier“ findet „montieren“). Neue Wörter einfach ergänzen.",
    "reinigung-buero": ["büro", "praxis", "kanzlei"],
    "reinigung-unterhalt": ["unterhaltsreinigung", "putzfrau", "putzhilfe", "putzkraft", "haushaltshilfe", "wöchentlich putzen"],
    "reinigung-fenster": ["fenster", "glasreinigung", "scheibe", "wintergarten", "schaufenster"],
    "reinigung-treppenhaus": ["treppe", "hausflur", "treppenhaus"],
    "reinigung-boeden": ["boden", "böden", "fliesen", "parkett", "laminat", "teppich"],
    "reinigung-sanitaer": ["bad putzen", "badreinigung", "toilette", "wc", "sanitärreinigung"],
    "garten-hecke": ["hecke", "strauch", "sträucher", "busch", "büsche", "rückschnitt"],
    "garten-rasen": ["rasen", "mähen", "vertikutieren", "wiese"],
    "garten-unkraut": ["unkraut", "jäten", "beet"],
    "garten-wege": ["einfahrt", "pflaster", "terrasse", "hof", "gehweg", "hochdruck", "kärcher", "moos"],
    "garten-laub": ["laub", "blätter"],
    "garten-aussen": ["außenreinigung", "außenanlage", "grundstück"],
    "garten-winterdienst": ["winterdienst", "schnee", "streuen", "glätte", "räumdienst", "räumpflicht"],
    "handwerk-reparatur": ["reparatur", "reparier", "kaputt", "defekt", "tropf", "verstopf", "klemmt", "wasserhahn", "armatur", "silikon", "tür", "griff", "schloss"],
    "handwerk-montage": ["montage", "montier", "möbel", "schrank", "regal", "ikea", "aufbau", "lampe", "leuchte", "gardine", "aufhängen", "fernseher"],
    "handwerk-entruempelung": ["entrümpel", "sperrmüll", "keller räumen", "dachboden", "haushaltsauflösung", "wohnungsauflösung", "entsorg", "ausräumen"],
    "handwerk-instandhaltung": ["instandhaltung", "wartung"],
    "handwerk-hausmeister": ["hausmeister", "objektbetreuung", "rundgang"],
    "bereich:reinigung": ["reinigung", "putzen", "sauber", "reinigen"],
    "bereich:garten": ["garten", "baum", "pflanze", "blumen"],
    "bereich:handwerk": ["handwerk", "bohren", "streichen", "maler", "heizung", "steckdose"],
    "seite:kontakt/#faq": ["preis", "kosten", "bezahlen", "rechnung"],
    "seite:servicepakete/": ["vertrag", "wartungsvertrag", "servicepaket", "paket"],
    "seite:gewerbe/": ["hausverwaltung", "gewerbe", "firma"],
    "seite:ueber-uns/": ["über uns", "geschäftsführer", "team"],
    "seite:kontakt/": ["kontakt", "telefon", "öffnungszeiten", "adresse", "e-mail", "bewerbung", "job"]
  },

  "saison": {
    "_hinweis": "„Was gerade ansteht“ auf der Startseite: je Jahreszeit drei Vorschläge. bereich = reinigung | garten | handwerk, leistung = Schlüssel wie bei „preise“, anderes = Text für „Etwas anderes“. Winter = Dez–Feb, Frühling = März–Mai, Sommer = Juni–Aug, Herbst = Sep–Nov.",
    "winter":   [{ "titel": "Winterdienst", "bereich": "garten", "leistung": "garten-winterdienst", "ersatz": { "titel": "Fenster", "bereich": "reinigung", "leistung": "reinigung-fenster" } },
                 { "titel": "Treppenhaus", "bereich": "reinigung", "leistung": "reinigung-treppenhaus" },
                 { "titel": "Kleinreparaturen im Haus", "bereich": "handwerk", "leistung": "handwerk-reparatur" }],
    "fruehling": [{ "titel": "Fenster", "bereich": "reinigung", "leistung": "reinigung-fenster" },
                 { "titel": "Hecke & Beete", "bereich": "garten", "leistung": "garten-hecke" },
                 { "titel": "Einfahrt reinigen", "bereich": "garten", "leistung": "garten-wege" }],
    "sommer":   [{ "titel": "Rasen", "bereich": "garten", "leistung": "garten-rasen" },
                 { "titel": "Hecke schneiden", "bereich": "garten", "leistung": "garten-hecke" },
                 { "titel": "Fenster", "bereich": "reinigung", "leistung": "reinigung-fenster" }],
    "herbst":   [{ "titel": "Laub", "bereich": "garten", "leistung": "garten-laub" },
                 { "titel": "Garten winterfest machen", "bereich": "garten", "anderes": "Garten winterfest machen" },
                 { "titel": "Außenreinigung", "bereich": "garten", "leistung": "garten-aussen" }]
  },

  "preise": {
    "_hinweis": "Ab-Preise je Leistung (brutto, inkl. MwSt.). Leer lassen = „Preis auf Anfrage“. Beispiel: \"ab\": \"35\", \"einheit\": \"pro Stunde\". Danach python3 tools/apply-config.py ausführen.",
    "reinigung-buero":        { "ab": "", "einheit": "pro Stunde" },
    "reinigung-unterhalt":    { "ab": "", "einheit": "pro Einsatz" },
    "reinigung-fenster":      { "ab": "", "einheit": "pro Fenster" },
    "reinigung-treppenhaus":  { "ab": "", "einheit": "pro Einsatz" },
    "reinigung-boeden":       { "ab": "", "einheit": "pro m²" },
    "reinigung-sanitaer":     { "ab": "", "einheit": "pro Einsatz" },
    "garten-hecke":           { "ab": "", "einheit": "pro lfd. Meter" },
    "garten-rasen":           { "ab": "", "einheit": "pro Einsatz" },
    "garten-unkraut":         { "ab": "", "einheit": "pro Stunde" },
    "garten-wege":            { "ab": "", "einheit": "pro m²" },
    "garten-aussen":          { "ab": "", "einheit": "pro Einsatz" },
    "garten-laub":            { "ab": "", "einheit": "pro Einsatz" },
    "garten-winterdienst":    { "ab": "", "einheit": "pro Monat" },
    "handwerk-reparatur":     { "ab": "", "einheit": "pro Stunde" },
    "handwerk-montage":       { "ab": "", "einheit": "pro Einsatz" },
    "handwerk-instandhaltung":{ "ab": "", "einheit": "pro Monat" },
    "handwerk-entruempelung": { "ab": "", "einheit": "pro m³" },
    "handwerk-hausmeister":   { "ab": "", "einheit": "pro Monat" },
    "handwerk-sanitaer":      { "ab": "", "einheit": "pro Einsatz" },
    "handwerk-heizung":       { "ab": "", "einheit": "pro Einsatz" },
    "handwerk-leuchten":      { "ab": "", "einheit": "pro Einsatz" }
  },

  "indexierung": false,
  "_indexierung": "false = Testphase (noindex, nofollow). Für den Start auf true setzen und tools/apply-config.py ausführen.",
  "baseUrl": "https://najeeb96-png.github.io/Arealwerke/"
};
