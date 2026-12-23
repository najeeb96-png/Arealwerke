#!/usr/bin/env python3
"""
Überträgt die zentrale Konfiguration (js/config.js) in die statischen Teile der
Webseite, die Suchmaschinen ohne JavaScript lesen:

  - <meta name="robots">        (indexierung: true/false)
  - robots.txt, sitemap.xml      (indexierung, baseUrl)
  - Schema.org-Daten (JSON-LD)   (Firmierung, i. G., Adresse, Telefon, E-Mail)
  - Firmierung/„i. G.“, Adresse, Telefon, E-Mail als Fallback-Text im HTML

Aufruf im Hauptordner der Webseite:   python3 tools/apply-config.py
Benötigt nur Python 3 – keine weiteren Pakete.
"""
import json, os, re, sys, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg_src = open(os.path.join(ROOT, "js", "config.js"), encoding="utf-8").read()
CFG = json.loads(cfg_src[cfg_src.index("{"): cfg_src.rindex("}") + 1])

def is_set(v): return isinstance(v, str) and v.strip() != "" and not v.startswith("TODO")
index = bool(CFG.get("indexierung"))
base = CFG["baseUrl"].rstrip("/") + "/"
firma_txt = CFG["firma"] + (" i. G." if CFG.get("inGruendung") else "")
changed = 0

def opening_hours(rows):
    """„Mo – Fr“ + „10:00 – 17:00 Uhr“ → „Mo-Fr 10:00-17:00“ (Schema.org); geschlossene Tage entfallen."""
    out = []
    for tage, zeit in rows:
        z = re.findall(r"\d{1,2}:\d{2}", zeit); d = re.findall(r"\b(Mo|Di|Mi|Do|Fr|Sa|So)\b", tage)
        en = {"Di": "Tu", "Mi": "We", "Do": "Th", "So": "Su"}
        if len(z) == 2 and d: out.append("-".join(en.get(x, x) for x in d) + " " + "-".join(z))
    return out

