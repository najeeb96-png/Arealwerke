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
  "einzugsgebiet": ["Rodgau", "Rödermark", "Dietzenbach", "Seligenstadt", "Offenbach am Main", "Hanau", "Frankfurt am Main", "Maintal",
                    "Bad Vilbel", "Bad Homburg", "Friedberg", "Gelnhausen", "Aschaffenburg", "Dieburg", "Darmstadt", "Rüsselsheim", "Mainz",
                    "Wiesbaden"],

  "telefonAnzeige": "0151 14964367",
  "telefonLink": "+4915114964367",
  "email": "arealwerkplus@icloud.com",
  "whatsappNummer": "4915114964367",
  "_whatsappNummer": "Ländervorwahl ohne + und ohne führende 0. TODO: prüfen, ob die Mobilnummer für WhatsApp genutzt wird.",
  "instagram": "https://www.instagram.com/arealwerke_plus",
  "instagramHandle": "@arealwerke_plus",

  "oeffnungszeiten": [
    ["Mo – Fr", "10:00 – 17:00 Uhr"],
    ["Sa", "12:00 – 15:00 Uhr"],
    ["So & Feiertage", "geschlossen"]
  ],

  "web3formsKey": "41d77f98-5004-4a2f-a1ad-950525dd3ef9",
  "_web3formsKey": "Öffentlicher Schlüssel von https://web3forms.com (kostenloser Tarif, keine Datei-Uploads). Steht hier TODO, öffnet sich beim Absenden das E-Mail-Programm.",
  "googleProfil": "https://www.google.com/maps?cid=5412524080835718790",
  "googleBewertungLink": "https://search.google.com/local/writereview?placeid=ChIJo7yrJM4VvUcRhu51iPklHUs",
  "calendlyLink": "TODO",
  "flyerPfad": "",
  "_flyerPfad": "z. B. \"downloads/flyer.pdf\" – solange leer, sind alle Flyer-Buttons ausgeblendet.",

  "einzugsgebietPlz": ["35510", "35519", "5511", "55120", "55122", "55124", "55127", "55128", "55129", "5513", "5524", "55252", "55276", "55278",
                       "55283", "55294", "55296", "55299", "6030", "60311", "60313", "60314", "60316", "60318", "6032", "6038", "604", "605",
                       "611", "6120", "6123", "6125", "6126", "61273", "61276", "613", "614", "630", "631", "632", "633", "6345", "6347", "6348",
                       "635", "6360", "6361", "6362", "6363", "6365", "6366", "63674", "63683", "6369", "637", "638", "6390", "6391", "63920",
                       "63924", "63925", "63927", "63931", "63933", "63934", "63936", "63937", "63939", "642", "643", "644", "645", "646", "6471",
                       "6472", "6473", "64747", "64750", "64753", "64756", "648", "6518", "65191", "65193", "65197", "65203", "65205", "65207",
                       "65239", "654", "65527", "65529", "657", "658", "659", "67575", "67577", "67578", "67580", "67583", "68649", "69483",
                       "69509", "69514", "97778", "9781", "97833", "97836", "97839", "97843", "97845", "97846", "97848", "97852", "97859", "97896",
                       "97901", "97903", "97904", "97906", "97907", "97909"],
  "_einzugsgebietPlz": "Postleitzahlen (oder deren Anfang) im Umkreis von rund 50 km Luftlinie um Rodgau, für die Anfrage „Wo und wann?“.",
  "einzugsgebietOrte": ["Alsbach-Hähnlein", "Alsheim", "Altenbuch", "Altenstadt", "Alzenau", "Amorbach", "Aschaffenburg", "Babenhausen",
                       "Bad Homburg vor der Höhe", "Bad König", "Bad Nauheim", "Bad Orb", "Bad Soden", "Bad Soden-Salmünster", "Bad Vilbel",
                       "Bensheim", "Bessenbach", "Bickenbach", "Biebergemünd", "Biebesheim", "Birstein", "Bischbrunn", "Bischofsheim",
                       "Blankenbach", "Bodenheim", "Brachttal", "Brensbach", "Breuberg", "Brombachtal", "Bruchköbel", "Butzbach", "Büdingen",
                       "Bürgstadt", "Büttelborn", "Collenberg", "Dalheim", "Dammbach", "Darmstadt", "Dexheim", "Dieburg", "Dienheim",
                       "Dietzenbach", "Dolgesheim", "Dorfprozelten", "Dreieich", "Echzell", "Egelsbach", "Eich", "Eichenbühl", "Eimsheim",
                       "Einhausen", "Elsenfeld", "Eppertshausen", "Eppstein", "Erbach", "Erlenbach am Main", "Erlensee", "Erzhausen", "Eschau",
                       "Eschborn", "Esselbach", "Faulbach", "Fellen", "Fischbachtal", "Florstadt", "Flörsbachtal", "Flörsheim", "Frammersbach",
                       "Frankfurt am Main", "Freigericht", "Freudenberg", "Friedberg", "Friedrichsdorf", "Friesenheim", "Fränkisch-Crumbach",
                       "Fürth", "Gau-Bischofsheim", "Geiselbach", "Gelnhausen", "Gernsheim", "Gimbsheim", "Ginsheim-Gustavsburg", "Glashütten",
                       "Glattbach", "Glauburg", "Goldbach", "Grasellenbach", "Griesheim", "Groß-Bieberau", "Groß-Gerau", "Groß-Rohrheim",
                       "Groß-Umstadt", "Groß-Zimmern", "Großheubach", "Großkrotzenburg", "Großostheim", "Großwallstadt", "Gründau", "Guntersblum",
                       "Hahnheim", "Haibach", "Hainburg", "Hamm am Rhein", "Hammersbach", "Hanau", "Harxheim", "Hasloch", "Hasselroth",
                       "Hattersheim", "Hausen", "Heigenbrücken", "Heimbuchenthal", "Heinrichsthal", "Heppenheim", "Heusenstamm", "Hirzenhain",
                       "Hochheim", "Hofheim am Taunus", "Höchst im Odenwald", "Hösbach", "Johannesberg", "Jossgrund", "Kahl am Main", "Karben",
                       "Karlstein am Main", "Kefenrod", "Kelkheim", "Kelsterbach", "Kirchzell", "Kleinheubach", "Kleinkahl", "Kleinostheim",
                       "Kleinwallstadt", "Klingenberg am Main", "Kriftel", "Krombach", "Kronberg", "Köngernheim", "Königstein", "Langen",
                       "Langenselbold", "Laudenbach", "Laufach", "Lautertal", "Leidersbach", "Liederbach", "Limeshain", "Lindenfels",
                       "Linsengericht", "Lohr am Main", "Lorsch", "Ludwigshöhe", "Lörzweiler", "Lützelbach", "Mainaschaff", "Mainhausen",
                       "Maintal", "Mainz", "Mespelbrunn", "Messel", "Michelstadt", "Miltenberg", "Modautal", "Mommenheim", "Mossautal", "Mömbris",
                       "Mömlingen", "Mönchberg", "Mörfelden-Walldorf", "Mörlenbach", "Mühlheim am Main", "Mühltal", "Münster", "Nackenheim",
                       "Nauheim", "Neu-Anspach", "Neu-Isenburg", "Neuberg", "Neuhütten", "Neustadt a.Main", "Nidda", "Niddatal", "Nidderau",
                       "Niederdorfelden", "Niedernberg", "Niedernhausen", "Nierstein", "Ober-Mörlen", "Ober-Ramstadt", "Obernburg am Main",
                       "Obertshausen", "Oberursel", "Offenbach am Main", "Oppenheim", "Ortenberg", "Otzberg", "Partenstein", "Pfungstadt",
                       "Ranstadt", "Raunheim", "Rechtenbach", "Reichelsheim", "Reinheim", "Riedstadt", "Rimbach", "Rockenberg", "Rodenbach",
                       "Rodgau", "Ronneburg", "Rosbach v. d. Höhe", "Rothenbuch", "Roßdorf", "Rödermark", "Röllbach", "Rüdenau",
                       "Rüsselsheim am Main", "Sailauf", "Schaafheim", "Schmitten", "Schneeberg", "Schollbrunn", "Schwalbach", "Schöllkrippen",
                       "Schöneck", "Seeheim-Jugenheim", "Seligenstadt", "Selzen", "Sommerkahl", "Stadtprozelten", "Steinbach", "Stockstadt",
                       "Stockstadt am Main", "Sulzbach", "Sulzbach am Main", "Trebur", "Uelversheim", "Undenheim", "Usingen", "Wald-Michelbach",
                       "Waldaschaff", "Waldems", "Wehrheim", "Weibersbrunn", "Weilbach", "Weilrod", "Weinolsheim", "Weiterstadt", "Westerngrund",
                       "Wiesbaden", "Wiesen", "Wiesthal", "Wächtersbach", "Wölfersheim", "Wöllstadt", "Wörth am Main", "Zwingenberg"],
  "_einzugsgebietOrte": "Alle Orte im selben Umkreis, für dieselbe Prüfung. Sichtbar auf der Seite sind nur die Beispiele aus einzugsgebiet.",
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
