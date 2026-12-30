// Saisonales Verlagssymbol: vom 1. Dezember bis einschliesslich 15. Januar
// ersetzt das Weihnachtssymbol ueberall das normale Symbol /img/webicon.png
// (Browser-Tab, Kopf- und Fusszeile, Kalender, Ersatzbilder). Auch spaeter
// per Skript eingesetzte Bilder werden erfasst. Eingebunden in jeder Seite.
(function () {
  const heute = new Date();
  const monat = heute.getMonth() + 1;
  const weihnachtszeit = monat === 12 || (monat === 1 && heute.getDate() <= 15);   // ab 16. Januar wieder das normale Symbol
  if (!weihnachtszeit) return;

  const NORMAL = "/img/webicon.png";
  const SAISON = "/img/webicon-weihnachten.png?v=2";

  function tauschen(el) {
    const attr = el.tagName === "LINK" ? "href" : "src";
    const wert = el.getAttribute(attr);
    if (wert && wert.split("?")[0].endsWith(NORMAL)) el.setAttribute(attr, SAISON);
  }
  function alleTauschen(wurzel) {
    wurzel.querySelectorAll('img[src*="webicon.png"], link[href*="webicon.png"]').forEach(tauschen);
  }

  alleTauschen(document);
  new MutationObserver(eintraege => {
    for (const e of eintraege) {
      if (e.type === "attributes") { tauschen(e.target); continue; }
      e.addedNodes.forEach(n => {
        if (n.nodeType !== 1) return;
        if (n.matches('img, link')) tauschen(n);
        alleTauschen(n);
      });
    }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src", "href"] });
})();