for dp, dn, fn in os.walk(ROOT):
    dn[:] = [d for d in dn if not d.startswith(".") and d not in ("tools", "fonts", "images")]
    for f in fn:
        if not f.endswith(".html"): continue
        path = os.path.join(dp, f)
        s = open(path, encoding="utf-8").read(); o = s
        # 1) meta robots: data-cfg-robots enthält den Wert für den Live-Betrieb
        def rob(m):
            live = m.group(2)
            return f'<meta name="robots" content="{live if index else "noindex, nofollow"}" data-cfg-robots="{live}">'
        s = re.sub(r'<meta name="robots" content="([^"]*)" data-cfg-robots="([^"]*)">', rob, s)
        # 2) JSON-LD Firma
        def ld(m):
            try: data = json.loads(m.group(1))
            except Exception: return m.group(0)
            data["name"] = firma_txt; data["legalName"] = CFG["firma"]; data["telephone"] = CFG["telefonLink"]; data["email"] = CFG["email"]
            data["sameAs"] = [CFG["instagram"]] + ([CFG["googleProfil"]] if is_set(CFG.get("googleProfil", "")) else [])
            data["geo"] = {"@type": "GeoCoordinates", "latitude": 50.02635, "longitude": 8.89859}; data["url"] = base
            data["address"] = {"@type": "PostalAddress", "streetAddress": CFG["strasse"] if is_set(CFG["strasse"]) else "TODO",
                               "postalCode": CFG["plz"], "addressLocality": CFG["ort"], "addressRegion": CFG["bundesland"], "addressCountry": "DE"}
            data["areaServed"] = [{"@type": "City", "name": o} for o in CFG["einzugsgebiet"]]
            if all(is_set(t) for _, t in CFG["oeffnungszeiten"]): data["openingHours"] = opening_hours(CFG["oeffnungszeiten"])
            else: data.pop("openingHours", None)
            return '<script type="application/ld+json" data-ld="firma">\n' + json.dumps(data, ensure_ascii=False, indent=2) + "\n</script>"
        s = re.sub(r'<script type="application/ld\+json" data-ld="firma">\s*(\{.*?\})\s*</script>', ld, s, flags=re.S)
        # 3) i. G.-Schalter im statischen HTML
        if CFG.get("inGruendung"):
            s = re.sub(r'<span data-ig hidden>', '<span data-ig>', s)
            s = re.sub(r'<div data-ig-show hidden>', '<div data-ig-show>', s); s = re.sub(r'<div data-ig-hide>', '<div data-ig-hide hidden>', s)
        else:
            s = re.sub(r'<span data-ig>', '<span data-ig hidden>', s)
            s = re.sub(r'<div data-ig-show>', '<div data-ig-show hidden>', s); s = re.sub(r'<div data-ig-hide hidden>', '<div data-ig-hide>', s)
        # 3b) Optionale Zeilen (z. B. Straße im Footer) nur zeigen, wenn eingetragen
        def opt(m):
            key = m.group(1)
            return f'<span data-cfg-optional="{key}"' + ('' if is_set(CFG.get(key, "")) else ' hidden') + '>'
        s = re.sub(r'<span data-cfg-optional="([a-zA-Z]+)"(?: hidden)?>', opt, s)
        # 3c) Öffnungszeiten-Kasten nur zeigen, wenn alle Zeiten eingetragen sind
        hours_set = all(is_set(t) for _, t in CFG["oeffnungszeiten"])
        s = re.sub(r'<div class="card" data-cfg-hours-wrap(?: hidden)?>', '<div class="card" data-cfg-hours-wrap' + ('' if hours_set else ' hidden') + '>', s)
        zeilen = "".join(f"<tr><th scope='row'>{d}</th><td>{z}</td></tr>" for d, z in CFG["oeffnungszeiten"]).replace(" & ", " &amp; ")
        s = re.sub(r'(<tbody data-cfg-hours>).*?(</tbody>)', lambda m: m.group(1) + zeilen + m.group(2), s, flags=re.S)
        # 3d) Preise je Leistung: leer = „Preis auf Anfrage“, sonst „ab X € Einheit, inkl. MwSt.“
        def preis(m):
            p = CFG.get("preise", {}).get(m.group(2), {})
            ab = str(p.get("ab", "")).strip()
            txt = f'ab {ab} € {p.get("einheit", "")}, inkl. MwSt.' if is_set(ab) else "Preis auf Anfrage"
            return m.group(1) + txt + m.group(3)
        s = re.sub(r'(<p class="price-line" data-preis="([a-z-]+)">)[^<]*(</p>)', preis, s)
        # 3e) Orte als Satz („Rodgau, …, Langen und Frankfurt am Main“)
        orte = CFG.get("einzugsgebiet", [])
        if orte:
            satz = ", ".join(orte[:-1]) + " und " + orte[-1] if len(orte) > 1 else orte[0]
            s = re.sub(r'(<span data-cfg-places-text>)[^<]*(</span>)', lambda m: m.group(1) + satz + m.group(2), s)
            s = re.sub(r'(<ul class="places" data-cfg-places>).*?(</ul>)', lambda m: m.group(1) + "".join(f"<li>{o}</li>" for o in orte) + m.group(2), s)
        # 4) Fallback-Texte
        text = {"firmaKurz": CFG["firma"], "telefonAnzeige": CFG["telefonAnzeige"], "email": CFG["email"], "strasse": CFG["strasse"].replace("TODO ", ""),
                "plzOrt": f'{CFG["plz"]} {CFG["ort"]}', "bundesland": CFG["bundesland"], "region": CFG["region"], "instagramHandle": CFG["instagramHandle"],
                "geschaeftsfuehrer": CFG["geschaeftsfuehrer"].replace("TODO ", ""), "registergericht": CFG["registergericht"], "hrb": CFG["hrb"], "ustId": CFG["ustId"]}
        for k, v in text.items():
            s = re.sub(rf'(<(?:span|strong|h3) data-cfg="{k}"[^>]*>)[^<]*(</)', lambda m: m.group(1) + v + m.group(2), s)
        s = re.sub(r'href="tel:[^"]*" data-cfg-href="tel"', f'href="tel:{CFG["telefonLink"]}" data-cfg-href="tel"', s)
        s = re.sub(r'href="mailto:[^"]*" data-cfg-href="mail"', f'href="mailto:{CFG["email"]}" data-cfg-href="mail"', s)
        s = re.sub(r'href="https://wa\.me/[^"]*" data-cfg-href="whatsapp"', f'href="https://wa.me/{re.sub(r"[^0-9]", "", CFG["whatsappNummer"])}" data-cfg-href="whatsapp"', s)
        if s != o:
            open(path, "w", encoding="utf-8").write(s); changed += 1

# robots.txt + sitemap.xml
pages = ["", "reinigung/", "garten/", "handwerk/", "entruempelung/", "servicepakete/", "gewerbe/", "referenzen/", "ueber-uns/", "kontakt/", "impressum/", "datenschutz/", "agb/", "sitemap/"]
open(os.path.join(ROOT, "robots.txt"), "w").write(
    f"# robots.txt – {CFG['firma']}\n# Erzeugt von tools/apply-config.py aus js/config.js (indexierung = {str(index).lower()}).\n"
    + ("User-agent: *\nDisallow: /\n\n" if not index else "User-agent: *\nAllow: /\nDisallow: /danke/\n\n") + f"Sitemap: {base}sitemap.xml\n")
today = datetime.date.today().isoformat()
open(os.path.join(ROOT, "sitemap.xml"), "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{base}{u}</loc><lastmod>{today}</lastmod></url>\n" for u in pages) + "</urlset>\n")
print(f"Konfiguration übertragen: {changed} HTML-Dateien aktualisiert, robots.txt und sitemap.xml geschrieben. Indexierung: {'AN' if index else 'AUS (Testphase)'}, i. G.: {'an' if CFG.get('inGruendung') else 'aus'}.")
