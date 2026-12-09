/**
 * Sidebar translations for the demo.
 *
 * The English copy lives in index.html; every translatable node carries a
 * `data-i18n="key"` attribute (or `data-i18n-title` / `data-i18n-aria` for
 * those attributes). Switching to "de" swaps in the strings below; switching
 * back to "en" restores whatever was in the markup on load.
 *
 * The language choice is remembered in localStorage so a reload keeps it.
 */
const I18n = (function () {
  // English is the copy in the markup (the fallback); German is what the
  // Porsche demo opens in until someone picks another language.
  const DEFAULT_LANG = "en";
  const INITIAL_LANG = "de";
  // New key for the Porsche demo, so an "en" saved by the original demo on
  // the same browser does not override the German default.
  const STORAGE_KEY = "porscheDemoLang";

  const STRINGS = {
    de: {
      /* ---- Boost performance ---- */
      "boost.title": "Performance steigern",
      "boost.lede":
        "Steigern Sie die Conversion um ca. 5 % mit intelligenten, lokalen Zahlungsvoreinstellungen für jeden Kunden. Akzeptieren Sie globale Zahlungsmethoden ab dem ersten Tag. Flow optimiert automatisch nach Währung, Gerät und mehr.",
      "boost.stat1.label":
        "weniger Authentifizierungsanfragen mit Flow im Vergleich zur API",
      "boost.stat2.label":
        "weniger abgelaufene 3DS-Prüfungen mit Flow im Vergleich zur API",
      "boost.tryLabel": "Testen Sie verschiedene Zahlungsszenarien",
      "boost.tryNote":
        "Probieren Sie den Checkout rechts aus. Wechseln Sie die Zahlungsmethode, geben Sie unterschiedliche Daten ein und senden Sie ab, um zu sehen, wie Flow Fehler behandelt und in Echtzeit reagiert.",

      /* ---- Go global ---- */
      "global.title": "Mit wenigen Klicks international",
      "global.lede":
        "Aktivieren Sie sofort über 42 globale alternative Zahlungsmethoden, ohne eine Zeile Code zu schreiben – mit einer einzigen Integration.",
      "global.stat1.label":
        "Zahlungsmethoden, automatisch sortiert und gefiltert nach Standort des Käufers, Währung und Gerät",
      "global.stat2.label":
        "Sprachen, um lokale Zahlungsmethoden über eine einzige Integration anzubieten",
      "global.exploreLabel": "Lokale Zahlungsmethoden entdecken",

      /* ---- Brand it your way ---- */
      "brand.title": "Ganz in Ihrem Markenauftritt",
      "brand.lede":
        "Ein Checkout, der aussieht und sich anfühlt wie Ihre Marke. Passen Sie Schriften, Farben, Rahmen, Icons und Dutzende weiterer Eigenschaften an Ihre Marke an.",
      "brand.stat1.label": "Individuell konfigurierbare Stiloptionen",
      "brand.samplesLabel": "Porsche-Theme",
      "customize.title": "Checkout live anpassen",
      "customize.reset": "Zurücksetzen",
      "customize.orderLabel": "Zahlungsmethoden sortieren",
      "customize.orderHint":
        "Ziehen Sie eine Zeile – oder nutzen Sie die Pfeile –, um paymentMethodOrder festzulegen.",
      "customize.cardholderLabel": "Name des Karteninhabers",
      "customize.cardholder.top": "Oben",
      "customize.cardholder.bottom": "Unten",
      "customize.cardholder.hidden": "Ausgeblendet",
      "customize.payButtonLabel": "Bezahl-Button",
      "customize.payButton.show": "Anzeigen",
      "customize.payButton.hide": "Ausblenden",
      "customize.layoutLabel": "Einbindungs-Layout",
      "customize.layout.default": "Standard",
      "customize.layout.custom": "Eigene Divs",
      "customize.layoutNote":
        "Jede Zahlungsmethode ist jetzt eine eigene Komponente in einem eigenen Div – ziehen Sie die Kopfzeilen in der Vorschau, um sie neu anzuordnen. Methoden, die nur im Akkordeon existieren (wie Klarna), werden nicht angezeigt.",

      /* ---- A smarter way to pay ---- */
      "smarter.title": "Intelligenter bezahlen",
      "smarter.lede":
        "Mit Remember Me speichern Käufer ihre Kartendaten einmal und bezahlen danach in Sekunden im gesamten Checkout.com-Netzwerk – auch beim allerersten Einkauf bei Ihnen.",
      "smarter.stat1.value": "Bis zu 7 Pp.",
      "smarter.stat1.label": "Höhere Akzeptanzrate bei wiederkehrenden Käufern",
      "smarter.stat2.value": "9 von 10",
      "smarter.stat2.label":
        "Remember-Me-Nutzer bezahlen damit, sobald sie es wieder sehen",
      "smarter.enableLabel": "Remember Me aktivieren",
      "smarter.mode.checkbox": "Checkbox",
      "smarter.mode.embedded": "Eingebettet",
      "smarter.journeyLabel": "Customer Journey wählen",
      "smarter.journey.new": "Neukunde",
      "smarter.journey.returning": "Wiederkehrender Kunde",

      /* ---- Simplify compliance ---- */
      "compliance.title": "Compliance vereinfachen",
      "compliance.lede":
        "Erfüllen Sie Zertifizierungsstandards ohne zusätzlichen Aufwand. Flow erfasst und tokenisiert Kartendaten in von Checkout.com verwalteten Komponenten, hält 3DS und Betrugsprävention standardmäßig aktiv und hilft, Ihren PCI-Umfang zu reduzieren – ohne zusätzliche Integration.",
      "compliance.check1":
        "PCI DSS by Design – reduzieren Sie Ihren Umfang in Richtung SAQ A",
      "compliance.check2": "3D Secure und Kartenvalidierung sofort einsatzbereit",
      "compliance.check3": "Device Fingerprinting erkennt und verhindert Betrug",
      "compliance.badge.pci.alt": "PCI-DSS-konform",
      "compliance.badge.encrypted": "Verschlüsselte Zahlung",

      /* ---- Porsche scene (preview panel) ---- */
      "porsche.menu": "Menü",
      "porsche.eyebrow": "Online-Reservierung",
      "porsche.sub":
        "Reservieren Sie Ihren Porsche ganz entspannt. Eine Reservierungsanzahlung sichert Ihre Konfiguration bei Ihrem Porsche Zentrum.",
      "porsche.model.macan": "Macan Elektro",

      /* ---- Preview panel: own pay button + Remember Me walkthrough ---- */
      "pay.now": "Jetzt bezahlen",
      "pay.note1": "Ihr eigener Button –",
      "pay.note2": "dann",
      "rmHint.title": "Remember Me in Aktion",
      "rmHint.click": "Klicken Sie auf",
      "rmHint.enter": "Geben Sie",
      "rmHint.enterEnd": "ein, um auf gespeicherte Karten zuzugreifen",
      "rmHint.noteTitle": "Hinweis:",
      "rmHint.restart": "Um die Demo neu zu starten, klicken Sie einfach auf",

      /* ---- Misc ---- */
      "aria.toggleMenu": "Menü ein-/ausblenden",
      "aria.selectCountry": "Land auswählen",
      "aria.selectTheme": "Theme auswählen",
      "country.pending": "%s – Session-Konfiguration folgt in Kürze",
      "lang.label": "Sprache",
    },
  };

  let currentLang = DEFAULT_LANG;
  const listeners = [];
  // Whatever the markup shipped with, so switching back to English is exact.
  const fallbacks = new Map();

  function originals(el, attr, read) {
    if (!fallbacks.has(el)) fallbacks.set(el, {});
    const store = fallbacks.get(el);
    if (!(attr in store)) store[attr] = read();
    return store[attr];
  }

  /** Translate `key`, falling back to English (i.e. to `fallback`). */
  function t(key, fallback) {
    const dict = STRINGS[currentLang];
    return (dict && dict[key]) || fallback || key;
  }

  function apply(root) {
    const scope = root || document;

    scope.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const original = originals(el, "text", () => el.textContent);
      el.textContent = t(key, original);
    });

    scope.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.dataset.i18nTitle;
      const original = originals(el, "title", () => el.getAttribute("title"));
      el.setAttribute("title", t(key, original));
    });

    scope.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      const original = originals(el, "aria", () =>
        el.getAttribute("aria-label"),
      );
      el.setAttribute("aria-label", t(key, original));
    });

    scope.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.dataset.i18nAlt;
      const original = originals(el, "alt", () => el.getAttribute("alt"));
      el.setAttribute("alt", t(key, original));
    });
  }

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    const known = Boolean(STRINGS[lang]) || lang === DEFAULT_LANG;
    const next = known ? lang : DEFAULT_LANG;
    currentLang = next;

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (err) {
      /* private browsing — the choice just won't persist */
    }

    document.documentElement.lang = next;

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      const active = btn.dataset.lang === next;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    apply();
    listeners.forEach((fn) => fn(next));
  }

  /** Run `fn` whenever the language changes (for JS-rendered copy). */
  function onChange(fn) {
    listeners.push(fn);
  }

  function storedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && (STRINGS[saved] || saved === DEFAULT_LANG)) return saved;
    } catch (err) {
      /* ignore */
    }
    return INITIAL_LANG;
  }

  function init() {
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });

    setLang(storedLang());
  }

  return { init, apply, setLang, getLang, onChange, t };
})();

window.I18n = I18n;
