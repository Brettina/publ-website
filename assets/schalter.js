// Abgeschaltete Tabs ausblenden (Schalter im Cloudflare-Dashboard, siehe
// functions/api/schalter.js). Abgeschaltete Tabs verschwinden aus der
// Kopfzeile; wer die Seite direkt aufruft, sieht einen Hinweis.
// Geladen von site.js (gemeinsame Kopfzeile) und vom Webshop.
// Ist der Schalter nicht erreichbar, bleibt alles eingeschaltet.
(function () {
  const TABS = ["blog", "archiv", "webshop", "gestalten", "autoren"];   // die Startseite ist nicht abschaltbar
  fetch("/api/schalter")
    .then(r => (r.ok ? r.json() : { aus: [] }))
    .then(({ aus }) => {
      aus = (aus || []).filter(t => TABS.includes(t));
      if (!aus.length) return;
      const istAus = pfad => aus.some(t => pfad.startsWith(`/webpages/${t}/`));
      document.querySelectorAll(".nav-list a[href]").forEach(a => {
        if (istAus(new URL(a.href, location.href).pathname)) a.closest("li").hidden = true;
      });
      if (!istAus(location.pathname)) return;
      const main = document.querySelector("main");
      if (main) {
        main.innerHTML = '<section class="section" style="text-align:center; padding:60px 20px;">' +
          "<h1>Vorübergehend nicht verfügbar</h1>" +
          "<p>Dieser Bereich ist gerade abgeschaltet. Bitte schauen Sie später wieder vorbei.</p>" +
          '<p><a class="button" href="/">Zur Startseite</a></p></section>';
      }
      document.querySelectorAll(".gs-kasse").forEach(e => e.remove());   // festes Preisfeld im Tab Gestalten
    })
    .catch(() => {});
})();
