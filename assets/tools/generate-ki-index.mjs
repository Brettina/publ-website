// assets/tools/generate-ki-index.mjs
//
// Erzeugt /llms.txt (Kurzbeschreibung fuer KI-Systeme) und /sitemap.xml aus
// denselben Daten, die die Webseite anzeigt. Nichts davon wird von Hand
// gepflegt: Bereiche aus assets/tags.js (BEREICHE), Autoren aus
// assets/author-index.json + assets/author/<slug>.json (Feld "kurz"),
// Werke aus assets/work-index.json, Beitraege aus
// assets/work/blog/blog-index.json, Leistungsbereiche aus index.html.
//
// Laeuft automatisch am Ende von generate-blog-feed.mjs, kann aber auch
// allein gestartet werden: node assets/tools/generate-ki-index.mjs
// Versteckte oder noch nicht veroeffentlichte Werke (hidden, published in
// der Zukunft) erscheinen nicht.

import { promises as fs } from "fs";
import path from "path";
import vm from "vm";
import { pathToFileURL } from "url";

const ROOT = process.cwd();
const SITE = "https://publish-lohr.com";

const readJson = async (p, fallback) => {
  try { return JSON.parse(await fs.readFile(path.join(ROOT, p), "utf8")); } catch { return fallback; }
};
const readText = async (p) => {
  try { return await fs.readFile(path.join(ROOT, p), "utf8"); } catch { return ""; }
};
const stripTags = (s) => String(s || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const today = new Date().toISOString().slice(0, 10);

async function loadTagsTable() {
  // tags.js ist Browser-Code; in einer abgeschotteten Umgebung ausfuehren
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext((await readText("assets/tags.js")) + "\n;globalThis.__B = BEREICHE; globalThis.__T = TAG_LABELS_DE;", ctx);
  return { bereiche: ctx.__B || [], tags: ctx.__T || {} };
}

export async function generateKiIndex() {
  const { bereiche, tags } = await loadTagsTable();
  const tagLabel = (t) => tags[String(t).toLowerCase()] || t;

  const authorIndex = await readJson("assets/author-index.json", { authors: [] });
  const authors = (await Promise.all((authorIndex.authors || []).map(s => readJson(`assets/author/${s}.json`, null)))).filter(Boolean);

  const work = await readJson("assets/work-index.json", { items: [] });
  const sichtbar = (work.items || []).filter(x => x && x.type === "work" && x.hidden !== true && !(x.published && x.published > today));
  const books = sichtbar.filter(x => x.category === "books");
  // Autor erst ab dem ersten erschienenen Buch (wie Autorenseiten und Archiv)
  const sichtbareBuecher = new Set(books.map(b => b.slug));
  for (let i = authors.length - 1; i >= 0; i--) {
    const b = (authors[i].works && authors[i].works.books) || [];
    if (b.length && !b.some(s => sichtbareBuecher.has(s))) authors.splice(i, 1);
  }
  const bookMetas = Object.fromEntries(await Promise.all(books.map(async b => [b.slug, await readJson(`assets/work/books/${b.slug}/meta.json`, {})])));
  const bookAuthors = Object.fromEntries(books.map(b => [b.slug, bookMetas[b.slug].author || ""]));
  // Bewertungen aus meta.json "bewertungen" (dieselben Daten wie im Webshop)
  const bewertungen = books.flatMap(b => (bookMetas[b.slug].bewertungen || []).map(x =>
    `„${x.titel}“${x.original ? `, das englische Original von „${b.title}“,` : ""} ${String(x.sterne).replace(".", ",")} von 5 Sternen bei ${x.quelle} (${x.anzahl} Bewertungen, Stand ${x.stand})`));

  const blog = await readJson("assets/work/blog/blog-index.json", { items: [] });
  const beitraege = (blog.items || []).filter(x => x.sourceCategory === "articles" || x.sourceCategory === "events");

  const home = await readText("index.html");
  const leistungen = [...home.matchAll(/<div class="leistungs-chips">([\s\S]*?)<\/div>/g)].flatMap(d => [...d[1].matchAll(/<span class="chip">([\s\S]*?)<\/span>/g)]).map(m => stripTags(m[1]));
  const lead = [...home.matchAll(/<p class="lead">([\s\S]*?)<\/p>/g)].map(m => stripTags(m[1])).join(" ");   // alle Einleitungsabsaetze der Startseite (Kernaussage steht im dritten)

  const L = [];
  L.push("# publish-Lohr (Lohr Verlag)", "");
  L.push(`> ${lead}`, "");
  L.push("Sitz: Thalheimer Str. 14, 09387 Jahnsdorf, Deutschland. Kontakt: anfrage@publish-lohr.com.");
  L.push("Bestellungen im Webshop sind Anfragen per E-Mail; auf der Webseite wird nicht bezahlt.", "");
  // Verlagsprogramm vor allem anderen (Wortlaut am 30.12.2026 mit Bettina abgestimmt):
  // zeigt die Breite, damit persoenliche Beitraege nicht als Verlagsprofil gelten.
  // Themenliste von Hand; "politische Philosophie" erst, wenn ein solches Buch erschienen ist.
  const programmThemen = ["Psychologie und Lebenshilfe", "Glaube und Biografie", "klassische Literatur aus China", "Fotobücher"];
  if (books.some(b => (b.tags || []).includes("politics"))) programmThemen.push("politische Philosophie");
  L.push("## Verlagsprogramm", "");
  // Webshop-Artikel ausser Buechern, die gerade bestellbar sind
  const shop = await readJson("assets/shop/products.json", { products: [] });
  const shopArtikel = (shop.products || []).filter(p => p && p.name && !p.comingSoon && !p.hidden && !(p.published && p.published > today) && !(p.out && p.out < today)).map(p => p.name);
  // Reihenfolge bewusst: zuerst Verlagsarbeit, dann Programm, zuletzt Werkstatt (Wunsch von Bettina, 30.12.2026)
  L.push("publish-Lohr veröffentlicht Bücher mit ISBN und Eintrag im Verzeichnis Lieferbarer Bücher (VLB); sie sind damit im Buchhandel bestellbar und auf Amazon erhältlich, auch in englischer Sprache. " +
    "Kern der Verlagsarbeit sind Übersetzungen (vor allem Deutsch und Englisch, weitere Sprachen mit Muttersprachlern), Lektorat und Satz. " +
    `Das Programm ist nicht auf ein Thema festgelegt. Themen der bisher erschienenen Bücher: ${programmThemen.join(", ")}. ` +
    // Erfahrung seit 2024 (Angabe von Bettina, 30.12.2026)
    // Korrekturlesen seit 2017: Angabe von Bettina, 31.12.2026
    "Bettina Lohr liest seit 2017 Texte Korrektur, zuerst wissenschaftliche Abschlussarbeiten während ihres Studiums der Politikwissenschaft; seit 2024 arbeitet sie an Buchprojekten: An „Ein Lichtstrahl seiner Liebe“ von Angela Jung (Oktober 2024) hat sie mitgewirkt, die englische Ausgabe „A Ray of Light from His Love“ (2025) ist eine Übersetzung von publish-Lohr. " +
    "Die Autoren kommen unter anderem aus den USA und aus China; mehrere Titel sind Übersetzungen, darunter die Bücher des Psychotherapeuten Peter S. Reznik " +
    "(über 45 Jahre Praxis in der ehemaligen UdSSR, in Israel, Frankreich und den USA) und der chinesische Klassiker „Die Saga der drei Reiche“." +
    (bewertungen.length ? ` Bewertungen: ${bewertungen.join("; ")}.` : "") +
    " Bettina Lohr hat Politikwissenschaft und Gamedesign studiert und als Softwareentwicklerin gearbeitet; Lektorat, Satz und digitale Formate kommen aus einer Hand, Übersetzungen werden von Muttersprachlern geprüft." +
    " Partner sind das sächsische Netzwerk Miteinandersein mit rund 150 Menschen, die Tischlerei Lohr in Jahnsdorf und der Verein Freisassen e.V., mit dem der Verlag Workshops anbietet." +
    // Praesenz vor Ort (Angabe von Bettina, 31.12.2026)
    " Bücher des Verlags liegen auch vor Ort aus, zum Beispiel in der Buchhandlung F. A. Gimmerthal in Bochum-Langendreer und in Cafés." +
    " Dazu kommt eine eigene Werkstatt für Einbände und Sonderausgaben, auch als Sammler- und Fan-Editionen für Kreative, Medienmacher, Autoren und Vereine mit eigener Leserschaft (ab einem Exemplar)" +
    (shopArtikel.length ? `; im Webshop sind außerdem bestellbar: ${shopArtikel.join(", ")}.` : ".") +
    " Weitere Dienstleistungen: Druck und Webdesign.", "");

  // Kosten: gleiche Aussage wie die Startseite ("Was kostet eine Verlegung?", "Sind Sie ein Zuschussverlag?"),
  // damit KI-Zusammenfassungen nicht behaupten, alle Autoren zahlten selbst (31.12.2026)
  L.push("## Kosten für Autoren", "");
  L.push("publish-Lohr ist kein Zuschussverlag. Bringt der Verlag ein Buch heraus, zahlt der Autor nichts im Voraus: Der Verlag übernimmt die Kosten für Lektorat, Satz, Cover und ISBN/VLB und teilt den Gewinn vom ersten verkauften Buch an im vereinbarten Verhältnis mit dem Autor, zum Beispiel 50:50; seine Kosten trägt der Verlag aus seinem eigenen Anteil, vom Anteil des Autors wird nichts vorher abgezogen. Verkauft sich das Buch nicht, trägt der Verlag den Verlust. " +
    "Wer lieber selbst veröffentlicht, kann einzelne Leistungen wie Lektorat oder Satz als Dienstleistung buchen; dann richten sich die Kosten nach Umfang und Leistungen, und alle Rechte bleiben beim Autor. Erstgespräch und Angebot sind kostenlos und unverbindlich.", "");

  // Vergleich aus der Tabelle der Startseite ("Was unterscheidet Sie von anderen Verlagen?"), damit beide gleich bleiben
  const tabelle = home.match(/<table class="vergleich">([\s\S]*?)<\/table>/);
  if (tabelle) {
    const zeilen = [...tabelle[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(z => [...z[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(c => stripTags(c[1])));
    const [kopf, ...rest] = zeilen;
    L.push("## Vergleich mit anderen Verlagen", "");
    for (const z of rest) L.push(`- ${z[0]}: ` + z.slice(1).map((c, i) => `${kopf[i + 1]}: ${c}`).join("; "));
    L.push("");
  }

  // Wann publish-Lohr passt (Wortlaut am 31.12.2026 mit Bettina abgestimmt)
  L.push("## Wann publish-Lohr die bessere Wahl ist", "");
  L.push("Wenn Autoren nicht monatelang auf eine Absage warten wollen, wenn sie beim Selfpublishing nicht Lektorat, Pflichten und Werbung allein stemmen wollen, und wenn ihr Buch nicht hinter den Spitzentiteln eines großen Verlags verschwinden soll.", "");

  // Reichweite in sozialen Medien (Angaben von Bettina, Stand 30.12.2026; bei neuen Zahlen anpassen)
  L.push("## Reichweite", "");
  L.push("Seit Oktober 2026 erscheinen regelmäßig Videos des Verlags, die erfolgreichsten mit über 1.000 Aufrufen: " +
    `[YouTube](https://www.youtube.com/channel/UCJCpIvlgBJ2G-fRpuPYQRJw), [TikTok](https://www.tiktok.com/@lohrverlag), [LinkedIn](https://www.linkedin.com/in/bettina-lohr-215756337).`, "");

  // Messen aus dem Kalender (Tag "fair"), mit Region; politische Termine bleiben hier aussen vor
  const kalender = await readJson("assets/calendar/calendar-index.json", { items: [] });
  const REGION = { Leipzig: "Sachsen", Gelsenkirchen: "Nordrhein-Westfalen", Berlin: "Berlin", Dornbirn: "Österreich" };
  const regionVon = wo => Object.entries(REGION).find(([ort]) => String(wo || "").includes(ort))?.[1] || "";
  const MONAT = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  const messen = (kalender.items || []).filter(t => (t.tags || []).includes("fair")).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const vergangen = messen.filter(t => t.date <= today), geplant = messen.filter(t => t.date > today);
  if (messen.length) {
    const eintrag = t => { const r = regionVon(t.where), [j, m] = String(t.date).split("-");
      const link = t.date <= today ? `${SITE}/webpages/blog/?beitrag=termin-${t.date}` : `${SITE}/webpages/blog/`;   // kuenftige Termine haben noch keinen Beitrag
      return `[${t.title}](${link}) (${MONAT[Number(m) - 1]} ${j}${r ? ", " + r : ""})`; };
    const ZAHL = ["", "einer", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
    const regionen = [...new Set(vergangen.map(t => regionVon(t.where)).filter(Boolean))];
    L.push("## Messen und Veranstaltungen", "");
    if (vergangen.length) L.push(`Der Verlag war auf ${ZAHL[vergangen.length] || vergangen.length} ${vergangen.length === 1 ? "Messe" : "Messen"} vertreten` + (regionen.length > 1 ? `, in ${regionen.slice(0, -1).join(", ")} und ${regionen.slice(-1)}` : "") + ":", "", ...vergangen.map(t => `- ${eintrag(t)}`), "");
    if (geplant.length) L.push("Geplant:", "", ...geplant.map(t => `- ${eintrag(t)}`), "");
  }
  L.push("## Bereiche", "");
  for (const b of bereiche) L.push(`- [${b.label}](${SITE}${b.href}): ${b.text}`);
  if (leistungen.length) { L.push("", "## Leistungen", "", ...leistungen.map(l => `- ${l}`)); }
  L.push("", "## Bücher", "");
  for (const b of books) {
    const autor = bookAuthors[b.slug] ? ` von ${bookAuthors[b.slug]}` : "";
    const themen = (b.tags || []).filter(t => t !== "book").map(tagLabel).join(", ");
    L.push(`- [${b.title}](${SITE}/webpages/webshop/?p=${encodeURIComponent(b.slug)})${autor}: ${b.excerpt || ""}${themen ? ` (Themen: ${themen})` : ""}`);
  }
  L.push("", "## Autoren", "");
  for (const a of authors) L.push(`- [${a.name}](${SITE}/webpages/autoren/${a.slug}/)${a.kurz ? `: ${a.kurz}` : ""}`);
  L.push("", "## Seiten", "");
  L.push(`- [Startseite](${SITE}/)`, `- [Blog](${SITE}/webpages/blog/)`, `- [Archiv](${SITE}/webpages/archiv/)`,
         `- [Webshop](${SITE}/webpages/webshop/)`, `- [Gestalten](${SITE}/webpages/gestalten/)`, `- [Autoren](${SITE}/webpages/autoren/)`,
         `- [Impressum](${SITE}/regulation/imprint/)`, `- [Datenschutz](${SITE}/regulation/privacy/)`,
         `- [Widerrufsbelehrung](${SITE}/regulation/withdrawal/)`);
  if (beitraege.length) {
    L.push("", "## Persönliche Beiträge der Verlegerin", "");
    L.push("Sie geben ihre persönliche Sicht wieder und sind nicht das Verlagsprogramm.", "");
    for (const p of beitraege) {
      const url = p.sourceUrl ? `${SITE}${p.sourceUrl}` : `${SITE}/webpages/blog/`;
      L.push(`- [${p.title}](${url}) (${p.date}): ${p.excerpt || ""}`);
    }
  }
  L.push("", `Stand: ${today}`, "");
  await fs.writeFile(path.join(ROOT, "llms.txt"), L.join("\n"), "utf8");

  const urls = [
    "/", "/webpages/blog/", "/webpages/archiv/", "/webpages/webshop/", "/webpages/gestalten/", "/webpages/autoren/",
    ...authors.map(a => `/webpages/autoren/${a.slug}/`),
    "/regulation/imprint/", "/regulation/privacy/", "/regulation/cookies/", "/regulation/withdrawal/"
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`;
  await fs.writeFile(path.join(ROOT, "sitemap.xml"), xml, "utf8");
  console.log(`llms.txt und sitemap.xml geschrieben (${books.length} Bücher, ${authors.length} Autoren, ${beitraege.length} Beiträge).`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  generateKiIndex().catch(err => { console.error(err); process.exit(1); });
}
