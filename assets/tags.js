// Anzeige-Namen der Tags, eine einzige Tabelle für die ganze Seite.
//
// Tags werden überall ENGLISCH gespeichert (meta.json, products.json), weil
// der gespeicherte Wert zugleich Filterschlüssel ist. Übersetzt wird nur die
// Anzeige. Vorher stand dieselbe Tabelle doppelt in index.html und im
// Webshop, der Blog hatte gar keine: so standen "media" und "ai" auf der
// Startseite unübersetzt und im Blog fehlten die Tags ganz.
//
// Eigene Datei und nicht in site.js, weil der Webshop site.js nicht laden
// kann: beide deklarieren CONTACT_EMAIL, zusammen wäre das ein Syntaxfehler.
//
// Neuer Tag in einer meta.json? Hier eine Zeile ergänzen, sonst erscheint
// der englische Rohwert.
const TAG_LABELS_DE = {
  therapy: "Heilung",
  guide: "Ratgeber",
  publishing: "Verlagswesen",
  translation: "Übersetzung",
  christian: "Christlich",
  biography: "Biografie",
  book: "Buch",
  relationship: "Beziehung",
  facereading: "Gesichtslesen",
  morphology: "Gesichtslesen",
  politics: "Politik",
  article: "Artikel",
  libertarian: "Libertär",
  philosophy: "Philosophie",
  activism: "Aktivismus",
  psychology: "Psychologie",
  reading: "Lesen",
  chinese: "Chinesisch",
  classic: "Klassiker",
  game: "Spiel",
  media: "Medien",
  ai: "KI",
  fair: "Messe",
  christmas: "Weihnachten",
  merch: "Spittel"
};

function tagLabel(t) {
  const key = String(t || "").toLowerCase().trim();
  return TAG_LABELS_DE[key] || String(t || "");
}

// Bereiche des Verlags, eine einzige Tabelle: das Band auf der Startseite,
// die Webshop-Ueberschrift und der Bereichsfilter im Webshop
// (/webpages/webshop/?bereich=…) lesen alle hier. Name oder Text hier
// aendern, dann aendert es sich ueberall.
// "kategorien" = Produktkategorien im Webshop (products.json/work-index:
// books, cover, holz; Produkte ohne Kategorie laufen als "merch", z. B.
// Textilien). Bereiche ohne "kategorien" sind keine Shop-Bereiche.
const BEREICHE = [
  { key: "buecher", label: "Bücher", text: "Geschichten und Wissen.",
    href: "/webpages/webshop/?bereich=buecher", kategorien: ["books"],
    icon: '<path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1z"/><path d="M21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z"/>' },
  { key: "autoren", label: "Autoren", text: "Die Menschen hinter den Werken.",
    href: "/webpages/autoren/",
    icon: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><path d="M15 14.6c3 0 6 1.7 6 5.4"/>' },
  { key: "einbaende", label: "Bucheinbände", text: "Einbände und Rebindings von Hand.",
    href: "/webpages/webshop/?bereich=einbaende", kategorien: ["cover"],
    icon: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8 3v18"/><path d="M11 9h5M11 12h5"/><path d="M19 10h2v4h-2"/>' },
  { key: "werkstatt", label: "Werkstatterzeugnisse", text: "Einzelstücke aus der Werkstatt.",
    href: "/webpages/webshop/?bereich=werkstatt", kategorien: ["holz", "merch"],
    icon: '<path d="M14 4l6 6-3 3-6-6z"/><path d="M12.5 8.5L4 17l3 3 8.5-8.5"/><path d="M3 21h7"/>' }
];

// "Bücher, Bucheinbände & Werkstatterzeugnisse" aus den Shop-Bereichen
function shopBereicheText() {
  const n = BEREICHE.filter(b => b.kategorien).map(b => b.label);
  return n.length > 1 ? n.slice(0, -1).join(", ") + " & " + n[n.length - 1] : (n[0] || "");
}

// Tags sind ueberall anklickbar und fuehren in den Webshop, gefiltert nach
// diesem Tag (?tag=…). Der Webshop setzt damit seinen Tag-Filter; auf der
// Webshop-Seite selbst filtert ein Klick direkt ohne Neuladen.
function tagHref(t) {
  return "/webpages/webshop/?tag=" + encodeURIComponent(String(t || "").toLowerCase().trim());
}
function tagLinkHtml(t, cls) {
  return `<a class="${cls || "tag-link"}" href="${tagHref(t)}" data-tag="${String(t).toLowerCase().trim()}">${tagLabel(t)}</a>`;
}
