/* ==========================================================================
   Arealwerk Plus – Haupt-Script
   Ohne Framework, ohne Abhängigkeiten. Setzt keine Cookies, kein Tracking.
   --------------------------------------------------------------------------
   Module:
   0. Konfiguration anwenden (js/config.js)
   1. Grundlagen (JS-Klasse, Jahr im Footer)
   2. Header & Navigation (Burger-Menü, Untermenü, Escape)
   3. Back-to-top
   4. Animationen (GSAP + ScrollTrigger, ruhig; aus bei „Bewegung reduzieren“)
   5. Vorher/Nachher-Slider (Regler + Scrollen)
   6. Karte mit Klick-zum-Laden, Danke-Seite
   7. Kontakt-Auswahl (Akkordeon)
   8. Formulare (Web3Forms + mailto-Fallback)
   9. Anfrage „Wobei können wir helfen?“ + „Was gerade ansteht“
   ========================================================================== */
(function () {
  "use strict";

  /* 0. Konfiguration ------------------------------------------------------ */
  var CFG = window.SITE_CONFIG || {};
  function isSet(v) { return typeof v === "string" && v.trim() !== "" && v.indexOf("TODO") !== 0; }
  function firma() { return (CFG.firma || "") + (CFG.inGruendung ? " i. G." : ""); }
  var WA_LINK = isSet(CFG.whatsappNummer) || CFG.whatsappNummer ? "https://wa.me/" + String(CFG.whatsappNummer).replace(/\D/g, "") : "";

  // Textwerte: <span data-cfg="telefonAnzeige"></span>
  var TEXT = {
    firma: firma(), firmaKurz: CFG.firma, marke: CFG.marke, slogan: CFG.slogan,
    telefonAnzeige: CFG.telefonAnzeige, email: CFG.email, instagramHandle: CFG.instagramHandle,
    strasse: CFG.strasse, plz: CFG.plz, ort: CFG.ort, bundesland: CFG.bundesland, region: CFG.region,
    plzOrt: [CFG.plz, CFG.ort].filter(Boolean).join(" "),
    geschaeftsfuehrer: CFG.geschaeftsfuehrer, registergericht: CFG.registergericht, hrb: CFG.hrb, ustId: CFG.ustId
  };
  // Platzhalter: "TODO [Text]" wird als "[Text]" angezeigt, ein nacktes "TODO" als "[folgt]"
  function shown(v) { v = String(v); return v === "TODO" ? "[folgt]" : v.replace(/^TODO\s*/, ""); }
  document.querySelectorAll("[data-cfg]").forEach(function (el) {
    var v = TEXT[el.getAttribute("data-cfg")];
    if (v !== undefined && v !== null) el.textContent = shown(v);
  });
  // Optionale Zeilen (z. B. Straße im Footer): nur zeigen, wenn der Wert eingetragen ist
  document.querySelectorAll("[data-cfg-optional]").forEach(function (el) {
    el.hidden = !isSet(CFG[el.getAttribute("data-cfg-optional")]);
  });
  // Links: <a data-cfg-href="tel|mail|whatsapp|instagram|google|calendly|flyer">
  var HREF = {
    tel: "tel:" + (CFG.telefonLink || ""), mail: "mailto:" + (CFG.email || ""), whatsapp: WA_LINK,
    instagram: CFG.instagram, google: CFG.googleBewertungLink, calendly: CFG.calendlyLink, flyer: CFG.flyerPfad
  };
  var REL = { google: true, calendly: true, flyer: true }; // nur anzeigen, wenn echter Wert gesetzt
  document.querySelectorAll("[data-cfg-href]").forEach(function (el) {
    var k = el.getAttribute("data-cfg-href");
    var v = HREF[k];
    if (REL[k] && !isSet(v)) { (el.closest("[data-cfg-wrap]") || el).hidden = true; return; }
    if (k === "flyer") v = (el.getAttribute("data-root") || "") + v;
    if (v) el.setAttribute("href", v);
    (el.closest("[data-cfg-wrap]") || el).hidden = false;
  });
  // „i. G.“-Schalter
  document.querySelectorAll("[data-ig]").forEach(function (el) { el.hidden = !CFG.inGruendung; });
  document.querySelectorAll("[data-ig-show]").forEach(function (el) { el.hidden = !CFG.inGruendung; });
  document.querySelectorAll("[data-ig-hide]").forEach(function (el) { el.hidden = !!CFG.inGruendung; });
  // Öffnungszeiten: Kasten erst zeigen, wenn alle Zeiten eingetragen sind
  var hoursSet = Array.isArray(CFG.oeffnungszeiten) && CFG.oeffnungszeiten.every(function (r) { return isSet(r[1]); });
  document.querySelectorAll("[data-cfg-hours-wrap]").forEach(function (el) { el.hidden = !hoursSet; });
  document.querySelectorAll("[data-cfg-hours]").forEach(function (tbl) {
    if (!Array.isArray(CFG.oeffnungszeiten)) return;
    tbl.innerHTML = CFG.oeffnungszeiten.map(function (r) {
      return "<tr><th scope='row'>" + r[0] + "</th><td>" + String(r[1]).replace(/^TODO\s*/, "") + "</td></tr>";
    }).join("");
  });
  // Einzugsgebiet
  document.querySelectorAll("[data-cfg-places]").forEach(function (ul) {
    if (!Array.isArray(CFG.einzugsgebiet)) return;
    ul.innerHTML = CFG.einzugsgebiet.map(function (o) { return "<li>" + o + "</li>"; }).join("");
  });
  // Einzugsgebiet als Satz: „Rodgau, Rödermark … und Frankfurt am Main“
  function listText(a) { return a.length > 1 ? a.slice(0, -1).join(", ") + " und " + a[a.length - 1] : (a[0] || ""); }
  document.querySelectorAll("[data-cfg-places-text]").forEach(function (el) {
    if (Array.isArray(CFG.einzugsgebiet)) el.textContent = listText(CFG.einzugsgebiet);
  });
  // Preise je Leistung: leer = „Preis auf Anfrage“, sonst „ab X € Einheit, inkl. MwSt.“
  function priceText(key) {
    var p = (CFG.preise || {})[key];
    if (!p || !isSet(String(p.ab || ""))) return "Preis auf Anfrage";
    return "ab " + p.ab + " € " + (p.einheit || "") + ", inkl. MwSt.";
  }
  document.querySelectorAll("[data-preis]").forEach(function (el) { el.textContent = priceText(el.getAttribute("data-preis")); });
  // Formular-Schlüssel
  document.querySelectorAll("input[name='access_key']").forEach(function (i) { if (CFG.web3formsKey) i.value = CFG.web3formsKey; });
  // Indexierung (Testphase): noindex sicherstellen, wenn ausgeschaltet
  var robots = document.querySelector("meta[name='robots']");
  if (robots && CFG.indexierung === false) robots.setAttribute("content", "noindex, nofollow");

  /* 1. Grundlagen --------------------------------------------------------- */
  document.documentElement.classList.remove("no-js");
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* 2. Header & Navigation ----------------------------------------------- */
  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  var toTop = document.querySelector(".to-top");

  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (toTop) toTop.classList.toggle("is-visible", y > 600);
  }
  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    document.body.style.overflow = open && window.innerWidth < 1100 ? "hidden" : "";
  }
  if (navToggle) navToggle.addEventListener("click", function () { setNav(navToggle.getAttribute("aria-expanded") !== "true"); });

  function closeSubs() {
    document.querySelectorAll(".nav-sub-toggle[aria-expanded='true']").forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
      var sub = document.getElementById(btn.getAttribute("aria-controls"));
      if (sub) sub.classList.remove("is-open");
    });
  }
  document.querySelectorAll(".nav-sub-toggle").forEach(function (btn) {
    var sub = document.getElementById(btn.getAttribute("aria-controls"));
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      if (sub) sub.classList.toggle("is-open", open);
    });
  });
  document.addEventListener("click", function (e) {
    if (window.innerWidth >= 1100 && !e.target.closest(".nav-list > li")) closeSubs();
  });
  if (nav) nav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (nav && nav.classList.contains("is-open")) { setNav(false); navToggle.focus(); }
    closeSubs();
  });
  window.addEventListener("resize", function () { if (window.innerWidth >= 1100) document.body.style.overflow = ""; });

  /* 3. Back-to-top ------------------------------------------------------- */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
      var top = document.getElementById("top");
      if (top) top.focus({ preventScroll: true });
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 4. Animationen ------------------------------------------------------ */
  // Inhalte sind ohne JavaScript immer sichtbar: GSAP setzt den Startzustand
  // erst hier. Bei „Bewegung reduzieren“ oder ohne GSAP gibt es keine Animation.
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  var animate = !!(gsap && ScrollTrigger) && !reduceMotion;
  if (animate) {
    gsap.registerPlugin(ScrollTrigger);
    var heroParts = document.querySelectorAll(".hero-anim");
    if (heroParts.length) gsap.from(heroParts, { y: 24, opacity: 0, duration: 0.9, ease: "power2.out", stagger: 0.12, clearProps: "transform,opacity" });
    var houseLines = document.querySelectorAll(".hero-house path");
    if (houseLines.length) gsap.from(houseLines, { strokeDashoffset: 1, duration: 1.8, ease: "power1.inOut", stagger: 0.08 });
    gsap.utils.toArray(".reveal").forEach(function (el) {
      if (el.closest("[hidden]")) return;
      gsap.from(el, { y: 28, opacity: 0, duration: 0.8, ease: "power2.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
  }

  /* 5. Vorher/Nachher-Slider --------------------------------------------- */
  document.querySelectorAll(".ba-frame").forEach(function (frame) {
    var range = frame.querySelector("input[type='range']");
    if (!range) return;
    function update() {
      frame.style.setProperty("--pos", range.value + "%");
      range.setAttribute("aria-valuetext", range.value + " % Vorher-Ansicht");
    }
    range.addEventListener("input", update);
    update();

    // Großer Vergleich auf der Startseite: folgt beim Scrollen, bis der Regler bedient wird
    if (animate && frame.closest("[data-ba-scroll]") && !frame.closest("[hidden]")) {
      var st = ScrollTrigger.create({
        trigger: frame, start: "top 80%", end: "bottom 30%", scrub: 0.6,
        onUpdate: function (self) { range.value = Math.round(90 - self.progress * 80); update(); }
      });
      ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
        range.addEventListener(ev, function () { st.kill(); }, { once: true });
      });
    }
  });

  /* 6. Karte, Danke-Seite ----------------------------------------------- */
  // Karte (OpenStreetMap) erst nach Klick laden – vorher keine Daten an Dritte.
  document.querySelectorAll("[data-map-src]").forEach(function (box) {
    var btn = box.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.src = box.getAttribute("data-map-src");
      iframe.title = box.getAttribute("data-map-title") || "Karte";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer";
      box.innerHTML = "";
      box.appendChild(iframe);
    });
  });

  // Danke-Seite: Hinweistext je nach Formular (?typ=rueckruf|besichtigung|vertrag)
  var params = new URLSearchParams(window.location.search);
  var typ = params.get("typ");
  if (typ) {
    document.querySelectorAll("[data-typ='" + typ + "']").forEach(function (el) { el.hidden = false; });
    if (typ === "rueckruf") document.querySelectorAll("[data-typ='default']").forEach(function (el) { el.hidden = true; });
  }

  /* 7. Kontakt-Auswahl (Akkordeon) --------------------------------------- */
  var BEREICHE = { reinigung: "Reinigung", garten: "Garten- & Grünflächenpflege", handwerk: "Handwerkerservice", vertrag: "Servicepaket / Wartungsvertrag" };
  var bereich = params.get("bereich");

  document.querySelectorAll("[data-contact-chooser]").forEach(function (chooser) {
    var cards = chooser.querySelectorAll(".choice");
    function openCard(card, focus, scroll) {
      cards.forEach(function (c) {
        var on = c === card;
        c.classList.toggle("is-open", on);
        c.querySelector(".choice-head").setAttribute("aria-expanded", String(on));
        var panel = c.querySelector(".choice-panel");
        panel.hidden = !on;            // für Screenreader/No-CSS
        requestAnimationFrame(function () { c.classList.toggle("is-expanded", on); });
      });
      if (!card) return;
      if (scroll && window.innerWidth < 900) {
        setTimeout(function () { card.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80);
      }
      if (focus) {
        var first = card.querySelector(".choice-panel input:not([type=hidden]):not([type=checkbox]):not([type=radio]), .choice-panel select, .choice-panel textarea, .choice-panel a.btn");
        if (first) setTimeout(function () { first.focus({ preventScroll: !scroll }); }, 350);
      }
    }
    cards.forEach(function (c) {
      var head = c.querySelector(".choice-head");
      head.addEventListener("click", function () {
        openCard(c.classList.contains("is-open") ? null : c, true, true);
      });
    });
    // Startzustand: ?bereich=… oder #anfrage → Karte 3; sonst data-default (z. B. 2 auf der Startseite)
    var wantDetails = bereich || params.get("besichtigung") || window.location.hash === "#anfrage";
    var def = chooser.getAttribute("data-default");
    var start = wantDetails ? chooser.querySelector(".choice[data-choice='details']") : (def ? chooser.querySelector(".choice[data-choice='" + def + "']") : null);
    openCard(start, !!wantDetails, !!wantDetails);
    if (bereich && BEREICHE[bereich]) {
      chooser.querySelectorAll("select[name='leistungsbereich']").forEach(function (sel) { sel.value = BEREICHE[bereich]; });
    }
  });

  // Nummer kopieren
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var txt = btn.getAttribute("data-copy");
      var done = function () { var o = btn.textContent; btn.textContent = "Kopiert ✓"; setTimeout(function () { btn.textContent = o; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, done); else done();
    });
  });

  // Optionaler Bereich „Besichtigungstermin wünschen“ im Hauptformular (?besichtigung=1 öffnet ihn)
  document.querySelectorAll("[data-visit-toggle]").forEach(function (cb) {
    var box = document.getElementById(cb.getAttribute("aria-controls"));
    if (params.get("besichtigung")) cb.checked = true;
    function upd() { if (box) box.hidden = !cb.checked; cb.setAttribute("aria-expanded", String(cb.checked)); }
    cb.addEventListener("change", upd); upd();
  });

  /* 8. Formulare --------------------------------------------------------- */
  // Versand über Web3Forms. Ist der Zugangsschlüssel noch "TODO…", öffnet sich
  // stattdessen das E-Mail-Programm des Besuchers mit allen Angaben (mailto).
  var MAX_FILE_MB = 5;

  function fieldLabel(form, name) {
    var el = form.querySelector("[name='" + name + "']");
    if (!el) return name;
    if (el.dataset.label) return el.dataset.label;
    var fs = el.closest("fieldset");
    if (fs && fs.querySelector("legend")) return fs.querySelector("legend").textContent.replace("*", "").replace("(Mehrfachauswahl)", "").trim();
    var lab = el.id && form.querySelector("label[for='" + el.id + "']");
    return lab ? lab.textContent.replace("*", "").trim() : name;
  }
  function buildMailBody(form) {
    var data = new FormData(form);
    var skip = ["access_key", "subject", "redirect", "from_name", "botcheck", "datenschutz"];
    var rows = {}, order = [];
    data.forEach(function (value, key) {
      if (skip.indexOf(key) > -1 || value instanceof File) return;
      if (!String(value).trim()) return;
      var label = fieldLabel(form, key);
      if (!rows[label]) { rows[label] = []; order.push(label); }
      rows[label].push(String(value));
    });
    var lines = order.map(function (k) { return k + ": " + rows[k].join(", "); });
    var hasFile = Array.prototype.some.call(form.querySelectorAll("input[type='file']"), function (f) { return f.files.length; });
    if (hasFile) lines.push("", "(Fotos bitte als Anhang an diese E-Mail anfügen.)");
    return lines.join("\n");
  }
  function showStatus(form, type, html) {
    var box = form.querySelector(".form-status");
    if (!box) return;
    box.className = "form-status is-visible is-" + type;
    box.innerHTML = html;
    box.focus();
  }
  function validate(form) {
    var ok = true, firstInvalid = null;
    form.querySelectorAll("[required]").forEach(function (el) {
      if (el.closest("[hidden]")) return; // ausgeblendete optionale Bereiche überspringen
      var valid = el.type === "checkbox" ? el.checked : el.checkValidity();
      el.setAttribute("aria-invalid", valid ? "false" : "true");
      var err = document.getElementById(el.id + "-error");
      if (err) err.textContent = valid ? "" : (el.dataset.error || "Bitte füllen Sie dieses Feld korrekt aus.");
      if (!valid && !firstInvalid) firstInvalid = el;
      if (!valid) ok = false;
    });
    form.querySelectorAll("fieldset[data-require-one]").forEach(function (fs) {
      if (fs.closest("[hidden]")) return;
      var checked = fs.querySelectorAll("input:checked").length > 0;
      var err = fs.querySelector(".field-error");
      if (err) err.textContent = checked ? "" : (fs.dataset.error || "Bitte wählen Sie mindestens eine Option aus.");
      if (!checked) { ok = false; if (!firstInvalid) firstInvalid = fs.querySelector("input"); }
    });
    form.querySelectorAll("input[type='file']").forEach(function (f) {
      var tooBig = Array.prototype.some.call(f.files, function (file) { return file.size > MAX_FILE_MB * 1024 * 1024; });
      var err = document.getElementById(f.id + "-error");
      if (err) err.textContent = tooBig ? "Bitte nur Dateien bis " + MAX_FILE_MB + " MB hochladen." : "";
      if (tooBig) { ok = false; if (!firstInvalid) firstInvalid = f; }
    });
    if (firstInvalid) firstInvalid.focus();
    return ok;
  }

  document.querySelectorAll("form.js-form").forEach(function (form) {
    var successUrl = new URL(form.getAttribute("data-success") || "danke/", window.location.href).href;
    var redirect = form.querySelector("[name='redirect']");
    if (redirect) redirect.value = successUrl; // für Versand ohne JavaScript
    form.setAttribute("novalidate", "");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(form)) { showStatus(form, "error", "Bitte prüfen Sie die markierten Felder."); return; }

      var key = (form.querySelector("[name='access_key']") || {}).value || "";
      var mailto = CFG.email || form.getAttribute("data-mailto");
      var subject = (form.querySelector("[name='subject']") || {}).value || "Anfrage über die Webseite";
      var mailHref = "mailto:" + mailto + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(buildMailBody(form));

      if (!isSet(key)) {
        window.location.href = mailHref;
        showStatus(form, "info", "Ihr E-Mail-Programm wurde geöffnet. Bitte senden Sie die vorbereitete Nachricht ab. Falls sich nichts öffnet, schreiben Sie uns direkt an <a href=\"mailto:" + mailto + "\">" + mailto + "</a>.");
        return;
      }
      var btn = form.querySelector("[type='submit']");
      var label = btn.innerHTML;
      btn.disabled = true;
      btn.textContent = "Wird gesendet …";
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (res) { return res.json().then(function (json) { return { ok: res.ok, json: json }; }); })
        .then(function (r) {
          if (r.ok && r.json.success) window.location.href = successUrl;
          else throw new Error(r.json.message || "Fehler");
        })
        .catch(function () {
          btn.disabled = false;
          btn.innerHTML = label;
          showStatus(form, "error", "Die Nachricht konnte gerade nicht gesendet werden. Bitte <a href=\"" + mailHref + "\">senden Sie sie per E-Mail</a> oder rufen Sie uns an.");
        });
    });
    form.addEventListener("input", function (e) {
      var el = e.target;
      if (el.getAttribute("aria-invalid") === "true" && (el.type === "checkbox" ? el.checked : el.checkValidity())) {
        el.setAttribute("aria-invalid", "false");
        var err = document.getElementById(el.id + "-error");
        if (err) err.textContent = "";
      }
    });
  });

  // Vertragsanfrage: Feld „Firma“ nur zeigen, wenn Firma oder Hausverwaltung gewählt ist
  document.querySelectorAll("[data-firma-field]").forEach(function (f) {
    var form = f.closest("form");
    function upd() { var c = form.querySelector("input[name='kundentyp']:checked"); f.hidden = !c || c.value === "Privat"; }
    form.querySelectorAll("input[name='kundentyp']").forEach(function (r) { r.addEventListener("change", upd); });
    upd();
  });

  /* 9. Anfrage „Wobei können wir helfen?“ -------------------------------- */
  // Ein Schritt pro Ansicht, Zurück jederzeit, Auswahl bleibt erhalten.
  // Nichts wird gespeichert oder in die Adresszeile geschrieben.
  var wizard = document.querySelector("[data-wizard]");
  if (wizard) {
    var fallback = document.querySelector("[data-hilfe-fallback]");
    if (fallback) fallback.hidden = true;
    wizard.hidden = false;

    var AREA_NAMES = { reinigung: "Reinigung", garten: "Garten", handwerk: "Handwerk", unsicher: "Noch offen" };
    var steps = { 1: wizard.querySelector('[data-step="1"]'), 2: wizard.querySelector('[data-step="2"]'), 3: wizard.querySelector('[data-step="3"]'), 4: wizard.querySelector('[data-step="4"]'), fertig: wizard.querySelector('[data-step="fertig"]') };
    var count = wizard.querySelector("[data-wizard-count]");
    var bars = wizard.querySelectorAll(".wizard-progress li");
    var state = { step: 1, bereich: "" };
    var waNumber = isSet(CFG.whatsappNummer) ? String(CFG.whatsappNummer).replace(/\D/g, "") : "";
    var orte = Array.isArray(CFG.einzugsgebiet) ? CFG.einzugsgebiet : [];
    var $ = function (sel) { return wizard.querySelector(sel); };

    // Orte vorschlagen
    var dl = $("#wz-orte");
    orte.forEach(function (o) { var opt = document.createElement("option"); opt.value = o; dl.appendChild(opt); });
    if (waNumber) $("[data-wa]").hidden = false;
    // Solange kein Web3Forms-Schlüssel eingetragen ist, ist WhatsApp der sichere Weg und steht oben
    if (!isSet(CFG.web3formsKey)) {
      var cbBtn = $('[data-send="rueckruf"]'), waBtn = $('[data-send="whatsapp"]');
      cbBtn.lastChild.textContent = " Per E-Mail senden";
      var mailIcon = document.querySelector('svg[data-icon="envelope-simple"], svg[data-icon="envelope"]');
      if (mailIcon) cbBtn.replaceChild(mailIcon.cloneNode(true), cbBtn.querySelector("svg"));
      if (waNumber) {
        cbBtn.classList.replace("btn--gold", "btn--ghost"); waBtn.classList.replace("btn--ghost", "btn--gold");
        $(".wizard-send").insertBefore($("[data-wa]"), cbBtn);
      }
    }

    function show(step, focus) {
      Object.keys(steps).forEach(function (k) { steps[k].hidden = String(k) !== String(step); });
      state.step = step;
      var n = step === "fertig" ? 4 : step;
      count.textContent = step === "fertig" ? "Ihre Anfrage" : "Schritt " + n + " von 4";
      bars.forEach(function (b, i) { b.classList.toggle("is-done", i < n); });
      var panel = steps[step];
      if (animate) gsap.fromTo(panel, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform,opacity" });
      if (focus !== false) {
        var h = panel.querySelector("h3");
        h.focus({ preventScroll: true });
        var top = wizard.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.5) wizard.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    }

    function setArea(key) {
      state.bereich = key;
      wizard.querySelectorAll("[data-bereich]").forEach(function (b) { if (b.hasAttribute("aria-pressed")) b.setAttribute("aria-pressed", String(b.getAttribute("data-bereich") === key)); });
      wizard.querySelectorAll("[data-gruppe]").forEach(function (g) { g.hidden = key !== "unsicher" && g.getAttribute("data-gruppe") !== key; });
      wizard.classList.toggle("is-unsicher", key === "unsicher");
    }

    function preselect(bereich, leistung, anderes) {
      if (!AREA_NAMES[bereich]) return;
      setArea(bereich);
      if (leistung) { var cb = wizard.querySelector('input[data-key="' + leistung + '"]'); if (cb) cb.checked = true; }
      if (anderes) { $("[data-other]").checked = true; $("#wz-anderes").value = anderes; }
      updateOther();
      show(2, false);
    }

    function updateOther() { $("[data-other-field]").hidden = !$("[data-other]").checked; }
    $("[data-other]").addEventListener("change", function () { updateOther(); if (this.checked) $("#wz-anderes").focus(); });

    function err(id, msg) { var e = document.getElementById(id); if (e) e.textContent = msg || ""; return !msg; }
    function visibleChecked() {
      return Array.prototype.filter.call(wizard.querySelectorAll('[data-gruppe] input[name="leistung"]:checked'), function (cb) { return !cb.closest("[data-gruppe]").hidden; });
    }

    // Ort: im Einsatzgebiet? Nie abweisen.
    var ortInput = $("#wz-ort"), ortHint = $("[data-ort-hint]");
    function norm(t) { return t.toLowerCase().replace(/ß/g, "ss").replace(/[^a-zäöü0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
    function ortStatus() {
      var v = norm(ortInput.value);
      if (!v) { ortHint.textContent = ""; ortHint.className = "ort-hint"; return; }
      // Postleitzahl zählt zuerst; sonst ganzer Ortsname (nicht „Langen“ in „Langenselbold“) oder dessen Anfang
      var plz = (v.match(/\b\d{5}\b/) || [])[0], name = v.replace(/\d+/g, " ").replace(/\s+/g, " ").trim();
      if (!plz && /^\d+$/.test(v)) { ortHint.textContent = ""; ortHint.className = "ort-hint"; return; } // PLZ noch nicht vollständig
      var inside = plz
        ? (CFG.einzugsgebietPlz || []).some(function (p) { return plz.indexOf(p) === 0; })
        : orte.concat(CFG.ortsteile || []).some(function (o) { o = norm(o); return (" " + name + " ").indexOf(" " + o + " ") > -1 || (name.length >= 4 && (o + " ").indexOf(name) === 0); });
      ortHint.textContent = inside ? "Hier sind wir im Einsatz." : "Fragen Sie gern an, wir prüfen das.";
      ortHint.className = "ort-hint " + (inside ? "is-inside" : "is-outside");
    }
    ortInput.addEventListener("input", ortStatus);
    ortInput.addEventListener("change", ortStatus);

    function check(step) {
      if (step === 2) {
        var other = $("[data-other]").checked, otherText = $("#wz-anderes").value.trim();
        if (!visibleChecked().length && !other) return err("ws2-error", "Bitte tippen Sie mindestens einen Punkt an.");
        if (other && !otherText) { $("#wz-anderes").focus(); return err("ws2-error", "Bitte beschreiben Sie kurz, was wir erledigen dürfen."); }
        return err("ws2-error", "");
      }
      if (step === 3) {
        var ok1 = err("wz-ort-error", ortInput.value.trim() ? "" : "Bitte geben Sie Ort oder PLZ an.");
        var ok2 = err("wz-wann-error", wizard.querySelector('input[name="wann"]:checked') ? "" : "Bitte wählen Sie, wann es losgehen soll.");
        ortInput.setAttribute("aria-invalid", String(!ok1));
        if (!ok1) ortInput.focus(); else if (!ok2) wizard.querySelector('input[name="wann"]').focus();
        return ok1 && ok2;
      }
      return true;
    }
    function checkContact(withPhone) {
      var name = $("#wz-name"), tel = $("#wz-tel"), ok = $("#wz-dsgvo");
      var a = err("wz-name-error", name.value.trim() ? "" : "Bitte geben Sie Ihren Namen an.");
      var b = !withPhone || err("wz-tel-error", /\d{5,}/.test(tel.value.replace(/\D/g, "")) ? "" : "Bitte geben Sie eine Telefonnummer an, unter der wir Sie erreichen.");
      if (!withPhone) err("wz-tel-error", "");
      var c = err("wz-dsgvo-error", ok.checked ? "" : "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.");
      name.setAttribute("aria-invalid", String(!a)); tel.setAttribute("aria-invalid", String(!b));
      var first = !a ? name : !b ? tel : !c ? ok : null;
      if (first) first.focus();
      return a && b && c;
    }

    // Zusammenfassung (für WhatsApp, E-Mail und die Abschlussansicht)
    function summary() {
      var leist = visibleChecked().map(function (cb) { return cb.value; });
      if ($("[data-other]").checked && $("#wz-anderes").value.trim()) leist.push("Etwas anderes: " + $("#wz-anderes").value.trim());
      var wann = wizard.querySelector('input[name="wann"]:checked');
      return [
        ["Bereich", AREA_NAMES[state.bereich] || ""], ["Was", leist.join(", ")], ["Ort", ortInput.value.trim()],
        ["Wann", wann ? wann.value : ""], ["Name", $("#wz-name").value.trim()], ["Telefon", $("#wz-tel").value.trim()]
      ].filter(function (r) { return r[1]; });
    }
    function summaryText() { return summary().map(function (r) { return r[0] + ": " + r[1]; }).join("\n"); }
    function finish(note) {
      var dlist = $("[data-summary]"); dlist.innerHTML = "";
      summary().forEach(function (r) {
        var dt = document.createElement("dt"), dd = document.createElement("dd");
        dt.textContent = r[0]; dd.textContent = r[1]; dlist.appendChild(dt); dlist.appendChild(dd);
      });
      // note = der Kunde muss die Nachricht noch selbst absenden
      $("#wsd").textContent = note ? "Fast geschafft!" : "Danke! Ihre Anfrage ist da.";
      $("[data-done-lead]").textContent = note ? "Sobald Ihre Nachricht da ist, melden wir uns innerhalb von 24 Stunden an Werktagen." : "Wir melden uns innerhalb von 24 Stunden an Werktagen.";
      $("[data-done-note]").textContent = note || "";
      show("fertig");
    }
    var status = $("[data-wizard-status]");
    function showStatus(html, type) { status.className = "form-status is-visible is-" + type; status.innerHTML = html; status.focus(); }

    // Navigation
    wizard.querySelectorAll("[data-bereich]").forEach(function (btn) {
      btn.addEventListener("click", function () { setArea(btn.getAttribute("data-bereich")); show(2); });
    });
    wizard.querySelectorAll("[data-next]").forEach(function (btn) {
      btn.addEventListener("click", function () { if (check(state.step)) show(state.step + 1); });
    });
    wizard.querySelectorAll("[data-back]").forEach(function (btn) {
      btn.addEventListener("click", function () { show(Math.max(1, state.step - 1)); });
    });
    wizard.addEventListener("submit", function (e) { e.preventDefault(); });
    // Fehlermeldung verschwindet, sobald etwas ausgewählt oder geändert wurde
    steps[2].addEventListener("input", function () { err("ws2-error", ""); });
    steps[3].addEventListener("input", function (e) { err(e.target === ortInput ? "wz-ort-error" : "wz-wann-error", ""); });
    wizard.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.matches("input[type=text], input[type=tel]")) {
        e.preventDefault();
        if (state.step < 4) { if (check(state.step)) show(state.step + 1); }
      }
    });
    $("[data-reset]").addEventListener("click", function () {
      wizard.reset(); setArea(""); updateOther(); ortStatus(); status.className = "form-status"; status.textContent = "";
      wizard.querySelectorAll(".field-error").forEach(function (e) { e.textContent = ""; });
      show(1);
    });

    // Senden per WhatsApp: fertiger Text, Fotos kann man dort anhängen
    wizard.querySelector('[data-send="whatsapp"]').addEventListener("click", function () {
      if (!checkContact(false)) return;
      var text = "Hallo Arealwerk Plus, ich habe eine Anfrage über die Webseite:\n" + summaryText();
      var url = "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(text);
      // Ohne "noopener"-Parameter: damit liefert window.open immer null und die Seite würde zusätzlich weggeleitet
      var win = window.open(url, "_blank");
      if (win) win.opener = null; else window.location.href = url;
      finish("Bitte senden Sie die vorbereitete Nachricht in WhatsApp ab. Fotos können Sie dort direkt anhängen.");
    });

    // Rückruf: Web3Forms; ohne Schlüssel öffnet sich das E-Mail-Programm
    wizard.querySelector('[data-send="rueckruf"]').addEventListener("click", function () {
      if (!checkContact(true)) return;
      if (wizard.querySelector('[name="botcheck"]').checked) return; // Spam
      var subject = "Rückruf-Anfrage: " + (AREA_NAMES[state.bereich] || "Anfrage");
      var key = CFG.web3formsKey;
      var mailto = "mailto:" + CFG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(summaryText());
      if (!isSet(key)) {
        window.location.href = mailto;
        finish("Ihr E-Mail-Programm wurde geöffnet. Bitte senden Sie die vorbereitete Nachricht ab.");
        return;
      }
      var fd = new FormData();
      fd.append("access_key", key); fd.append("subject", subject); fd.append("from_name", "Webseite Arealwerk Plus");
      summary().forEach(function (r) { fd.append(r[0], r[1]); });
      fd.append("Datenschutz", "akzeptiert");
      var btn = this, label = btn.innerHTML;
      btn.disabled = true; btn.textContent = "Wird gesendet …";
      fetch("https://api.web3forms.com/submit", { method: "POST", body: fd, headers: { Accept: "application/json" } })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (!j.success) throw new Error(); finish(""); })
        .catch(function () { showStatus("Die Anfrage konnte gerade nicht gesendet werden. Bitte <a href=\"" + mailto + "\">senden Sie sie per E-Mail</a> oder rufen Sie uns an.", "error"); })
        .then(function () { btn.disabled = false; btn.innerHTML = label; });
    });

    // Nach-oben-Knopf ausblenden, solange die Anfrage im Blick ist (er würde „Weiter“ verdecken)
    if (toTop && "IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { toTop.classList.toggle("is-covering", en[0].isIntersecting); }).observe(wizard);
    }

    // Vorauswahl von Unterseiten: /?bereich=reinigung#hilfe
    if (params.get("bereich")) preselect(params.get("bereich"), params.get("leistung"));
    window.arealwerkAnfrage = preselect;
  }

  // „Was gerade ansteht“: drei Vorschläge passend zur Jahreszeit
  var seasonBox = document.querySelector("[data-season]");
  if (seasonBox && CFG.saison) {
    var m = new Date().getMonth();
    var key = m <= 1 || m === 11 ? "winter" : m <= 4 ? "fruehling" : m <= 7 ? "sommer" : "herbst";
    var THEME = { reinigung: "theme-blue", garten: "theme-green", handwerk: "theme-gold" };
    var list = seasonBox.querySelector("[data-season-list]");
    (CFG.saison[key] || []).forEach(function (item) {
      if (item.leistung === "garten-winterdienst" && !CFG.winterdienst) item = item.ersatz;
      if (!item) return;
      var li = document.createElement("li"), b = document.createElement("button");
      b.type = "button"; b.className = "season-item " + (THEME[item.bereich] || "");
      b.innerHTML = '<span class="season-dot" aria-hidden="true"></span><span class="season-name"></span><span class="season-go">Anfragen</span>';
      b.querySelector(".season-name").textContent = item.titel;
      b.addEventListener("click", function () {
        if (window.arealwerkAnfrage) window.arealwerkAnfrage(item.bereich, item.leistung, item.anderes);
        var w = document.querySelector("[data-wizard]");
        w.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        w.querySelector('[data-step="2"] h3').focus({ preventScroll: true });
      });
      li.appendChild(b); list.appendChild(li);
    });
    seasonBox.setAttribute("data-season-key", key);
    seasonBox.hidden = !list.children.length;
  }
})();
