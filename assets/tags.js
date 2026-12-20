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
