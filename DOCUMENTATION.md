# Projekt-Dokumentation: publish-Lohr Website

Diese Datei sammelt Design-Entscheidungen, Eigenheiten und Stolperfallen dieses
Projekts — geschrieben, damit sowohl Menschen als auch eine KI (Claude) beim
nächsten Mal schnell verstehen, **warum** etwas so gebaut ist, wie es gebaut
ist, bevor sie es "reparieren" oder ändern.

Diese Datei ist ein lebendes Dokument. Wenn du eine nicht-offensichtliche
Entscheidung triffst oder eine Falle findest, trag sie hier nach.

## Überblick

Statische Website ohne Build-Step im Browser: reines HTML/CSS/Vanilla-JS.
Inhalte kommen größtenteils aus JSON-Dateien unter `assets/`, die entweder
von Hand gepflegt oder von Skripten generiert werden (Node unter
`assets/tools/*.mjs`, sowie `convert_articles.py` im Projekt-Root). Gehostet
vermutlich über Cloudflare Pages (siehe `functions/api/hipster-mail.js`).
Das GitHub-Repo ist `Brettina/publ-website`.

## Buchpreisbindung — WICHTIG, vor jedem Rabatt-/Preis-Feature prüfen

**Standing-Anweisung des Nutzers:** "sag mir wenn ich Regeln übertrete,
sodass wir ein Feature erst auf Rechtskräftigkeit testen, bevor ich etwas
anbiete." — Bevor irgendein neues Preis-, Rabatt-, Bonus- oder
Mitgliedschafts-Feature für BÜCHER live geht, muss es gegen diesen
Abschnitt geprüft werden. Kein Ersatz für echte Rechtsberatung (kein
Anwalt/Steuerberater) — im Zweifel beim Börsenverein des Deutschen
Buchhandels oder einem Anwalt für Verlagsrecht nachfragen, bevor etwas
live geht.

### Geltungsbereich — NICHT der ganze DACH-Raum

- **Deutschland:** Buchpreisbindungsgesetz (BuchPrG) gilt.
- **Österreich:** eigenes, ähnliches Buchpreisbindungsgesetz gilt.
- **Schweiz:** **KEINE gesetzliche Buchpreisbindung.** 2012 wurde die
  Wiedereinführung per Volksabstimmung abgelehnt; höchstens freiwillige,
  für einen externen Verlag nicht bindende Branchenabsprachen. Falls
  jemals in die Schweiz verkauft/geliefert wird, gilt dort keine
  Preisbindungspflicht (andere Themen wie Zoll/Mehrwertsteuer bei
  Schweiz-Versand bleiben davon unberührt, hier nicht behandelt).

### Wer ist gebunden — auch der Verlag selbst

Wichtiger, leicht zu übersehender Punkt: publish-Lohr ist hier nicht nur
Verkäufer, sondern selbst der **Verlag**, der den gebundenen Preis nach
§5 BuchPrG festsetzt. Ein Verlag, der eigene Bücher auch DIREKT an
Endkunden verkauft (wie hier über den eigenen Webshop), ist an genau
diesen selbst gesetzten Preis GENAUSO gebunden wie jeder externe
Buchhändler (§3 BuchPrG bindet "wer Bücher... verkauft", ohne den Verlag
auszunehmen, wenn er selbst als Letztverkäufer auftritt). "Es ist doch
mein eigenes Buch, ich darf doch meinen eigenen Preis machen" greift
hier NICHT unbegrenzt — nach Festsetzung gilt der Preis bindend, bis der
Verlag ihn regulär (dauerhaft, nicht als befristete "Aktion") ändert oder
eine der unten stehenden Ausnahmen einschlägig ist.

### Was grundsätzlich NICHT erlaubt ist

Rabatte, Zugaben, Cashback/Rückerstattungen, Bonusprogramme oder sonstige
verdeckte Preisnachlässe auf ein preisgebundenes (neues, aktuelles) Buch
sind **grundsätzlich untersagt** — auch wenn sie nicht "Rabatt" heißen,
sondern z. B. als Rückerstattung nach Bewertung, Vorbestellrabatt,
zeitlich befristete "Sale"-Aktion oder Bundle-Ermäßigung daherkommen. Eine
befristete "-10% bis 08.09." wirkt wie eine klassische Rabattaktion, nicht
wie eine reguläre, dauerhafte Preisänderung — genau die Form, die das
Gesetz verhindern soll.

### Anerkannte Ausnahmen (grob, im Zweifel im Einzelfall prüfen)

- Bücher, die der Verlag ausdrücklich aus der Preisbindung entlässt,
  regulär frühestens **18 Monate nach Erscheinen** (Remittenden/Modernes
  Antiquariat) — muss vom Verlag aktiv erklärt werden, passiert nicht von
  selbst.
- Gebrauchte/antiquarische Exemplare (nicht das Neuware-Geschäft).
  Beschädigte Mängelexemplare, entsprechend gekennzeichnet.
- Bestimmte institutionelle Mengenrabatte (z. B. Bibliotheken,
  Schulbuch-Sammelbestellungen) unter engen gesetzlichen Voraussetzungen.
- Der Verlag ändert den festgesetzten Preis regulär/dauerhaft (kein
  befristetes "Sale"-Framing, sondern eine echte, an den Handel
  kommunizierte Preisänderung).

### Konkret in diesem Projekt: ZWEI Features mit hohem Risiko, wahrscheinlich nicht rechtskonform

1. **Das `sales`-Rabattsystem in `assets/shop/products.json`**
   (`{ "id", "percent"/"amount", "from", "until" }`, siehe "Rabatt-/Sale-
   System" weiter unten) — aktuell live für `reznik-debater` (10%) und
   `reznik-relationships` (15%), beides aktuelle, kürzlich erschienene
   Bücher (keine 18 Monate am Markt). Ein zeitlich befristeter
   Prozent-Rabatt auf ein noch preisgebundenes Buch ist nach den obigen
   Kriterien wahrscheinlich NICHT zulässig. **Empfehlung: vor
   Live-Schaltung mit einem Fachanwalt/Börsenverein klären**, oder auf
   Merch (nicht preisgebunden) beschränken.
2. **"Rabattaktionen" auf der Startseite** ("15% Rabatt auf Ihre
   Meinung" — Kauf + öffentliche Bewertung → Rückerstattung; "50% Rabatt
   für dauerhafte Bewertungen" — Neuerscheinungen dauerhaft reduziert
   gegen fortlaufende Bewertungen) — beides sind Rückerstattungs-/
   Cashback-Modelle, die faktisch den Endpreis eines gebundenen Buchs
   senken. Fällt in dieselbe "verdeckter Rabatt"-Kategorie wie oben,
   selbst wenn es nicht "Rabatt auf den Kaufpreis direkt an der Kasse"
   heißt. **Auch hier: vor weiterer Bewerbung/Nutzung rechtlich prüfen
   lassen.**

Nicht betroffen von dieser Einschränkung: Merch (T-Shirts, Socken —
unterliegt keiner Preisbindung), das Morphologie-Werkzeug (kein Buch,
digitales Werkzeug/Spiel), und die geplante Mitgliedschaft/Leseproben
(kostenlose AUSZÜGE sind unproblematisch — kritisch würde es erst, wenn
ganze gebundene Bücher im Rahmen einer Pauschal-Mitgliedschaft faktisch
verbilligt "inklusive" wären).

### Werkstattexemplare (rechtlich: Mängelexemplare) — die tatsächlich implementierte, rechtskonforme Alternative zu einem Rabatt

Statt eines Prozent-Rabatts auf ein noch gebundenes Buch (siehe oben,
Risiko-Feature 1) nutzt der Webshop die anerkannte Ausnahme "beschädigte/
gebrauchte Exemplare, entsprechend gekennzeichnet": pro Buch lässt sich in
dessen `meta.json` hinterlegen, ob und zu welchem Preis so ein Exemplar
(second-hand, Prototyp oder mit Schönheitsfehler) angeboten wird.

**Namensgebung:** "Mängelexemplar" ist der rechtliche Begriff aus dem
BuchPrG-Ausnahmenkatalog (siehe oben) und bleibt deshalb im Kleingedruckten
(Checkout-Fineprint, Werkstattexemplar-Popup) ausdrücklich stehen — er
begründet, warum das Buch günstiger sein darf. Kundenseitig sichtbar
(Ribbon, Checkbox, Preiszeile, Warenkorb) heißt die Sache **"Werkstatt-
exemplar"**, ein bewusst gewählter, positiver Markenname (10 Alternativen
wurden vorgeschlagen: Sonderexemplar, Werkstattexemplar, Unikatexemplar,
Vorabexemplar, Editionsexemplar, Archivexemplar, Charakterexemplar,
Manufakturexemplar, Kleinserienexemplar, Zweite-Wahl-Exemplar — der
Nutzer hat sich für "Werkstattexemplar" entschieden).

**Popup beim Auswählen:** Sobald die Checkbox im Produkt-Modal aktiviert
wird, erscheint zusätzlich zum permanenten Fineprint-Hinweis ein
`alert()`-Popup (`WERKSTATTEXEMPLAR_HINWEIS` in
`webpages/webshop/index.html`) mit der vollen Erklärung: frühere Version,
Text vollständig lesbar aber ggf. fehlerhaft, kein reguläres fertiges
Exemplar, ggf. optisch weniger schön oder ein Experiment/Prototyp, sowie
der Hinweis auf den rechtlichen Mängelexemplar-Status.

**Behobener Regressionsbug (Stand dieser Session):** Als `verfuegbar` aus
`mangelexemplar` (jetzt `specs`) gestrichen und durch
`bestand.werkstatt.anzahl` ersetzt wurde, blieb in
`computeMangelexemplarPreis(cfg)` versehentlich die alte Zeile
`if (!cfg || cfg.verfuegbar !== true) return null;` stehen. Da `specs`
nie ein `verfuegbar`-Feld hatte, gab die Funktion für JEDES Buch immer
`null` zurück — Werkstattexemplar-Ribbon UND die Zustand-Dropdown-Option
waren dadurch für alle drei Bücher unbemerkt kaputt, auch wenn
`bestand.werkstatt.anzahl > 0` war. Gefunden, weil eine reine
Code-Review/Simulation das nicht aufgedeckt hatte (die Simulation war eine
Neuimplementierung der Formel, keine Ausführung des echten Codes) — erst
ein Test, der den ECHTEN `<script>`-Inhalt der Seite in einer
Node-`vm`-Sandbox mit Mock-DOM/-fetch ausführte, zeigte `mangelexemplar:
null` trotz vorhandenem Bestand. Behoben durch Streichen der
`verfuegbar`-Prüfung. **Lehre für künftige Sessions:** bei Verdacht auf
eine falsche Preis-/Verfügbarkeits-Berechnung im Webshop lieber den
echten `<script>`-Code ausführen (z. B. per `vm.runInContext` mit
gemockten `document`/`fetch`) statt die Formel nur in einem separaten
Testskript nachzubauen — Letzteres verifiziert nur die eigene Annahme
über den Code, nicht den Code selbst.

**Preisregel (aktuell, Stand dieser Session):** bewusst einfach gehalten,
keine krummen Cent-Beträge, und garantiert mindestens 3 € über den
tatsächlichen Kosten (inkl. USt) — zwei frühere Ansätze wurden verworfen:
eine komplexere Kosten-plus-10%-Gewinn-Formel (zu kompliziert) und danach
"30% des regulären Preises" (konnte bei günstigen Büchern unter die
tatsächlichen Kosten fallen, siehe `jung-lichtstrahl`/`reznik-debater`
unten); ein Zwischenschritt mit nur +1 € Marge war dem Nutzer zu knapp.
Jetzt:

```
Brutto                 = Autorenexemplarpreis (netto) × (1 + USt%/100)
Werkstattexemplar-Preis = AUFRUNDEN(Brutto, 1 €) + 3 €
```

Die USt wird bewusst NICHT ignoriert — sie wurde real gezahlt, um das
Autorenexemplar zu beziehen, und gehört deshalb in die Kostenbasis, bevor
der 3€-Aufschlag draufkommt. `computeMangelexemplarPreis(cfg)` in
`webpages/webshop/index.html` macht genau das.

**Bestandsführung (Stand dieser Session):** Verfügbarkeit UND Ribbon
werden jetzt automatisch aus Lagerbeständen pro Buch abgeleitet, nicht
mehr manuell umgeschaltet. `bestand` lebt dabei UNTER jeder Sprache (siehe
"Sprachauswahl pro Buch" weiter unten für das Warum) — Felder in
`assets/work/books/<slug>/meta.json`:

```json
"sprachen": {
  "Deutsch": {
    "bestand": {
      "regulaer": { "anzahl": 5 },
      "werkstatt": { "anzahl": 2 },
      "gebraucht": [
        { "anzahl": 1, "ueberlassungspreis": 6 },
        { "anzahl": 2, "ueberlassungspreis": 4 }
      ]
    }
  }
},
"specs": {
  "autorenexemplarPreis": 7.90,
  "autorenexemplarUstProzent": 7,
  "gewichtGramm": 500,
  "masseCm": { "laenge": 20.32, "breite": 1.27, "hoehe": 25.4 }
}
```

Alles Bestand-/Preis-Bezogene lebt jetzt in genau zwei Blöcken:
`sprachen.<Sprache>.bestand` (was ist gerade vorrätig, wie viel kostet es
— pro Sprache getrennt) und `specs` (Produktdaten, sprachübergreifend:
was hat der Verlag fürs Autorenexemplar bezahlt, Gewicht, Maße). Innerhalb
von `bestand` bekommt jede der drei Kategorien Anzahl UND — wo sinnvoll —
einen Preis:

- `bestand.regulaer.anzahl` — Anzahl regulärer Print-Exemplare dieser
  Sprache vorrätig. KEIN eigenes Preisfeld hier — der reguläre Preis ist
  immer `price-print` (Buchpreisbindung, ein einziger fester Preis, keine
  zwei Zahlen die auseinanderlaufen könnten — gilt sprachübergreifend,
  keine sprachabhängige Preisdifferenzierung). `0` bedeutet: das Buch gilt
  in dieser Sprache (für den regulären Kauf) als nicht verfügbar; ob das
  ganze Buch als "verfügbar" gilt, hängt vom Gesamtbestand ALLER Sprachen
  ab — siehe Verfügbarkeits-Logik unten.
- `bestand.werkstatt.anzahl` — ersetzt das frühere manuelle
  `mangelexemplar.verfuegbar:true`. Das Werkstattexemplar-Ribbon/die
  Auswahl erscheint für diese Sprache automatisch nur, wenn dieser Wert
  > 0 ist (UND `specs.autorenexemplarPreis` gesetzt ist). Auch hier KEIN
  eigenes Preisfeld — der Preis wird immer live aus `specs` berechnet
  (siehe Preisregel oben), nie im JSON hinterlegt, damit er nie von Hand
  nachgepflegt werden muss und nicht von der Formel abweichen kann.
- `bestand.gebraucht` — eine LISTE, kein einzelner Wert: **gebrauchte
  Exemplare stammen von Lesern, die ihr Exemplar zurückgeben und dafür
  einen Gutschein/eine Zahlung erhalten — den "Überlassungspreis"
  (Einzelfallentscheidung, kein fester Automatismus, typisch 2–6 €)**.
  Jeder Eintrag speichert NUR diesen `ueberlassungspreis` und eine eigene
  Stückzahl (`anzahl`) — **NICHT den Preis, zu dem weiterverkauft wird.**
  Der tatsächliche Wiederverkaufspreis an die Kundschaft ist immer
  `ueberlassungspreis + 2 €` (`GEBRAUCHT_AUFSCHLAG` in
  `webpages/webshop/index.html`, direkt neben `computeMangelexemplarPreis`
  definiert) — live berechnet in `buildSprachBestand()`, nie im JSON
  gespeichert, aus demselben Grund wie beim Werkstattexemplar-Preis: ein
  von Hand gepflegter zweiter Wert kann veralten oder falsch eingetragen
  werden. Die Kundschaft wählt zwischen den einzelnen (bereits
  aufgeschlagenen) Preisstufen, nicht nur "gebraucht ja/nein". Ein Eintrag
  mit `ueberlassungspreis` oder `anzahl` fehlend/0 wird ignoriert. Kein
  Rückgabe-Formular auf der Website dafür — der Überlassungspreis wird
  individuell außerhalb des Shops vereinbart, danach trägt Bettina Anzahl
  und Überlassungspreis (NICHT den Wiederverkaufspreis!) hier manuell ein
  — pro Sprache der zurückgegebenen Ausgabe. **Regressionsfall:** das
  erste `jung-lichtstrahl`-Beispiel trug fälschlich `"preis": 5` ein — das
  war der Überlassungspreis, nicht der beabsichtigte Verkaufspreis;
  korrigiert zu `"ueberlassungspreis": 5` (→ Verkaufspreis 7 €).
- `specs.autorenexemplarPreis`/`autorenexemplarUstProzent`/`gewichtGramm`/
  `masseCm` unverändert inhaltlich (siehe Preisregel oben für die ersten
  beiden) — nur umbenannt von `mangelexemplar` zu `specs`, da es reine
  Produktdaten sind, kein Verfügbarkeits-/Auswahl-Feld mehr. Ein Block für
  das ganze Buch, nicht pro Sprache (siehe "Sprachauswahl pro Buch").

**Verfügbarkeits-/Ribbon-Logik** (`loadBooksFromWorkIndex()` in
`webpages/webshop/index.html`): Bücher OHNE `sprachen`-Feld (Spiele/Merch,
oder noch nicht migrierte Einträge) verhalten sich wie bisher (manuelles
`available`/`comingSoon` entscheidet). Mit `sprachen` (`anyBestandTracked`
im Code):
- "Bald wieder verfügbar" (graue Karte) erscheint nur, wenn ALLE drei
  Bestände (regulär + Werkstatt + gebraucht), aufsummiert über ALLE
  Sprachen zusammen, auf 0 stehen — ODER das Buch in der Zukunft
  erscheint. Ein einzelnes Werkstatt- oder gebrauchtes Exemplar (in
  irgendeiner Sprache) hält das Buch bestellbar, auch mit 0 regulären
  Exemplaren.
- **KEIN manuelles `"comingSoon": true` mehr möglich, sobald `bestand`
  getrackt wird — aber NUR bei Büchern.** Explizite Nutzeranweisung:
  sobald echte Bestandsdaten existieren, entscheidet ausschließlich der
  Bestand, keine manuelle Übersteuerung mehr. (Der Fall, der das ausgelöst
  hat: `reznik-debater` hatte noch ein `"comingSoon": true` von vor dem
  Launch, das die Karte grau hielt, obwohl längst 10 reguläre + 1
  Werkstattexemplar vorrätig waren — das Flag wurde entfernt.)
  **Ausdrücklich per Nutzerkorrektur eingeschränkt: das gilt NUR für
  Bücher (`w.category === "books"`), hart im Code gegated
  (`anyBestandTracked = w.category === "books" && ...`), nicht bloß
  zufällig, weil aktuell nur Bücher `sprachen`/`bestand` haben.** Spiele,
  Merch und jeder andere zukünftige Item-Typ bleiben IMMER beim manuellen
  `comingSoon`/`status`-Flag, selbst falls ihnen irgendwann ein
  `bestand`-Feld hinzugefügt würde — dieser Automatismus ist bewusst
  Büchern vorbehalten. Bücher OHNE `bestand`/`sprachen` (noch nicht
  migriert) bleiben ebenfalls beim manuellen Flag, da dort keine
  Bestandsdaten existieren, aus denen sich Verfügbarkeit sonst ableiten
  ließe.
- Ribbon: EIN Slot (`.sale-ribbon`), Priorität Werkstattexemplar/gebraucht
  (kombiniert "Werkstatt/gebraucht verfügbar", falls beides — in
  irgendeiner Sprache — vorrätig ist) vor einem aktiven `sales`-Rabatt.
  Das Ribbon ist eine grobe, sprachübergreifende Zusammenfassung; welche
  Sprache konkret was hat, klärt sich erst im Modal.

**UI/Flow — EIN Dropdown, nicht zwei:** Ursprünglich gab es getrennt eine
"Variante" (Print/E-Book) und eine "Zustand"-Auswahl — explizite
Nutzerkorrektur: das sind für Bücher dieselbe Sache, es wird nie ein
E-Book geben, also gibt es für Bücher gar keine echte Variante zu wählen.
Bücher zeigen deshalb NUR NOCH das Dropdown "Zustand" (`#modal-zustand`),
an exakt der Stelle im `.shop-row`-Grid, wo vorher "Variante" saß
(`#modal-variant-wrap` wird für Bücher komplett versteckt,
`renderModalPriceForVariant()`/`modalAdd`-Handler prüfen dafür
`p.category === "books"`, nicht mehr die Variante). Nicht-Buch-Produkte
(Merch-Größen usw.) behalten "Variante" wie gehabt und sehen "Zustand"
nie — die beiden Dropdowns sind also exklusiv nach Produkttyp, nicht
gleichzeitig sichtbar.

Für Bücher wird "Zustand" IMMER angezeigt (nicht mehr nur, wenn es
Alternativen gibt) — "Print neu" ist jetzt selbst eine Zustand-Option,
kein Sonderfall mehr. Optionen (nur die, die für DIE aktuell im
Sprache-Dropdown gewählte Sprache tatsächlich vorrätig sind, siehe
"Sprachauswahl pro Buch"): "Print neu" (nur wenn
`bestand.regulaer.anzahl > 0`), "Werkstattexemplar – X €" (wenn
`bestand.werkstatt.anzahl > 0`, Preis live aus `specs` berechnet), sowie
EINE eigene Option pro Preisstufe in `bestand.gebraucht` ("Gebraucht –
X €", "Gebraucht – Y €", …). Auswahl "Werkstattexemplar" löst weiterhin
das erklärende Popup aus (siehe unten); "Gebraucht" zeigt stattdessen
einen Fineprint-Hinweis (zurückgegeben, bereits gelesen, Zustand kann
variieren). Die Wahl wird im Warenkorb-Eintrag als
`zustand: "regulaer"|"werkstatt"|"gebraucht:<Index>"` plus `zustandLabel`
("Werkstattexemplar"/"Gebraucht") mitgeführt, taucht so im Warenkorb sowie
in der per Mail verschickten Bestellzeile auf.

### Preis-/Varianten-Architektur (Refactor, Stand dieser Session)

Nach mehreren Iterationen (String-Sniffing von Variantennamen wie
"e-book"/"digital", zwei Funktionen die denselben Preis auf zwei
verschiedene Arten neu berechneten) wurde das vereinheitlicht. Zwei
Prinzipien, für ALLE Artikel (Bücher, Merch, Spiele) gleichermaßen:

1. **Jeder Preis kommt aus genau einer Quelle, nie aus geratener
   Text-Erkennung.** `loadBooksFromWorkIndex()`/`loadMerchProducts()`
   bauen beim Laden einmalig `priceByVariant` — eine einfache Map
   `{ Variantenname: Preis }`. `getVariantPrice(p, variant)` ist danach
   nur noch `p.priceByVariant[variant] ?? null`. Kein Code irgendwo prüft
   mehr, ob ein Variantenname die Zeichenkette "e-book" oder "digital"
   enthält — das war fragil und genau das, was das
   Morphologie-Werkzeug (siehe unten) durcheinandergebracht hat.
2. **Anzeige und Warenkorb lesen dieselbe Auflösung, nie zwei getrennte.**
   `resolveModalSelection(p)` liest den aktuellen Dropdown-Zustand
   (Variante, Sprache, Zustand) und gibt EIN Objekt zurück (`variant`,
   `sprache`, `zustandValue`, `zustandLabel`, `basePrice`, `unitPrice`,
   `usesZustandPreis`, …). Sowohl `renderModalPriceForVariant()` (Anzeige)
   als auch der `modalAdd`-Klick-Handler (Warenkorb) rufen exakt diese
   eine Funktion auf — was angezeigt wird, ist immer exakt das, was in
   den Warenkorb wandert. Vorher berechneten beide Stellen Sprache/
   Zustand/Preis unabhängig voneinander neu, mit echtem Risiko des
   Auseinanderlaufens.

**Merch mit variantenabhängigem Preis** (z. B. Socken: kleine/Frauen-
Größen 7 €, mittlere/Männer-Größe 10 €): `assets/shop/products.json`
erlaubt pro Produkt ein optionales `"pricesByVariant": { "<Variante>":
<Preis> }` neben dem weiter vorhandenen einzelnen `"price"` (Fallback für
Varianten ohne eigenen Eintrag dort). `loadMerchProducts()` baut daraus
dasselbe `priceByVariant`/`priceRange` wie bei Büchern — Kartenpreis zeigt
dann automatisch eine Von-Bis-Spanne ("7,00 €–10,00 €"), und die Modal-
Auswahl je Größe den korrekten Einzelpreis, alles über denselben
`resolveModalSelection()`-Pfad wie überall sonst.

Auch `buildZustandOptions(p, sprache)` liefert jetzt pro Option direkt
deren `preis` mit (`null` bei "Print neu" = "nimm den regulären/Sale-
Preis") — die frühere separate `getZustandPreis()`-Funktion, die dieselbe
Information ein zweites Mal aus dem Zustand-String neu ableitete, wurde
gestrichen.

**Bücher bekommen NIE ein E-Book, hart durchgesetzt, nicht nur
versteckt.** Explizite, wiederholte Nutzeranweisung. `loadBooksFromWorkIndex()`
baut `variants`/`priceByVariant` zusammen in einem Zug: eine
`"E-Book"`-Variante entsteht nur, wenn `w.category !== "books"` — für
Bücher entsteht so gar nicht erst ein E-Book-Preispfad, egal was in
`price-digital` steht. `safeVariants()`s generischer Default wurde
ebenfalls von `["Print", "E-Book"]` auf `["Print"]` reduziert.

**Der Variante-Mechanismus bleibt für NICHT-Bücher nutzbar — Beispiel
Morphologie-Werkzeug.** `assets/work/games/morphology/meta.json` hat ein
explizites `"variants": ["Einmalzahler", "Als Mitglied kaufen"]` — dieses
Feld überschreibt (nur für Nicht-Bücher relevant) die automatische
Print/E-Book-Ermittlung komplett, und beide Varianten landen in
`priceByVariant` mit demselben (einzigen) Preis des Artikels. Vorher
zeigte das Werkzeug fälschlich "E-Book" als einzige Variante (weil nur
`price-digital` gesetzt war und die generische Print/E-Book-Logik griff)
— für ein Tool ergibt das keinen Sinn.

**Kartenpreis: nur was verfügbar ist, als Zahl oder als Von–Bis-Spanne.**
`priceRange: { min, max }` wird beim Laden ebenfalls einmal gebaut. Für
Bücher aus den tatsächlich vorrätigen Preispunkten über ALLE Sprachen
(regulär nur wenn `bestand.regulaer > 0`, plus jedes vorhandene
Werkstattexemplar, plus jede vorrätige gebraucht-Preisstufe) — ein nicht
mehr vorrätiger regulärer Preis taucht dort gar nicht erst auf. Für
Merch/Spiele einfach `{min: price, max: price}`. Die Karte
(`renderProducts()`) zeigt bei `min === max` einen einzelnen Preis (mit
Sale-Durchstreichung, falls ein `sales`-Rabatt aktiv ist), bei
`min !== max` eine Spanne ("12,00 €–37,00 €") ohne Sale-Overlay — eine
Spanne UND ein Rabatt gleichzeitig wäre nicht eindeutig ("Rabatt auf
welches Ende?").

Auswahl von **"Als Mitglied kaufen"** ist kein Warenkorb-Artikel — die
Mitgliedschaft braucht einen echten Login (der noch nicht existiert, siehe
"Mitgliedschaft/Login" weiter oben), deshalb leitet die Auswahl im
`modalVariant.onchange`-Handler sofort auf `/webpages/login/` weiter,
statt einen Preis/Add-to-Cart anzuzeigen. Erkennung: das Variantenlabel
enthält (case-insensitive) `"mitglied"` — bewusst als Substring-Check
statt exaktem String-Vergleich, damit kleine Label-Anpassungen später
nicht sofort die Weiterleitung brechen.

**"Buch zurückgeben"-Button** (`#modal-return`, im Produkt-Modal, nur bei
Büchern sichtbar): öffnet einen vorausgefüllten Mailto-Entwurf. Deckt sich
mit der FAQ "Kann ich gebrauchte Bücher an Sie zurückgeben?" auf der
Startseite (nur als Text in der Mail, keine echte Rückabwicklung auf der
Website — dafür gibt es keine Bestellverwaltung): Rückversand trägt der
Verlag, je nach Zustand erhält die Leserin/der Leser 2–5 € erstattet oder
wahlweise den doppelten Betrag als Gutschein für den nächsten Kauf
(Einzelfallentscheidung, keine feste Formel im Code). **Werkstattexemplare
sind ausdrücklich von der Rückgabe ausgeschlossen** — die Mail weist
darauf explizit hin, da diese Seite nicht weiß, welchen Zustand die
Leserin/der Leser ursprünglich gekauft hat (keine Bestellhistorie
vorhanden). Ersetzt eine frühere Fassung dieses Buttons, die noch mit
"10% Rückerstattung bei Mängeln" warb — das war vor der jetzt in der FAQ
festgelegten, konkreteren Rückgabe-/Gutschein-Regelung.

**Aktueller Datenstand:** alle drei Bücher haben ein Werkstattexemplar:

| Buch | Autorenpreis netto | Brutto (USt) | Aufgerundet | **Werkstattexemplar-Preis (+3 €)** |
|---|---|---|---|---|
| `reznik-relationships` | 7,90 € | 8,45 € (7%) | 9 € | **12 €** |
| `jung-lichtstrahl` | 10 € | 10,70 € (7%) | 11 € | **14 €** |
| `reznik-debater` | 5 € | 5,35 € (7%) | 6 € | **9 €** |

(Der Brutto-Wert für `reznik-relationships` stammt aus der echten
Autorenexemplar-Rechnung: 7,90 €/7,89 € netto, 8,45 € brutto, 7% USt.)

**Bestandszahlen waren anfangs PLATZHALTER** — der Nutzer pflegt sie
inzwischen direkt in den `meta.json`-Dateien gegen die echten Zahlen ein
(siehe die jeweilige `sprachen.<Sprache>.bestand` dort für den aktuellen
Stand, nicht hier — diese Zahlen ändern sich zu oft, um sie in der Doku
aktuell zu halten).

### Sprachauswahl pro Buch — bestand lebt UNTER jeder Sprache

Wichtig, ursprünglich anders gebaut und vom Nutzer korrigiert: `bestand`
gehört NICHT neben `sprachen`, sondern IN jede einzelne Sprache hinein —
sonst könnte ein Kunde z. B. "Englisch, gebraucht" auswählen, obwohl nur
auf Deutsch gebrauchte Exemplare existieren. `meta.sprachen` ist deshalb
ein Objekt, keyed nach Sprachname, jede Sprache mit ihrem eigenen
`bestand`-Block (gleiches Format wie zuvor: `regulaer.anzahl`,
`werkstatt.anzahl`, `gebraucht`-Liste):

```json
"sprachen": {
  "Deutsch": {
    "bestand": {
      "regulaer": { "anzahl": 20 },
      "werkstatt": { "anzahl": 0 },
      "gebraucht": [ { "anzahl": 1, "preis": 5 } ]
    }
  },
  "Englisch": {
    "bestand": {
      "regulaer": { "anzahl": 0 },
      "werkstatt": { "anzahl": 0 },
      "gebraucht": []
    }
  }
}
```

Fehlt `meta.sprachen` ganz (ältere Einträge, Spiele/Merch), fällt der Code
auf einen einzelnen `"Deutsch"`-Eintrag zurück, der das (jetzt veraltete)
flache Top-Level-`bestand`-Feld übernimmt — nichts bricht dadurch.
`specs` (Autorenexemplarpreis usw.) bleibt EIN gemeinsamer Block für alle
Sprachen eines Buchs (noch keine sprachabhängigen Herstellungskosten
verfolgt — falls nötig, später leicht ergänzbar).

Im Produkt-Modal erscheint das Dropdown "Sprache" (`#modal-sprache`) nur,
wenn ein Buch WIRKLICH mehr als eine Sprache listet. Das darunterliegende
Zustand-Dropdown wird bei jedem Sprachwechsel komplett neu aufgebaut
(`buildZustandOptions(p, sprache)`) — zeigt also nur die Zustände, die es
in DER gewählten Sprache tatsächlich gibt. Hat eine Sprache gar keinen
Bestand (wie aktuell "Englisch" bei `jung-lichtstrahl`, alles auf 0
gesetzt, siehe unten), bleiben dort schlicht keine Zustand-Optionen übrig.

Die Sprachwahl beeinflusst NICHT den Preis selbst (keine sprachabhängige
Preisdifferenzierung, nur die Verfügbarkeit unterscheidet sich), wird aber
als `sprache`-Feld im Warenkorb-Eintrag mitgeführt und taucht — nur wenn
das Buch mehrsprachig ist — im Warenkorb sowie in der Bestellzeile der
Bestell-Mail auf. Zwei Sprachversionen desselben Buchs im Warenkorb zählen
als getrennte Positionen (wie unterschiedliche Varianten/Zustände auch).

Aktueller Datenstand: `jung-lichtstrahl` hat "Englisch" mit allen
Bestandszahlen auf 0 (Platzhalter — es gibt eine englische Ausgabe, aber
noch keine echten Stückzahlen dafür eingetragen); `reznik-relationships`
und `reznik-debater` haben nur `"Deutsch"`.

Sobald der Warenkorb insgesamt mindestens 2 Artikel enthält (Summe aller
Mengen, `cartTotalQty() >= 2` in `webpages/webshop/index.html`), erscheint
im Warenkorb-Bereich ein Auswahlfeld `#goody-select` (Bierdeckel, Sticker,
Lesezeichen — Default: Bierdeckel) unter der Artikelliste. Die Wahl:

- wird in der Checkout-Vorschau (`renderCheckoutCartPreview()`) als
  zusätzliche Zeile `+ Gratis-Goody: <Wahl>` mit angezeigt,
- landet als eigene Zeile `Gratis-Goody: <Wahl>` in der per Mail
  verschickten Bestellung (`buildMailtoFromForm()`).

Kein eigenes Datenfeld/Preis — ein reines Bonus-Item, nur einmal pro
Bestellung, unabhängig davon wie viele Artikel über 2 hinaus im Warenkorb
liegen. Die Auswahl wird nicht in `localStorage` gespeichert (anders als
der Warenkorb selbst) — bei einem Seiten-Reload springt sie auf den
Default (Bierdeckel) zurück, das Cart selbst bleibt aber erhalten.

## Rechtsstatus des Webshops — WICHTIG, vor jeder Zahlungs-Integration prüfen

Der Webshop wickelt bewusst **keine Zahlung auf der Website ab** (siehe
Hinweistext im Shop-Header: "Es erfolgt keine Bezahlung auf dieser
Internetseite."). Der Checkout-Dialog öffnet nur einen vorausgefüllten
`mailto:`-Entwurf ("Bestellung = Anfrage/Reservierung. Ich bestätige per
Mail."); die Nutzerin verschickt ihn manuell, die Verlegerin bestätigt
manuell per Mail, und die eigentliche Zahlung (SEPA, PayPal/Wise, SumUp,
BTC/Solana, bar) läuft danach komplett außerhalb der Website, auf welchem
Weg auch immer man sich einigt. Das Zahlungs-Dropdown (`#co-payment`) ist
nur eine im Mailtext mitgeschickte Präferenz, keine Live-Integration.

**Warum das rechtlich wichtig ist:** die "Buttonlösung" (§ 312j BGB) —
die einen Shop in die strengen E-Commerce-Pflichten zwingt (exakte
Beschriftung "zahlungspflichtig bestellen" o. ä., Informationspflichten
nach Art. 246a EGBGB unmittelbar vor diesem Button, automatische
Sofort-Bestellbestätigung) — gilt nur, wenn der **Bestell-/
Vertragsschluss-Schritt selbst** über einen automatisierten
Website-Prozess läuft. Verträge, die durch individuelle Mail-Kommunikation
zustande kommen (Kundin fragt an → Verlegerin bestätigt separat per Mail),
sind von der Buttonlösung ausdrücklich ausgenommen — auch wenn allgemeines
Fernabsatzrecht (inkl. Widerrufsrecht) trotzdem gelten kann und hier schon
abgedeckt ist (`/regulation/withdrawal/`, `/regulation/privacy/`,
`/regulation/imprint/`).

**Die tatsächlich entscheidende Unterscheidung** (mit dem Nutzer am
2026-10-25 anlässlich einer SumUp-Anfrage geklärt): Es geht NICHT darum,
welcher Zahlungsdienstleister es ist oder wie viel manuellen Aufwand die
Kundin hat (IBAN abtippen vs. Kartennummer eingeben ist gleich aufwändig).
Es geht darum, **ob der Website-Code die Zahlung selbst als Teil des
automatisierten Bestellvorgangs auslöst/orchestriert, oder ob es nur eine
Ziel-Referenz ist, die die Kundin eigenständig und getrennt vom
"Absenden"-Button benutzt:**

- Ein Zahlungsart-Name im Dropdown (SEPA, PayPal/Wise, SumUp, BTC) → nur
  Text im Mailentwurf. Unbedenklich, ändert nichts am "Anfrage"-Status.
- Ein statischer Zahlungs-Link (z. B. ein SumUp-Pay-by-Link), der
  automatisch in denselben vorausgefüllten Mailtext eingefügt wird → immer
  noch nur eine Referenz, die die Kundin später selbst benutzt, genau wie
  eine IBAN. Weiterhin unbedenklich — nichts ruft live eine Zahlungs-API
  auf.
- Ein Button im LIVE-Warenkorb/Checkout, der eine Zahlungs-API (z. B.
  SumUp Checkout API) aufruft, einen Checkout erzeugt und die Kundin **als
  Teil des Absendens** zur Zahlung weiterleitet → das wäre ein
  automatisierter elektronischer Bestellvorgang und würde sehr
  wahrscheinlich Buttonlösung + volle Informationspflichten-Timing +
  automatische Bestellbestätigung auslösen — der Shop würde damit
  rechtlich zu einem "echten" Onlineshop.

**Wie anwenden:** Vor jeder neuen/erweiterten Zahlungs-Funktion prüfen, in
welche der drei Kategorien sie fällt. Alles, was Text/ein statischer Link
im bestehenden Mailentwurf bleibt, ist unbedenklich (einfach als neue
Option ins `#co-payment`-Dropdown aufnehmen, wie die vier bestehenden
Optionen). Alles, was einen echten API-Call live in den Checkout-Flow
einbaut, ist eine bewusste Architektur- UND Rechtsstatus-Entscheidung, die
die Nutzerin explizit treffen muss, nicht etwas, das nebenbei
mitimplementiert wird. Falls diese Schwelle je überschritten wird: der
Checkout-Betrag muss serverseitig aus der bereits vorhandenen,
kanonischen Preislogik berechnet werden (`computeMangelexemplarPreis`/
`getVariantPrice`/`priceByVariant` in `webpages/webshop/index.html`), nie
aus einem vom Client mitgeschickten Betrag — sowohl gegen Manipulation als
auch weil die Buchpreisbindung verlangt, dass exakt der gebundene
Buchpreis auch tatsächlich abgebucht wird (siehe
"Buchpreisbindung"-Abschnitt oben).

### Umgesetzt: SumUp als Zahlungsoption (2026-10-25)

Konkrete Anwendung der oben beschriebenen Kategorien — als Fallbeispiel,
an dem man sich orientieren kann, wenn später eine weitere Zahlungsart
dazukommt:

- **`#co-payment`-Dropdown** (`webpages/webshop/index.html`): "SumUp
  (Visa, Mastercard, Maestro, American Express, Apple Pay, Google Pay
  u. a.)" als fünfte Option, gleichwertig zu den vier bestehenden. Reiner
  Text, der im Mailtext landet — Kategorie 1.
- **Statischer, wiederverwendbarer SumUp-"Zahlungslink"** (Typ "Offener
  Betrag", d. h. die Kundin trägt den Betrag selbst ein; im SumUp-
  Händlerkonto unter "Zahlungslinks" erstellt, nicht von dieser Website
  generiert): `https://pay.sumup.com/b2c/QJO8QOSZ`. Als Konstante
  `SUMUP_PAY_LINK` im Checkout-Skript hinterlegt.
- **QR-Code** (`img/sumup-qr.png`, vom Nutzer aus dem SumUp-Händlerkonto
  erzeugt und bereitgestellt) + der Link werden in einem
  `.note-block#co-sumup-info` im Checkout-Formular angezeigt, **nur ein
  Sichtbarkeits-Toggle per `change`-Event auf `#co-payment`** (sichtbar,
  wenn der Wert mit "SumUp" beginnt) — keine Verbindung zur
  `buildMailtoFromForm()`/`openMailto()`-Logik, kein API-Call. Reine
  Anzeige einer statischen Information, kategorisch identisch damit, eine
  IBAN auf der Seite abzudrucken — Kategorie 1, nicht Kategorie 3 (siehe
  oben), unabhängig davon, dass sie im Checkout-Modal statt nur in der
  Mail zu sehen ist. Der Anzeigeort ändert die rechtliche Einordnung
  nicht, nur die Frage "wird die Zahlung vom Website-Code ausgelöst oder
  nur als Referenz gezeigt" tut das.
- **`buildMailtoFromForm()`**: wenn `payment` mit "SumUp" beginnt, wird
  zusätzlich eine Zeile mit dem Link UND einem expliziten Hinweis
  eingefügt, erst NACH Bestätigung des finalen Gesamtbetrags (inkl.
  Versand, der in der vorangehenden "Summe (ohne Versand)"-Zeile nicht
  enthalten ist) zu zahlen — wichtig, weil "Offener Betrag" bedeutet, dass
  die Kundin den Betrag selbst einträgt und sonst versehentlich zu wenig/
  zu viel zahlen könnte.
- **Warum kein API-Key, keine Cloudflare-Function:** bewusst nicht
  gebaut. Eine echte SumUp-Checkout-API-Integration (dynamisch pro
  Bestellung einen Checkout erzeugen + im Warenkorb zur Zahlung
  weiterleiten) würde laut obigem Abschnitt in Kategorie 3 fallen und den
  Shop zu einem "echten" Onlineshop machen — das war ausdrücklich NICHT
  gewünscht ("ich bin mir unsicher... ich mag das [aktuelle Modell]").

### Umgesetzt: Produkt-Zusatzoptionen — Farbschnitt (Bücher) + Holzschmuck (2026-11-19)

Zwei unabhängige Aufpreis-Mechanismen im Produkt-Modal, nach demselben
Grundmuster (Checkbox/Felder nur bei passender `category`, Aufpreis
additiv in `resolveModalSelection()`, nie in die Sale-Badge-Logik
verwoben, eigene Felder im Warenkorb-Objekt + im Dedup-Vergleich, Ausgabe
in `cartLinesText()`/Warenkorb-Anzeige) — **aber bewusst als zwei
getrennte Code-Blöcke, nicht als ein gemeinsames generisches System**,
auf ausdrücklichen Nutzerwunsch ("am Farbschnitt nix ändern").

- **Farbschnitt** (`category === "books"`, `farbschnitt` in
  `products.json`): Checkbox "Als Geschenk verpacken" → zwei Dropdowns
  (Hintergrund-/Schriftfarbe, aus derselben Farbliste) + Text (max. 100
  Zeichen). Ein Aufpreis, gilt für JEDEN Zustand (Neu/Werkstatt/
  Gebraucht) — explizit so gewünscht, keine Einschränkung nach Zustand.
- **Holzschmuck** (`category === "holz"`, `holzschmuck` in
  `products.json`): drei unabhängige, frei kombinierbare Checkboxen
  ("Personalisiert", "Mit Glitzer verziert", "Mit Acryl-/Wasserfarbe
  bemalt"), je ein eigener Aufpreis (Personalisiert 10 €, die anderen
  beiden je 5 €) — keine Varianten-Auswahl zwischen einem fertigen Motiv
  und "personalisiert", wie ein erster Entwurf vorsah; stattdessen hat
  jeder Holzartikel genau EIN Basis-Motiv/-Preis in `products`, und
  "Personalisiert" ist einer von drei unabhängigen Zusatzoptionen
  obendrauf.
- **`category` in `products.json` statt hartcodiert:** `loadMerchProducts()`
  liest jetzt `p.category || "merch"` statt immer "merch" zu setzen — eine
  Zeile, generalisiert für künftige Nicht-Buch-Kategorien (aktuell
  "merch" und "holz"), ohne bestehende Merch-Einträge zu beeinflussen.
- **Bild-Upload bei "Personalisiert" — technische Grenze:** Der gesamte
  Checkout läuft über `mailto:`, das keine Datei-Anhänge unterstützen
  kann. Kein Datei-Upload-Feld (würde eine nicht vorhandene Funktion
  vortäuschen), sondern ein Hinweistext im Modal UND in der Bestell-Mail:
  Bild bitte manuell als Anhang an die E-Mail anfügen.

### Umgesetzt: "Eigenes Cover" — zwei Bestellwege (2026-11-19)

Jedes Cover ist ein Unikat nach eigenem Design/eigener Vorstellung der
Kundin — anders als Holzschmuck gibt es hier **keinen optionalen Haken
dafür**, Personalisierung ist immer Teil des Produkts. Zwei Bestellwege,
beide nutzen dieselben Art-/Preisangaben, aber über zwei unabhängige
Mechanismen:

- **Weg 1 — eigenständiges Produkt** (`id: "eigenes-cover"`,
  `category: "cover"` im `products`-Array): Art-Auswahl (Textilkunst/
  Blumen/Holz/eigene Idee) läuft über die **schon vorhandene** `variants`/
  `pricesByVariant`-Mechanik (wie bei Socken) — kein neuer Preis-Code
  nötig. Einzig neu: drei Zahlenfelder Höhe/Breite/Tiefe (cm), weil das
  Cover an kein bestehendes Buch gebunden ist. Mehrere Bilder in
  `images` (Textilkunst + Blumen bisher, Holz fehlt noch — Nutzerin
  reicht das später nach und erweitert die Liste bei Bedarf selbst).
- **Weg 2 — Zugabe zu einem Buch** (`category === "books"`): eigene
  Checkbox "Eigenes Cover dazu bestellen", analog zu Farbschnitt/
  Holzschmuck (eigener, unabhängiger Code-Block). Blendet ein Dropdown
  "Art" ein, Preis kommt aus dem globalen `cover`-Schlüssel in
  `products.json`. Keine eigenen Maßfelder — die kennt man vom Buch.
- **`products.json`**: `"cover": { "arten": [...], "preis": 25,
  "preiseByArt": { "eigene Idee": 40 } }` — gleiches Preis-Ausnahme-Muster
  wie bei Socken (`price` + Ausnahme-Map), nicht neu erfunden. Die
  Ausnahme "eigene Idee" kostet 40 € statt 25 €, weil es die aufwändigste
  Art ist.
- Hinweistext zum manuellen Bild-Anhang/zur Beschreibung in den Notizen
  erscheint bei Weg 1 immer, bei Weg 2 sobald die Checkbox an ist —
  gleiche `mailto:`-Einschränkung wie bei Holzschmuck.

**Eigener Aufpreis für ein einzelnes Buch (17.12.2026).** Ein Buch darf
`"coverAufpreis": 8` in seiner `meta.json` tragen. Dieser Wert schlägt
dann bei Weg 2 die globale Zugabe, und zwar für JEDE Cover-Art dieses
Buchs; Bücher ohne das Feld bleiben bei 25 € bzw. 40 €. Gedacht für
Ausgaben, deren Einband eine andere Arbeit ist als das übliche
Wunschcover, erster Fall: die Saga der drei Reiche mit Zikadenpapier und
Bambusholz. Im Code geht alles durch `coverAufpreisFuer(p, art)`, das
Beschriftung ("ab +X €"), Auswahlliste und Preiszeile gemeinsam versorgt,
damit die drei nicht auseinanderlaufen.

**Weitere Galerie-Dateien für ein Buch (30.12.2026).** Ein Buch darf
`"images": ["video.mp4"]` in seiner `meta.json` tragen (Dateinamen relativ
zum Buchordner, Bilder oder Videos). Das Cover bleibt das erste Bild; im
Produktfenster zeigt der Webshop Videos wie bei den Produkten zuerst, die
Karte in der Übersicht zeigt nur Bilder. Videos vorher handytauglich
machen (etwa 540×960 bis 720×1280, unter 3 MB, `-movflags +faststart`);
nur die verkleinerte Datei committen, nicht das Original. Erster Fall:
„Wem gehörst du?“.

**Warum das der richtige Ort für ein teureres Sonderexemplar ist.** Ein
besonders ausgestattetes Exemplar gehört NICHT in den
`bestand.werkstatt`-Topf, auch wenn es verlockend aussieht, dort einfach
einen höheren Preis zu hinterlegen. Das Werkstattexemplar ist rechtlich
ein Mängelexemplar (siehe oben), der Kunde bekommt beim Auswählen
ausdrücklich gesagt, das Exemplar könne fehlerhaft sein, und genau diese
Eigenschaft begründet die Ausnahme von der Buchpreisbindung. Ein
schöneres, teureres Buch ist das Gegenteil davon. Als Zugabe bleibt
dagegen alles sauber getrennt: das Buch wird zu seinem festgesetzten
Preis verkauft, der Einband ist eine zusätzliche Leistung und steht mit
eigenem Betrag daneben ("+ Eigenes Cover (Holz): 8,00 € = 30,00 €").
- Per echtem Codelauf geprüft: Weg 1 "eigene Idee" + Maße 20×15×3 cm →
  40,00 €; Weg 2 Buch (8 €) + Cover "Holz" (25 €) → 33,00 €, beides
  korrekt im Warenkorb, der Preisanzeige und im Bestelltext.

### Umgesetzt: Lesezeichen + "Mit Kordel"-Option (2026-11-22)

Neuer Holzschmuck-Artikel "Lesezeichen" (`category: "holz"`), nutzt die
drei bestehenden Holzschmuck-Felder (Personalisiert/Glitzer/Bemalt)
unverändert mit — **Preise dabei korrigiert: Glitzer und Bemalt kosten
jetzt beide 2 € statt 5 €** (gilt global für alle Holzschmuck-Artikel,
da gemeinsame Konfiguration — betrifft also auch Lichterhaus/
Schwibbogen/Baumanhänger, nicht nur das Lesezeichen).

Dazu eine vierte, komplett neue Option **"Mit Kordel"** — eigener,
unabhängiger Code-Block, nur beim Lesezeichen sichtbar (`p.id ===
"lesezeichen"`, nicht alle Holzschmuck-Artikel, da bisher nur hier
angefragt). Checkbox blendet ein Dropdown mit vier Kordel-Stilen ein
(Blumen/Quaste/Bommel/Quaste mit dicken Streifen, aus Referenzfotos im
Holz-Ordner erkannt), Aufpreis 2 €, eigene `kordel`-Konfiguration in
`products.json` (`arten` + `preis`, gleiche Form wie `cover`).

Per echtem Codelauf geprüft: Lesezeichen (10 €) + Personalisiert (10 €)
+ Glitzer (2 €) + Bemalt (2 €) + Kordel "Bommel" (2 €) = 26,00 € —
korrekt im Warenkorb, der Preisanzeige und im Bestelltext.

Nebenbei erledigt: Schwibbogen (Merz) auf `comingSoon: true` gestellt
("Bald wieder verfügbar"). Morphologie-Werkzeug aus dem Homepage-
Karussell entfernt — Datum war in `meta.json` schon auf 2026-12-19
(Zukunft) gesetzt, `work-index.json` musste nur noch neu generiert
werden (`python convert_articles.py`), damit die bestehende "noch nicht
veröffentlicht"-Logik (siehe weiter oben) tatsächlich greift.

## Barrierefreiheitsstärkungsgesetz (BFSG) — Übergangsfrist läuft, bis 2030 aktiv angehen

Fund aus dem ersten `.claude/skills/legal-check`-Baseline-Scan
(2026-10-25, Details siehe `LEGAL_SCAN_LOG.md`): Das BFSG (deutsches
Gesetz zur digitalen Barrierefreiheit, verbindlich seit 28.06.2025) hat
eine Kleinstunternehmen-Ausnahme — die gilt aber **nur für
Dienstleistungen, nicht für Produkte**. Dieser Shop verkauft Bücher/Merch
als Produkte, nicht nur Dienstleistungen, daher greift die Ausnahme hier
vermutlich nicht automatisch.

**Warum trotzdem nicht akut:** Für Produkte/Dienstleistungen, die schon
vor dem 28.06.2025 am Markt waren, gilt eine Übergangsfrist bis 2030.
Dieses Geschäft bestand bereits vorher, fällt also sehr wahrscheinlich
unter diese Frist — aktuell kein Compliance-Verstoß, aber ein Datum, auf
das aktiv hingearbeitet werden muss, nicht eines, das sich von selbst
erledigt.

**Wie anwenden:** Vor 2030 (früher ist besser) eine gezielte
Barrierefreiheits-Prüfung einplanen: Alt-Texte auf Bildern (durchwachsen
— viele `<img>`-Tags auf der Seite haben welche, nicht systematisch
geprüft), Tastaturbedienbarkeit (Checkout-Modal, Kalender, Login-Gate),
Farbkontraste (das dunkle Gold-auf-Braun-Theme sollte gegen WCAG-
Kontrastwerte geprüft werden), Formular-Labels (Checkout-Formular hat
bereits `<label for=...>` durchgängig, guter Ausgangspunkt). Nicht
nebenbei in einem anderen Task miterledigen, sondern als eigenständigen
Scan/Task einplanen, sobald das Datum näherrückt — der `legal-check`-
Skill sollte das bei jedem künftigen Lauf im Blick behalten, bis es
erledigt ist.

## Sprachstil: KEIN Gendern

Ausdrückliche Anweisung des Nutzers, gilt für JEDEN Text auf dieser Website
(Homepage, Blog-Posts, generierte Teaser, Kalender-Notizen, alles):
**keine Gender-Formen** — kein "-innen" (Autor*innen, Teilnehmer:innen,
Besucherinnen und Besucher, o. ä.), kein Gendersternchen, kein Doppelpunkt,
kein Binnen-I, keine Partizip-Konstruktionen wie "Studierende" oder
"Mitarbeitende" als Ersatz. Stattdessen: **generisches Maskulinum**
("Autoren", "Künstler", "Besucher", "Teilnehmer" — auch wenn eine gemischte
oder überwiegend weibliche Gruppe gemeint ist).

Das gilt für generische/plurale Bezeichnungen. **Keine Ausnahme nötig** für
grammatisch korrekte weibliche Einzelformen bei einer konkret benannten Frau
(z. B. "Bettina Lohr ist Verlegerin, Gewinnerin des Jungautorenwettbewerbs
..." — das ist normales, unmarkiertes Deutsch für eine bestimmte Person,
kein Gendern, und bleibt unangetastet).

Konkreter Anlass: Bei einer "Du→Sie"-Überarbeitung des Hero-Texts ist mir
"Autorinnen ... Künstlerinnen" hineingerutscht (das Original hatte bereits
korrekt "Autoren ... Künstlern"). Wurde zurückgesetzt. Bevor neuer Text für
diese Website geschrieben wird: nochmal an diese Regel denken, besonders bei
generierten Blog-Teasern (`generate-blog-feed.mjs`) und bei künftigen
Recherche-Einfügungen — diese Regel gilt auch dort.

## Sprachstil: IMMER Siezen, nie Duzen

Ausdrückliche Anweisung des Nutzers, gilt ebenfalls für JEDEN Text auf
dieser Website, der Website-Besucher direkt anspricht: **immer "Sie"**,
nie "Du"/"dein" — auch nicht in informellen Abschnitten (Blog-Teaser,
Handlungsaufforderungen wie Buttons/CTAs, Formular-Hinweise). Betrifft
Fließtext ebenso wie einzelne UI-Strings ("Schreiben Sie mir eine Mail"
statt "Schreib mir eine Mail", "Ihre Auswahl" statt "Deine Auswahl", usw.).

Konkreter Anlass: derselbe Hero-Text-Überarbeitungsauftrag wie oben bei der
Gendern-Regel — der Nutzer bat ausdrücklich "bitte Websitebesucher nicht
duzen sondern siezen". **War an mehreren, in dieser Session neu
entstandenen Stellen nicht eingehalten** — beim Dokumentieren dieser Regel
direkt gefunden und behoben: "Deine Auswahl" im Webshop-Warenkorb
(`#cart`/`.cart-hero`, jetzt "Ihre Auswahl"), "kannst du kaufen" im
Warenkorb-Hinweistext (jetzt "können Sie kaufen"), "Schreib mir eine Mail"
auf der Login-Seite und in der "Mitglied werden"-Sektion der Startseite
(jetzt "Schreiben Sie mir eine Mail"), "für dich" im Archiv-Suchhinweis
(jetzt "für Sie"). Dabei auch einen Tippfehler im Kalender-Hinweistext
gefunden und mitkorrigiert ("Klick en Sie" → "Klicken Sie").

**Bewusst NICHT angefasst:** `webpages/verein/index.html` — eine
umfangreiche, durchgehend geduzte Seite, aber nirgends in der aktuellen
Hauptnavigation verlinkt (kein Treffer in `assets/partials/header.html`
oder in den Seiten-eigenen Kopfzeilen). Da unklar ist, ob das eine noch
aktive, bewusst anders positionierte Unterseite (z. B. ein separater
Vereins-Auftritt mit eigenem, informellerem Ton) oder totes/archiviertes
Material ist, wurde sie nicht pauschal umgeschrieben — falls diese Seite
noch relevant ist und ebenfalls gesiezt werden soll, bitte gesondert
anfragen. Ebenfalls unangetastet: wörtliche Zitate in
`assets/work/articles/ef-konferenz-2026/article.html` ("Du musst doch nur
einen Anwalt nehmen…") — das ist zitierte Fremdrede innerhalb des
Artikeltexts, keine direkte Ansprache der Website durch den eigenen
Autoren-Ton, und darf beim Zitieren nicht verändert werden.

## `assets/work/` — Kategorie-Ordner, generiert vs. von Hand

`assets/work/` ist nach Kategorien unterteilt:

```
assets/work/
  articles/<slug>/   — frei stehende Meinungsartikel
  books/<slug>/      — Bücher (verkaufbar über Webshop, falls Preis + available:"ja")
  events/<slug>/     — Presseartikel/Beiträge rund um Auftritte, Preise etc.
  games/<slug>/      — (aktuell leer, für zukünftige Projekte)
  blog/<slug>/       — GENERIERT, siehe eigener Abschnitt unten. Niemals von
                       Hand anlegen oder in convert_articles.py mitscannen.
```

Jeder `<slug>`-Ordner unter `articles/books/events/games` enthält von Hand
gepflegt: `meta.json` (Titel, Tags, Datum, Excerpt, ggf. Preise) und
`article.html` (Body-Inhalt, wird in `<article class="prose">` erwartet —
volle `<html>`-Dokumente werden akzeptiert, nur `<body>`-Inhalt wird von den
Konsumenten extrahiert). Optional eine Quelldatei (`.docx`/`.pdf`/`.odt`/`.md`),
aus der `article.html` automatisch erzeugt wird.

**Historische Notiz:** Bis zu dieser Session lagen alle Work-Items flach direkt
unter `assets/work/<slug>/`. Der Nutzer hat sie in Kategorie-Ordner
umsortiert. Dadurch mussten alle Pfad-Annahmen im Code (die vorher
`/assets/work/${slug}/...` bauten) auf `/assets/work/${category}/${slug}/...`
umgestellt werden — siehe "Pfad-Sweep" weiter unten.

### Ordnerstruktur-Regel: alles zu einem Produkt bleibt EINE Ebene tief

Ausdrückliche Regel des Nutzers: **jede Zusatzinformation zu einem
Produkt (Buch, Spiel, Artikel, …) gehört direkt auf die erste Ebene des
`<slug>`-Ordners, dessen Name/Titel auf seine `id` gemappt ist — keine
weiteren Unterordner pro Feature.** Konkreter Anlass: Für das
Morphologie-Werkzeug (`assets/work/games/morphology/`) wurde die
Passwort-geschützte Werkzeug-Seite zunächst in einem eigenen Unterordner
`morphology/tool/index.html` angelegt. Vom Nutzer explizit verworfen ("i
dont like that you made the index.html below the morphology game in its
own tool folder") und selbst korrigiert: die Datei liegt jetzt direkt als
`assets/work/games/morphology/index.html` — eine Ebene, kein `tool/`-
Unterordner. Damit hat der `morphology/`-Ordner jetzt:

```
assets/work/games/morphology/
  meta.json      — Produktdaten (Titel, Preis, Tags, alsoPublished, …)
  article.html   — Beschreibung/Verkaufstext (öffentlich, per Fetch+innerHTML
                   in Blog-/Homepage-Modals eingebettet)
  index.html     — die eigentliche, passwortgeschützte Werkzeug-Seite
                   (eigener vollständiger Seitenaufruf, kein Fragment —
                   deshalb NICHT wie article.html eingebettet, siehe
                   "Echter Passwortschutz" weiter unten)
  cover.png      — Bild
```

Alle Links auf die alte `tool/`-URL wurden auf die neue, direkte URL
(`/assets/work/games/morphology/`, `index.html` ist der Default bei
einem Ordner-Aufruf) korrigiert: `article.html` ("Zum Werkzeug"-Link),
`meta.json` (`alsoPublished`-Eintrag), und
`functions/api/game-access.js` (die bei Erfolg zurückgegebene `url`).
**Lehre:** bei künftigen Produkt-Unterseiten (weitere Werkzeuge, Spiele
mit mehreren Ansichten, …) diese Regel von Anfang an einhalten —
zusätzliche Dateien als eigene, klar benannte Dateien direkt im
`<slug>`-Ordner (z. B. `index.html`, `tool.html`, `preview.html`), nicht
in einem weiteren Unterordner verschachteln.

## Wichtige Datenquellen — welche ist generiert, welche ist von Hand gepflegt?

Das ist die größte Falle im Projekt: **gleich aussehende Dateien haben
unterschiedliche "Herkunft"**. Bevor du eine JSON-Datei änderst, prüfe, ob
sie generiert wird — sonst überschreibt der nächste Skript-Lauf deine Änderung
(oder umgekehrt: du bearbeitest eine Datei, die eigentlich generiert werden
sollte, und wunderst dich, warum sich nichts synct).

| Datei | Herkunft | Generator |
|---|---|---|
| `assets/shop/products.json` | **von Hand gepflegt** | keiner, absichtlich (siehe "Shop-Daten vereinfacht" unten) |
| `assets/work-index.json` | **generiert** | `convert_articles.py` (scannt `assets/work/<category>/<slug>/`, außer `blog/` — siehe unten) |
| `assets/work/blog/blog-index.json` + jeder `assets/work/blog/<slug>/` | **generiert, aber write-once pro Slug** | `assets/tools/generate-blog-feed.mjs` — siehe eigener Abschnitt |
| `assets/calendar/calendar-index.json` | **von Hand gepflegt** | keiner, absichtlich. Das ist die einzige Kalenderdatei; der Kalender auf der Startseite, die "Neues"-Galerie und der Blog-Feed-Generator lesen genau diesen Pfad. |

**Historische Notiz (überholte Pipelines, entfernt):** Es gab früher gleich
mehrere parallele, sich überschneidende Generatoren, die alle tot waren, weil
sie einen Ordner `assets/blog/<slug>/` erwarteten, der nicht mehr existierte:
- `assets/tools/generate-indexes.mjs` → `assets/blog-index.json`,
  `assets/projects-index.json`, `assets/activities-index.json` (leer) —
  gelöscht.
- `assets/tools/generate-activities.mjs` → `assets/activities.json` +
  `assets/content/blog/<slug>.html` (verschachtelt gewrappte HTML-Dateien —
  das war die Erklärung für die komische "HTML-in-HTML"-Struktur dieser
  Dateien: das Skript nahm eine bereits-volle HTML-Quelldatei und wrappte sie
  nochmal in seine eigene `<!doctype html>`-Vorlage). Alles gelöscht.
- Der Top-Level `assets/calendar-index.json` (leer, von `generate-indexes.mjs`
  erzeugt) — bereits früher in dieser Session gelöscht.

Die 5 verwaisten Artikel, die in `assets/content/blog/*.html` übrig geblieben
waren, wurden nach `assets/work/articles/<slug>/` migriert (siehe unten).

## Design-Entscheidungen dieser Session

### Überschriften-Schriftart: Papyrus

`assets/PAPYRUS.TTF` (vom Nutzer selbst hinzugefügt) ist als `@font-face`
ganz oben in `assets/styles.css` eingebunden und wird für `h1,h2,h3,h4`
site-weit verwendet, mit Fallback auf `Arial, sans-serif` falls die Datei
mal fehlt/nicht lädt: `font-family: "Papyrus", Arial, sans-serif;`. Zentral
an einer Stelle (geteiltes Stylesheet) statt pro Seite, da keine Seite eine
eigene `h1-h4`-Regel überschreibt. Zeilenabstand dieser Überschriften auf
`line-height: 1.45` erhöht (war `1.2`, wirkte mit Papyrus zu gedrängt).

Der Marken-Schriftzug "publish-Lohr" im Header ist aber ein `<a
class="brand">`, keine Überschrift — die `h1-h4`-Regel griff dort also
nicht. Extra `font-family: "Papyrus", Arial, sans-serif;` auf
`.site-header` in `assets/styles.css` ergänzt, damit auch Marken-Link und
Nav-Einträge Papyrus bekommen.

**Papyrus zeigte sich zunächst gar nicht** — Ursache war (wahrscheinlich)
derselbe Browser-Cache von `assets/styles.css` wie beim Brand-Icon-Bug
weiter unten, siehe "Browser-Cache von `assets/styles.css`".

### Webshop: Merch in den Buchshop integriert statt neue "Hipster"-Seite gebaut

`assets/products.json` (Bademantel, Socken, T-Shirt — Pfad seither geändert,
siehe "Shop-Daten vereinfacht" unten) wurde von **keiner** existierenden
Seite angezeigt. Der Code dafür (`pages.json` + `site.js` `renderStore()`)
ist auf eine "hipster"-Seite ausgelegt (`productsFromPages: ["hipster"]`),
aber `/webpages/hipster/` existiert nicht als echte Route. Gleichzeitig
hatten die Produkte das Feld `"page": "webshop"` — ein Mismatch, der dafür
sorgte, dass selbst wenn man `renderStore` irgendwo aufrufen würde, nichts
passt.

Entscheidung (mit dem Nutzer abgestimmt): Merch-Produkte in die bestehende
Buchshop-Seite (`webpages/webshop/index.html`) integrieren, statt die fehlende
Hipster-Seite zu bauen. Der Buchshop lädt zusätzlich die Shop-Produkte
(`loadMerchProducts()`) und mischt Merch und Bücher in dieselbe
durchsuchbare/sortierbare Liste.

**Der `pages.json`/`site.js`-`renderStore()`-Pfad ist damit weiterhin toter
Code** — keine Seite im Repo hat `data-page="hipster"` (oder überhaupt ein
`data-page`-Attribut am `<body>`). Bewusst archiviert, nicht gelöscht (siehe
"Bekannte, bewusst nicht behobene Inkonsistenzen").

### Mehrere Bilder pro Produkt: Slider statt nur erstes Bild

Für die Anzeige gibt es eine kleine handgeschriebene Galerie-Komponente
(`buildGallery()` in `webpages/webshop/index.html`) — Pfeile, Punkte,
Touch-Swipe. Bewusst **keine externe Library**, um den Rest der Seite (kein
Build-Step, keine npm-Abhängigkeiten im Browser) konsistent zu halten. Sie
rendert aus dem `images[]`-Array jedes Produkts (Fallback: `image`, falls
`images` fehlt).

### Shop-Daten vereinfacht: ein handgepflegtes `assets/shop/products.json` statt Generator + Meta-Dateien pro Produkt

Ursprünglich (frühere Version dieser Session): jedes Produkt hatte einen
eigenen Ordner `assets/shop/<slug>/meta.json`, und
`assets/tools/generate-products.mjs` scannte alle Produktordner, sammelte
Bilder automatisch (`listImages()`) und schrieb das Ergebnis nach
`assets/products.json` (Site-Root), welches Webshop und `site.js` lasen.

Der Nutzer hat das vereinfacht: die einzelnen `meta.json`-Dateien sind
gelöscht, stattdessen gibt es genau eine Datei,
**`assets/shop/products.json`**, von Hand gepflegt, bereits in der finalen
Form (inklusive `images[]`-Array und `price`, direkt vom Nutzer eingetragen
statt automatisch erkannt). `generate-products.mjs` wurde gelöscht — es
hatte keine Aufgabe mehr (kein Meta-Ordner mehr zum Scannen, keine
Bild-Auto-Erkennung mehr nötig, weil der Nutzer `images[]` jetzt selbst
pflegt).

Angepasst wurden die beiden Stellen, die die alte Root-Datei fetchten:
`webpages/webshop/index.html` (`loadMerchProducts()`) und `assets/site.js`
(`getProductsContent()`, für den archivierten `renderStore()`-Pfad) — beide
zeigen jetzt auf `/assets/shop/products.json`. Die Datenform selbst
(`id`, `page`, `name`, `description`, `image`, `images[]`, `status`,
`variants`, `unit`, `price`, `pickupRequired`, `decorateJuice`, plus der
`order`-Block mit Abholorten) ist unverändert — nur der Ort und die
Pflege-Methode haben sich geändert.

**Falle für später:** Bilder werden jetzt NICHT mehr automatisch aus dem
Ordner erkannt. Ein neues Foto in `assets/shop/<slug>/` taucht erst im Shop
auf, wenn sein Pfad manuell ins `images[]`-Array in
`assets/shop/products.json` eingetragen wird. Das gilt auch für Videos
(`.mp4` in `images[]`, z. B. Schwibbogen und Baumanhänger).

**`published` je Produkt (seit 23.12.2026):** Jedes Produkt hat ein
Erscheinungsdatum wie die Bücher. Die vorhandenen Daten stammen aus dem
Git-Verlauf (Tag, an dem das Produkt in die Datei kam). Das Startseiten-
Karussell wählt danach das neueste Produkt aus; ein neues Produkt ohne
`published` erscheint dort nicht.

### Kalender-Fotos: Datums-Ordner + manuelles `photos`-Array statt Auto-Scan

Für Event-Fotos wurde **kein** Generator gebaut, der Ordner scannt (auch
`assets/shop/products.json` funktioniert inzwischen so — Bilder werden von
Hand eingetragen, nicht automatisch erkannt). Stattdessen: Ordner
`img/kalender/<datum>/` angelegt und ein `"photos": []`-Array pro Event in
`assets/calendar/calendar-index.json`. Sobald Fotos in einen Datums-Ordner
gelegt werden, müssen ihre Pfade **von Hand** ins `photos`-Array der
jeweiligen Kalender-Zeile eingetragen werden.

**Stand 23.12.2026:** Das erste Foto dient als Bild des Termins im
Startseiten-Karussell. Das Kalender-Tagespanel zeigt derzeit **keine** Fotos;
das früher beschriebene Vorschauraster mit Lightbox ist im Code nicht mehr
vorhanden (nur die CSS-Regel für `#cal-lightbox` ist übrig). Entscheidung
23.12.2026: bleibt so, keine Fotos im Tagespanel.

Warum nicht automatisch scannen? `calendar-index.json` ist die einzige von
Hand gepflegte Datei im ganzen Projekt — ein Auto-Scan hätte eine
Merge-Logik gebraucht (Ordner scannen, aber Titel/Notizen/Tags nicht
überschreiben). Für den aktuellen Umfang war das Mehraufwand ohne
sofortigen Nutzen.

### "Neues aus der Werkstatt" (Karussell der Startseite): je ein Platz pro Art

Seit 23.12.2026 vier feste Plätze, jeweils nach Erscheinungsdatum
(`published`, nicht `updated`; Einträge mit `hidden` oder zukünftigem
Datum fallen weg):

1. **Artikel:** neuester Eintrag der Kategorie `articles` mit Bild. Ein
   Artikel ohne Bild wird übersprungen.
2. **Buch:** neuestes Buch (`books`).
3. **Webshop-Produkt:** neuestes Produkt aus `assets/shop/products.json`
   (Feld `published`, mit Bild, `out` nicht überschritten). Klick öffnet
   `/webpages/webshop/?p=<id>` mit dem Kauf-Popup.
4. **Termin:** der nächste kommende Kalendertermin; erst wenn keiner
   ansteht, der letzte vergangene. Bild ist das erste Foto aus `photos`,
   sonst das Verlagssymbol. Klick öffnet **nicht** das Artikel-Modal,
   sondern springt zum Kalender-Abschnitt und öffnet dort den Tag.

Artikel und Buch öffnen das Artikel-Popup: Bild bzw. Bildkarussell links,
der Text fließt darum herum (Handy: untereinander).

**Bekannte Konsequenz:** Hat ein Artikel denselben Anlass wie der nächste
Termin (z. B. eine Messe), kann beides gleichzeitig im Karussell stehen.

Technisch verbindet ein globaler Hook die beiden unabhängigen `<script>`-
Blöcke (Kalender-IIFE und Galerie-IIFE), die sonst keinen gemeinsamen Scope
haben: `window.publishLohrCalendar.goToDate(dateStr)` wird vom Kalender-Skript
gesetzt und von der Galerie aufgerufen. Nach demselben Muster löst
`window.openWorkModal(item)` (siehe nächster Abschnitt) das Problem in die
andere Richtung.


### Kalender-Projektlinks: Titel + korrekter Pfad (Feature ging verloren, zweimal gefixt)

**Wichtige Falle:** `index.html` wurde irgendwann im Verlauf dieser Session
(vom Nutzer, im Editor) auf einen deutlich älteren Stand zurückgesetzt —
nicht nur die "3 Werke + 1 Event"-Galerie fehlte danach, sondern auch dieser
Fix hier war wieder weg: die Kalender-Projektlinks bauten wieder rohe,
flache Pfade (`/assets/work/${id}/article.html`, ohne Kategorie-Segment)
und zeigten den rohen Slug statt des Buchtitels als Linktext — exakt der
Zustand von vor dem ursprünglichen Fix. Beim erneuten Beheben wurde
zusätzlich `workItemsBySlug` (vollständige Work-Index-Objekte, nicht nur
Titel) wieder eingeführt, damit `href` aus `item.contentUrl` kommt statt neu
zusammengebaut zu werden.

**Noch NICHT wiederhergestellt** (bewusst, da nicht angefragt): das
In-Page-Artikel-Modal für diese Links (`window.openWorkModal` +
`data-work-modal`-Attribute) sowie das Foto-Thumbnail-Grid + Lightbox-Popup
im Kalender-Tagespanel (`data-lightbox-src`, `#cal-lightbox`-Dialog) — beide
waren zwischenzeitlich gebaut, sind aber nach dem Revert aktuell nicht mehr
im Code. Die Kalender-Projektlinks navigieren daher aktuell wieder zur
rohen `article.html` (funktioniert, sieht aber unstyled aus). Falls
gewünscht: beides erneut bauen, Muster ist in der Git-Historie/vorherigen
Konversation nachvollziehbar.

Ursprüngliche Beschreibung des In-Page-Modal-Fixes (für den Fall, dass er
erneut gebaut wird): Die Projekt-Links im Kalender-Tagespanel (z. B. "Den
Zweifler in uns zähmen" unter dem Termin "Leipziger Buchmesse") verlinkten
auf die rohe `article.html`-Datei — ein unstyled Dokument ohne
`<link rel="stylesheet">` oder Seiten-Chrome, weil `assets/work/*/article.html`-
Dateien bewusst nur Body-Fragmente sind, die von echten Seiten eingebettet
werden sollen, nicht eigenständig aufgerufen.

Fix: `openCurrent()` (die Funktion, die für die "Neues"-Galerie Artikel im
`#blog-modal`-Dialog anzeigt) wurde in eine wiederverwendbare Funktion
`openWorkModal(item)` aufgeteilt und über `window.openWorkModal` global
verfügbar gemacht. Der Kalender-Score baut jetzt eine vollständige
`workItemsBySlug`-Map (statt nur Titel/URLs) beim Laden von
`work-index.json` und ruft bei Klick auf einen Projektlink
`window.openWorkModal(workItemsBySlug[slug])` auf (mit `e.preventDefault()`),
statt den Link normal navigieren zu lassen. Der `href` bleibt trotzdem
gesetzt (zeigt auf `contentUrl`) als Fallback, falls das Modal aus
irgendeinem Grund nicht verfügbar ist (z. B. `window.openWorkModal` noch
nicht geladen) — dann navigiert der Link ganz normal.

### Blog komplett neu: auto-generierter Feed statt Hand-Pflege

Der alte Blog (`webpages/blog/index.html`) war komplett tot: er fetchte
`/assets/activities.json`, das entweder leer war oder von den jetzt
gelöschten Generatoren stammte, die einen nicht mehr existierenden
`assets/blog/<slug>/`-Ordner erwarteten.

Nutzer-Entscheidung: Der Blog soll **nicht mehr separat von Hand gepflegt
werden**. Stattdessen wird er automatisch aus bereits vorhandenem Material
gebaut:
- `assets/work/{articles,books,events,games}/*` (über `work-index.json`)
- `assets/calendar/calendar-index.json` (Messen, Konferenzen, Termine)

**Neuer Generator: `assets/tools/generate-blog-feed.mjs`**
Baut für jeden Quelleintrag einen "Teaser-Post" unter
`assets/work/blog/<slug>/` (`meta.json` + `article.html`) und schreibt
`assets/work/blog/blog-index.json` als Manifest (newest-first sortiert),
das die Blogseite direkt einliest.

Wichtige Designentscheidungen dabei:

- **Write-once pro Slug.** Der Generator legt einen Post-Ordner nur beim
  ERSTEN Mal an. Existiert er schon, wird `article.html`/`meta.json` NIE
  wieder überschrieben — nur das Manifest wird bei jedem Lauf neu gebaut,
  und zwar bevorzugt aus dem *aktuellen* `meta.json` des Posts (nicht aus
  frisch berechneten Quelldaten), damit eine spätere redaktionelle
  Anreicherung (siehe unten) auch im Feed sichtbar wird. Grund: der Nutzer
  wollte ausdrücklich, dass ältere Feed-Einträge "nicht mehr angefasst"
  werden, sobald ein neuerer Eintrag ihren Platz als "neuester Post"
  übernimmt — und zwar ohne dass dafür ein separater Zustand/State-File
  gepflegt werden muss. Die Lösung: weil "neuester Post" einfach
  `blog-index.json.items[0]` nach der Sortierung ist, hört jeder Post
  automatisch auf, Ziel für weitere Bearbeitung zu sein, sobald ein neuerer
  Eintrag ihn von Position 0 verdrängt — es gibt nichts, was das separat
  tracken müsste.
- **Sortiert wird nach "hinzugefügt", nicht nach "zuletzt bearbeitet".**
  Erster Versuch: Work-Items sortierten nach `updated`. Der Nutzer hat das
  korrigiert: "neueste zuerst" heißt das tatsächliche Hinzufüge-Datum, nicht
  ein Bearbeitungs-Zeitstempel. Jetzt sortieren Work-Items nach `published`
  (Erstveröffentlichung/Hinzufügen), nicht nach `updated` — sonst würde das
  Korrigieren eines Tippfehlers in einem alten Post ihn an die Spitze des
  Feeds befördern.
- **Nur vergangene Kalender-Events bekommen einen Blog-Post.** Erster
  Versuch: auch zukünftige Events wurden als "Ankündigung" aufgenommen
  (Zukunftsform, sortiert nach Generator-Lauf-Datum). Der Nutzer hat das
  korrigiert: ein Event, das noch nicht stattgefunden hat, gibt es nichts zu
  berichten und nichts zu recherchieren — es gehört nicht in den Blog.
  `buildFromCalendar()` überspringt jetzt jedes Event mit `date > heute`
  komplett (`if (String(ev.date) > todayStr) continue;`). Bereits
  generierte Posts für inzwischen wieder in der Zukunft liegende Events
  werden beim nächsten Lauf automatisch von `clearStalePosts` entfernt, weil
  sie nicht mehr in der Quellmenge auftauchen.
- **Ein Post pro DATUM, nicht pro Event.** Fänden mehrere Dinge am selben Tag
  statt, hätte die alte Logik (Slug = `termin-<datum>-<slugifizierter-titel>`)
  mehrere separate, fast identische Posts erzeugt, die alle um denselben
  "neuester Post"-Platz konkurrieren. Jetzt gruppiert `buildFromCalendar()`
  zuerst nach `date` (`byDate` Map) und erzeugt EINEN Post pro Datum
  (Slug jetzt einfach `termin-<datum>`, kein Titel-Suffix mehr nötig). Bei
  mehreren Events am selben Tag: Titel werden mit " & " verbunden, Tags
  dedupliziert, jedes Event bekommt seinen eigenen Absatz im Fließtext
  (Intro-Satz + Notiz) — die redaktionelle Unterscheidung mehrerer
  Ereignisse passiert im Text selbst, nicht durch mehrere Posts.
  **Nebenwirkung, aufgepasst:** Weil sich der Slug geändert hat
  (`termin-<datum>-<titel>` → `termin-<datum>`), wurden die 3 bereits
  bestehenden Event-Posts (EF-Konferenz, Wohlfühlmesse Gelsenkirchen,
  Leipziger Buchmesse) beim nächsten Lauf als verwaist erkannt, gelöscht und
  unter dem neuen Slug frisch (mechanisch, ohne die von Hand recherchierten
  Zusatz-Absätze) neu angelegt — die Recherche-Ergänzungen mussten manuell
  erneut eingefügt werden. **Lehre:** Eine Slug-Schema-Änderung im Generator
  killt automatisch jede handgepflegte Anreicherung, die an den alten Slug
  gebunden war, weil write-once nur den Slug kennt, nicht "dasselbe Ereignis
  unter neuem Namen". Vor einer Slug-Schema-Änderung: bestehende
  Anreicherungen sichern/manuell migrieren.
- **`assets/work/blog/` wird von `convert_articles.py` explizit
  ausgeschlossen.** Ohne diesen Ausschluss (Bug, der in dieser Session
  live auftrat und gefixt wurde) würde `convert_articles.py` beim nächsten
  Lauf die generierten Blog-Posts selbst als "Quell-Items" einlesen und in
  `work-index.json` aufnehmen — die dann beim nächsten
  `generate-blog-feed.mjs`-Lauf WIEDER als neue Blog-Posts erzeugt würden.
  Eine sich selbst verstärkende Duplizierungsschleife. Reihenfolge ist
  deshalb wichtig: **immer erst `python convert_articles.py`, dann
  `node assets/tools/generate-blog-feed.mjs`.**
- **Orphan-Cleanup ja, Inhalts-Überschreiben nein.** Verschwindet ein
  Quell-Item komplett (Ordner gelöscht/umbenannt), entfernt der Generator
  den dazugehörigen verwaisten Blog-Post-Ordner automatisch
  (`clearStalePosts`). Das ist bewusst anders als "ändere nie etwas an
  einem bestehenden Post" — hier geht es um Aufräumen von Leichen, nicht
  um Content-Änderung an einem noch gültigen Post.

**Blogseite (`webpages/blog/index.html`) komplett neu geschrieben:**
Statt der alten Akkordeon-Logik mit Fetches gegen `assets/blog/<slug>/...`
lädt sie jetzt nur noch `/assets/work/blog/blog-index.json` und rendert
Karten mit Titel/Datum/Kategorie-Pill/Cover-Bild.

Wichtig, weil zweimal korrigiert:
- **Kein Klick zum Aufklappen.** Erste Version hatte einen Akkordeon-Toggle
  (Klick auf Titel = auf/zuklappen). Der Nutzer wollte das explizit nicht:
  jede sichtbare Karte lädt ihren vollen Inhalt automatisch
  (`loadFullArticle()`, DOMParser-Body-Extraktion wie beim Homepage-Modal),
  sofort beim Rendern, ohne Interaktion. Nur wie viele Karten überhaupt
  sichtbar/gerendert sind, wird durch Scrollen gesteuert.
- **Infinite Scroll statt "alles auf einmal".** Anfangs `BATCH_SIZE = 3`
  Einträge gerendert (nicht 6 — auch das war eine Nutzerkorrektur), ein
  `IntersectionObserver` auf einem unsichtbaren Sentinel-Element am
  Listenende lädt bei Bedarf weitere 3 nach.
- **Rendering ist append-only, nicht "alles neu bauen".** Weil jede Karte
  sofort ihren Inhalt nachlädt, würde ein `postsEl.innerHTML = ""` bei jedem
  Scroll-Tick bereits geladene Karten erneut fetchen. `render()` merkt sich
  `renderedSlugs` und hängt nur neue Karten an; ein echter Reset (Such-/
  Filteränderung) passiert nur explizit über `render({ reset: true })`.
- **"Mehr zum Buch"/"Vollständigen Artikel lesen"-Links öffnen ein
  In-Page-Modal.** Diese Links (vom Generator erzeugt, zeigen auf die rohe
  `assets/work/<category>/<slug>/article.html`) navigierten sonst zu einer
  unstyled Seite. Die Blogseite hat jetzt ihr eigenes `<dialog
  id="article-modal">` (gleiches Muster wie das Homepage-Modal); jeder Link
  mit `href^="/assets/work/"` innerhalb des geladenen Inhalts wird
  abgefangen und öffnet stattdessen das Modal (`wireInternalLinks()`).
- **Farb-Fix im Modal.** Einige Quellartikel (Word/PDF-Konvertierungen,
  z. B. "Wir gewinnen die Julius-Faucher-Medaille") haben hartkodierte
  `style="color:#000000"` auf jeder Zeile — unsichtbar im Dark Mode.
  `.article-modal-body, .article-modal-body * { color: inherit !important;
  background: transparent !important; }` erzwingt das Theme des Lesers,
  exakt dasselbe Muster wie schon beim Homepage-`.blog-modal-body`.
- **Cover-Bilder: `object-fit: contain` statt `cover`.** Erste Version
  beschnitt die Bilder (`cover` füllt den Slot, schneidet ab). Der Nutzer
  wollte die Fotos unbeschnitten, an den Slot angepasst per Höhe/Breite
  (`contain`, mit dezentem Hintergrund für den Letterbox-Bereich).

**Anreicherung: ereignisgesteuert statt monatlicher Cloud-Routine.** Der
Nutzer wollte ursprünglich, dass der jeweils *neueste* Feed-Post einmal im
Monat mit online recherchierten Informationen angereichert wird — aber nur
als Entwurf für menschliche Review, nie automatisch live geschaltet, nie
rückwirkend für ältere Posts. Erster Ansatz war eine monatliche Cloud-Routine
über `RemoteTrigger`/die `schedule`-Skill — verworfen, weil (a) sie einen
verbundenen GitHub-Zugriff auf `Brettina/publ-website` brauchte, den es zu
dem Zeitpunkt nicht gab (`Connect your GitHub account before saving a
routine...`), und (b) der Nutzer ohnehin lieber wollte, dass die Anreicherung
**an das bestehende lokale Werkzeug gekoppelt ist**, statt an einen
unabhängigen Kalender.

Stattdessen: `generate-blog-feed.mjs` schreibt nach jedem Lauf
`assets/work/blog/pending-enrichment.json`, aber NUR wenn sich
`blog-index.json.items[0]` (der "neueste" Post) gegenüber dem letzten Lauf
geändert hat — also genau dann, wenn ein neues Werk oder ein neues
Kalender-Event den Spitzenplatz übernimmt (`updatePendingEnrichmentMarker()`).
Der Inhalt ist `{ slug, title, detectedAt, status }`, wobei `status` entweder
`"pending"` oder `"done"` ist.

**Wichtige Falle (in dieser Session live aufgetreten):** Die Datei darf NICHT
gelöscht werden, sobald die Anreicherung erledigt ist — stattdessen wird ihr
`status`-Feld auf `"done"` gesetzt. Grund: der Generator vergleicht bei jedem
Lauf nur "ist der aktuelle Spitzenreiter derselbe Slug wie in der
existierenden Marker-Datei?". Fehlt die Datei komplett, sieht das für den
Generator identisch aus wie "diesen Slug noch nie gesehen" — er würde bei
JEDEM erneuten Lauf denselben, bereits erledigten Slug wieder als "neu
ausstehend" markieren, solange kein anderer Post den Spitzenplatz übernimmt.
Erster Bugfix-Zyklus dieser Session: Datei nach der `reznik-debater`-
Anreicherung gelöscht → nächster `generate-blog-feed.mjs`-Lauf hat sofort
wieder denselben Slug als "neu" gemeldet. Fix: `status`-Feld ergänzt, Datei
bleibt liegen.

**So läuft die Anreicherung ab, wenn `pending-enrichment.json` `status:
"pending"` hat** (bisher manuell in einer Claude-Code-Session gemacht, kein
Automatismus):
1. `assets/work/blog/<slug>/article.html` und `meta.json` lesen (aktueller
   Stand).
2. Online recherchieren (WebSearch/WebFetch) zum jeweiligen Thema — bei
   Büchern: Titel/Autor, Rezensionen, Verfügbarkeit; bei Kalender-Events:
   Ort/Details/Nachberichte; bei Artikeln: aktuelle Entwicklungen zum Thema.
3. Einen Entwurf nach `assets/work/blog/<slug>/article.draft.html` schreiben
   (NIE `article.html` direkt überschreiben).
4. Einen datierten Eintrag in `assets/work/blog/<slug>/enrichment-notes.md`
   anhängen: was gesucht, was gefunden, was geändert, mit Quellenangaben.
5. `status` in `pending-enrichment.json` auf `"done"` setzen (Datei NICHT
   löschen).

Harte Regeln dabei: niemals `assets/work/{articles,books,events,games}/*`
(die Originale) anfassen, niemals `article.html` direkt überschreiben,
niemals einen anderen Slug als den in `pending-enrichment.json` genannten
anfassen, niemals `generate-blog-feed.mjs` während der Anreicherung selbst
laufen lassen.

**Bereits durchgeführt:**
- Als Beispiel/Test des Draft-Workflows: für `reznik-debater` (dem damals
  aktuell neuesten Post) wurde online zu "Taming the Debater Within"
  recherchiert (Erscheinungsjahr, Illustratorin, Verfügbarkeit, ein
  Testimonial-Zitat) und ein Entwurf + Anreicherungs-Notiz geschrieben.
  `article.html` blieb unverändert.
- **Ausnahme vom Draft-Workflow, auf expliziten Wunsch:** der Nutzer hat
  bemängelt, dass die automatisch generierten Kalender-Termine ("Wir sind
  am ... dabei" + die Notiz aus dem JSON) inhaltsleer wirken — "nichts
  daran ist recherchiert". Auf explizite Anweisung wurden 7 Kalender-
  Termin-Posts (EF-Konferenz, Wohlfühlmesse Gelsenkirchen, Leipziger
  Buchmesse, Vorarlberger Buchmesse, Werdauer Lebensfreude Messe,
  Esoteriktag Gelsenkirchen, Berliner Buchmesse) direkt recherchiert
  (WebSearch) und ihre `article.html`-Dateien **direkt** um einen
  Sachverhalts-Absatz ergänzt (Ort/Datum/Programm/Hintergrund der
  jeweiligen Messe) — diesmal ohne Draft-Umweg, weil der Nutzer das explizit
  so wollte. Das ändert NICHT das Standardverhalten des Generators
  (weiterhin write-once, weiterhin Draft-Workflow für die fortlaufende
  Ein-Post-pro-Zyklus-Anreicherung) — es war ein einmaliger redaktioneller
  Eingriff, vergleichbar mit einer Handbearbeitung von `meta.json`.

### Header/Footer vereinheitlicht — drei verschiedene Marken-Identitäten gefunden

Beim Aufräumen der kaputten Nav-Links fiel auf: das Repo enthält Reste von
**drei verschiedenen historischen Marken-Konzepten**, übereinandergelagert:

1. *"Weichware Lohr"* — ein Multi-Persona-Freelancer-Konzept
   (Engineer/Hipster/Social worker/Consulting/Expert). Existiert nur noch in
   `pages.json` + den toten `site.js`-Funktionen (`renderStore`,
   `renderServices`, `renderTimeline`) + der alten Version von
   `assets/partials/header.html`. Keine einzige Seite hat das je benutzt.
2. *"Bettina Lohr, M.Sc."* — ein Personen-Portfolio-Konzept. Steckte im alten
   Header von `webpages/blog/index.html`, mit Links zu `/webpages/about/`,
   `/webpages/projects/`, `/webpages/leistungen/` — keine davon existiert.
3. *"publish-Lohr"* — das aktuell tatsächlich lebende Konzept (Bücher/Shop):
   `index.html`, `webpages/webshop/`, die Regulierungsseiten.

Nutzer-Entscheidung: Variante 3 ("publish-Lohr") ist die kanonische Marke.
Root-cause-Fix (statt nur Links zu flicken): `assets/partials/header.html`
und `assets/partials/footer.html` wurden auf die publish-Lohr-Identität mit
echten, existierenden Links umgeschrieben (Startseite/Blog/Webshop). Diese
Partials werden über `site.js` (`loadPartial()` in `initSharedLayout()`) in
`<div id="header-slot">`/`<div id="footer-slot">` geladen — diese Mechanik
gab es vorher schon im Code, wurde aber nirgends benutzt. Jetzt nutzen
`index.html`, `webpages/blog/index.html` und alle drei Regulierungsseiten
sie tatsächlich. `site.js` markiert nach dem Laden zusätzlich automatisch
den aktuellen Nav-Link mit `aria-current="page"` (Pfad-Abgleich in
`initSharedLayout()`), damit das nicht mehr pro Seite von Hand gepflegt
werden muss.

**Ausnahme: `webpages/webshop/index.html` bindet `site.js` bewusst NICHT
ein.** Die Seite deklariert selbst ein globales `const CONTACT_EMAIL = ...`
(und weitere Top-Level-Namen) außerhalb jeder Funktion. `site.js` deklariert
ebenfalls ein globales `const CONTACT_EMAIL`. Zwei `<script>`-Tags im
selben Dokument, die beide dasselbe `const`/`let` auf oberster Ebene
deklarieren, werfen im Browser einen `SyntaxError: Identifier ... has
already been declared` — das komplette zweite Skript (in diesem Fall
`site.js`) würde dann gar nicht laufen, lautlos, nur sichtbar in der
Browser-Konsole. Deshalb bekommt der Webshop Header/Footer **von Hand**
mit identischem Markup wie die Partials (inklusive dem Cart-Badge, den nur
diese Seite braucht) statt über `loadPartial()`. Falls der Webshop jemals
auf `site.js` umgestellt werden soll: erst `CONTACT_EMAIL` (und die anderen
Top-Level-Namen) dort umbenennen oder in eine IIFE packen.

**Beim Umbau gefundene Regression, direkt gefixt:** `index.html` hatte eine
Zeile `document.getElementById("year").textContent = ...` auf oberster Ebene
eines `<script>`-Blocks, die auf das alte, jetzt entfernte `<span
id="year">` im Footer zielte. Nach dem Footer-Umbau wäre das `null` gewesen
→ `TypeError`, der den gesamten Rest dieses Skript-Blocks (inkl. der
E-Mail-Verlinkung im Kontaktformular) stillschweigend abgebrochen hätte.
Entfernt, da `site.js` das Jahr jetzt über `[data-year]` selbst setzt. **Lehre
für künftige Änderungen:** Wenn ein Element mit fester `id` entfernt wird,
IMMER sitewide nach `getElementById("<id>")`-Referenzen suchen, nicht nur
im selben Diff-Hunk.

### Pfad-Sweep nach der Kategorie-Umsortierung von `assets/work/`

Nachdem der Nutzer `assets/work/<slug>/` in `assets/work/<category>/<slug>/`
umsortiert hatte, mussten alle Stellen gefixt werden, die Pfade aus einem
bloßen `slug` zusammengebaut hatten (statt die bereits fertigen URLs aus
`work-index.json` zu benutzen):

- `webpages/webshop/index.html`: `resolveWorkImage()` und
  `loadBooksFromWorkIndex()` bauen jetzt `${category}/${slug}` statt nur
  `${slug}` in ihre Fallback-Pfade ein (der Normalfall nutzt ohnehin direkt
  `metaUrl`/`contentUrl`/`cover` aus dem Index — die Fallbacks greifen nur,
  wenn der Index mal unvollständig sein sollte).
- `index.html`: die Kalender-Projektlinks bauten `href` selbst zusammen
  (`/assets/work/${id}/article.html`) statt `contentUrl` aus
  `work-index.json` zu verwenden. Gefixt, siehe auch "Kalender-Projektlinks"
  oben.
- `convert_articles.py`: iteriert jetzt zwei Ebenen (Kategorie, dann Slug)
  statt einer, und schreibt `category` als neues Feld in jeden
  `work-index.json`-Eintrag.

**Lehre:** Konsumenten sollten IMMER die fertigen URLs aus dem generierten
Index verwenden (`contentUrl`, `metaUrl`, `cover`), nie einen Pfad aus
`slug` selbst zusammenbauen — dann sind sie automatisch robust gegen genau
diese Art von Struktur-Änderung.

### Rabatt-/Sale-System

**Eine zentrale Liste für alle Rabatte — Bücher UND Merch.** `"sales"`
ganz am Anfang von `assets/shop/products.json`, ein Eintrag pro
rabattiertem Artikel, verknüpft über die `id` (bei Merch die Produkt-`id`
aus derselben Datei, bei Büchern der Ordner-Slug aus `assets/work/books/`,
z. B. `"reznik-debater"`):

```json
"sales": [
  { "id": "reznik-debater", "percent": 10, "from": "2026-09-05", "until": "2026-09-08" }
],
```

**Achtung, das Beispiel oben benutzt ein Buch und ist genau deshalb ein
schlechtes Vorbild:** technisch geht es, rechtlich darf dort kein
preisgebundenes Buch stehen (siehe die Korrektur weiter unten in diesem
Abschnitt). Für Bücher gibt es stattdessen `until`/`priceprint-after`,
siehe "Preisumstellung und Shop-Ende zum Stichtag".

`"amount"` statt `"percent"` für einen festen Euro-Abzug (z. B. `4.50`).
`"from"` und `"until"` sind beide optional (`"YYYY-MM-DD"`): ohne `"from"`
gilt der Rabatt sofort, ohne `"until"` unbefristet. Mit beiden gesetzt
schaltet sich der Rabatt (und damit Schärpe + Preis-Durchstreichung) am
`from`-Datum automatisch scharf und am Tag nach `until` automatisch wieder
ab — kein manuelles Ein-/Ausschalten oder Aufräumen nötig
(`getActiveSale()` prüft beide Grenzen bei jedem Seitenaufruf gegen das
aktuelle Datum). Einfach einen Eintrag hinzufügen/entfernen, ohne im
Produkt- oder Buch-Objekt selbst etwas anzufassen.

**Wichtig — nur EIN Ort dafür.** Zwei Zwischenstände wurden bewusst wieder
verworfen, bis das hier stand:
1. Erste Version hatte `sale` direkt im jeweiligen Merch-Produkt-Objekt in
   `products.json` — vom Nutzer verworfen ("das heißt ich muss ständig
   einzelne Produkte anfassen? nein, eine zentrale Liste").
2. Zweite Version hatte die zentrale `sales`-Liste, aber nur für Merch;
   Bücher trugen ihren Rabatt weiterhin einzeln im eigenen `meta.json`
   (`assets/work/books/<slug>/meta.json`). Auch das verworfen: "NO THE
   DISCOUNT INFO SHOULD GO IN PRODUCTS.JSON. all products, also books."

`webpages/webshop/index.html` liest die Liste über eine gemeinsame
`loadSalesById()`-Funktion (fetcht `products.json`, baut eine `Map` von
`id` → Sale-Objekt, gecacht in einem Promise pro Seitenaufruf); sowohl
`loadMerchProducts()` als auch `loadBooksFromWorkIndex()` schlagen dort
nach — keiner der beiden liest ein `sale`-Feld mehr aus dem jeweiligen
Quell-JSON selbst.

**Lehre:** Bei einer Funktion, die für mehrere Content-Typen gilt (hier:
Bücher UND Merch), nicht "pro Typ an der naheliegendsten Stelle" ablegen,
auch wenn das erst nach weniger Umbau aussieht — im Zweifel gleich die
eine echte zentrale Stelle bauen.

**Warum diese Trennung überhaupt Sinn ergibt (Buchpreisbindung):** Das ist
kein Zufall, sondern folgt aus deutschem Recht. Für Bücher gilt in
Deutschland die **Buchpreisbindung** (Buchpreisbindungsgesetz) — der
Verlag legt einen verbindlichen Endpreis fest, der (von engen gesetzlichen
Ausnahmen abgesehen) nicht beliebig rabattiert werden darf, und die
verschiedenen Ausgaben/Versionen eines Titels sind an feste, dauerhafte
Preisangaben gebunden. Deshalb gilt:

- **`assets/work/books/<slug>/meta.json`** enthält die echten, dauerhaften
  Angaben zu einem Buch — inkl. `price-print`/`price-digital`. Diese Datei
  gilt als **nicht anzutasten** für alles, was mit Preisänderungen zu tun
  hat. Nicht weil das technisch unmöglich wäre, sondern weil Bücher rechtlich
  anders (strenger) behandelt werden müssen als Merch.
- **`assets/shop/products.json`** ist bewusst der Ort für alles, was sich
  **ändern darf** — die zentrale `sales`-Liste (siehe oben) ist technisch
  für Bücher UND Merch gebaut, weil sie über die `id` beide Quellen
  bedient. **Korrektur (15.12.2026):** Hier stand früher, ein zeitlich
  befristeter Rabatt sei nach den gesetzlichen Ausnahmen der
  Buchpreisbindung zulässig. Das war falsch und widersprach dem Abschnitt
  "Was grundsätzlich NICHT erlaubt ist" ganz oben, der genau diese Form
  ausschließt: eine befristete "-10% bis 08.09."-Aktion ist das Gegenteil
  einer dauerhaften Preisänderung und damit der Fall, den das Gesetz
  verhindern soll. Für ein preisgebundenes Buch darf in der `sales`-Liste
  also **kein** Eintrag stehen. Zulässig sind nur die anerkannten
  Ausnahmen (Werkstatt-/Mängelexemplare, gebrauchte Exemplare, nach 18
  Monaten aus der Bindung entlassene Titel) und die dauerhafte
  Neufestsetzung über `until`/`priceprint-after` (siehe
  "Preisumstellung und Shop-Ende zum Stichtag"). Dass die Mechanik auch
  für Bücher funktioniert, heißt nicht, dass sie für Bücher benutzt
  werden darf. Merch (T-Shirts, Socken etc.) unterliegt
  der Buchpreisbindung ohnehin nicht und darf frei rabattiert werden — es
  lebt in derselben Datei, weil es ohnehin schon "das veränderliche Zeug"
  ist, keine so strengen Regeln wie Bücher befolgen muss.

Praktische Konsequenz für zukünftige Änderungen: **niemals** `price-print`/
`price-digital` (oder andere feste Angaben) in einem Buch-`meta.json`
verändern, um einen Rabatt abzubilden — Rabatte gehören ausschließlich in
die `sales`-Liste von `products.json`, die Buch-Originalpreise bleiben
davon unberührt und werden zur Laufzeit nur für die Anzeige reduziert
(`applySale()`), nie im Quell-JSON selbst überschrieben.

`webpages/webshop/index.html` enthält die weitere Logik zentral:

- `getActiveSale(sale)` — prüft, ob `percent`/`amount` gesetzt und `until`
  (falls vorhanden) noch nicht abgelaufen ist. Kein Enddatum = Rabatt läuft
  unbefristet weiter.
- `applySale(basePrice, sale)` — rechnet den reduzierten Preis aus.
- `saleRibbonLabel(sale)` — baut den Text ("-10% bis 08.09.2026").

Der Rabatt wirkt auf **jeden Preis, auf den er angewendet wird** — bei
Büchern mit Print- und E-Book-Preis wird `applySale()` separat auf
`pricePrint` und auf `priceDigital` angewendet (abhängig davon, welche
Variante im Modal gerade ausgewählt ist), nicht auf einen gemeinsamen
Gesamtpreis. Beide Preise sind also unabhängig um denselben Prozentsatz/
Betrag reduziert; auf der Karte selbst wird nur der "ab"-Preis
(`p.price` = das Minimum aus beiden) mit Rabatt und Durchstreichung gezeigt.

Angewendet an drei Stellen: Karten-Preiszeile (Durchstreichung),
Modal-Preiszeile (Durchstreichung + `.sale-badge`-Pille), und beim
Warenkorb/Bestellmail (`resolveModalSelection()` → `applySale()`, siehe
"Preis-/Varianten-Architektur" weiter oben), damit der tatsächlich in der
Mail stehende Preis korrekt reduziert ist.

### Preisumstellung und Shop-Ende zum Stichtag (`until`, `*-after`, `out`)

Abzugrenzen vom Rabatt-/Sale-System oben, das ist **nicht** dasselbe. Drei
optionale Felder, direkt am Artikel, tagesgenau und ohne Pflege am
Stichtag selbst:

| Feld | Buch (`assets/work/books/<slug>/meta.json`) | Merch (`assets/shop/products.json`) |
|---|---|---|
| letzter Tag des alten Preises | `until` | `until` |
| Preis ab dem Tag danach | `priceprint-after` | `price-after` |
| letzter Tag im Shop | `out` | `out` |

Die Feldnamen für den Folgepreis unterscheiden sich bewusst, weil sich
jeder an sein eigenes Preisfeld anlehnt: `price-print` beim Buch, `price`
bei Merch. Leerer String oder fehlendes Feld heißt "nicht gesetzt", dann
passiert nichts. Beide Daten sind **einschließlich** des genannten Tages:
`"until": "2026-12-18"` heißt, am 18.12. gilt noch der alte Preis, ab dem
19.12. der neue. Fehlt der Folgepreis, bleibt der alte Preis stehen.

**Wirkung:**

- `until` + Folgepreis ersetzen **nur den Grundpreis**. Eine Variante mit
  eigenem Eintrag in `pricesByVariant` behält ihren Preis (ausdrückliche
  Nutzerentscheidung). Werkstattexemplare rechnen weiter aus `specs` und
  gebrauchte Exemplare aus `ueberlassungspreis` + Aufschlag, beide bleiben
  unberührt. Ebenso wenig erfasst sind die Zugabepreise am Ende der
  `products.json` (`cover`, `farbschnitt`, `kordel`, `holzschmuck`), das
  sind eigene Zahlen.
- `out` nimmt den Artikel **vollständig** aus dem Shop: alle Sprachen,
  alle Varianten, Werkstatt- und Gebrauchtexemplare eingeschlossen. Keine
  graue "Bald wieder verfügbar"-Karte, denn die heißt "kommt wieder".
  Gegenstück zum `published`-Riegel, der ein Buch bis zum Erscheinen
  vollständig abwesend hält. Bestände bleiben dabei in der `meta.json`
  stehen und werden nur nicht mehr angeboten, nichts wird gelöscht. Für
  saisonale Artikel heißt das: das Datum muss zum nächsten Mal von Hand
  hochgesetzt werden, sie kommen nicht von selbst zurück.
- `out` wirkt **nur im Shop**. Artikelseite, Startseiten-Karussell und
  Autorenseite lesen `assets/work-index.json`, das keines dieser Felder
  kennt, und zeigen ohnehin keinen Preis. Ein Buch behält also seine
  Seite, ist aber nicht mehr bestellbar.

**Buchpreisbindung — der entscheidende Unterschied zum Sale-System.** Eine
Umstellung über `until`/`priceprint-after` ist eine **dauerhafte
Neufestsetzung** des gebundenen Preises durch den Verlag, und als solche
zulässig. Deshalb ersetzt der neue Preis den alten schlicht: keine
Durchstreichung des Altpreises, kein Ribbon, keine Aktionssprache. Der
Satz weiter oben, `price-print` niemals anzufassen, bezieht sich auf
**Rabatte** und gilt dafür unverändert. Ein befristeter Nachlass auf ein
preisgebundenes Buch gehört weiterhin nicht hierher, und nach dem
Abschnitt "Was grundsätzlich NICHT erlaubt ist" ganz oben auch nicht in
die `sales`-Liste.

**Die Falle dabei:** Wird ein Folgepreis später wieder auf den alten Wert
zurückgesetzt, ist die Abfolge im Ergebnis eine befristete Rabattaktion
auf ein preisgebundenes Buch, auch wenn jeder einzelne Schritt für sich
wie eine Neufestsetzung aussieht. Vor so einem Rücksetzer prüfen. Bei
einer echten Neufestsetzung gehören außerdem die übrigen Vertriebswege
informiert (`alsoPublished`, z. B. Amazon, und die Autorenseite).

**Kein Abgleich im Warenkorb, bewusst.** Der Warenkorb liegt im
localStorage und speichert `unitPrice` fest. Ein Korb, der über den
Stichtag hinweg offen bleibt, schickt den alten Preis oder einen
ausgelaufenen Artikel in die Anfragemail. Da jede Bestellung ohnehin eine
Anfrage ist und per Mail bestätigt wird (siehe "Rechtsstatus des
Webshops"), wird der Fall dort abgefangen statt durch zusätzliche
Prüflogik im Shop.

**Umsetzung:** vier kleine Stellen in `webpages/webshop/index.html`, je
zwei in `loadBooksFromWorkIndex()` (der `out`-Riegel neben dem
`published`-Riegel, die `pricePrint`-Ermittlung) und zwei in
`loadMerchProducts()` (ein `.filter()` für `out`, die `price`-Ermittlung).
Alles Weitere, also Variantenpreise, Karte, Modal und Bestellmail, hängt
schon an diesen beiden Werten und folgt von selbst.

**Sale-Ribbon — Verlauf der Korrekturen:** Drei Iterationen, jeweils ohne
Möglichkeit, live im Browser zu testen (kein Browser-Zugriff in dieser
Umgebung) — Winkel/Größe/Position sind jedes Mal eine begründete Schätzung.

1. Erste Version: `/img/schaerpe.png` (fertige, transparente Schärpen-Grafik,
   ~32° Diagonale bereits ins Bild gezeichnet) 1:1 in einer 150×100px-Box
   oben rechts, separat um -34° gedrehter Text darüber. Zu groß, Winkel
   nicht sauber ("nicht diagonal... 45 grad").
2. Zweite Version: Bild und Text in einem gemeinsamen
   `.sale-ribbon-band`-Wrapper, der als Ganzes um -13° gedreht wird (addiert
   sich zum ~32°-Winkel im Bild zu ~45°). Box auf 110×80px verkleinert. **Bug
   dabei entdeckt:** Da der Text selbst keine eigene Rotation hatte und nur
   die Rotation des Eltern-Wrappers erbte, landete er nur bei -13° statt bei
   den beabsichtigten ~45° — er lag also nicht wirklich auf der Diagonale
   des Bildes.
3. Aktuelle Version (Screenshot-Feedback: Schärpe soll gespiegelt sein und
   die **linke obere** Ecke überlappen, Text soll dazu ausgerichtet sein,
   darf größer sein): Bild und Text sind jetzt unabhängige Geschwister-
   Elemente statt verschachtelt, beide rotieren um denselben Box-Mittelpunkt
   (`transform-origin: center center`), das behebt auch den Bug aus Schritt 2.
   Bild: `transform: scaleX(-1) rotate(13deg)` — horizontal gespiegelt (damit
   die Schärpe von der rechten in die linke Ecke "kippt") und um 13°
   nachgedreht, um wieder auf ~45° zu kommen. Text: eigenständig
   `transform: rotate(45deg)`, zentriert per Flexbox über die volle Box, statt
   prozentual positioniert. Box vergrößert auf 150×115px, Schriftgröße auf
   `0.78rem`, Container von `right:0` auf `left:0` verschoben.
4. Nutzer-Feedback zu Schritt 3: Schärpe sitzt jetzt gut (Rückmeldung
   "much better"), aber noch zu weit rechts, darf größer sein, und der
   Text ist "in die andere Richtung, 25 Grad" verdreht. **Ursache
   gefunden:** CSS wendet bei `transform: scaleX(-1) rotate(13deg)` die
   Funktionen von rechts nach links an — `rotate(13deg)` wirkt zuerst (auf
   den ~32°-Winkel im Originalbild), **danach erst** `scaleX(-1)`. Per
   Vektor-Rechnung ergibt das einen finalen Winkel von nur ~19°
   (32° − 13°), nicht die geplanten ~45°. Da dem Nutzer genau dieses ~19°-
   Ergebnis optisch gefallen hat, wurde **nicht** der Bild-Winkel
   korrigiert, sondern der Text auf denselben ~19° gebracht
   (`transform: rotate(19deg)` statt `rotate(45deg)`), damit beide
   zueinander passen. Box weiter vergrößert (190×145px) und mit
   `top:-14px; left:-14px` bewusst über den Kartenrand hinaus nach
   oben-links verschoben, damit die sichtbare Schärpe näher an die
   tatsächliche Ecke rückt (das Motiv hat selbst einen transparenten Rand,
   der sonst wie ein Versatz nach rechts/unten wirkt).

**Lehre:** Bei mehreren `transform`-Funktionen in einer Liste wird die
**rechteste zuerst** angewendet, nicht die linkeste — `scaleX(-1)
rotate(Xdeg)` bedeutet "erst rotieren, dann spiegeln", nicht umgekehrt.
Das ist eine häufige Fehlerquelle bei kombinierten CSS-Transforms und hat
hier zu einem falsch berechneten Winkel geführt.

5. Nutzer-Feedback zu Schritt 4 (Screenshot): Schärpe jetzt gut sichtbar,
   aber oben abgeschnitten, Text sichtbar falsch gedreht ("nicht so weit
   gedreht wie die Schärpe, obwohl beide gleich viel gedreht sind!"), und
   generell zu weit rechts. **Zwei echte Fehler gefunden:**
   - Der `top:-14px; left:-14px`-Trick aus Schritt 4 schob `.sale-ribbon`
     selbst über seine eigenen Grenzen hinaus — aber `.shop-img`/
     `.shop-card` haben `overflow:hidden` und schneiden daher alles ab, was
     über `.sale-ribbon` hinausragt. Das war keine kontrollierte
     Beschneidung, sondern hat den oberen Teil der Schärpe (die Spitze)
     verschluckt. Fix: `.sale-ribbon` bleibt bei `top:0; left:0`, keine
     negativen Versätze mehr auf dem Container.
   - Die ~19°-Schätzung aus Schritt 4 war **falsch**, weil die
     Grundannahme falsch war: die Schärpe im PNG wurde für "steigend
     links→rechts" (`/`) gehalten, ist aber tatsächlich **fallend**
     links→rechts (`\`). Das wurde diesmal nicht geschätzt, sondern direkt
     aus den Pixeldaten gemessen (`python -c "from PIL import Image..."`,
     pro Spalte den Pixel mit dem höchsten Alphawert gesucht und eine
     Gerade durch alle Punkte gelegt): echter Winkel **~29°, fallend**.
     Mit `scaleX(-1) rotate(13deg)` (rotate zuerst, siehe Lehre oben:
     29°+13°=42°, immer noch fallend), dann erst gespiegelt → eine
     fallende Linie wird beim Spiegeln zu einer **steigenden** — Endergebnis
     also **~42° steigend**, nicht 19°. Text korrigiert auf
     `rotate(-42deg)`. Zusätzlich das `top:-20px;left:-20px;width:130%;
     height:130%`-Übergrößen-Cropping auf dem `<img>` wieder entfernt
     (dasselbe Risiko wie beim Container: unvorhersagbar, welcher Teil der
     Grafik verschwindet) — jetzt schlicht `inset:0; width:100%; height:100%;
     object-fit:contain`, garantiert vollständig sichtbar, dafür Box auf
     190×150px vergrößert, damit es trotzdem groß genug wirkt.

**Lehre (Messen statt Schätzen):** Ab Schritt 5 wurde der tatsächliche
Winkel direkt aus der PNG-Datei gemessen statt aus dem gerenderten
Screenshot geschätzt — zwei Iterationen lang (Schritt 3 und 4) beruhte die
gesamte Rechnung auf einer falsch eingeschätzten Richtung (steigend statt
fallend), was trotz korrekter Formel ein falsches Ergebnis lieferte.
Screenshots von gerendertem, bereits transformiertem Text/Bild sind zum
Abschätzen einer Diagonale unzuverlässig; ein kurzes Pixel-Scan-Skript
gegen die Originaldatei ist es nicht.

Textwinkel steht in `webpages/webshop/index.html` in der Regel
`.sale-ribbon span { transform: rotate(-42deg); ... }` — dieser Wert kann
von Hand nachjustiert werden, bis er optisch zur Schärpe passt.

6. Nutzer-Feedback: Winkel jetzt gut, aber Schärpe und Text sollen weiter
   nach oben links, sodass der Text vollständig auf dem sichtbaren
   Schärpenband liegt statt teilweise daneben. Da der Container selbst
   nicht mehr negativ verschoben werden darf (siehe Schritt 5 — sonst wieder
   Beschneidung durch `.shop-img`/`.shop-card`), wird stattdessen NUR die
   Position INNERHALB der Box verschoben:
   - Bild: `object-position: top left` zusätzlich zu `object-fit: contain`
     — verschiebt das sichtbare (vollständig unbeschnittene) Motiv
     innerhalb seiner Box nach oben links, statt es wie bisher zu
     zentrieren.
   - Text: die `span`-Box selbst verkleinert von `inset:0` (volle Box) auf
     `top:0; left:0; width:70%; height:70%` — dadurch liegt ihr eigener
     Mittelpunkt (= `transform-origin: center center`, der Dreh-Angelpunkt)
     automatisch weiter oben links statt in der Mitte der vollen Box. Bewusst
     NICHT über `align-items/justify-content: flex-start` gelöst — das hätte
     den Dreh-Angelpunkt selbst verschoben und das Rotationsergebnis
     unvorhersehbar gemacht (der Angelpunkt bleibt so weiterhin die Mitte
     einer Box, nur einer kleineren, statt an eine Ecke verlegt zu werden).

7. **Architektur-Neubau (Nutzer-Vorschlag, umgesetzt):** Statt weiter an
   Bild- und Text-Winkel getrennt zu justieren, wurde die Konstruktion
   grundsätzlich vereinfacht — Vorschlag des Nutzers: "wenn Text als Kind
   des Ribbons drin steckt, löst das doch das Rotationsproblem". Die
   Schärpe ist jetzt **ein einziges** `<div class="sale-ribbon">` mit dem
   Rabatt-Text als eigenem `textContent` (kein verschachteltes `<img>` +
   `<span>` mehr), mit `background: linear-gradient(...)` (Gold-Ton) statt
   `schaerpe.png`, und **einem** `transform: rotate(-42deg)` auf genau
   diesem einen Element. Damit rotieren Hintergrund und Text zwangsläufig
   immer exakt gleich — es gibt keine zwei Werte mehr, die auseinanderlaufen
   können. Grund für den Wechsel weg von `schaerpe.png`: die Grafik hat
   selbst schon eine feste Diagonale ins Bild gezeichnet (siehe Schritt 5) —
   genau das war über mehrere Runden hinweg die Ursache für Fehlberechnungen,
   sobald man versuchte, sie zusätzlich zu drehen/spiegeln. Ein einfacher
   Verlaufshintergrund hat dieses Problem nicht.

8. **Ribbon darf jetzt über das Bild hinausragen** (Nutzer-Wunsch: "es
   sollte overflowen"). Vorher saß die Schärpe zwangsläufig komplett
   innerhalb von `.shop-img`, weil sowohl `.shop-img` als auch `.shop-card`
   `overflow: hidden` hatten (nötig, um Bild-Ecken abzurunden bzw. die
   Galerie zu begrenzen). Beides auf `overflow: visible` umgestellt; damit
   das nicht zu eckigen Ecken am Bild führt, tragen `.shop-img` UND das
   `<img class="gallery-img">` jetzt selbst `border-radius: 16px 16px 0 0`
   (vorher kam die Rundung nur indirekt vom Zuschneiden der Eltern-Box).

Aktuelle Werte: `webpages/webshop/index.html`, Regel `.sale-ribbon` — Größe,
Position (`top`/`left`) und Winkel (`transform: rotate(-42deg)`) sind
weiterhin Schätzungen ohne Browser-Vorschau, aber jetzt strukturell
unmöglich, aus dem Gleichgewicht zu bringen (Text und Hintergrund sitzen
auf demselben Element).

### Seiten-Hintergrundbild (Startseite, Blog, Webshop)

Alle drei Seiten (`index.html`, `webpages/blog/index.html`,
`webpages/webshop/index.html`) haben in ihrem jeweils eigenen
`<style>`-Block (nicht in der geteilten `assets/styles.css`, damit
Rechts-/Impressum-Seiten unverändert bleiben) dieselbe Regel:

```css
body {
  background-color: #0b0c0f;
  background-image: url("/img/bg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}
```

`background-attachment: fixed` ist bewusst gesetzt: Ohne das würde
`background-size: cover` sich auf die (bei langen Seiten wie dem
Blog-Feed potenziell sehr hohe) `<body>`-Box beziehen und das Bild extrem
hochskalieren/verzerren. Mit `fixed` bezieht sich `cover` stattdessen auf
die Viewport-Größe.

Damit man den Hintergrund durch die Karten hindurch sieht, überschreibt
jede der drei Seiten zusätzlich lokal die geteilte `.card`-Hintergrundfarbe
aus `assets/styles.css`:

```css
.card {
  background: color-mix(in srgb, var(--panel) 30%, transparent);
}
```

**Bewusste Abweichung vom wörtlichen Wunsch:** Angefragt war
`opacity: 0.3` auf den Karten-Divs. Echtes `opacity` auf dem ganzen
Element hätte aber auch Text, Icons und Rahmen der Karte mitverblasst —
bei Text auf einer stark strukturierten Hintergrund-Textur wäre das kaum
noch lesbar gewesen. Stattdessen wird nur die *Hintergrundfarbe* der
Karte transparent gemacht (`color-mix(..., 30%, transparent)`), Text und
Rahmen bleiben voll sichtbar/lesbar — der optische Effekt ("man sieht den
Hintergrund durch die Karte") ist derselbe, nur ohne den Lesbarkeits-
Nachteil.

### Shop-Karten-Bild: `cover` → `contain` (kein hartes Zuschneiden mehr)

`.shop-img .gallery-img` nutzte `object-fit: cover`, was hochformatige
Bilder (z. B. das Debater-Cover) in der festen 220px-Höhe der Karte hart
oben/unten beschnitten hat. Umgestellt auf `object-fit: contain`
(zusammen mit `background: rgba(0,0,0,0.08)` auf dem `.shop-img`-Container
als Füllung für den entstehenden Leerraum) — das Bild wird vollständig
angezeigt, zuerst nach Breite eingepasst, kein Zuschneiden mehr. Genau das
Muster, das für `.modal-img` schon vorher galt (dort war der Kommentar
"looks cleaner with contain" bereits vorhanden).

### Weitere Runde Nutzer-Feedback (Screenshot) — vier Probleme auf einmal

1. **Schärpen-Text weiterhin falsch gedreht.** Vorheriger Wert
   `rotate(19deg)` hatte offenbar das falsche Vorzeichen — auf `rotate(-19deg)`
   umgedreht. (Ohne Browser-Zugriff bleibt das eine Schätzung; Wert steht in
   `.sale-ribbon span` in `webpages/webshop/index.html`.)
2. **"Opacity hinter Bücher & Merch ist noch 0%".** Die vorherige
   `.card`-Transparenz-Regel griff nur bei Produktkarten — die "Laden"-
   Kopfzeile (`.page-hero`), der Abholhinweis (`.note-block`) und der
   "Bücher & Merch"-Rahmen (`.section`) sind **eigene** CSS-Klassen, keine
   `.card`. Fix: dieselbe `color-mix(..., 30%, transparent)`-Regel greift
   jetzt für alle vier Klassen zusammen (`.card, .page-hero, .note-block,
   .section`), auf allen drei Seiten (Startseite, Blog, Webshop).
3. **Karten-Titel/Chip überlappen ins nächste Element** (z. B. bei
   "Morphologische Geheimnisse..." mit Tag "relationship"). Ursache:
   `.shop-topline` hatte kein `flex-wrap`, und `.shop-badge` darf laut
   `flex-shrink: 0` nie schrumpfen — wenn Titel *und* Badge zusammen nicht
   in die Kartenbreite passen, gibt es dadurch keinen Ausweg außer
   Überlaufen (von `.shop-card`s `overflow:hidden` dann hart abgeschnitten,
   sichtbar als "cut off"). Fix: `.shop-topline { flex-wrap: wrap; }` —
   der Badge rutscht bei Bedarf einfach in eine eigene Zeile.
4. **Schärpe oben abgeschnitten, Text nicht sichtbar über der Schärpe.**
   Ursache: `.sale-ribbon` hatte `top:-14px; left:-14px`, um die Grafik
   näher an die echte Ecke zu ziehen — aber `.shop-img`/`.shop-card` haben
   selbst `overflow:hidden`, also wurde genau der Teil, der über den
   `.sale-ribbon`-Rahmen hinausragte, von der **Eltern**-Box weggeschnitten
   (nicht beabsichtigt). Fix: `.sale-ribbon` selbst bleibt jetzt bei
   `top:0; left:0`, komplett innerhalb von `.shop-img`. Der "näher an die
   Ecke ziehen"-Trick (überdimensioniert + negativ verschoben) sitzt
   stattdessen auf dem `<img>` selbst, das nur vom eigenen (gewollten)
   `.sale-ribbon`-`overflow:hidden` beschnitten wird. Zusätzlich `z-index`
   explizit auf Bild (1) und Text (2) gesetzt, damit der Text garantiert
   über der Schärpe liegt statt sich nur auf DOM-Reihenfolge zu verlassen.

### Transparenz-Hierarchie (aktueller, korrekter Stand: ZWEI Stufen)

**Denkrichtung: von innen nach außen, nicht von außen nach innen.**
Explizite Nutzer-Korrektur: Das Wichtigste ist, dass die INNERSTE Einheit
opak ist — nicht, dass alle äußersten Elemente überall denselben
Transparenzwert haben. Man geht die Verschachtelung vom tiefsten Inhalt
aus gedanklich nach außen durch, nicht umgekehrt vom Seitenrand nach
innen. Der Fehler, den man dabei vermeiden muss: irgendwo einen fixen
Prozentsatz für "die äußerste Ebene" festzulegen und zu hoffen, dass er
überall passt — denn ein Kasten mit einem EIGENEN, separat gesetzten
Hintergrund (wie `.cart-hero`, `.hero`, `.service-item`, die Kalender-
Buttons — jedes davon an anderer Stelle in dieser Doku beschrieben) hält
sich nicht an eine global deklarierte Prozent-Regel, wenn er selbst schon
einen eigenen Wert mitbringt. Ergebnis, wenn man das übersieht: ein
harter Kontrast-Sprung zwischen einem korrekt opaken innersten Element
und einem direkt danebenliegenden/umschließenden Element, das (weil
übersehen) noch seinen alten, viel transparenteren Wert behalten hat —
obwohl die äußerste Ebene der Seite insgesamt einen sauberen Verlauf zeigt.

**Die Regel, aktuell gültig:** Es gibt genau zwei Kategorien, und die
Einordnung richtet sich nach STRUKTUR, nicht nach Verschachtelungstiefe
und nicht danach, ob ein Element selbst irgendwo "ganz oben" auf der
Seite sitzt:

- **BRANCH** — ein Kasten, der MEHRERE eigenständige Kind-Inhalte
  umschließt (eine Karten-Gruppe wie bei `.section` in seiner normalen
  Verwendung: "Neues", "Rabattaktionen", "Kontaktieren Sie mich!" — ODER
  mehrere verschiedenartige Inhalts-Blöcke wie bei `.hero`, das Überschrift
  + Fließtext + die `.leistungs-chips`-Zeile umschließt): **transparent,
  50%**. Der Hintergrund soll in den Lücken um/zwischen diesen Kind-
  Elementen sichtbar sein.
- **LEAF** — die tatsächlich kleinste/dichteste Inhaltseinheit an dieser
  Stelle, die selbst nichts Nennenswertes weiter umschließt: `.card`,
  `.page-hero`, `.note-block`, `.service-item` (Akkordeon-Zeilen),
  `.leistungs-chips .chip` (einzelne Pill-Chips — NICHT `.hero` selbst,
  s.u.), die Kalender-Tages-Buttons (Inline-Style in `renderMonth()`), und
  die Ausnahme `.section[aria-labelledby="contact"]` (hält das
  Kontaktformular direkt statt Karten zu umschließen — untypisch für
  `.section`, deshalb per Attribut-Selektor einzeln herausgenommen):
  **immer fast vollständig opak, `color-mix(..., 99.9%, transparent)`** —
  nur 0,1 % Hintergrund-Durchschein.

Umgesetzt identisch auf allen drei Seiten (Startseite, Blog, Webshop) —
Blog/Webshop haben keine `.leistungs-chips`, kein `.service-item`, keinen
Kalender und keine "contact"-Ausnahme, sonst dieselbe Zwei-Stufen-Logik.

**Warum nicht mehr Stufen, und warum `.hero` KEIN Leaf ist (Verlauf der
Korrekturen):** Ursprünglich eine einzige 30%-Stufe für alles (zu
inkonsistent), dann eine 4-stufige Skala nach Verschachtelungstiefe
(50/65/80/90%), dann (kurzzeitig) `.hero` als Leaf eingestuft, weil es
"ganz oben, nicht in einem Eltern-Panel verschachtelt" ist. Der Nutzer
korrigierte das ausdrücklich: **`.hero` selbst ist der falsche Ort** — es
umschließt mehrere eigenständige Stücke (Überschrift, Fließtext, die
Chip-Zeile), ist also ein BRANCH; die wirklich innerste Einheit darin sind
die einzelnen `.chip`-Pills. Das war der entscheidende Denkfehler: "ganz
oben auf der Seite, nichts wraps mich" ist NICHT dasselbe wie "hält
Inhalt direkt, ohne selbst mehrere Kind-Stücke zu umschließen". Daraus
folgt die endgültige Regel oben: die Frage ist immer "ist DIES die
kleinste/dichteste Einheit an dieser Stelle, oder umschließt es mehrere
solche Einheiten" — nicht Tiefe, nicht Position auf der Seite.

Zwei weitere, konkrete Bugs beim Umsetzen gefunden:

- `.service-item` hatte in `assets/styles.css` **zusätzlich** eine ältere,
  eigene Regel `background: rgba(0,0,0,0.02)` (weiter unten im selben
  `<style>`-Block als die Transparenz-Hierarchie-Regel) — bei gleicher
  Spezifität gewinnt die spätere Regel im Quelltext, das hat die 99,9%-
  Regel also lautlos überschrieben. Entfernt (background-Deklaration dort
  ersatzlos gestrichen, die Hierarchie-Regel bestimmt es jetzt exklusiv).
- Die Kalender-Tages-Buttons setzen ihr `background` **inline** per
  JavaScript-Template-String in `renderMonth()` (`style="...
  background:transparent; ..."`) — das kann keine externe CSS-Regel
  normalerweise überschreiben. Direkt im Template-String auf
  `color-mix(in srgb, var(--panel) 99.9%, transparent)` geändert, statt
  über CSS zu versuchen, das Inline-Style zu überstimmen.
- Zusätzlich `!important` auf beide Stufen-Regeln (BRANCH und LEAF)
  ergänzt, auf allen drei Seiten — nachdem `.service-item` schon einmal
  lautlos überschrieben wurde, ist das eine bewusste Absicherung gegen
  weitere, noch unentdeckte ältere Einzel-Regeln irgendwo im selben
  `<style>`-Block oder in `assets/styles.css`.
- `.cart-hero` ("Deine Auswahl"-Warenkorb-Box im Webshop) hatte ebenfalls
  einen eigenen, separat gesetzten Hintergrund:
  `background: rgba(255, 230, 150, 0.20)` — ein warmer Cremeton bei nur
  20% Deckkraft, dadurch fast unlesbar über der Hintergrund-Textur. **Nicht
  einfach die Deckkraft dieses Cremetons erhöht** — bei ~94% Deckkraft wäre
  daraus eine fast massive HELLE Box geworden, während der Text darin
  (`h2`/`p`, kein eigens gesetztes `color`) die normale HELLE `--text`-Farbe
  des dunklen Themes erbt — Ergebnis wäre helle Schrift auf hellem
  Hintergrund gewesen, also grundsätzlich falsch. Stattdessen den
  Cremeton IN den dunklen `--panel`-Ton gemischt:
  `color-mix(in srgb, var(--panel) 88%, rgba(255, 230, 150, 0.6))` — bleibt
  dunkel genug für die vorhandene helle Schrift, behält aber einen
  warmen goldenen Unterton als optisches Highlight.

**Lehre:** Bei einer "Leaf = opak"-Regel ist die relevante Frage nicht
"wie tief ist dieses Element verschachtelt" oder "sitzt es ganz oben ohne
Eltern-Panel", sondern "umschließt DIESES Element mehrere eigenständige
Kind-Inhalte, oder IST es die dichteste Einheit selbst". Und: jede
Komponente mit einem EIGENEN, unabhängig gesetzten Hintergrund — ob als
CSS-Regel (`.service-item`) oder als Inline-Style (Kalender-Buttons) —
muss einzeln gefunden und eingeordnet werden; generische
`.card`/`.section`-Regeln treffen sie nicht automatisch, und Inline-Styles
schlagen externes CSS ohnehin unabhängig von der Reihenfolge.

**Zweite Lehre (Kontrast beim Opak-Machen prüfen):** Beim Erhöhen der
Deckkraft eines Kastens mit einer EIGENEN, ungewöhnlichen Hintergrundfarbe
(wie `.cart-hero`s warmer Cremeton, statt des üblichen dunklen `--panel`)
immer auch die TEXTFARBE innerhalb prüfen — nicht blind den Alpha-Wert der
existierenden Farbe hochsetzen. Text ohne eigene `color`-Angabe erbt die
Theme-Textfarbe (hell im dunklen Theme), und ein naiv auf ~94% Deckkraft
hochgesetzter heller Cremeton hätte helle Schrift auf hellem Hintergrund
ergeben. Der Fix mischt die Akzentfarbe stattdessen IN den dunklen
`--panel`-Ton, statt sie pur hochzuskalieren.

### Shop-Karten: Titel/Chip überlappten trotz `flex-wrap: wrap`

Ein früherer Fix für "Titel und Tag-Chip passen nicht nebeneinander"
(`.shop-topline { flex-wrap: wrap; }`) hat objektiv **nichts** bewirkt —
sichtbar am Screenshot mit "Morphologische Geheimnisse..." und dem Chip
"relati…", die weiterhin ineinander liefen. Ursache: `.shop-topline h3`
hat `min-width: 0`, das erlaubt dem Titel, sich beliebig schmal zu machen
und stattdessen intern (mehrzeilig) umzubrechen — für die Flexbox-
Berechnung "passt" dadurch immer alles in eine Zeile (der Titel wird
einfach immer schmaler/höher), `flex-wrap` hat also nie einen Grund
einzugreifen. Fix: `.shop-topline` komplett auf `flex-direction: column`
umgestellt — Titel und Chip stehen jetzt IMMER untereinander, unabhängig
von Textlänge, keine Wrap-Bedingung mehr nötig.

### Browser-Cache von `assets/styles.css` — Versions-Query eingeführt

Zweimal in dieser Session hat der Nutzer eine CSS-Änderung gemeldet, die
angeblich nicht ankam (Brand-Icon-Größe, jetzt die neue Papyrus-
Schriftart) — beide Male stellte sich (beim ersten Mal bestätigt, beim
zweiten Mal als wahrscheinlichste Ursache angenommen) heraus, dass der
Browser die alte `styles.css` aus dem Cache zeigte, da der Link keine
Versionierung hatte. Fix: `<link rel="stylesheet" href="/assets/styles.css">`
auf allen Seiten (Startseite, Blog, Webshop, alle vier `regulation/*`-Seiten)
auf `?v=2` umgestellt. **Das muss von Hand hochgezählt werden** (`?v=3`,
`?v=4`, …) nach künftigen Änderungen an `assets/styles.css`, damit Besucher
mit einer bereits gecachten Version die Änderung auch sehen — es gibt
keinen Build-Schritt, der das automatisch erledigt.

### Tags auf Deutsch anzeigen

Tags in den `meta.json`-Dateien der Bücher (`therapy`, `christian`,
`relationship`, `facereading`, `guide`, `publishing`, `translation`,
`biography`, `book`) sind auf Englisch, weil sie ursprünglich auch als
interne Filter-Schlüssel gedacht waren. Nutzerwunsch: auf der Website
sollen Tags aber immer auf Deutsch erscheinen. Lösung: ein kleines
Wörterbuch `TAG_LABELS_DE` + Hilfsfunktion `tagLabel(t)`, dupliziert in
`webpages/webshop/index.html` und `index.html` (kein gemeinsames
JS-Modul in diesem Projekt, andere kleine Helfer wie `formatDate` sind
aus demselben Grund ebenfalls pro Seite dupliziert). **Wichtig:** nur die
ANGEZEIGTE Bezeichnung wird übersetzt — der zugrunde liegende Tag-Wert
(für Filter-Vergleiche, `<option value="...">`, Sortierung) bleibt
Englisch/unverändert, damit Filterung und Verlinkung nicht bricht.
Angewendet an allen Stellen, wo ein Tag sichtbar gerendert wird:
Shop-Karten-Badge, Tag-Filter-Dropdown (Webshop), Produkt-Modal
("Themen: …", vorher "Tags: …"), und die Tag-Chips im Homepage-Blog-Modal.
Neuer Tag in einem `meta.json`? Muss zusätzlich in beide
`TAG_LABELS_DE`-Wörterbücher eingetragen werden, sonst erscheint er
unübersetzt (Fallback: das Original wird angezeigt, keine kaputte Anzeige,
aber eben auf Englisch).

### Autor als eigene Zeile statt Teil des Buchtitels

Bisher stand der Autor als Suffix im `title`-Feld selbst ("Den Zweifler in
uns zähmen - von Peter S. Reznik"). Der Nutzer entfernt diesen Suffix jetzt
händisch aus allen Buch-`title`-Feldern und trägt stattdessen ein eigenes
`"author"`-Feld in die jeweilige `meta.json` ein (z. B.
`assets/work/books/reznik-debater/meta.json`) — bei allen drei
existierenden Büchern zum Zeitpunkt dieses Eintrags bereits erledigt.

`webpages/webshop/index.html` liest `meta.author` jetzt in
`loadBooksFromWorkIndex()` und zeigt ihn an zwei Stellen als eigene Zeile
unter dem (Papyrus-)Titel an, bewusst in **Arial statt Papyrus** (neue
Klasse `.shop-author { font-family: Arial, sans-serif; ... }`), damit der
Autorenname als schlichte, gut lesbare Nebeninformation von der
dekorativen Überschrift abgesetzt bleibt:
- Karten-Ansicht (`renderProducts()`): `<p class="shop-author">von …</p>`
  direkt unter `.shop-topline`.
- Produkt-Modal: neues, fest im Markup stehendes `<p id="modal-author"
  class="shop-author">` unter `#modal-title`, befüllt in
  `openProductModal()`.

Merch-Produkte haben kein `author`-Feld → die Zeile wird für sie einfach
nicht gerendert (leere/undefinierte `p.author` wird geprüft, bevor das
Element überhaupt erzeugt wird).

### Farbe für gedämpften/sekundären Text (`--muted`) ans Corporate Design angepasst

`--muted` war ein kühles Blaugrau (`#b7c0cd` dunkel / `#4b5563` hell) —
schlecht lesbar über der neuen braun-goldenen `bg.png`-Textur und passte
farblich nicht zum sonstigen Erscheinungsbild (goldene Schärpe,
"moldy"-Icon, Papyrus-Look). Geändert in `assets/styles.css` auf ein
warmes Braun/Gold aus derselben Familie: `#c9b48f` (dunkles Theme),
`#6b5a3f` (helles Theme) — deutlich besser lesbar auf dem braunen
Hintergrund und zugleich klar vom normalen `--text` unterscheidbar,
bewusst nicht das gleiche Blaugrau-Konzept wie vorher. Zentral in der
CSS-Variable geändert, betrifft site-weit jeden Text, der `--muted`
referenziert (u. a. `p`, `.fineprint`).

## Gefundene und behobene Bugs (mit Ursache, damit sie nicht wiederkommen)

- **BuchBerlin doppelt im Homepage-Karussell (2026-11-19)**: Ich hatte
  den Besuch der BuchBerlin-Messe als eigenen, handgeschriebenen Artikel
  unter `assets/work/articles/buch-berlin/` angelegt — es gab aber
  bereits einen (bis dahin leeren) Kalendereintrag `"Berliner
  Buchmesse"` am selben Datum in `calendar-index.json`. Beides erzeugt
  unabhängig voneinander einen Eintrag im Homepage-Karussell
  (`loadWorkItems()` für den Artikel, `loadMostRecentPastEvent()` für den
  Kalendereintrag) — derselbe reale Messebesuch tauchte also zweimal auf.
  **Lehre:** Ein Messe-/Veranstaltungsbesuch, den die Verlegerin selbst
  besucht hat, gehört als **Kalendereintrag** (`assets/calendar/
  calendar-index.json`, mit gutem `note`-Text + `photos`) modelliert,
  NICHT als eigenständiger `assets/work/articles/`-Artikel — Letzteres
  ist für unabhängige Kommentar-/Recherche-Stücke reserviert (siehe
  "romane-machen-klueger" als Beispiel). Der Kalendereintrag erzeugt
  über `buildFromCalendar()` automatisch einen Blog-Recap, sobald das
  Datum in der Vergangenheit liegt — kein zusätzlicher Artikel nötig.
  Behoben: Artikel-Ordner gelöscht, stattdessen den bestehenden
  Kalendereintrag (umbenannt zu "BuchBerlin", echter Text + Foto unter
  `img/kalender/2026-10-31/`) befüllt, `work-index.json`/
  `blog-index.json` neu generiert.
- **Homepage-Galerie/Modal zeigte `updated` statt `published` als Datum**:
  Drei Stellen in `index.html` (Bildunterschrift unter dem mittleren
  Karussell-Bild, sowie zweimal im Artikel-Modal) priorisierten
  `cur.updated`/`meta.updated` vor `cur.published`/`meta.published` beim
  Anzeigen des Datums — obwohl der Blog-Feed-Generator (`generate-blog-feed.mjs`)
  bereits korrekt auf "published zuerst" umgestellt worden war (siehe
  "Sortiert wird nach 'hinzugefügt'" oben). Zwei verschiedene Code-Pfade,
  nur einer war gefixt. Alle drei Stellen jetzt auf `published`-zuerst
  umgestellt. **Lehre:** Wenn dieselbe Datenfront (hier: "welches Datum
  zeigen wir an") an mehreren unabhängigen Stellen im Code dupliziert ist
  (Blog-Generator UND Homepage-Galerie), reicht es nicht, nur eine Stelle zu
  fixen — nach `grep -rn "\.updated"` suchen, um alle zu finden.
- **`mailto:` mit `%40` statt `@`**: `openMailto()` in `index.html` und im
  Webshop rief `encodeURIComponent(to)` auf die komplette E-Mail-Adresse auf.
  Das kodiert `@` zu `%40`, was etliche Mail-Clients (Outlook, Windows Mail)
  nicht als gültige Adresse erkennen — der "E-Mail öffnen"-Button tat
  scheinbar nichts. Fix: nur `subject`/`body` kodieren, die Adresse selbst
  unverändert einsetzen (so wie es `assets/site.js` schon immer richtig
  gemacht hat — als Referenz für zukünftige mailto-Konstruktionen nehmen).
- **Honeypot-Feld fälschlicherweise durch Autofill befüllt**: Sowohl das
  Kontaktformular auf der Startseite als auch das Checkout-Formular im
  Webshop hatten ein per `position:absolute; left:-9999px` verstecktes
  Spam-Honeypot-Feld namens `company` mit `<label>Company</label>`.
  `display:none`/`visibility:hidden` werden von Browser-Autofill respektiert,
  ein nur *visuell* wegverschobenes (aber technisch sichtbares) Feld nicht
  zuverlässig — Chrome/Edge können es mit gespeicherten
  Firmennamen-Autofill-Daten befüllen, wodurch der Honeypot fälschlich
  auslöste und das Formular **lautlos** gar nichts tat (kein Fehler, keine
  Konsolen-Meldung, einfach nichts). Genau das Symptom, das der Nutzer als
  "Kaufen funktioniert, aber E-Mail öffnen tut nichts" beschrieb. Fix: Feld
  umbenannt (`name="hp_feld"`, kein autofill-typischer Name mehr, kein
  `<label>` mehr) und auf `display:none` umgestellt (von einfachen Bots, die
  ohnehin kein CSS auswerten, weiterhin blind mitausgefüllt — der eigentliche
  Zweck des Honeypots bleibt erhalten).
- **Zwei konkurrierende Submit-Handler auf dem Kontaktformular der
  Startseite**: `index.html` hat sein eigenes, vollständiges
  Submit-Handling für `[data-contact-form]`. `site.js`s `initSite()` rief
  aber IMMER auch `attachContactFormHandler(pageKey)` auf (mit
  `pageKey = document.body.getAttribute("data-page") || "home"` — der
  `|| "home"`-Fallback sorgte dafür, dass das auch ohne `data-page`-Attribut
  lief), was einen ZWEITEN Submit-Listener auf dasselbe Formular legte, der
  eine eigene, andere Mailto-Navigation auslöste. Fix: `attachContactFormHandler`/
  `attachOrderFormHandlers` laufen jetzt nur noch, wenn `data-page` gesetzt
  ist (also nur für das archivierte `pages.json`-System, für das sie
  eigentlich gebaut wurden) — kein `|| "home"`-Fallback mehr.
- **Fehlendes Cache-Busting bei `work-index.json` und `calendar-index.json`**:
  Alle anderen JSON-Fetches im Projekt nutzen `{ cache: "no-store" }` oder
  einen `?v=`-Query. Die "Neues"-Galerie und der Kalender hatten das nicht,
  wodurch Browser/CDN nach einem Update von `work-index.json` weiterhin eine
  veraltete Version zeigen konnten (neu hinzugefügtes Buch fehlte in der
  Galerie). Fix: `{ cache: "no-store" }` ergänzt.
- **Kalender-Event-Links zeigten ins Leere**: `projects` in
  `calendar-index.json` enthielt Platzhalter-Slugs (`"medaille"`, `"reznik"`,
  `"angela"`), die zu keinem echten Ordner unter `assets/work/` passten.
  Zusätzlich akzeptierte der Renderer nur Arrays, wodurch ein einzelner
  String-Wert (`"medaille"`) komplett verschwand statt wenigstens einen
  kaputten Link zu zeigen. Beides gefixt; Links zeigen jetzt außerdem den
  echten Buchtitel statt des rohen Slugs und öffnen ein In-Page-Modal statt
  wegzunavigieren (siehe oben).
- **`jung-lichstrahl` → `jung-lichtstrahl` (Tippfehler im Ordnernamen)**:
  "Lichstrahl" ist kein deutsches Wort, korrekt ist "Lichtstrahl". Der Nutzer
  hat das im Kalender-JSON korrigiert; der eigentliche Ordner
  `assets/work/books/jung-lichstrahl/` hatte denselben Tippfehler und wurde
  entsprechend umbenannt (`git mv`), danach `work-index.json` und der
  Blog-Feed neu generiert.
- **`convert_articles.py` scannte seinen eigenen generierten Output**: Nach
  der Umstellung auf Kategorie-Ordner iterierte das Skript blind über ALLE
  Unterordner von `assets/work/`, inklusive `blog/` — das hätte generierte
  Blog-Posts als "Quell-Items" in `work-index.json` aufgenommen, die dann
  vom Blog-Feed-Generator wieder neu erzeugt worden wären
  (Duplizierungsschleife). Fix: `blog` wird jetzt explizit übersprungen.
- **Regulierungsseiten (Cookies/Datenschutz/Impressum) ohne Stylesheet**:
  Sie luden `/assets/styles.css` gar nicht, dadurch sahen sie komplett anders
  aus als der Rest der Seite (kein CSS-Reset, keine Farben, keine
  Typografie). Zusätzlich waren sie komplett auf Englisch
  (`<html lang="en">`) obwohl der Rest der Seite Deutsch ist. Beides
  behoben: Stylesheet/Favicon/`lang="de"` ergänzt, Inhalte übersetzt, Header/
  Footer an das Muster von Blog/Webshop angeglichen.

## Bekannte, bewusst nicht behobene Inkonsistenzen

Diese wurden dem Nutzer als Optionen vorgelegt; hier die getroffenen
Entscheidungen, damit niemand sie versehentlich "repariert":

- **Kaputte Navigationslinks (`/webpages/about/`, `/webpages/projects/`,
  `/webpages/leistungen/`) — behoben.** Siehe "Header/Footer vereinheitlicht"
  oben. Tatsächlich vorhandene Seiten unter `webpages/`: `ar`, `blog`,
  `verein`, `webshop`.
- **Uneinheitliche Kontakt-E-Mail-Domains — bewusst unverändert gelassen.**
  `anfrage@publish-lohr.com` (Webshop, Regulierungsseiten, jetzt auch die
  Nav-Partials, die aber keine E-Mail anzeigen) vs.
  `anfrage@weichware-lohr.de` (`assets/site.js`, `CONTACT_EMAIL`-Konstante)
  vs. `anfrage@publish-lohr.de` (Startseiten-Kontaktformular, aus
  `["anfrage","publish-lohr.de"].join("@")` gebaut). Nutzer-Entscheidung:
  vorerst so lassen. Falls das später doch vereinheitlicht werden soll: alle
  drei Stellen oben sind die kompletten Fundstellen.
- **Totes `pages.json`/`site.js`-`renderStore()`-System (Weichware-Lohr-
  Personas) — bewusst archiviert, nicht gelöscht.** Nutzer-Entscheidung: der
  Code (`pages.json`, `renderStore`/`renderServices`/`renderTimeline`/
  `initPageFromJSON` in `site.js`) bleibt im Repo liegen, falls der Inhalt
  später wiederverwendet wird. Läuft aktuell nirgends, da kein
  `<body data-page="...">` im Repo existiert. Wer das später aufräumen will,
  hat zwei Optionen: (a) echte Seiten dafür bauen, die `data-page` setzen,
  oder (b) den Code ersatzlos entfernen.

### Seiten mit `bg.png` erzwingen jetzt IMMER das dunkle Theme

Die drei Seiten mit dem `bg.png`-Hintergrund (Startseite, Blog, Webshop)
setzen jetzt am Anfang ihres eigenen `<style>`-Blocks alle Theme-Variablen
(`--bg`, `--panel`, `--text`, `--muted`, `--border`, `--shadow`) fest auf
die dunklen Werte, unabhängig von `prefers-color-scheme`. Grund: die
geteilte `assets/styles.css` schaltet unter `prefers-color-scheme: light`
auf ein helles Theme mit fast schwarzer Schrift (`--text: #111827`) um —
das ist für eine WEISSE Seite gedacht. Läuft der Besucher mit
System-Einstellung "hell", würde diese fast-schwarze Schrift jetzt über
Panels sitzen, die (transparent) das dunkle `bg.png`-Foto durchscheinen
lassen: dunkle Schrift auf dunklem Foto, quasi unlesbar — eine
Lesbarkeits-Regression, die die helle Theme-Farbpalette nie berücksichtigen
musste, weil es "bg.png hinter allem" vorher nicht gab. Die Redeklaration
in jeder Seiten-eigenen `<style>`-Regel (kein `@media`, also bedingungslos)
gewinnt gegen die geteilte, media-query-bedingte Regel unabhängig von der
System-Einstellung, weil sie bei gleicher Spezifität später im Quelltext
lädt (lokales `<style>` kommt nach dem externen `<link>`).

### "Kontaktieren Sie mich!" — LinkedIn und Mail in einem Abschnitt zusammengeführt

Waren zwei separate `<section class="section">`-Blöcke (`profiles` für
LinkedIn, `contact` für das Mail-Formular). Nutzer-Wunsch: beides soll im
selben Abschnitt/Div sitzen. Zusammengeführt zu EINEM
`<section aria-labelledby="profiles">` mit `.cards`-Grid, das jetzt ZWEI
`.card`-Kinder enthält: "LinkedIn" und "... oder klassisch per Mail."
(Mail-Inhalt jetzt in ein eigenes `<article class="card">` gewrappt statt
direkt im `.section` zu stehen). Dadurch entfällt die vorherige Sonder-
Ausnahme `.section[aria-labelledby="contact"]` in der Transparenz-
Hierarchie-Regel (dieser `.section` hielt vorher das Formular direkt statt
Karten zu umschließen — jetzt ist es ein ganz normaler, Karten
umschließender `.section`, keine Ausnahme mehr nötig). Die `id="contact"`
lebt weiter (jetzt auf einem `<h3>` statt `<h2>`, da es eine Unterüberschrift
innerhalb der zusammengeführten Section ist) — keine internen Links
referenzieren `#contact`, also unkritisch.

### `.form`/`.field` hatten überhaupt kein CSS — jetzt in `assets/styles.css`

Das Kontaktformular sah unausgerichtet aus (schmales "Name"-Feld inline
neben dem Label, "Nachricht"-Label scheinbar an der falschen Stelle). Bei
der Fehlersuche: **`.form` und `.field` hatten in der gesamten Codebase
keine einzige CSS-Regel** — weder in `assets/styles.css` noch in einem
Seiten-`<style>`-Block. Jedes Formular auf der Seite (Startseite-Kontakt,
Webshop-Checkout, Blog-Suche/Filter) fiel deshalb auf reine Browser-
Standarddarstellung zurück: `<label>` und `<input>` sitzen als Inline-
Elemente nebeneinander in ihrer intrinsischen Breite (ein `<input>` ist von
Haus aus nur ~20 Zeichen breit), während ein `<textarea>` eine andere,
breitere Standardbreite hat — daher der optische Bruch zwischen den
Feldern. Fix: `.form`/`.field`-Grundregeln zentral in
`assets/styles.css` ergänzt (Label über volle Breite, Eingabefelder auf
`width:100%` vereinheitlicht, `.field.checkbox` als eigene Variante für
die Checkbox-Zeile, die weiterhin nebeneinander stehen soll). Zentral statt
pro Seite, weil alle drei Seiten dieselben Klassen ohne eigene Überschreibung
verwenden.

### Kalender-Projektlinks erneut kaputt (dieselbe Regression wie früher in der Session)

Klick auf einen Termin-Projektlink (z. B. "reznik-debater") führte ins
Leere und landete zurück auf der Startseite ("scrollt nach oben" — in
Wahrheit ein Neuladen von `/`, da der falsche Pfad zu einem 404 führte
und der Static-Host unbekannte Pfade auf `/` umleitet). Ursache: `openPanel()`
baute den Link weiterhin selbst zusammen (`/assets/work/${id}/article.html`),
ohne die Kategorie (`books/`, `articles/`, …) im Pfad — genau der Bug, der
laut früheren Notizen in dieser Doku schon einmal behoben war, aber
offenbar erneut in diesem Code-Pfad auftauchte (vermutlich beim
Zurücksetzen von `index.html` auf einen älteren Stand mitten in der
Session, siehe "index.html reverted to an old snapshot" in der
Fehler-Historie). Fix: `workTitles` (nur Titel) ersetzt durch
`workItemsBySlug` (das komplette `work-index.json`-Item pro Slug), damit
`openPanel()` den echten `contentUrl` und den echten `title` verwenden
kann, mit demselben alten Pfad-Rateversuch nur als Fallback, falls ein
Slug einmal nicht im Index steht. **Lehre:** Konsumenten sollten immer die
fertigen `contentUrl`/`title`-Felder aus `work-index.json` nutzen statt
Pfade aus einem rohen Slug zu raten — das war schon einmal die Lehre aus
einem früheren Bug in dieser Session, ist aber offenbar durch eine
externe Bearbeitung wieder zurückgekommen.

### Mobil: Tap auf das mittlere Karussell-Bild scrollte statt zu öffnen

Der Galerie-Container (`[data-blog-gallery]`) hat `touch-action: pan-y`,
damit vertikales Scrollen durch die Galerie hindurch funktioniert, während
JS selbst horizontales Wischen für Vor/Zurück auswertet. Für das MITTLERE
Bild (`is-center`) ist aber gar kein Wisch-Gesture vorgesehen, nur ein
einfacher Tap zum Öffnen des Artikels — durch das geerbte `pan-y` konnte
der Browser aber schon bei minimaler Finger-Bewegung während des Tippens
in einen nativen Scroll wechseln, bevor der Klick-Handler zum Zug kam.
Fix: `.blog-card.is-center { touch-action: manipulation; }` — erlaubt
Tap/Pinch-Zoom, unterdrückt aber die Scroll-Mehrdeutigkeit nur für dieses
eine Element; der Rest der Galerie behält `pan-y`.

### Mobiles Layout und Autorenbild (21.12.2026)

Die Startseite hat jetzt zwei `.hero`-Karten. Die obere enthält „Willkommen
in der Werkstatt“ und die Titelliste ohne Foto. Die untere enthält „Die
Verlegerin“ mit dem Profilfoto links neben dem Text. Unter 800 px ordnet
die gemeinsame `.hero`-Regel Bild und Text untereinander an. Der übrige
Inhalt ab „Die Verlegerin“ bleibt in der unteren Karte.

Ein langer Chip unter „Leistungsbereiche“ hatte `white-space: nowrap` und
verbreiterte damit auf Mobilgeräten die Textspalte der Karte. Der Chip
darf jetzt umbrechen. Die Grid-Spalte der `.hero`-Karte verwendet
`minmax(0, 1fr)`; `.card` bricht auch lange, untrennbare Texte um.

Bis 650 px beträgt der gemeinsame Seitenabstand für `.container` und
`.nav` 8 statt 16 px. Die Marke steht im Menü über den Links, die dadurch
die verfügbare Breite nutzen. Der Header selbst füllt den Viewport. Auf
der Startseite zeigt die „Neues“-Galerie unter 900 px nur die mittlere
Karte; die seitlichen bleiben im Datenmodell und sind weiterhin über
Pfeile und Wischen erreichbar. Ab 900 px bleiben drei Karten nebeneinander.

Die Illustration von Luo Guanzhong bleibt dieselbe Datei. Für dieses
Bild setzt `.author-photo-frame` den Ausschnitt an den oberen Bildrand,
damit sein Gesicht auf der Autorenkarte sichtbar ist. Die Änderung wirkt
auch auf andere Ansichten, die denselben Bildrahmen verwenden. Die
Stylesheet-Referenzen wurden von `?v=5` auf `?v=6` erhöht.

Im lokalen Headless-Browser wurden Startseite, Blog, Autorenübersicht und
Webshop bei 320 und 390 px geprüft. Der Header füllte jeweils den
Viewport, Menülinks lagen innerhalb der Breite und es gab keinen
horizontalen Seitenüberlauf. Auf der Startseite war eine Galeriekarte
sichtbar; der Pfeil wechselte deren Inhalt. Eine Prüfung der tatsächlich
veröffentlichten Seite oder der Ladezeit über Mobilfunk fand nicht statt.

Offener Ladezeitbefund: `img/bg.png` hat 3.515.630 Byte. Das als 28 px
großes Menüsymbol verwendete `img/library_moldy.png` hat 2.934.015 Byte.
Diese Dateien wurden noch nicht verkleinert.

### "Kontaktieren Sie mich!" — wirklich EIN Kasten statt zwei mit Lücke

Der vorherige Merge (siehe oben) hatte technisch bereits EINEN `.section`
um LinkedIn und Mail gelegt, aber beide waren weiterhin je ein eigenes
`.card` — sichtbares Ergebnis: zwei separate Kästen mit Lücke dazwischen,
optisch nicht als "ein Kasten" erkennbar (der Nutzer wollte genau das
vermeiden). Fix: nur noch EIN `<article class="card">` für beides, mit
einem einfachen `<hr>`-Trenner zwischen "LinkedIn" und "... oder klassisch
per Mail." statt zwei Karten.

### `assets/styles.css?v=` vergessen hochzuzählen — `.form`/`.field` kamen nie an

Die neuen `.form`/`.field`-Regeln (siehe oben) landeten in
`assets/styles.css`, aber die `?v=2`-Versionsnummer im `<link>` wurde
seit dem Papyrus-Fix nicht mehr hochgezählt — obwohl zwischen `?v=2` und
jetzt noch mehrere weitere Änderungen an `assets/styles.css` gemacht
wurden (`--muted`-Farbe, `.site-header` Papyrus, jetzt `.form`/`.field`).
Browser, die `styles.css?v=2` schon einmal geladen hatten, bekamen keine
davon zu sehen. Auf `?v=3` erhöht. **Lehre, erneut:** Nach JEDER Änderung
an `assets/styles.css` muss die `?v=`-Nummer auf allen sieben Seiten
hochgezählt werden — das ist inzwischen der zweite Vorfall dieser Art in
dieser Session (erster: Papyrus selbst).

### Produkt-Modal-Bild: kein echtes Zuschneiden, aber viel zu klein für eine "Detailansicht"

`.modal-img` hatte `height: clamp(180px, 22vh, 280px)`. `object-fit:
contain` kann rechnerisch nicht zuschneiden — aber ein Hochformat-Bild
(z. B. `assets/shop/partner/partner.png`, 332×431px) in diese knappe,
max. 280px hohe, aber volle Breite nutzende Box gepresst, wird auf eine
sehr schmale, kleine Spalte herunterskaliert (bei 280px Höhe nur
~216px breit) — das liest sich in der "Detailansicht" wie Zuschneiden/
Detailverlust, obwohl technisch das ganze Bild sichtbar bleibt. Höhe
deutlich angehoben auf `clamp(240px, 55vh, 520px)`, damit Hochformat-Bilder
in der Detailansicht tatsächlich groß und deutlich zu sehen sind.
Zusätzlich `object-fit: contain` mit `!important` abgesichert (aus
Vorsicht, siehe wiederkehrendes Muster "meine Regel scheint nicht
anzukommen" in dieser Doku — konnte hier keine konkrete konkurrierende
Regel finden, aber die Absicherung kostet nichts).

### Sale-Ribbon: Banner-Form per `clip-path` zurückgeholt

Nutzer-Feedback nach dem erneuten Einbau von `schaerpe.png` als reine
Textur (siehe "Sale-Ribbon — Verlauf der Korrekturen"): "der Ribbon ist
kaputt". Wahrscheinlichste Ursache: die Textur-Lösung macht die Schärpe
zu einem schlichten geraden Rechteck — die eigentliche, hübsche
Bandform (spitz zulaufende, eingekerbte Enden) der Original-Grafik ging
dabei verloren, da genau diese Form (ihre feste Diagonale) der Grund war,
warum sie NICHT mehr direkt verwendet wird. Fix: `clip-path: polygon(6% 0,
94% 0, 100% 50%, 94% 100%, 6% 100%, 0 50%)` auf `.sale-ribbon` ergänzt —
erzeugt beidseitig eingekerbte, spitz zulaufende Enden per CSS, unabhängig
vom Bild. `background-size` von 600% auf 350% reduziert, damit etwas mehr
von der tatsächlichen Gold-Textur (Maserung/Glanz) sichtbar bleibt statt
einer fast einfarbigen Fläche.

### "Kontaktieren Sie mich!" — doch wieder zwei Karten, aber nebeneinander

Der EIN-Kasten-Merge (siehe oben, `<hr>`-Trenner in einer Karte) war eine
Fehlinterpretation von "in einem Abschnitt/Div zusammen" — der Nutzer
wollte tatsächlich weiterhin zwei separate Karten (LinkedIn, Mail), nur
NEBENEINANDER statt gestapelt mit Lücke dazwischen. Zurückgebaut auf zwei
`<article class="card">`, dafür `.section[aria-labelledby="profiles"]
.cards` responsive auf zwei Spalten gestellt
(`grid-template-columns: 1fr 1fr` ab `min-width:700px`, darunter weiter
eine Spalte/gestapelt). **Lehre:** "in einem Kasten/Abschnitt
zusammenführen" kann heißen "zu einer Karte verschmelzen" ODER "im
selben Bereich nebeneinander anordnen" — bei Layout-Wünschen im Zweifel
eher zur weniger einschneidenden Interpretation (Anordnung ändern) statt
zur strukturellen (Elemente verschmelzen) tendieren, oder nachfragen.

### Produkt-Modal-Bild: der eigentliche Grund für das Zuschneiden gefunden

Die Erhöhung von `.modal-img`s Höhe (`clamp(240px, 55vh, 520px)`, siehe
oben) hat das Problem NICHT gelöst — der Nutzer bestätigte per Screenshot,
dass weiterhin unten abgeschnitten wird. Tatsächliche Ursache: `.modal`
ist `display:flex; flex-direction:column` mit einer Obergrenze
(`max-height: calc(100dvh - 32px)`). `.modal-img` ist darin ein Flex-Kind
OHNE `flex-shrink:0` — passt der Gesamtinhalt (Bild + der gesamte Text/
Formular-Bereich in `.modal-body` darunter) nicht in die Höhenobergrenze,
darf Flexbox `.modal-img` per Voreinstellung (`flex-shrink:1`) unter seine
eigentliche `height` zusammendrücken. Da `.modal-img` zusätzlich
`overflow:hidden` hat, wird dieses Zusammendrücken zu sichtbarem
Abschneiden am unteren Rand — obwohl `object-fit:contain` selbst rechnerisch
nie zuschneidet und die eigentlich vorgesehene Höhe stimmte. Fix:
`flex-shrink:0` auf `.modal-img`, damit es immer seine volle Höhe behält;
`.modal-body` hat bereits `flex:1 1 auto; overflow-y:auto` und wird jetzt
zum alleinigen Element, das bei Platzmangel schrumpft/scrollt — das
korrekte Muster für "fester Kopfbereich + scrollbarer Rest". **Lehre:**
Bei "wird trotz korrektem `object-fit` zugeschnitten" auch die
Eltern-Flexbox prüfen — ein Flex-Kind mit fester Höhe UND
`overflow:hidden`, aber ohne `flex-shrink:0`, kann optisch genau wie
Zuschneiden aussehen, obwohl die Bild-eigene CSS korrekt ist.

### Sale-Ribbon: Stopgap zurück auf einfarbig Gold

Nutzer-Feedback nach dem `clip-path` + reduziertem `background-size`-
Versuch: "ribbon is false" — weiterhin nicht zufriedenstellend. Auf
expliziten Wunsch ("as a stopgap measure dont use schaerpe.png, just make
it one color golden") zurück auf eine einfache Flächenfarbe
(`background: #c79a3e;`, kein Bild, kein Gradient) — die eingekerbte
Bandform per `clip-path` bleibt erhalten (die betraf nicht die
Beschwerde). `schaerpe.png` ist damit erneut nicht in Verwendung, siehe
"Sale-Ribbon — Verlauf der Korrekturen" für die volle Historie; explizit
als Stopgap markiert, kein endgültiger Rückzieher.

### Produkt-Modal-Bild — endgültiger Fix (Cache/Deploy ausgeschlossen)

Der Nutzer bestätigte per Screenshot aus einem **Inkognito-Tab** auf der
**live deployten** Seite (publish-lohr.com, nicht lokal), dass weiterhin
zugeschnitten wird — das schließt sowohl Browser-Cache als auch einen
nicht gepushten/nicht deployten Stand aus (`git status`/`git log` zum
Zeitpunkt bestätigten: alles committed, `origin/master` auf demselben
Stand). Also ein echter Bug, kein Cache-Problem. Nach genauer Analyse:
das gerenderte Bild erschien breiter als hoch, obwohl die Quelldatei
(`engl.png`, 502×653px) hochformatig ist — mit `object-fit: contain`
mathematisch unmöglich (contain erhält das Seitenverhältnis exakt; ein
Hochformat-Bild kann darüber nie querformatig aussehen). `object-fit`
selbst war also aus einem nicht abschließend gefundenen Grund nicht
wirksam. Fix: `object-fit` komplett vermieden, stattdessen natürliche
Bildgrößung (`max-width:100%; max-height:100%; width:auto; height:auto;`
auf `.modal-img .gallery-img`) plus `.modal-img` selbst als
Flex-Container (`display:flex; align-items:center; justify-content:center;`)
für Zentrierung. Diese Technik ist unabhängig von `object-fit` und damit
robust gegen das (nicht restlos verstandene) ursprüngliche Problem.

### Blog: Titel/Datum/Chip in Gold, Vorschautext in Weiß

`.post-title`, `.post-meta` (Datum + Kategorie-Chip) jetzt explizit auf
`#d9b23c` (dieselbe Gold-Farbe wie die Sale-Ribbon-Verlaufsfarbe) gesetzt.
`.post-content`/`.post-content p` (der eigentliche Vorschautext/Exzerpt)
explizit auf `var(--text)` (Standard-Weiß) gesetzt — ohne das hätte der
Text die Basis-`p`-Farbe `var(--muted)` geerbt, die seit dem CD-Farbfix
weiter oben in dieser Doku selbst schon golden ist, wodurch Metadaten und
Vorschautext optisch nicht mehr unterscheidbar gewesen wären.

### Leseproben-Abo (postalisch, vierteljährlich) unter dem LinkedIn-QR-Code

Neuer Abschnitt in der LinkedIn-Karte (`index.html`, "Kontaktieren Sie
mich!"): Name/Straße/PLZ/Ort-Felder + "Abonnieren"-Button. Der Button ist
per `disabled` + `form.checkValidity()`-Check (bei jedem `input`-Event neu
geprüft) erst klickbar, wenn alle Pflichtfelder ausgefüllt sind. Beim
Absenden wird — wie beim bestehenden Kontaktformular — kein Request
gesendet, sondern ein `mailto:`-Entwurf geöffnet (`CONTACT_EMAIL` aus
`assets/site.js`, falls das globale Script geladen ist; sonst Fallback auf
`anfrage@publish-lohr.com`), mit der eingegebenen Adresse im Text.

Zusätzliche Checkbox "Am langfristigen Bewertungsprogramm teilnehmen" —
verlinkt auf `#rabatt-meinung-title` (die bestehende "50% Rabatt für
dauerhafte Bewertungen"-Sektion unter "Rabattaktionen", siehe weiter oben
in dieser Doku) statt die Erklärung zu duplizieren. Der Haken fließt in
den E-Mail-Text mit ein (ein Satz, je nachdem ob angehakt oder nicht) —
so hat auch die verlegende Person beim Lesen der Mail sofort den Kontext,
ohne im Formular selbst nachschauen zu müssen.

### Neue Nav-Seite "Archiv" (vormals Platzhalter "Entdecken")

Auf Nutzerwunsch zwischen Blog und Webshop in die Hauptnavigation
eingefügt — sowohl in `assets/partials/header.html` (die von allen Seiten
außer dem Webshop genutzte geteilte Kopfzeile) als auch im Webshop selbst
(der hat wegen eines `CONTACT_EMAIL`-Namenskonflikts mit `site.js` eine
eigene, nicht über das Partial geladene Kopie der Kopfzeile — siehe
"Header/Footer-Unifizierung" weiter oben). Ursprünglich als reiner
Platzhalter unter dem Namen "Entdecken" gebaut, dann umbenannt: der Tab
ist als künftige **KI-gestützte Volltextsuche** über alle
`assets/work/`-Inhalte gedacht (Bücher, Artikel, Termine, Spiele) — "Suche"
und "Entdecken" waren dem Nutzer beide nicht die richtige Bezeichnung dafür,
zur Wahl gestellt wurden "Orakel"/"Katalog"/"Archiv"/"Kompass", gewählt:
**"Archiv"**. Seite + Route komplett umbenannt:
`webpages/entdecken/` → `webpages/archiv/`, überall verlinkt als
`/webpages/archiv/`.

**Aktueller Stand der Seite** (`webpages/archiv/index.html`): echtes
Suchfeld + "Suchen"-Button, aber **bewusst keine funktionierende Suche
dahinter** — eine erste Version hatte einen einfachen client-seitigen
Stichwortabgleich über `assets/work-index.json` (`title`/`excerpt`/`tags`)
als Übergangslösung, die der Nutzer explizit wieder entfernt haben wollte:
"remove the keyword search - its just a dummy for now". Kein Dummy-Ergebnis
mehr, stattdessen zeigt die Suche unmissverständlich "noch nicht
angeschlossen" an (`search()` gibt `null` zurück, `render()` unterscheidet
das explizit von "keine Treffer" — ein leeres Array `[]`).

Die zukünftige Suche wird an ein **LLM angebunden, das mit den
Website-Inhalten ausgestattet ist** — in welchem Format (strukturiertes
JSON aus `assets/work/`, Embeddings, Klartext, o. ä.) ist bewusst noch
offen und wird erst entschieden, wenn die Anbindung tatsächlich gebaut
wird ("okf oder was auch immer zu dem Zeitpunkt am besten passt"). Die
`search(query)`-Funktion in `webpages/archiv/index.html` ist der einzige
Ort, der später ersetzt werden muss — mit einem `TODO (backend hook)`-
Kommentar direkt im Code, das die erwartete Rückgabeform vorgibt (Array
von `{ title, excerpt, contentUrl, ... }`-Objekten), damit `render()`
unverändert bleiben kann, unabhängig davon, welches Format/welcher
Such-Mechanismus später tatsächlich dahintersteckt. Kein echtes Backend in
dieser Session gebaut — nur UI + sauberer Anschlusspunkt, wie vom Nutzer
angefragt.

**Korrektur:** Ursprünglich hier fälschlich behauptet, das Projekt sei
"rein statisch" ohne Backend-Möglichkeit. Stimmt nicht — es gibt bereits
`functions/api/` mit echten Cloudflare-Pages-Functions
(`contact.js`, `hipster-mail.js`, `test-mail.js`), das Projekt ist also
technisch bereits ans Cloudflare-Pages-Functions-Modell angebunden. Ein
künftiger `functions/api/archiv-search.js`-Endpunkt für die KI-Suche wäre
also ohne komplett neue Infrastruktur möglich, nur die eigentliche
LLM-Anbindung fehlt noch.

### Archiv: "Übersicht"-Raster wieder entfernt

Kurzlebige Ergänzung: eine zweite Sektion "Übersicht" (Karten-Raster mit
Bild+Titel, gespeist aus einer neuen, von Hand gepflegten
`assets/archiv.json`, acht Einträge aus dem aktuellen Katalog vorbefüllt)
wurde direkt danach vom Nutzer wieder verworfen ("delete the übersicht
again"). Beides rückgängig gemacht: die Sektion samt zugehörigem CSS/JS
aus `webpages/archiv/index.html` entfernt, `assets/archiv.json` selbst
gelöscht (nichts referenziert es mehr). `webpages/archiv/index.html`
besteht jetzt wieder nur aus der einen "Suche"-Sektion — Hinweistext
("Wir arbeiten an einem neuen Feature für dich: einer KI-gestützten Suche
durch alles, was publish-Lohr veröffentlicht hat.") + Suchfeld, Funktion
weiterhin nicht angeschlossen (`search()` gibt `null` zurück, siehe
"Neue Nav-Seite 'Archiv'" weiter oben für die volle Historie).

### Morphologie-Werkzeug (Spiel) in den Webshop aufgenommen

Neuer Spiel-Ordner `assets/work/games/morphology/` (vom Nutzer selbst
angelegt) war noch nicht in `assets/work-index.json` — `convert_articles.py`
einmal ausgeführt (`PYTHONIOENCODING=utf-8 python convert_articles.py`,
ohne das Encoding-Flag bricht das Skript unter Windows an einem
Unicode-Häkchen im Log-Output ab — reines Cmd-Codepage-Problem, nicht der
eigentliche Fehler), Index jetzt aktuell.

`meta.json` hatte `"available": "nein"` und keinerlei Preisfeld — der
Webshop zeigt grundsätzlich nur Artikel, die BEIDES haben (verfügbar UND
mit Preis). Erst mit `"price-digital": 0` ("Kostenlos") als Verlegenheits-
lösung überbrückt (keine klare Preisangabe zu dem Zeitpunkt), dann vom
Nutzer bestätigt: **5 €**. `price-digital` jetzt auf `5` gesetzt.
`formatEUR()` (`webpages/webshop/index.html`) hat trotzdem einen bleibenden
Sonderfall für `0` → "Kostenlos" statt "0,00 €", falls das nochmal
gebraucht wird (aktuell inaktiv, da der Preis jetzt > 0 ist).

### "Bald wieder verfügbar" — blaue Ribbon für nicht verfügbare/zukünftige Artikel

Neue Regel in `webpages/webshop/index.html`, analog zur bestehenden
goldenen Sale-Ribbon (siehe "Sale-Ribbon — Verlauf der Korrekturen"), aber
oben RECHTS statt links, blau (`#2563a8`) statt gold, Text "Bald wieder
verfügbar" in Weiß. Zeigt sich für Bücher/Spiele aus
`assets/work-index.json`, deren `meta.json` entweder `"available": "nein"`
hat ODER deren `published`-Datum in der Zukunft liegt (String-Vergleich
gegen das heutige Datum, `YYYY-MM-DD`-Format).

**Wichtige strukturelle Änderung:** Bisher hat `loadBooksFromWorkIndex()`
nicht verfügbare Artikel komplett aus der Anzeige gefiltert (`if
(!isAvailableFromMeta(meta)) return null;`). Diese harte Ausblendung
wurde entfernt — Artikel werden jetzt angezeigt, nur mit der Ribbon
markiert, statt komplett zu verschwinden. Ein Preis ist weiterhin
Voraussetzung fürs Anzeigen (`if (pricePrint == null && priceDigital ==
null) return null;` blieb bestehen) — ein nicht verfügbares Buch OHNE
jeden Preis taucht also weiterhin gar nicht auf. Kauf-/Warenkorb-Funktion
selbst wurde NICHT angetastet (nicht angefragt) — die Ribbon ist rein
visuell, der Kaufen-Button bleibt für diese Artikel technisch weiter
klickbar.

**Nur Bücher/Spiele, nicht Merch:** `assets/shop/products.json`
(T-Shirts, Socken etc.) hat kein `published`-Datum und nutzt `status`
statt `available` — die neue Logik wurde nur für `loadBooksFromWorkIndex()`
gebaut, `loadMerchProducts()` unverändert gelassen. Falls Merch später
dieselbe Markierung braucht, müsste dort eine äquivalente `comingSoon`-
Berechnung ergänzt werden (z. B. über `status !== "verfügbar"`).

**Sofort sichtbarer Testfall:** `reznik-debater` hat `"published":
"2026-09-04"` — am 2026-09-03 (heute, zum Zeitpunkt dieser Änderung) ist
das noch in der Zukunft, die blaue Ribbon zeigt sich also sofort ohne
weiteres Zutun. Der Rabatt auf dasselbe Buch startet erst am 05.09.; bis
dahin zeigt die Karte nur die blaue "Bald verfügbar"-Ribbon, danach (nach
Erscheinen, vor Rabattstart) keine, ab dem 05.09. dann die goldene
Sale-Ribbon — funktioniert wie ein natürlicher Live-Test der neuen
Funktion mit echten Daten.

**Ungewollter Nebeneffekt sofort gefunden und gefixt:** Durch das
Entfernen der harten `available:"nein"`-Ausblendung (s.o.) tauchte
`assets/work/events/julius-faucher-medaille/meta.json` (der "Artikel im
EF-Magazin"-Eintrag) plötzlich im Webshop auf, mit `"price-digital": 10`
— ein Preisfeld, das offenbar aus einer früheren, nicht mehr
nachvollziehbaren Testphase dort stehen geblieben war ("did i even add
the price?!" — Nutzer wusste selbst nicht mehr, woher das kam). Dieses
Event war nie als Verkaufsartikel gedacht. Fix: `price-print`/
`price-digital` aus dieser `meta.json` entfernt — der bestehende
"kein Preis = nicht im Shop"-Filter greift dann wieder, das Event
verschwindet erneut aus dem Webshop. **Lehre:** Bei einer Änderung, die
zuvor ausgeblendete Inhalte plötzlich sichtbar macht (wie hier die
comingSoon-Umstellung), IMMER prüfen, was dadurch neu auftaucht — nicht
nur, ob die neue Funktion selbst richtig funktioniert. Nach dieser
Bereinigung haben nur noch die drei echten Bücher und das Morphologie-
Spiel ein Preisfeld (`grep -rl "price-print\|price-digital"
assets/work/*/*/meta.json` als schneller Check für künftige Male).

### Mitgliedschaft/Login: nur beschreibender Inhalt, bewusst KEIN echtes Login/Zahlungssystem

Der Nutzer wollte: einen Login-Bereich im Header, ein Werkzeug, das nur
für angemeldete Mitglieder zugänglich ist, und ein Abrechnungsmodell, bei
dem Mitglieder ein Zahlungsmittel hinterlegen und monatlich nur nach
tatsächlicher Nutzung abgerechnet werden (wenige Cent/Monat, nichts bei
Nichtnutzung).

**Bewusste Entscheidung, das NICHT als echte Funktion zu bauen:** Ein
Login-Formular mit Benutzername/Passwort-Feldern, das nichts wirklich
authentifiziert, oder ein Formular, das zum "Hinterlegen" einer
Zahlungsmethode auffordert, ohne dass dahinter eine echte, sichere
Zahlungsabwicklung steht, wäre ein Dark Pattern — es würde Besuchern
vorgaukeln, ihre Zugangsdaten oder Zahlungsinformationen würden sicher
verarbeitet, obwohl nichts davon tatsächlich passiert. Das ist unabhängig
von Format ("ist ja nur für später") ein echtes Sicherheits-/Vertrauens-
Problem, sobald ein Formularfeld für Passwörter oder Kartendaten
angezeigt wird, ohne dass eine echte Backend-Absicherung existiert.

Stattdessen umgesetzt — konsistent mit dem Rest der Seite (die auch sonst
überall mit `mailto:`-Anfragen statt echter Transaktionsverarbeitung
arbeitet, siehe z. B. "Bestellung = Reservierung" beim Webshop):

- **`webpages/login/index.html`** (neu): reine Info-Seite, kein
  Formularfeld. "Login noch nicht verfügbar", Link zur "Mitglied
  werden"-Sektion der Startseite und zum bestehenden Kontaktformular.
  Verlinkt in `assets/partials/header.html` und (da der Webshop eine
  eigene, nicht über das Partial geladene Kopfzeile hat — siehe
  "Header/Footer-Unifizierung") auch dort separat.
- **Startseite, neue Sektion "Mitglied werden"** (`#mitglied-werden`,
  direkt unter `.hero`): beschreibt das geplante Abrechnungsmodell in
  Fließtext, mit einem Button, der zum bestehenden Kontaktformular
  scrollt (`href="#contact"`) — keine echte Zahlungsmittel-Erfassung,
  nur eine Einladung, per Mail Interesse zu bekunden.
- **`assets/work/games/morphology/article.html`** und `meta.json`
  (`klappentext`): erklären den Bezug zu Dr. Peter S. Reznik, Ph.Ds Buch
  "Morphologische Geheimnisse von erfolgreichen Beziehungen" (verlinkt),
  dass das Werkzeug ein Foto hochlädt und eine Gesichtsanalyse liefert,
  dass es nur für angemeldete Mitglieder gedacht ist, und dasselbe
  Abrechnungsmodell wie oben.

**Nachtrag: Link zum eigentlichen Werkzeug.** Nutzerwunsch: beim Klick auf
das Morphologie-Werkzeug soll ein Link zur eigentlichen Anwendung sichtbar
sein (Unterseite von `assets/work/games/morphology/`), "für jetzt generisch"
— also ohne echte Login-Prüfung, einfach sichtbar für alle, bis es echtes
Login gibt. Umgesetzt:

- **`assets/work/games/morphology/tool/index.html`** (neu): reine
  Platzhalter-Seite für die eigentliche Anwendung (Foto hochladen →
  Analyse), noch ohne echte Funktion — analog zu `webpages/login/` und
  `webpages/archiv/` "bald verfügbar" gehalten.
- Verlinkt an zwei Stellen, beide generisch (keine Login-Prüfung, wie
  angefragt): in `assets/work/games/morphology/article.html` (Fließtext-
  Link "Zum Werkzeug") UND im Webshop-Produkt-Modal, über ein neues
  `"alsoPublished"`-Array in `meta.json` (dasselbe Feld, das bei den
  Büchern für "Autorenwebsite"/"Amazon"-Links genutzt wird) — dadurch
  taucht der Link automatisch auf, sobald jemand die Produktkarte im
  Webshop anklickt, ohne dass die Modal-Rendering-Logik selbst angefasst
  werden musste.

**Für später, falls ein echtes Login/Bezahlsystem gebaut werden soll:**
Es gibt bereits `functions/api/` mit echten Cloudflare-Pages-Functions
(siehe "Archiv"-Abschnitt weiter oben) — die technische Basis für ein
Backend ist also vorhanden, aber Authentifizierung + wiederkehrende
Zahlungen (Kartendaten hinterlegen, monatlich automatisch abbuchen)
brauchen einen echten Zahlungsdienstleister (z. B. Stripe Billing/
Subscriptions), eine Nutzerverwaltung/Datenbank und wahrscheinlich eine
rechtliche Prüfung (PCI-Konformität, Fernabsatzrecht bei wiederkehrenden
Kleinbeträgen) — das ist ein eigenständiges Projekt, keine Sache, die
nebenbei in einem CSS/Copy-Task mitgebaut werden sollte.

### Echter Passwortschutz fürs Morphologie-Werkzeug (Server-seitig)

Nachtrag zum vorigen Abschnitt: Der Nutzer bestand nach der ersten
Sicherheitswarnung mehrfach auf einer Passwort-Lösung ("do the pw
solution i told you"), auch nachdem "manuell per Mail" als Option gewählt
wurde. Wichtige Klarstellung dabei erarbeitet: das Problem ist NICHT, wie
ein Passwort verteilt wird (das darf gerne manuell/persönlich per Mail
passieren) — das Problem ist, WO es geprüft wird. Eine Prüfung im
Website-eigenen Code (egal ob JSON-Datei oder JS-Array) ist zwangsläufig
öffentlich einsehbar, weil eine statische Seite alles ausliefert, was
angefragt wird — es gibt keine Möglichkeit, eine Datei "nur für berechtigte
Nutzer" sichtbar zu machen, ohne dass die Prüfung selbst irgendwo
serverseitig passiert.

**Tatsächlich umgesetzte, sichere Lösung** (Nutzer stimmte dieser
Variante ausdrücklich zu, per Rückfrage): eine echte serverseitige Prüfung
über die bereits vorhandenen Cloudflare-Pages-Functions.

- **`functions/api/game-access.js`** (neu): `POST { game, password }` →
  vergleicht `password` gegen eine Cloudflare-Pages-Umgebungsvariable
  (`GAME_PASSWORD_MORPHOLOGY`, Klartext-Name absichtlich pro Spiel
  eindeutig) — **diese Variable steht NUR im Cloudflare-Dashboard, nirgends
  im Repo**. Bei Treffer: `{ ok: true, url: "/assets/work/games/morphology/" }`
  (Pfad seither geändert, siehe "Ordnerstruktur" weiter unten).
  Bei Fehltreffer oder wenn die Env-Var noch gar nicht gesetzt ist: `401`,
  `{ ok: false }` — kein "offen, weil noch nicht konfiguriert". Registrierung
  neuer Spiele: Eintrag im `GAMES`-Objekt in dieser Datei ergänzen + die
  passende Env-Var im Cloudflare-Dashboard anlegen.
- **`assets/work/games/morphology/tool/index.html`**: jetzt die eigentliche
  Zugangsschranke selbst (nicht mehr nur ein Platzhalter-Hinweis) —
  Passwort-Feld + "Freischalten"-Button, ruft `/api/game-access` auf, zeigt
  bei Erfolg den (weiterhin als Platzhalter markierten) Werkzeug-Bereich,
  bei Misserfolg eine Fehlermeldung. Absichtlich als EIGENE, vollständige
  Seite gebaut (nicht als in `article.html` eingebettetes Fragment) — Grund:
  `article.html`-Inhalte werden an mehreren Stellen per `fetch()` +
  `innerHTML` in ein Modal eingefügt (Blog, Homepage-Galerie), und
  per `innerHTML` eingefügte `<script>`-Tags führen sich in keinem Browser
  aus. Nur ein echter Seitenaufruf (wie bei `webpages/login/`,
  `webpages/archiv/`) garantiert, dass das eigene `<script>` zuverlässig
  läuft.
- Da die eigentliche Zugangskontrolle jetzt AUF der Werkzeug-Seite selbst
  sitzt, ist ein direkter Link dorthin wieder unbedenklich (kein "Security
  through obscurity" mehr nötig) — `article.html` und `meta.json`
  (`alsoPublished`) verlinken direkt zur Werkzeug-Seite (Pfad seither
  geändert, siehe "Ordnerstruktur" weiter unten), zusätzlich weiterhin der
  "Zugang anfragen"-Mailto-Link, über den man überhaupt erst ein Passwort
  bekommt.

**Für den Nutzer zu erledigen, damit das live funktioniert:** Im
Cloudflare-Pages-Dashboard des Projekts unter Settings → Environment
variables eine Variable `GAME_PASSWORD_MORPHOLOGY` mit dem gewünschten
Passwort als Wert anlegen (als "Secret", nicht als Klartext-Variable, falls
die Cloudflare-UI das unterscheidet) — ohne diesen Schritt lässt sich das
Werkzeug für niemanden freischalten (bewusst "geschlossen", nicht "offen",
solange nichts konfiguriert ist, siehe oben).

**Nicht umgesetzt (bewusst, zu großer Scope für diese Anfrage):** Rate-
Limiting gegen wiederholtes Passwort-Raten (bräuchte Cloudflare KV/Durable
Objects), Passwort-Rotation/mehrere gültige Passwörter pro Spiel, dieselbe
Absicherung für die Archiv-Suche (aktuell ohnehin noch nicht implementiert,
siehe "Archiv"-Abschnitt — sinnvollerweise gleichzeitig mit dem echten
Such-Backend abzusichern, nicht vorher separat).

**Geplantes Zugangsstufen-Modell (Design-Notiz, noch NICHT gebaut):** Der
Nutzer hat das gewünschte Verhalten für verschiedene Zugangsarten pro
Spiel festgelegt — aktuell unterstützt `functions/api/game-access.js` nur
EIN einziges, statisches Passwort pro Spiel (`GAME_PASSWORD_<SPIEL>`),
das reicht für dieses Modell noch nicht aus:

- **Betatester:** bekommen pro Spiel ein eigenes Passwort, das **abläuft**
  (zeitlich befristet).
- **Zahlende Kunden** (die den Preis für ein bestimmtes Spiel einmalig
  bezahlt haben): bekommen ein Passwort, das **dauerhaft/unbegrenzt**
  gilt ("eternal").
- **Mitglieder** (siehe "Mitgliedschaft/Login" weiter oben — das geplante
  nutzungsbasierte Abo-Modell): haben Zugriff, **solange sie eingeloggt
  UND aktives Mitglied sind** — kein festes Passwort, sondern an den
  Mitgliedschaftsstatus selbst gekoppelt, endet also automatisch, wenn
  die Mitgliedschaft endet.

Damit das umsetzbar wird, braucht `game-access.js` (bzw. seine
Nachfolge-Version) mehr als einen einzelnen String-Vergleich: mindestens
ein Ablaufdatum pro Passwort (Betatester), eine Unterscheidung
"Passwort" vs. "Mitgliedschaftsstatus" als Zugangsart, und einen Ort, an
dem mehrere gültige Passwörter pro Spiel (nicht nur eines) verwaltet
werden können — das setzt wiederum eine echte Datenspeicherung voraus
(z. B. Cloudflare KV oder D1), nicht nur einzelne Umgebungsvariablen wie
aktuell. Voraussetzung dafür ist ohnehin erst das echte Mitgliedschafts-/
Login-System selbst (aktuell nur Info-Inhalt ohne Funktion, siehe
"Mitgliedschaft/Login" weiter oben) — dieses Zugangsstufen-Modell baut
darauf auf und sollte erst danach umgesetzt werden.

### Leseproben-Abo-Button war kaputt — und Redesign auf "füllt das Kontaktformular"

**Bug gefunden:** Der "Abonnieren"-Button tat sichtbar nichts beim
Klicken. Ursache: der Submit-Handler griff auf
`form.querySelector("#sub-review-program").checked` zu — dieses
Checkbox-Element war irgendwann zwischen dem ursprünglichen Einbau und
späteren Umbauten der "Kontaktieren Sie mich!"-Sektion (Karten-Merge,
dann wieder Aufteilung in zwei Karten) aus dem Markup verschwunden.
`null.checked` wirft eine TypeError, die den kompletten restlichen
Handler abbricht, bevor `window.location.href` je erreicht wurde — der
Button reagierte dadurch nach außen wie "tot". Checkbox wieder ergänzt;
zusätzlich der Zugriff jetzt mit `?.` abgesichert (`form.querySelector(...)
?.checked || false`), damit ein erneutes versehentliches Entfernen des
Elements künftig nur noch "gilt als nicht angehakt" statt den ganzen
Handler zum Absturz zu bringen.

**Redesign — kein eigener Versand mehr, sondern Formular-Vorbefüllung:**
Das Abonnieren-Formular hat (bewusst) keine eigene Datennutzungs-
Zustimmungs-Checkbox — die existiert bereits im rechten "... oder
klassisch per Mail"-Formular. Statt eine zweite, ungeprüfte
`mailto:`-Öffnung zu bauen, befüllt "Abonnieren" jetzt stattdessen
`#contact-name` und `#contact-message` im rechten Formular (Name +
Adresse als Fließtext in der Nachricht) und scrollt dorthin — der Klick
selbst verschickt nichts, die Besucherin klickt den bestehenden
"E-Mail-Entwurf öffnen"-Button des rechten Formulars selbst.

**Zwei Korrekturen nach erstem Feedback:**
- **Kein E-Mail-Feld.** Erst ergänzt ("E-Mail zur Bestätigung"), dann vom
  Nutzer explizit verworfen: unnötig, da ohnehin der eigene Mail-Client
  des Besuchers geöffnet wird — die Absenderadresse ist damit implizit
  bekannt. Feld wieder entfernt.
- **Keine Bewertungsprogramm-Checkbox mehr in diesem Formular.** Ebenfalls
  auf Nutzerwunsch ersatzlos gestrichen (war zuvor Teil des
  Nachrichtentexts) — das Abonnieren-Formular behandelt jetzt nur noch
  Leseproben/Probezugänge, keine Bewertungsprogramm-Entscheidung mehr.
- **Button kurzzeitig an die Zustimmungs-Checkbox des RECHTEN Formulars
  gekoppelt, dann wieder entfernt.** Zunächst umgesetzt: `updateEnabled()`
  prüfte `!form.checkValidity() || !consentCheckbox.checked`, mit einem
  `change`-Listener auf der fremden Checkbox. Direkt danach vom Nutzer
  korrigiert: "the abonnieren button should automatically write the
  nachricht on the right without agreeing with the data. i cant open the
  email entwurf without agreeing. thats enough." — die Zustimmung wird
  bereits dort erzwungen, wo sie zählt (das rechte Formular kann ohne
  angehakte Checkbox gar nicht abgeschickt werden, `required` auf
  `#contact-consent`), das Vorausfüllen selbst muss das nicht zusätzlich
  blockieren. `updateEnabled()` prüft jetzt wieder nur
  `form.checkValidity()` des linken Formulars, keine Abhängigkeit mehr
  von `#contact-consent`.

**PLZ + Ort nebeneinander statt untereinander:** neue geteilte Klasse
`.form-row` in `assets/styles.css` (Grid, zwei Spalten) für "zwei
`.field`-Elemente nebeneinander innerhalb eines `.form`" — allgemein
wiederverwendbar für künftige Formulare, nicht nur hier. PLZ/Ort nutzen
sie mit einem angepassten Spaltenverhältnis (`1fr 2fr` statt `1fr 1fr`
per Inline-Style), da PLZ deutlich weniger Platz braucht als Ort.

### Widerruf-Link fehlte im Footer der Startseite

`index.html` hat einen eigenen, fest im Markup stehenden Footer (nicht
über `footer-slot`/das geteilte Partial geladen — anders als Archiv,
Blog, Login) und listete nur Datenschutz/Cookies/Impressum, ohne
"Widerruf". `assets/partials/footer.html` (das die anderen Seiten nutzen)
hatte den Link schon länger. Ergänzt: `<li><a
href="/regulation/withdrawal/">Widerruf</a></li>` zwischen Cookies und
Impressum, passend zur Reihenfolge im geteilten Partial. Webshop hat
ebenfalls einen eigenen, separaten Footer — dort war der Link bereits
vorhanden, keine Änderung nötig.

### Orangenes Aufmerksamkeits-Blinken nach "Abonnieren"

Nutzerwunsch: nach dem Vorausfüllen soll die "... oder klassisch per
Mail"-Karte UND ihr "E-Mail-Entwurf öffnen"-Button für 2 Sekunden orange
aufblinken, damit der Klick auf diesen Button nicht übersehen wird.

Umgesetzt per `@keyframes attention-blink` (`0%/100%: background-color:
transparent`, `50%: #f59e0b`) + Klasse `.attention-blink` mit
`animation: attention-blink 2s ease-in-out`. Technischer Kniff: CSS-
Animationen gewinnen für die Dauer der Animation automatisch gegen
`!important`-Regeln auf derselben Eigenschaft (hier: die `background`-
Shorthand-Regel, die `.card` normalerweise fast blickdicht hält, siehe
"Transparenz-Hierarchie") — dadurch reicht `background-color` zu
animieren, ohne die bestehende `!important`-Regel anfassen zu müssen, und
nach Ablauf der Animation greift sie automatisch wieder (kein JS nötig,
um die Originalfarbe "zurückzusetzen").

Beide Ziel-Elemente bekamen dafür feste IDs (`#contact-card` auf dem
`<article class="card">`, `#contact-submit` auf dem Button — beide gab es
vorher nicht). Beim Abonnieren-Klick wird die Klasse per JS entfernt,
ein Reflow erzwungen (`void el.offsetWidth`) und dann neu hinzugefügt —
sonst würde ein zweiter Klick auf "Abonnieren" die Animation nicht erneut
abspielen, da eine bereits vorhandene CSS-Klasse allein keinen Neustart
auslöst.

### `meta.json`-`"id"` vs. Ordner-Slug — beide jetzt überall gleich, aber unterschiedliche Rolle

Der Nutzer bemerkte, dass ein Rabatt in `assets/shop/products.json`
(`"sales"`-Liste) ins Leere lief: `{ "id": "reznik-morphology", ... }`
traf auf kein Produkt. Ursache beim Nachverfolgen gefunden: das
`"id"`-Feld INNERHALB eines `meta.json` wird vom Code **nirgends
gelesen** (geprüft per `grep` über `index.html`/`webpages/*/index.html`)
— es ist rein dekorativ/für Menschen. Die tatsächlich für
`products.json`-`sales`-Zuordnung, Verlinkung usw. verwendete Kennung ist
immer der **Ordner-Slug** aus `assets/work-index.json` (z. B.
`reznik-relationships` für `assets/work/books/reznik-relationships/`),
unabhängig davon, was `meta.json` selbst als `"id"` einträgt.

Auf Nutzerwunsch ("make folder slug and id in meta file of books, games
and articles and whatever match") trotzdem bereinigt — beide sollen ab
jetzt immer übereinstimmen, auch wenn der Code das `"id"`-Feld selbst
nicht braucht, damit es beim Lesen nicht wieder verwirrt. Gefundene und
behobene Abweichungen (per Skript über alle
`assets/work/{articles,books,events,games}/*/meta.json` verglichen):

| Datei | vorher `"id"` | jetzt |
|---|---|---|
| `books/jung-lichtstrahl/meta.json` | `jung-lichsttrahl` (Tippfehler) | `jung-lichtstrahl` |
| `books/reznik-relationships/meta.json` | `reznik-morphology` (der eigentliche Bug) | `reznik-relationships` |
| `events/julius-faucher-medaille/meta.json` | `medaille` | `julius-faucher-medaille` |
| `games/morphology/meta.json` | `morph-tool` | `morphology` |

`assets/work-index.json` musste nicht neu generiert werden — es übernimmt
das `meta.json`-`"id"`-Feld ohnehin nie, seine eigenen Einträge basieren
direkt auf dem Ordnernamen.

**Lehre:** Bei diesem Projekt ist die Kennung, nach der man suchen muss,
wenn irgendwo "ID" auftaucht, so gut wie immer der **Ordner-Slug**, nicht
ein Feld namens `"id"` innerhalb einer `meta.json` — letzteres sieht so
aus, als müsste es die maßgebliche Kennung sein, ist es aber nicht.

### Mehrwertsteuer-Ausweis im Webshop (PAngV)

Nutzerfrage: ist in Deutschland ein MwSt.-Ausweis Pflicht? Ja — nach der
Preisangabenverordnung (PAngV) müssen gegenüber Verbrauchern gezeigte
Preise der tatsächliche Endpreis sein (inkl. MwSt. und aller
Pflichtbestandteile), UND es muss angegeben werden, dass das der Fall
ist. Wichtige Weiche dabei: ob der Verlag umsatzsteuerpflichtig
("regelbesteuert") ist oder unter die Kleinunternehmerregelung (§19
UStG, gar keine MwSt.) fällt — komplett unterschiedliche Pflichttexte,
konnte ich nicht raten, per Rückfrage geklärt: **regelbesteuert**.

**Umgesetzt** (`webpages/webshop/index.html`):

- Neues Feld `vatRate` pro Produkt: Bücher (`w.category === "books"`)
  = **7 %** (ermäßigter Satz, gilt für Print UND E-Book gleichermaßen seit
  der Angleichung 2020); alles andere, das hier verkauft wird (Spiele/
  Werkzeuge, Merch/Textilien) = **19 %** (Regelsatz) — auch wenn ein
  Werkzeug wie das Morphologie-Werkzeug in `assets/work/books/` läge, wäre
  es steuerlich KEIN Buch; hier liegt es ohnehin unter `games/`.
- Neue Hilfsfunktion `vatNote(rate)` → `"(inkl. 7% MwSt.)"` bzw.
  `"(inkl. 19% MwSt.)"`, angehängt an JEDEN angezeigten Preis: Karten-
  Preiszeile UND Modal-Preiszeile.
- **Rabatt-Fall (Nutzer-Hinweis: "der sich ergebende Wert für Steuern ist
  anders, wenn das Produkt im Sale ist — dann müssen beide ausgewiesen
  sein"):** Bei aktivem Rabatt zeigen JETZT sowohl der durchgestrichene
  Originalpreis als auch der reduzierte Preis JEWEILS ihre eigene
  `vatNote()` — derselbe Steuersatz, aber unterschiedlicher enthaltener
  Steuerbetrag in Euro, da sich die Bemessungsgrundlage (der Preis selbst)
  ändert. Betrifft Karten-Preiszeile UND Modal-Preiszeile gleichermaßen.
- Zusätzlich ein allgemeiner Hinweissatz im Checkout-Formular: "Alle
  Preise inkl. der gesetzlichen Mehrwertsteuer, ggf. zzgl. Versand-/
  Abholkosten nach Absprache."

**Bewusst nicht angefasst:** Warenkorb-Zusammenfassung/Bestell-Mailtext
zeigt die MwSt.-Angabe nicht zusätzlich — die für PAngV relevanten,
"beworbenen" Preise (Karte, Modal) sind abgedeckt; eine Wiederholung im
internen Anfrage-Text wäre nicht schädlich, aber auch nicht zwingend
vorgeschrieben, also aus Gründen der Übersichtlichkeit weggelassen.
Versandkosten-Detailangabe (§1 Abs. 2 PAngV) ebenfalls nur als
allgemeiner Hinweis behandelt, nicht im Detail — das bestehende
"Bestellung = Reservierung zur Abholung"-Modell dieser Seite (siehe
`order.pickupHint` in `products.json`) macht klassische Versandkosten
ohnehin meist gegenstandslos, da hauptsächlich Abholung/individuelle
Absprache.

**Hinweis, kein Ersatz für Steuerberatung:** Diese Umsetzung ist eine
allgemeine, informative Einschätzung, keine verbindliche Rechts- oder
Steuerberatung — bei Unsicherheit einen Steuerberater konsultieren,
insbesondere zur Bestätigung der 7%/19%-Einordnung im Einzelfall.

### "Bald wieder verfügbar"-Ribbon: manueller Override ergänzt, jetzt auch für Merch

Der Nutzer meldete, die blaue Ribbon sei für "Den Zweifler" verschwunden
und solle auch bei "Überziehmode" (Merch) und "Morphologie-Werkzeug"
erscheinen.

- **Zweifler:** Die bisherige Logik (`!isAvailable || isFuturePublished`)
  hat automatisch funktioniert wie dokumentiert — das Buch ist am
  2026-09-04 "erschienen" (heutiges Datum zum Zeitpunkt dieser Änderung),
  die Ribbon verschwand also genau plangemäß, kein Bug. Da der Nutzer sie
  trotzdem sichtbar haben wollte, jetzt per manuellem Override gelöst
  (siehe unten), statt die automatische Datums-Logik selbst zu ändern.
- **Neuer manueller Override:** `"comingSoon": true` direkt in einem
  Buch-/Spiel-`meta.json` erzwingt die Ribbon jetzt UNABHÄNGIG von
  `available`/`published` — `comingSoon = !isAvailable ||
  isFuturePublished || meta.comingSoon === true`. Gesetzt bei
  `reznik-debater` und `morphology`.
- **Merch bekommt die Ribbon jetzt auch:** `loadMerchProducts()` hatte
  dafür bisher gar keine Logik (bewusste Einschränkung, siehe früherer
  Abschnitt "Bald wieder verfügbar" weiter oben). Jetzt ergänzt:
  `comingSoon: p.comingSoon === true || (p.status || "verfügbar") !==
  "verfügbar"` — entweder manueller Override in `products.json` (analog zu
  Büchern/Spielen) oder automatisch, wenn `status` von `"verfügbar"`
  abweicht. `"comingSoon": true` bei `bademantel` gesetzt.

### Tag-Übersetzung: `morphology` fehlte

Der Tag `morphology` (auf dem Morphologie-Werkzeug) wurde bisher nicht im
`TAG_LABELS_DE`-Wörterbuch geführt und erschien deshalb unübersetzt als
"morphology" statt auf Deutsch. Ergänzt in beiden Wörterbuch-Kopien
(`index.html`, `webpages/webshop/index.html`): `morphology: "Gesichtslesen"`
— derselbe deutsche Begriff wie bereits für `facereading`, da beide
dasselbe Konzept meinen.

### "Bald wieder verfügbar": Ribbon durch Graustufen-Karte + Bild-Overlay ersetzt

Der Nutzer wollte die blaue Ecken-Ribbon nicht mehr — stattdessen soll
die ganze Karte grau werden (Bild UND Text), und der Hinweistext soll
groß, halbtransparent über dem Bild liegen statt als Ribbon.

Umgesetzt in `webpages/webshop/index.html`:

- **`.shop-card.coming-soon { filter: grayscale(1); }`** — EIN einziges
  CSS-Filter auf die ganze Karte entsättigt Bild, Panel-Hintergrund UND
  Textfarben gleichzeitig, ohne einen eigenen grauen Hintergrundwert
  hart zu codieren (welche Farbe da auch immer aktuell steht — golden,
  dunkel, was auch immer aus der Transparenz-Hierarchie kommt — verliert
  einfach ihre Sättigung).
- **`.coming-soon-overlay`** ersetzt `.availability-ribbon`: zentriert
  über dem gesamten Bildbereich (`position:absolute; inset:0; display:flex;
  align-items:center; justify-content:center;`), großer, fetter Text
  (`1.4rem`, `font-weight:800`), halbtransparentes Weiß
  (`rgba(255,255,255,0.7)`) mit kräftigem Text-Schatten für Lesbarkeit auf
  wechselnden Bildern, plus ein leichtes dunkles Scrim
  (`rgba(0,0,0,0.25)`) über dem ganzen Bild als zusätzlicher Kontrast-Puffer.
- JS entsprechend angepasst: `renderProducts()` fügt der Karte jetzt die
  Klasse `coming-soon` hinzu (statt eine Ribbon-Div zu erzeugen) und legt
  `.coming-soon-overlay` mit dem Text direkt ins Bild.
- Nur die Karten-Ansicht betroffen (wie schon die alte Ribbon) — das
  Produkt-Modal hatte nie eine "Bald verfügbar"-Kennzeichnung und bekommt
  hier ebenfalls keine, um den Scope nicht ungefragt zu erweitern.

## Ein Work-Item verstecken — zwei verschiedene Mechanismen, nicht verwechseln

Zwei unabhängige Wege, ein Work-Item (Buch/Spiel/Artikel/Event) aus
Bildergalerie, Webshop und Blog herauszuhalten, mit unterschiedlichem
Zweck. Beide wirken an denselben drei Stellen, jede für sich neu
geladen/geprüft — es gibt keine einzelne zentrale Filterstelle:

1. **`assets/work-index.json`** — Filterfelder müssen dort auch stehen
   (nicht nur im Work-Item-`meta.json`), da die Startseiten-Bildergalerie
   NUR dieses Index-JSON lädt, nie das volle `meta.json` jedes
   Kandidaten. `convert_articles.py` schreibt `"hidden"` automatisch mit;
   bei manueller Bearbeitung von `work-index.json` (z. B. weil Python/die
   Konvertierungs-Abhängigkeiten gerade nicht verfügbar sind) muss das
   Feld von Hand nachgetragen werden, sonst weicht der Index vom
   `meta.json` ab. `"published"` steht dort ohnehin schon immer drin.
2. **Startseite, Bildergalerie** (`index.html`, `loadWorkItems()`).
3. **Webshop** (`webpages/webshop/index.html`, `loadBooksFromWorkIndex()`)
   — prüft direkt am vollen `meta.json`, da der Webshop das ohnehin pro
   Artikel lädt.
4. **Blog** (`assets/tools/generate-blog-feed.mjs`, `buildFromWorkItems()`)
   — filtert BEVOR ein Blogpost-Ordner entsteht. Existiert schon einer
   (weil das Item vorher mal der "Feed-Spitzenreiter" war), entfernt
   `clearStalePosts()` ihn automatisch beim nächsten Lauf — `node
   assets/tools/generate-blog-feed.mjs` muss dafür einmal ausgeführt
   werden, das passiert nicht von selbst.

### `"hidden": true` — permanent, manuell, ohne Bezug zum Datum

Blendet ein Item aus, bis jemand das Feld wieder entfernt — unabhängig
vom `published`-Datum. Für Dinge, die dauerhaft nicht öffentlich sein
sollen (z. B. ein Entwurf, der nie automatisch erscheinen soll).
**Kein** Automatismus, jemand muss das Feld irgendwann aktiv wieder
löschen, sonst bleibt es für immer versteckt.

### `published` in der Zukunft — automatisch, kein Flag nötig (Regelfall)

**Das ist der richtige Mechanismus für "erscheint erst ab Datum X"** —
ursprünglich fälschlich mit `"hidden": true` gelöst (siehe unten), auf
Nutzerkorrektur hin auf echte Datumslogik umgestellt: Ein Item mit einem
`published`-Datum in der Zukunft ist überall vollständig ABWESEND (nicht
nur grau/"Bald wieder verfügbar"), bis genau dieses Datum erreicht ist —
dann erscheint es von selbst, ohne dass irgendwer ein Flag zurücksetzen
muss. Kein neues Feld: nutzt das ohnehin vorhandene `"published"`.

Umgesetzt in `webpages/webshop/index.html`s `loadBooksFromWorkIndex()`:
direkt nach dem `meta.hidden`-Check kommt `if (publishedStr &&
publishedStr > todayStr) return null;` — das Item existiert für den
Webshop schlicht nicht, bevor sein Datum erreicht ist. Dieselbe Regel in
`index.html`s `loadWorkItems()` (Bildergalerie) und
`generate-blog-feed.mjs`s `buildFromWorkItems(todayStr)` (Blog).

**Wichtige Abgrenzung zu "comingSoon" (grauer "Bald wieder verfügbar"-
Karte):** Ein bereits veröffentlichtes, aber gerade ausverkauftes/
nicht vorrätiges Buch soll weiterhin GEZEIGT werden (grau, mit Hinweis)
— das ist ein reales, existierendes Werk, das nur kurzfristig nicht
verfügbar ist. Ein Item mit Zukunfts-`published` existiert dagegen noch
gar nicht öffentlich und wird deshalb komplett ausgeblendet, nicht nur
grau markiert — zwei unterschiedliche Situationen, bewusst
unterschiedlich behandelt.

**Regressionsfall:** Das Morphologie-Werkzeug (`published: 2026-10-19`)
wurde zunächst mit einem manuell gesetzten `"hidden": true` versteckt.
Das hätte bedeutet: es bleibt für immer versteckt, auch nach dem 19.
Oktober, bis jemand das Feld von Hand wieder entfernt — nicht die
Absicht. Auf Korrektur hin durch die Datumslogik oben ersetzt, `"hidden"`
wieder entfernt.

## Autoren-Seiten (`/webpages/autoren/` + `/webpages/autoren/<slug>/`)

Zwei Seitentypen, nicht eine: eine schlanke Übersicht (Grid, nur Foto +
Name + Genre-Chips, jede Karte ein Link) und pro Autor eine eigene
Unterseite mit vollständigem Profil (Foto, Bio, alle Werke). Explizite
Nutzerkorrektur: zuerst gab es nur die Übersicht mit Anker-Links
(`#<slug>`) auf Karten innerhalb derselben Seite — das reichte nicht, es
sollten echte, eigenständige Unterseiten sein, die sowohl von der
Übersicht als auch direkt von einem Buch im Webshop aus erreichbar sind.

**Datenmodell, bewusst schlank und ohne Duplikate:**

- **`assets/author-index.json`** — Liste der Autoren-Slugs
  (`{"authors": ["reznik-p", "jung-a"]}`), analog zu `work-index.json`.
  Ein neuer Autor braucht hier einen Eintrag, sonst taucht er auf der
  Übersicht nie auf.
- **`assets/author/<slug>.json`** — ein Datensatz pro Autor:
  ```json
  {
    "slug": "reznik-p",
    "name": "Peter S. Reznik, Ph.D",
    "photo": "",
    "personal": "…",
    "genres": ["Ratgeber", "Psychologie", "…"],
    "works": { "books": ["reznik-debater", "…"], "tools": ["morphology"], "merch": [], "articles": [] },
    "links": { "website": "https://www.drpeterreznik.com/" }
  }
  ```
  `works.*` speichert NUR Slugs, nie Titel oder Links — beide Autoren-
  Seitentypen lösen sie live gegen `work-index.json` bzw.
  `assets/shop/products.json` auf. Ein Buchtitel ändert sich künftig nur
  an einer Stelle, nicht zusätzlich hier.
- **`photo`** zeigt bei beiden aktuellen Autoren auf ein echtes,
  nachträglich vom Nutzer bereitgestelltes Foto (`assets/author/
  reznik-p.png`, `assets/author/jung-a.png`). Fehlt ein Foto künftig doch
  einmal, fallen beide Seitentypen auf `/img/webicon.png` zurück
  (`onerror`-Handler zusätzlich zum leeren Default, falls ein gesetzter
  Pfad doch nicht lädt).

**Verlinkung der Werke — nie eine leere `article.html`-Seite.** Explizite
Nutzerkorrektur: "when clicking at the books or tools etc the person
should not find a blankpage with info about it" plus, konkret für
Werkzeuge, "morphologiewerkzeug for reznik should also dont lead to a
white html page with that info, but to the tool itself". `contentUrl`
aus `work-index.json` zeigt technisch auf die von `convert_articles.py`
automatisch generierte, unstyled `article.html` je Werk — genau die soll
niemand als Klickziel zu sehen bekommen. `assets/autoren-detail.js`
löst deshalb je nach `works`-Rubrik unterschiedlich auf (drei getrennte
Link-Funktionen statt einer gemeinsamen):
  - **Bücher** (`bookLinkHtml`) → `/webpages/webshop/?p=<slug>` (siehe
    Webshop-Deep-Link unten) — landet direkt im Produkt-Modal des
    jeweiligen Buchs, kaufbereit.
  - **Werkzeuge & Spiele** (`toolLinkHtml`) → `/assets/work/<category>/
    <slug>/` — die echte, interaktive Tool-Seite selbst (z. B. das
    Morphologie-Werkzeug mit Passwort-Gate), NICHT der Webshop und NICHT
    die leere `article.html`.
  - **Merch** (`merchLinkHtml`) → ebenfalls `/webpages/webshop/?p=<id>`.
  - **Artikel** (`articleLinkHtml`) → unverändert `contentUrl`, da
    Artikel keine Webshop-/Tool-Entsprechung haben und die generierte
    Seite hier tatsächlich der richtige Inhalt ist.

Dieselbe Kategorien-Logik (Bücher → Webshop-Deep-Link, Spiele →
Tool-Ordner, sonst `contentUrl`) wurde außerdem angewendet auf:
  - den Kalender-Klapppanel-Link in `index.html` (`openPanel()`,
    `projectLinks`) — verlinkte Projekte eines Kalendertermins.
  - die automatisch generierten Blogartikel-Stubs in
    `assets/tools/generate-blog-feed.mjs` (`sourceLinkFor()`) — der
    "Mehr zum Buch"/"Zum Werkzeug"/"Vollständigen Artikel lesen"-Link am
    Ende jedes Kurzartikels. Wegen des WRITE-ONCE-PER-SLUG-Verhaltens des
    Generators (siehe Kopfkommentar der Datei) wurden die bereits
    bestehenden Posts (`reznik-debater`, `reznik-relationships`,
    `jung-lichtstrahl`) zusätzlich von Hand nachgezogen, da ein erneuter
    Lauf ihre `article.html` nicht mehr anfasst.
  - das Morphologie-Werkzeug selbst: dessen eigene `article.html`
    verlinkte auf das Buch "Morphologische Geheimnisse…" über dessen
    (ebenfalls leere) `article.html` — jetzt Webshop-Deep-Link. Und die
    echte Tool-Seite (`assets/work/games/morphology/index.html`) verlinkte
    ihr "Zugang anfragen" auf die eigene leere `article.html` (die dort
    nur den `mailto:`-Link enthielt) — jetzt direkt der `mailto:`-Link,
    ohne Umweg über eine weitere leere Seite.
  - die statische Erwähnung des Morphologie-Werkzeugs im
    "Mitglied werden"-Abschnitt der Startseite (`index.html`).

**Webshop-Deep-Link (`?p=<id>`):** `webpages/webshop/index.html`s
`init()` liest `new URLSearchParams(location.search).get("p")` und öffnet,
falls ein Produkt mit dieser `id` existiert, direkt dessen Modal
(`openProductModal()`). Für Bücher ist die `id` der `work-index.json`-Slug
(siehe `loadBooksFromWorkIndex()`), für Merch die `id` aus
`assets/shop/products.json`. Existiert kein passendes Produkt (z. B. ein
noch nicht veröffentlichtes Buch), öffnet sich einfach kein Modal — kein
Fehlerfall, die Webshop-Seite lädt normal weiter.

**Architektur der Unterseiten — EIN Skript, nicht pro Autor kopiert.**
`webpages/autoren/<slug>/index.html` ist für JEDEN Autor eine praktisch
identische, dünne Hülle (Header-/Footer-Partial + `<div
id="author-detail">`), die `/assets/autoren-detail.js` einbindet. Dieses
eine Skript ermittelt den Slug selbst aus `location.pathname` (letztes
Pfadsegment, auch mit `index.html` am Ende robust) und rendert das
komplette Profil. Ein neuer Autor bedeutet: neue `author/<slug>.json` +
neuen (identischen) Ordner `webpages/autoren/<slug>/index.html` anlegen
und den Slug in `author-index.json` eintragen — nie eine zweite Kopie der
Render-Logik. Existiert kein `author/<slug>.json` zum aufgerufenen Pfad,
zeigt die Seite einen "nicht gefunden"-Hinweis mit Rücklink zur Übersicht,
statt leer zu bleiben oder zu crashen.

**Verknüpfung von Büchern zu ihrem Autor:** Ein `"authorSlug"`-Feld direkt
neben `"author"` im jeweiligen Buch-`meta.json` (z. B. `"authorSlug":
"reznik-p"`). `loadBooksFromWorkIndex()` in `webpages/webshop/index.html`
reicht das als `p.authorSlug` durch; sowohl die Karten-Ansicht
(`renderProducts()`) als auch das Produkt-Modal (`openProductModal()`)
verwandeln den Autorennamen dann in einen Link auf
`/webpages/autoren/<authorSlug>/` (die eigene Unterseite, kein Anker
mehr), statt ihn nur als Text anzuzeigen. Fehlt `authorSlug` (z. B. bei
künftigen Büchern ohne hinterlegten Autor), bleibt der Name reiner Text
wie zuvor, kein Fehlerfall.

Recherchequellen für die Erstbefüllung: Reznik über
[drpeterreznik.com](https://www.drpeterreznik.com/) und dessen
Unterseiten `/about` und `/courses-and-books`; Angela Jungs Personalie
stammt direkt vom Nutzer (keine verlässlichen Online-Quellen zu ihr
gefunden), inhaltlich deckungsgleich mit dem bereits vorhandenen
Klappentext in `jung-lichtstrahl/meta.json`.

**Nav-Link:** "Autoren" wurde in `assets/partials/header.html` ergänzt
(deckt alle Seiten ab, die den Header-Partial nutzen) UND separat im
Webshop, der seine eigene, nicht-partial-basierte Navigation hat (siehe
"Bestandsführung"-Abschnitte weiter oben für den Hintergrund, warum der
Webshop hier eine Ausnahme ist). Beide Nav-Links zeigen auf die Übersicht
`/webpages/autoren/`, nicht auf eine einzelne Autoren-Unterseite.

## Gestaltung nach Avataren (Dezember 2026)

Jede Seite hat eine Figur des Verlags mit eigener Farbwelt. Konzept und
Zuordnung stehen in `assets/website-elements/seiten-avatare.md`, die Figuren
selbst in `assets/website-elements/avatare.md`.

| Seite | Avatar | Farbwelt |
|---|---|---|
| Startseite | Elli | Braun, Bordeaux, Gold |
| Blog | Linus | Grün, Pergament, Messing |
| Webshop | Viktoria | Onyx, heller und dunkler Marmor, Gold, Samt |
| Widerruf | Milo | Schwarz, Rot |
| Autoren | je Autor aus seinen Büchern | siehe unten |

### Bilder
- Originale liegen als PNG in `assets/website-elements/` und sind per
  `.gitignore` ausgeschlossen. Eingebunden werden nur verkleinerte
  `*-klein.webp`.
- Ausschnitte aus Bildbögen werden über zusammenhängende Flächen der
  Transparenz geschnitten, nicht über Rechtecke. Sonst hängen Reste
  benachbarter Teile mit drin (passiert bei Elli und Papierstreifen).

### Grundregel: Text liegt nie auf Zierelementen
Eingerollte Ecken, Zahnräder, Uhren, Blüten und gerissene Kanten dürfen
nicht unter Text liegen und nicht verzerrt werden. Drei Techniken:
- **Neun-Teile-Rahmen** (`border-image`): Die Schnittkanten werden so
  gesetzt, dass alle Zierteile in den festen Randteilen liegen. Nur die
  glatte Mitte wächst mit dem Text. Beispiele: Blog-Popup
  (`blog-popup-rahmen`, Schnitt 200 100 320 110), Blog-Blätter.
- **Feste Seitenverhältnisse**: Das Schalband der Startseite und das
  Textfeld der Frage im Willkommen-Kasten haben das Seitenverhältnis ihres
  Bildes. Jeder Bereich im Schalband sitzt in einem gemessenen Fenster
  zwischen den Goldkanten (`.elli-band a:nth-child(n)`).
- **Text folgt der Form** (`shape-outside`): Kauf-Popup im Webshop
  (`wsFormAnpassen()`, sucht schrittweise die kleinste Marmorfläche, in die
  der Text passt, und verkleinert den Titel auf höchstens zwei Zeilen) und
  die schrägen Produktkarten (`wsKartenSchraeg()`). Die Buchstaben bleiben
  dabei aufrecht.

Vor jeder Änderung an einem solchen Element das Bild vermessen (wo liegen
die Zierteile in Prozent bzw. Pixel des Bildes) und das Ergebnis in Desktop-
und Handybreite ansehen.

### Kopf- und Fußzeile
- Kopfzeile auf allen Seiten gleich (`assets/partials/header.html`). Einzige
  Ausnahme: der Webshop hat eine eigene schwarz-goldene Kopfzeile, weil er
  `site.js` nicht lädt.
  Neue Tabs in beiden Kopfzeilen eintragen. Auf dem Handy stehen alle Tabs in
  einer Zeile; die Schrift richtet sich nach der Breite (`styles.css`,
  ≤ 650 px). Mit „Gestalten“ und dem Warenkorb im Webshop ist bei 320 px
  kaum noch Platz.
- Die Fußzeile ist überall dieselbe Datei; Farben je Seite über die
  Variablen `--ft-grund`, `--ft-welle`, `--ft-text`, `--ft-akzent`,
  `--ft-linie` und die Eckbilder `--ft-deko-links`/`--ft-deko-rechts`.

### Bereiche und Tags zentral in `assets/tags.js`
- `BEREICHE` legt die vier Bereiche fest (Bücher, Autoren, Bucheinbände,
  Werkstatterzeugnisse). Daraus entstehen das Schalband der Startseite, die
  Seitenleiste und die Überschrift des Webshops (`shopBereicheText()`) und
  die Bereiche in `llms.txt`. Nur hier pflegen.
- Tags sind überall Links (`tagLinkHtml()`): Sie öffnen den Webshop gefiltert
  (`?tag=`), Bereiche über `?bereich=`. Die Autorenseite filtert nach den
  Tags der Bücher eines Autors, Autoren werden nicht eigens getaggt.

### Autoren erst ab dem ersten erschienenen Werk (seit 30.12.2026)
Ein Autor mit Büchern ist erst sichtbar, wenn mindestens eines davon
erschienen ist (`published` ≤ heute, nicht `hidden`). Gilt in der
Autorenübersicht, auf der Autorenseite (sonst Hinweis „erscheint zusammen
mit dem ersten Werk“), in der Archiv-Suche und in `llms.txt`/`sitemap.xml`
(`generate-ki-index.mjs`). Autoren ohne Bücher bleiben sichtbar.
Beispiel: Partei der Vernunft (`pdv`, Logo im Rahmen von Viktoria, Text nach
der eigenen Website mit Link) erscheint am 30.12.2026 mit „Wem gehörst du?“.
Querformatige Logos auf eine weiße Hochformatfläche setzen, damit der Rahmen
nichts abschneidet (`pdv.png`; Original `pdv-logo.png` nicht im Repo).

### Autoren: Avatar aus den Büchern
`assets/author/buch-avatare.json` ordnet jedem Buch einen Avatar zu. Ein Autor
bekommt den Avatar seiner Bücher; bei mehreren zuerst einen noch freien.
Der erste Autor je Avatar erhält den Kasten mit Figur, weitere den einfachen.
Alle Kästen stehen auf einer Linie, damit niemand hervorgehoben wirkt.

### Webshop
- Kauf-Popup nach Entwurf: Besprechungsraum hinter dem Buch, Marmorfläche
  mit Infos, Formular auf dunklem Marmor mit schräger Goldkante.
- Oben steht nur der Preis des Produkts selbst (gewählte Fassung oder
  Variante), Mehrwertsteuer klein (`.ws-mwst`). Zusatzoptionen erscheinen
  nur unten beim Gesamtpreis: Aufstellung (Produkt, Zusätze, Stückpreis ×
  Menge), Gesamt und enthaltene Mehrwertsteuer als Betrag.
- Ein Film beim Produkt kommt im Popup zuerst, startet stumm und läuft
  einmal (keine Schleife). Zeitleiste und Blätterpfeile liegen frei, auch
  bei Fotos und auf dem Handy.
- Bewusst beibehalten: „In Auswahl“ und „Anfrage senden“ statt
  „In den Warenkorb“/„Kaufen“, siehe „Rechtsstatus des Webshops“.
- Bänder (Werkstattexemplar, gebraucht, Angebot) im Goldknopf-Stil; der
  Lichtschimmer ist eine zweite Hintergrundebene, der Text bleibt immer
  sichtbar.
- Bestellhinweise erscheinen als kleines Popup am Titel „Webshop“.

### Buchpreise und Bestand je Fassung (seit 23.12.2026)

Gilt für Bücher und ersetzt die früheren Felder `price-print`,
`price-digital`, `until`, `priceprint-after`, `out` sowie
`specs.autorenexemplarPreis`/`autorenexemplarUstProzent`. Andere Artikel
(Spiele, Merch, Holz) nutzen weiter ihre bisherigen Felder.

```json
"sprachen": {
  "Deutsch": {
    "neu":       { "anzahl": 10, "preis": 8, "bis": "2026-12-24", "danach": 8, "ende": "2028-03-18" },
    "werkstatt": { "anzahl": 0,  "preis": 8 },
    "gebraucht": [ { "anzahl": 1, "preis": 7 } ],
    "digital":   { "anzahl": 0,  "preis": null }
  }
}
```

- Alle Preise sind Endpreise inklusive Mehrwertsteuer.
- `bis` = letzter Tag des Preises, `danach` = Preis ab dem Folgetag
  (dauerhafte Neufestsetzung, keine Aktion, siehe „Buchpreisbindung“),
  `ende` = ab dem Folgetag nicht mehr angeboten. Alle drei optional, je
  Fassung.
- Eine Fassung ohne Preis oder mit Anzahl 0 wird nicht angeboten. Haben
  alle Fassungen ihr `ende` überschritten, verschwindet das Buch.
- Der Neupreis darf je Sprache abweichen.
- Die Regeln „Autorenpreis + MwSt. + 3 €“ (Werkstatt) und
  „Überlassungspreis + 2 €“ (gebraucht) sind entfallen.
- `digital` = E-Book, seit 30.12.2026 bestellbar (Wunsch von Bettina): erscheint
  unter „Zustand“ als „E-Book – <Preis>“, wenn ein Preis gesetzt ist und die
  Anzahl leer (unbegrenzt) oder größer 0 ist. Beim E-Book keine
  Geschenkverpackung, kein Farbschnitt, kein eigenes Cover. 7 % MwSt. und
  Buchpreisbindung wie beim gedruckten Buch. Im Anfrageformular erscheint
  dann ein freiwilliges Häkchen zur Zustimmung, vor Ablauf der Widerrufsfrist
  zu liefern (Wortlaut nach der Widerrufsbelehrung); die Mail nennt Zustimmung
  oder „Widerrufsrecht bleibt bestehen“. Bisher nur bei „Wem gehörst du?“.
- Rabatte gehören weiter nur in die `sales`-Liste von `products.json`.

### Fehlende Funktionen und Fehlerseite
- Die Anmeldeseite `/webpages/login/` und der Menüpunkt „Anmelden“ sind
  seit 23.12.2026 entfernt, bis die Mitgliedschaft gebaut ist (siehe
  `TODO-archiv-ki-suche.md`). Der Abschnitt „Mitglied werden“ auf der
  Startseite ist ebenfalls entfernt; die Mitglieder-Variante im Webshop
  führt zum Kontaktkasten (`/#contact`).
- Wo eine Funktion noch fehlt (Archiv-Suche), steht
  nur das Bild `bald-verfuegbar-klein.webp` (Klasse `.bald-verfuegbar` in
  `assets/styles.css`), keine Erklärtexte wie „noch im Aufbau“. Das
  Suchformular des Archivs ist dafür entfernt; das Skript mit dem
  Anschlusspunkt `search()` bleibt und bricht ohne Formular ab.
- `404.html` im Hauptordner: Cloudflare Pages zeigt sie automatisch bei
  unbekannten Adressen (Status 404). Bild `fehler-klein.webp`.

### Webshop-Bilder: verkleinerte Fassung neben dem Original
- Zu jedem PNG/JPG in `assets/shop/` und `assets/work/books/` liegt eine
  `<name>-<endung>-klein.webp` (z. B. `kordel-png-klein.webp`; die Endung
  steht im Namen, weil es `kordel.jpg` und `kordel.png` gibt) (höchstens 1200 px an der längsten Seite) im selben
  Ordner. Die Originale bleiben unverändert.
- Der Webshop lädt immer die kleine Fassung (`kleinBild()`/`setzeBild()`);
  fehlt sie, lädt er das Original (`bildFehler()`). Ein neues Bild
  funktioniert also sofort, ist aber erst nach dem Verkleinern schnell.
- Ergebnis 22.12.2026: Webshop lädt 1,3 MB statt 11,8 MB.
- `convert_articles.py` überspringt `*-klein.*` beim Sammeln der Buchbilder,
  sonst erschienen sie doppelt in der Galerie.
- Befehl für neue Bilder: siehe „Nützliche Befehle“.

### Blog
- Kopf: Linus’ Schreibtisch (`blog-kopf`, Handy `blog-kopf-mobil`), der
  Schriftzug „Blog“ steht auf dem Schild.
- Vorschauen als Stapel, neuester oben. Den Link „Vollständigen Artikel
  lesen“ bzw. „Mehr zum Buch“ entfernt das Skript beim Laden; das Blatt
  selbst öffnet den vollen Artikel, ein Lesesymbol unten rechts zeigt das an.
- Alle Fotos liegen über allen Blättern; die Blätter sind nach Alter
  gestapelt (`--stapel`). Deshalb ist nicht die ganze Karte gedreht, sondern
  Foto und Blatt einzeln. Ein Foto kann so auch auf der Weiterlesen-Plakette
  der Karte darüber liegen.

### Saisonales Verlagssymbol (Weihnachten)
Vom 1. Dezember bis einschließlich 15. Januar (seit 30.12.2026, vorher bis 1. Februar) ersetzt `assets/saison.js`
überall das Symbol `/img/webicon.png` durch `/img/webicon-weihnachten.png`
(Browser-Tab, Kopf- und Fußzeile, Kalender, Ersatzbilder; auch später per
Skript eingesetzte Bilder). Das Skript steht in jeder Seite direkt nach den
Favicon-Zeilen. Neue Seiten brauchen diese Zeile, sonst zeigen sie im
Winter das normale Symbol. Das `logo` in den strukturierten Daten der
Startseite bleibt bewusst das normale Symbol. Quelle des Weihnachtssymbols:
`img/webicon_weihnachten.png` (zugeschnitten auf 192 × 192).

### Speicher im Browser: Webshop und Gestalten (Stand 30.12.2026)
Die Website setzt keine Cookies. Lokaler Speicher gibt es nur für „Ihre
Auswahl“ im Webshop (`localStorage`) und für den Entwurf im Tab „Gestalten“
(IndexedDB „gestalten“: Projekt und Fotos), beides technisch notwendig für
die vom Besucher genutzte Funktion; deshalb kein Cookie-Banner.
Cookie-Richtlinie und Datenschutzerklärung nennen das als „technisch
notwendige Cookies (Webshop, Gestalten)“ (Wortlaut am 30.12.2026 freigegeben).
Die Blog-Lampe speichert ihre Stellung bewusst nicht mehr (früherer Eintrag
`blogLampe3` wird beim Laden gelöscht). Jede neue Speicherung im Browser
vorher rechtlich prüfen (§ 25 TDDDG), sonst kann ein Banner nötig werden.

Kontaktformular und Webshop-Anfrage haben seit 23.12.2026 kein
Zustimmungshäkchen mehr: Beide öffnen nur einen E-Mail-Entwurf im
Mailprogramm der Besucher, die Website speichert oder sendet nichts; die
Beantwortung einer Anfrage braucht keine Einwilligung. Stattdessen der
Hinweis „Ihre Angaben verwende ich nur zur Beantwortung Ihrer Anfrage“ mit
Link auf Datenschutz und Impressum (der Cookie-Link entfällt dort). Die
Datenschutzerklärung stützt das Kontaktformular nicht auf eine Einwilligung.
Anker `#contact` sitzt auf dem ganzen Abschnitt „Kontaktieren Sie mich!“.

### Tab „Gestalten“ (`/webpages/gestalten/`, seit 30.12.2026)
Freier Buch-Editor für Fotobuch, Kalender und Umschlag, bewusst ohne
vorgegebene Seitenaufteilung.
- Ein Buch in Halb-3D (CSS 3D), mit Maus oder Finger drehbar. Zugeklappt:
  Vorder- und Rückseite; aufgeschlagen: Doppelseiten; nach der letzten Seite
  klappt „Weiter“ das Buch zu. Auf jeder Fläche beliebig viele Fotos (auch
  hineinziehen), Texte, Striche und Kalenderblätter (`P.flaechen`, Lage in
  Anteilen der Fläche). Sie haften auf der Fläche und drehen mit. Zum
  Bearbeiten richtet sich das Buch gerade aus.
- Einstellungen nur im Preisfeld unten rechts, Gruppen Umschlag und Inhalt
  standardmäßig eingeklappt. Häkchen je Posten und je Gruppe: abgehakt =
  Standard (`STANDARD`), Umschlag abgehakt = Softcover, Inhalt abgehakt = nur
  Umschlag. Preise aus den Tabellen am Skriptanfang, **noch Platzhalter**,
  ohne Arbeitszeit. Fotobücher fallen nicht unter die Buchpreisbindung.
- Werkzeugleiste senkrecht links (Anordnung wie Photoshop, nur Symbole):
  Verschieben ganz oben und größer mit Goldrand (wichtigstes Werkzeug, von
  Anfang an aktiv), darunter Rückgängig und Wiederholen, dann Schere, Stift,
  Farbe, Löschen, Text, Kalender. Kein eigener Drehen-Knopf (31.12.2026). Kein Foto-Knopf: Fotos kommen
  über das Ablagefeld leerer Flächen (hineinziehen oder anklicken, beim
  Darüberfahren hervorgehoben). Farbknopf direkt unter dem Stift: mit Stift
  die Stiftfarbe (eigene Farbe, auch für neue Texte), sonst färbt er die ganze
  aktuelle Seite, bei ausgewähltem Text den Text. Ziehen
  neben dem Buch oder auf einer freien Stelle der Seite dreht das Buch;
  Anfassen eines Elements verschiebt es (ein schräg stehendes Buch wird dabei
  erst gerade gedreht). Fotos lassen sich
  überall auf der Seite fallen lassen und landen auf der Buchfläche.
- Zahnrad „Einstellungen“ (31.12.2026), unterstes Symbol der Werkzeugleiste,
  so groß wie der Verschieben-Pfeil: gilt für das ganze Buch. Format (zwölf
  gängige Formate mit Pixelmaß), Auflösung (150/200/300/600 dpi oder eigener
  Wert 72 bis 1200, `P.dpi`, Standard 300; gilt für alle Druckbilder),
  Seitenfarbe aller Seiten, Coverfarbe (`P.coverFarbe`, ersetzt die
  Materialansicht und ist der Hintergrund im Umschlag-Druckbild), Material
  Umschlag, Papier Innenteil, Bindung (mit „Besondere Bindung“ und Textfeld).
  Im Preisfeld stehen Format, Material, Papier und Bindung nur noch zur
  Anzeige. Einen eigenen Bindungsknopf oben gibt es nicht mehr.
- Regel „ganzes Buch, einzelne Seite darf abweichen“ (31.12.2026): Das Zahnrad
  stellt für das ganze Buch ein, die Knöpfe oben gelten nur für die sichtbare
  Seite bzw. Coverseite. Gilt für Seitenfarbe (`P.grundFarbe`, Abweichung in
  `P.seitenFarben`), Papier (`P.inhalt.papierSeiten`), Coverfarbe und
  Covermaterial (`P.coverFarbe`/`P.umschlag.material`, Abweichung je Seite in
  `P.coverSeiten.vorne/hinten`; Materialpreis = Mittel beider Seiten) und
  Schrift (`P.schrift`, Abweichung je Text in `o.schrift`). Das Zahnrad zeigt
  unter jeder Einstellung „Abweichend: Seite 3 ×“; × setzt diese Seite zurück,
  „Alle wie oben“ alle.
- Foto anklicken: oben „Filter“ (Original, Schwarzweiß, Sepia, Warm,
  Verblasst, Regler für Helligkeit, Kontrast, Sättigung; `o.filter`) und
  „Rahmen“ (Ohne, Gefedert, Abgerundet, Rund, Bilderrahmen Gold/Holz,
  Passepartout, Polaroid, Schatten; `o.rahmen`, unabhängig von der Schere).
  Im Editor per CSS, im Druckbild dieselben Schritte als Farbmatrix
  (`filterMatrix`) und Canvas. Text anklicken: „Schrift“ mit acht Schriften;
  sieben liegen selbst gehostet in `assets/gestalten/schriften/` (Google Fonts,
  SIL Open Font License bzw. Apache 2.0 bei Special Elite), keine Verbindung
  zu Google.
- Blättern: Auf der Vorderseite führt „‹ Rückseite“ direkt zur Rückseite.
- Freistellen (31.12.2026): Knopf oben beim gewählten Foto, entfernt den
  Hintergrund automatisch, ganz im Browser. Modell U-2-Net klein (`u2netp.onnx`,
  4,6 MB, Apache 2.0, Bezug über die Releases von rembg) mit ONNX Runtime Web
  1.31.1 (MIT, `ort.wasm.min.js` plus `ort-wasm-simd-threaded.wasm/.mjs`),
  alles selbst gehostet in `assets/gestalten/freistellen/`, erst beim ersten
  Klick geladen (zusammen etwa 20 MB), ein Thread (kein COOP/COEP nötig).
  Ergebnis: neues PNG mit Transparenz im Browserspeicher, `o.id` zeigt darauf;
  „Rückgängig“ holt das Original zurück, das alte Foto wird beim nächsten
  Laden aufgeräumt. Gut bei klarem Hauptmotiv, feine Haare oder unruhige
  Szenen werden nicht perfekt. Keine fremden Dienste, das Foto verlässt das
  Gerät nicht.
- Material-Knopf oben: zugeklappt Material der sichtbaren Coverseite,
  aufgeschlagen das Papier der gewählten Seite. Weicht es vom Buch ab, steht es in
  `P.inhalt.papierSeiten`; das Zahnrad zeigt „Abweichend: Seite …“ mit „Alle
  wie oben“, das Preisfeld „x Seiten abweichend“. Papieraufpreis wird je
  Seite gerechnet (`papierVon`).
- Schwarzweiß-Seiten: Eine Seite gilt als schwarzweiß, wenn alles darauf ohne
  Farbe ist: weißer oder grauer Grund, Fotos mit Filter Schwarzweiß (oder
  Sättigung 0; Sepia zählt als Farbe), graue Striche und Texte;
  Kalenderblätter (dunkle Schrift auf Weiß) zählen nicht als Farbe. Leere
  Seiten sind damit schwarzweiß. Preis je Seite `SEITE_SW` (Platzhalter
  0,30 €) statt `SEITE_GRUND`; das Preisfeld zeigt „Seiten (x schwarzweiß)“.
- Blättern wie bei einem Buch: nach der letzten Seite liegt die Rückseite oben
  („Zurück“ führt zur letzten Doppelseite, „Vorderseite ›“ dreht das Buch
  um). Bei jedem Wechsel wird die Ansicht zurückgesetzt, damit man nie ein
  offenes Buch von hinten sieht. „−“ fragt nach, wenn die letzten zwei Seiten
  Elemente enthalten.
- Neue Projekte starten mit 2 Seiten, „+“/„−“ an der Seitenanzeige fügt
  hinten 2 Seiten an oder entfernt sie. Rückgängig/Wiederholen (Strg+Z/Y,
  bis 100 Schritte) über jeden gespeicherten Stand; gelöschte Fotos bleiben
  dafür bis zum Neuladen im Browser und werden erst beim Laden entfernt.
- Lieferzeit „ca. 2 Wochen“ steht im Preisfeld und im Infofenster.
- Schere, Standard Freihand: mit gedrückter Maustaste über die Fläche fahren,
  beim Loslassen wird geschnitten (kein vorgegebenes Oval). Beginnt und endet
  die Linie am Rand (8 %), wird sie entlang des Randes geschlossen und das
  größere Stück bleibt (`freihandForm`); sonst gilt die Linie als Umriss.
  Form und Buchstaben: Vorschau mit gedrückter Maustaste verschieben, Regler
  „Größe“ (10–150 %), dann „Schneiden“ (`z.x`, `z.y`, `z.s`). Muster
  füllt die ganze Fläche. Stift: Regler „Stärke“ über dem Buch, wirkt auch
  auf einen ausgewählten Strich.
  Form, Buchstaben und Muster weiter mit „Schneiden“. Der Schnitt darf
  außerhalb des Buchs beginnen (Punkte außerhalb liegen auf dem Rand);
  Zielfläche: Umschlag (Vorder- oder Rückseite, je nach Ansicht), bei Seiten
  die Seite unter dem Zeiger bzw. die nächstgelegene. „Gerade Linie“ (oder
  Umschalttaste) zieht gerade; sie muss von Rand zu Rand gehen.
- Aufgeschlagen tragen die Deckel unter den Seiten den Umschlagschnitt
  (links gespiegelt, rechts wie vorne), der Seitenstapel den Schnitt „Alle
  Seiten“; so sieht man geschnittene und ungeschnittene Teile in 3D.
- Schere (Zuschnitt): schneidet, was vorliegt. Zugeklappt den Umschlag (vorne
  und hinten gespiegelt), aufgeklappt „Diese Seite“ oder „Alle Seiten“ (linke
  Seiten gespiegelt, damit der Falz gerade bleibt), bei ausgewähltem Foto das
  Foto. Arten: Freihand, Form (`FORMEN`), Buchstaben, Muster (`MUSTER`); je
  „Form behalten“ oder „Ausschneiden (Loch)“. Zurücksetzen je Ziel, auch alle
  Seiten. Daten in `P.schnitte` (`umschlag`, `alle`, `seiten[p]`; `null` =
  diese Seite ungeschnitten) bzw. `o.schnitt` am Foto. Anzeige als CSS-Maske
  aus einem SVG, Druckbild mit derselben SVG-Maske; zugeschnittene Seiten
  werden als PNG mit durchsichtigem Rand ausgegeben. Preise `ZUSCHNITT`
  (Platzhalter), im Preisfeld mit Häkchen.
- Obere Leiste über dem Buch: Material, Bindung (Auswahlfenster darunter)
  und aufgeschlagen „Seitenfarbe“ für die aktuelle Seite. Aktuelle Seite =
  die Seite, über der der Zeiger zuletzt war (goldener Rahmen). Der Farbknopf
  in der Werkzeugleiste färbt ebenfalls die aktuelle Seite, außer ein Text
  oder Strich ist ausgewählt; Strichstärke fest (keine Auswahl mehr). (Standard weiß,
  „Weiß“ setzt zurück, „auf alle Seiten“). Jede nicht weiße Seite kostet
  `FARBSEITE` = 0,50 € (Position „Farbige Seiten“ mit Häkchen; abgehakt =
  alle Seiten weiß). Farbe auch im Druckbild. Die 3D-Ansicht ist Standard;
  gedreht wird durch Ziehen auf freier Fläche.
- Kalenderblatt: Kalendersymbol legt ein Blatt mitten auf die gewählte Seite,
  erneuter Klick entfernt es. Verschiebbar, mit den Knöpfen wie bei Fotos
  (entfernen, Größe, drehen, Ebene); Pfeile ‹ › auf dem Blatt schalten den
  Monat (alle Monate und Jahre); keine zusätzliche Leiste über dem Buch (31.12.2026). Das Jahr
  steht oben rechts im Blatt, auch im Druckbild.
- Leere Flächen zeigen ein Ablagefeld „Fotos hierher ziehen, oder klicken“
  (nur Anzeige, nicht im Druck); beim Hineinziehen leuchtet die Fläche unter
  dem Zeiger auf. Klick ohne Ziehen auf eine leere Fläche öffnet die
  Fotoauswahl (Verschieben-Werkzeug).
- Preisfeld: Klick auf den Preis oder „Abschließen und senden“ öffnet „Ihre
  Positionen“, Umschlag und Inhalt sind ausgeklappt und einzeln zuklappbar.
- Handy (≤ 520 px): Werkzeugleiste waagrecht über dem Buch, Buch größer,
  Preisfeld kompakt; Auswahlfenster unter der Leiste.
- Knöpfe am Foto (beim Darüberfahren, auf Touch-Geräten am ausgewählten
  Foto): × entfernen, Griff unten rechts für die Größe (Seitenverhältnis
  bleibt), Pfeil über der Mitte zum Drehen (`o.rot`, rastet bei 0/90/180/270°
  ein), unten links eine Ebene nach vorne oder hinten. Die Knöpfe bleiben
  innerhalb der Fläche. Drehung auch im Druckbild; Rückgängig wie überall.
- Erklärung nur im Infofenster (i hinter „Gestalten“).
- Entwurf im Browser (IndexedDB „gestalten“), höchstens 1 GB Fotos (gleiche Grenze wie beim Hochladen).
- Senden: Beim Senden werden alle Flächen in 300 dpi gerendert (gleiche
  Auflösung je Seite, `druck/`), dazu `projekt.json` und die Originalfotos
  (`bilder/`) in einer ZIP. Zwei Wege:
  1. „Sicher hochladen“ (Regelfall, bis 1 GB): `functions/api/gestalten-upload.js`
     lädt die ZIP in 50-MB-Teilen in den privaten R2-Speicher
     `gestalten-projekte` (Binding `GESTALTEN`, Speicherort EU). Danach
     öffnet sich eine E-Mail mit Projektnummer. Abholen im Cloudflare-
     Dashboard unter R2 → gestalten-projekte → `projekte/<Datum>/`.
     Lebenszyklus-Regel löscht nach 90 Tagen.
     Kostengrenze in der Funktion: kein Upload mehr, wenn der Speicher 9 GB
     überschreiten würde (10 GB/Monat kostenlos); dann Hinweis auf Weg 2.
  2. Ausnahme: herunterladen und per Link aus der eigenen Cloud schicken.
  „Projekt öffnen“ lädt eine solche ZIP wieder (auch für den Verlag).
- Bleibt eine Anfrage wie der Webshop (keine Bestellung, keine Zahlung).
- Vor dem Live-Gang: Absatz zum Upload in der Datenschutzerklärung
  ist seit 30.12.2026 drin (Karte „Gestalten“, Wortlaut freigegeben); legal-check vor master.

### Tabs abschalten (Schalter im Cloudflare-Dashboard, seit 30.12.2026)
Blog, Archiv, Webshop, Gestalten und Autoren lassen sich ohne Git und ohne
Login abschalten, zum Beispiel wenn ein Tab Probleme macht. Die Startseite
ist nicht abschaltbar.
- Workers KV, Namespace `schalter`, Schlüssel `aus`, Wert eine Liste mit
  Komma, z. B. `gestalten` oder `gestalten,webshop`; leer = alles an.
  Binding `SCHALTER` im Projekt publ-website (Production und Preview).
- `functions/api/schalter.js` liest den Wert (60 s zwischengespeichert),
  `assets/schalter.js` blendet die Tabs in der Kopfzeile aus und ersetzt auf
  einer abgeschalteten Seite den Inhalt durch „Vorübergehend nicht
  verfügbar“. Geladen von `site.js` und vom Webshop (eigene Kopfzeile).
- Ohne Binding, bei leerem Wert oder Fehlern bleibt alles eingeschaltet.
- Kein Zugriffsschutz: der Code der Seite bleibt abrufbar, er wird nur
  nicht angezeigt. Beim Laden kann der Tab kurz aufblitzen.

### Rechtliches zum Tab „Gestalten“ (legal-check 30.12.2026)
Stand 30.12.2026 erledigt: Widerrufsausschluss (Absatz „Ausschluss des
Widerrufsrechts“), Versandhinweis im Preisfeld wie im Webshop, Satz zu
DPF/Standardvertragsklauseln im Datenschutz, Knopf „Zur Anfrage“,
Browserspeicher erst beim ersten Speichern. **Offen: echte Preise.**
Ursprüngliche Liste (Details LEGAL_SCAN_LOG.md):
- **Echte Preise statt Platzhalter.** Öffentlich gezeigte Fantasiepreise
  sind irreführend (UWG), auch mit „Richtpreis“. Bis dahin den Tab auf der
  Live-Seite über den Schalter abschalten (`aus` = `gestalten`). Positiv:
  Der Tab zeigt den Gesamtpreis inkl. MwSt. schon während des
  Konfigurierens, das verlangt die PAngV-Rechtsprechung (LG München).
- **Versandkosten:** Hinweis „zzgl. Versand“ bzw. Versandkosten nennen,
  wie im Webshop.
- **Widerrufsbelehrung:** Ausschluss für Waren, die nach Kundenspezifikation
  angefertigt oder eindeutig persönlich zugeschnitten sind (§ 312g Abs. 2
  Nr. 1 BGB), fehlt bisher ganz (betrifft auch eigenes Cover und
  personalisierte Werkstatterzeugnisse). Gilt nur bei echter
  Personalisierung (eigene Fotos, Texte); reine Auswahl aus Optionen eines
  Konfigurators reicht nach BGH-Linie meist nicht. Wortlaut nur mit
  Freigabe.
- **Datenschutz:** Cloudflare, Inc. ist ein US-Unternehmen; trotz Speicherort
  EU einen Satz zur Übermittlung (DPF-Zertifizierung, ersatzweise
  Standardvertragsklauseln im Cloudflare-DPA) ergänzen. Das DPF ist 2026
  umstritten.
- Niedrig: „Abschließen und senden“ klingt nach Vertragsschluss, besser
  „Zur Anfrage“; IndexedDB erst beim ersten Speichern öffnen.
- Kein Handlungsbedarf: BFSG (Ausnahme für Kleinstunternehmen bei
  Dienstleistungen, solange unter 10 Beschäftigte und 2 Mio. € Umsatz),
  Buchpreisbindung (Fotobücher sind keine Bücher im Sinne des BuchPrG),
  Buttonlösung (weiterhin nur Anfrage, keine Zahlung), Archiv-Textsuche und
  Tab-Schalter (keine Datenverarbeitung).

### Archiv-Suche, Stufe 1: Textsuche (seit 30.12.2026)
`/webpages/archiv/` hat eine Textsuche für alle, ohne Anmeldung. Sie läuft
ganz im Browser und liest nur Dateien, die ohnehin öffentlich sind:
- `assets/work/blog/blog-index.json` (nur Veröffentlichtes) mit den Volltexten
  (`sourceUrl`), bei Büchern zusätzlich `meta.json` (Autor, Klappentext,
  Preise), `assets/shop/products.json` (ohne künftige und abgelaufene
  Artikel), `assets/author-index.json` und `assets/author/<slug>.json`.
- Preise nach denselben Regeln wie im Webshop: Buchfassungen über `fassung()`
  (`ende`, `bis`/`danach`), nur vorrätige Fassungen, sonst Neupreis mit
  „derzeit nicht vorrätig“; Webshop-Artikel nach `until`/`price-after`.
  Ändert sich die Preisregel im Webshop, hier mit ändern.
- Suche: Kleinschreibung, Umlaute ausgeschrieben, alle Suchwörter müssen
  vorkommen, ab 5 Buchstaben ein Tippfehler erlaubt; Titel zählt mehr als
  Schlagworte, diese mehr als Text. Höchstens 30 Treffer, Suchtext wird nur
  als Text ausgegeben (kein HTML).
- Treffer verlinken: Bücher und Webshop-Artikel auf `/webpages/webshop/?p=…`,
  Beiträge und Termine auf `/webpages/blog/?beitrag=<slug>` (öffnet den
  Beitrag direkt), Autoren auf ihre Seite. `?q=` im Archiv startet eine Suche.
- Suchanfragen verlassen den Browser nicht; keine Änderung am Datenschutz.
- Stufe 2 (KI-Antworten über Workers AI, offen für alle, mit Grenzen und
  Kennzeichnung) ist geplant, siehe `TODO-archiv-ki-suche.md`.

### Gestalten: Stände speichern und wieder öffnen (seit 30.12.2026)
Oben rechts im Tab: „Stand speichern“ lädt eine kleine Projektdatei
herunter (`gestalten-stand-<Datum>-<Uhrzeit>.zip`, nur `projekt.json` und
`bilder/`, ohne Druckbilder; `projektZip(false)`). „Projekt öffnen“ lädt jeden
solchen Stand und auch die große Abschlussdatei wieder und ersetzt den
Entwurf im Browser (mit Rückfrage). Damit lassen sich mehrere alte Stände
aufheben und später weiterbearbeiten; auf der Website wird nichts davon
gespeichert.

### Sonderausgaben für Kreative, Medienmacher, Autoren & Vereine (seit 30.12.2026)
Eigener Punkt bei den Leistungen der Startseite (Sammler- und Fan-Editionen,
Holz-, Stoff- und Pressblumen-Einbände, Chroniken und Jubiläumsbände,
Übersetzung mit ISBN/VLB, ab einem Exemplar); bewusst kein eigener Chip unter
„Herstellung“ (steckt in „Einzelanfertigungen & Rebindings“). Idee: Reichweite anderer nutzen, die
Werkstatt liefern. Erscheint auch in llms.txt.

### Erfahrungsberichte auf der Startseite (seit 30.12.2026)
Panel „Erfahrungen unserer Autoren“ direkt unter „Willkommen in der
Werkstatt“. Daten in `assets/erfahrungsberichte.json`: je Bericht `autor`
(Kürzel aus assets/author/, liefert Name, Bild und Link), `datum`, `sterne`
(1 bis 5), `text`, `freigegeben`. Gezeigt werden nur freigegebene Berichte,
neuester zuerst; bei mehreren Pfeile und Punkte zum Weiterklicken. Ohne
freigegebenen Bericht bleibt das ganze Panel verborgen. Nur echte Texte der
Autoren eintragen, keine Platzhalter freigeben (sonst irreführende
Bewertung). Optional `kurz`: angezeigter Ausschnitt mit „…“ davor und danach,
„Ganzes Zitat lesen“ zeigt den vollen `text`. Erster Eintrag: Angela Jung
(ihr vollständiger Text, 30.12.2026).

### Neustart-Knöpfe oben rechts (seit 30.12.2026)
- Webshop: „Auswahl leeren“ rechts neben der Sortiment-Überschrift
  (`#cart-clear-oben`), ruft dieselbe Funktion wie „Alles leeren“ (mit
  Rückfrage), nur sichtbar, wenn etwas in der Auswahl liegt.
- Gestalten: „Neu beginnen“ rechts neben der Überschrift (`#gs-neu-oben`),
  gleicher Neustart wie im Preisfeld (Entwurf leeren, mit Rückfrage). Seit
  31.12.2026 mit „Rückgängig“ zurückholbar, solange die Seite offen ist; die
  Fotos bleiben dafür bis zum nächsten Öffnen der Seite im Browser und werden
  dann von `bilderAufraeumen` gelöscht. Der Verlauf vergleicht Stände ohne
  leere Flächenlisten (`ohneLeere`), sonst zählte schon das Zeichnen als
  Änderung. Beide Knöpfe (`#gs-neu-oben`, `#gs-neu`) nur
  sichtbar, wenn der Entwurf vom leeren Anfang abweicht (`zeichnenNeu`,
  Vergleich mit `neuesProjekt()`, leere Flächenlisten zählen nicht).
- Archiv: „Suche leeren“ (`#archiv-leeren`) leert Feld, Treffer und `?q=`;
  das Archiv speichert nichts. Nur sichtbar, wenn etwas im Suchfeld steht.
- Regel seit 31.12.2026: Neustart-Knöpfe erscheinen erst, wenn es etwas zu
  leeren gibt.

### Dateien für KI-Suchdienste
Seit 30.12.2026 (mit Bettina abgestimmt, weil KI-Dienste den Verlag als
„rechts“ einordneten): llms.txt beginnt nach der Einleitung mit
„Verlagsprogramm“ (nur Tatsachen: nicht auf ein Thema festgelegt, Themen von
Hand gepflegt in `programmThemen`, „politische Philosophie“ erst mit einem
erschienenen Buch mit Tag `politics`). Die Artikel stehen am Ende als
„Persönliche Beiträge der Verlegerin“ mit dem Hinweis, dass sie ihre
persönliche Sicht wiedergeben und nicht das Verlagsprogramm sind. Auf der
Startseite ist die Julius-Faucher-Medaille aus den Fakten zur Verlegerin
entfernt; das Gendern-Zitat bleibt.
Bewertungen stehen seit 30.12.2026 als Feld `bewertungen` in der meta.json
des Buches (`quelle`, `titel`, `original`, `sterne`, `anzahl`, `stand`); der
Webshop zeigt sie unter dem Klappentext, llms.txt liest dieselben Daten. Bei
neuen Zahlen nur dort ändern. Die Startseite nennt beim Kalender die Messen
2026 als festen Text (für Suchmaschinen), bei neuen Messen dort ergänzen.
Von den Artikeln zu eigentümlich frei ist nur der Boomer-Essay
(`events/julius-faucher-medaille`) geblieben; die Konferenz-Eindrücke und der
Medaillen-Nachtrag wurden am 30.12.2026 auf Wunsch gelöscht.
Reihenfolge im Abschnitt „Verlagsprogramm“ (seit 30.12.2026, damit KIs den
Verlag nicht als „Boutique“ einordnen): zuerst Verlagsarbeit (ISBN, VLB,
Buchhandel, Amazon, Übersetzung, Lektorat, Satz), dann Programm und Autoren,
zuletzt die eigene Werkstatt und Webshop-Artikel. Ergänzt (30.12.2026): Abschnitt „Reichweite“ (Videos seit Oktober 2026, beste über
1.000 Aufrufe, Links zu YouTube, TikTok, LinkedIn) und Qualifikation der
Verlegerin; dieselben Fakten sichtbar in der Frage „Wer steckt hinter
publish-Lohr?“ auf der Startseite. Buchprojekte seit 2024 (Mitarbeit an „Ein Lichtstrahl
seiner Liebe“, englische Übersetzung 2025), internationale Autoren (USA, China), Rezniks Werdegang
und Amazon-Bewertungen (Face Reading Secrets 4,7/43, Taming the Debater
Within 4,8/25, Ein Lichtstrahl seiner Liebe 4,6/12; Stand Dezember 2026,
bei Änderung im Erzeuger anpassen), bestellbare
Webshop-Artikel (aus products.json, ohne „bald verfügbar“), Partner
(Miteinandersein, Tischlerei Lohr, Freisassen e.V.) und ein Abschnitt
„Messen und Veranstaltungen“ aus dem Kalender (nur Tag `fair`, mit Region
über `REGION` im Erzeuger; neue Messeorte dort eintragen). Politische Termine
wie die EF-Konferenz erscheinen dort bewusst nicht.
`llms.txt` und `sitemap.xml` erzeugt `assets/tools/generate-ki-index.mjs`
(läuft am Ende von `generate-blog-feed.mjs` mit). Es liest Bücher, Autoren,
Beiträge, `BEREICHE`, alle `<div class="leistungs-chips">`-Blöcke und die
`<p class="lead">`-Absätze der Startseite. Beim Umbau der Startseite diese
Klassen erhalten.

## Offene Punkte

- **Aktuelle offene Punkte** (Mitgliedschaft, KI-Suche im Archiv und
  weitere Punkte der Webseite) stehen in `TODO-archiv-ki-suche.md`. Dort
  pflegen, nicht hier.

- **Ladezeiten:** Seit den verkleinerten Bildern (`-klein.webp`) liegen alle
  Seiten unter etwa 1,3 MB (gemessen 23.12.2026; Blog vorher 15 MB). Videos
  laden erst beim Öffnen des Popups.
- **Webshop-Kopfbild** (drei Bücher auf Marmor) fehlt noch.
- **Seiten ohne Avatar-Gestaltung**: Impressum, Morphologie-Werkzeug.

- **Bestandszahlen (`sprachen.<Sprache>.bestand.regulaer.anzahl`/
  `werkstatt.anzahl`/`gebraucht`) waren anfangs Platzhalter** — werden
  vom Nutzer laufend direkt in den `meta.json`-Dateien gepflegt. Ich habe
  selbst keine Möglichkeit, die tatsächlichen Print-Bestände zu kennen;
  falsche Zahlen dort zeigen sofort falsche Verfügbarkeit im Shop.
  `jung-lichtstrahl`s "Englisch"-Eintrag steht aktuell komplett auf 0
  (Platzhalter — es gibt eine englische Ausgabe, aber noch keine echten
  Stückzahlen dafür).
- **`GAME_PASSWORD_MORPHOLOGY` muss noch im Cloudflare-Dashboard gesetzt
  werden.** Ohne diese Umgebungsvariable (Settings → Environment
  variables im Cloudflare-Pages-Projekt) bleibt `/api/game-access` für
  jeden Versuch geschlossen, egal welches Passwort eingegeben wird — siehe
  "Echter Passwortschutz fürs Morphologie-Werkzeug" weiter oben.
- **Login/Mitgliedschaft gibt es derzeit nicht.** `webpages/login/`, der
  Menüpunkt „Anmelden“ und die Startseiten-Sektion „Mitglied werden“ sind
  entfernt (Dezember 2026). Die geplante echte Mitgliedschaft steht in
  `TODO-archiv-ki-suche.md`, Teil 1.
- **"Archiv"-Suche ist bewusst unangeschlossen.** `webpages/archiv/index.html`
  (umbenannt von "Entdecken", siehe "Neue Nav-Seite Archiv") hat nur
  Suchfeld + Button, keine funktionierende Suche dahinter (eine erste
  Stichwort-Dummy-Version wurde auf Nutzerwunsch wieder entfernt). Geplant:
  Anbindung an ein LLM, das mit den Website-Inhalten ausgestattet ist —
  Format der Inhalte (JSON/Embeddings/Klartext/…) noch offen, wird erst
  beim tatsächlichen Anschließen entschieden. Hook-Punkt (`search()`-
  Funktion in `webpages/archiv/index.html`, TODO-Kommentar mit erwarteter
  Rückgabeform) ist vorbereitet und muss nur ausgetauscht werden.
- **Anreicherung ist noch kein Automatismus.** `pending-enrichment.json`
  wird zwar automatisch von `generate-blog-feed.mjs` gesetzt, aber jemand
  (aktuell: ich, in einer Claude-Code-Session) muss die eigentliche
  Recherche+Entwurf-Erstellung noch manuell anstoßen (z. B. "prüf ob eine
  Anreicherung ausstehend ist"). Falls das später vollautomatisiert werden
  soll, siehe die verworfene Cloud-Routine im Abschnitt "Blog komplett neu"
  als Ausgangspunkt — Voraussetzung dafür wäre ein verbundener GitHub-Zugriff
  auf `Brettina/publ-website`.

## Nützliche Befehle (siehe auch `nicetoknow.txt`)

Reihenfolge beachten — `convert_articles.py` muss vor
`generate-blog-feed.mjs` laufen, sonst arbeitet der Blog-Feed mit einem
veralteten `work-index.json`:

```
python convert_articles.py                     # assets/work-index.json aus assets/work/<kategorie>/* neu bauen
node assets/tools/generate-blog-feed.mjs        # assets/work/blog/* + blog-index.json neu bauen (write-once pro Slug), danach llms.txt + sitemap.xml
node assets/tools/generate-ki-index.mjs         # nur llms.txt + sitemap.xml neu bauen
```

Verkleinerte Webshop-Bilder (`-<endung>-klein.webp`) für alle PNG/JPG in `assets/shop/`
und `assets/work/books/` anlegen bzw. erneuern (Originale bleiben):

```
python - <<'EOF'
import os
from PIL import Image, ImageOps
Image.MAX_IMAGE_PIXELS = None
for ordner in ["assets/shop", "assets/work/books"]:
    for pfad, _, dateien in os.walk(ordner):
        for name in dateien:
            if not name.lower().endswith((".png", ".jpg", ".jpeg")):
                continue
            quelle = os.path.join(pfad, name)
            stamm, endung = os.path.splitext(name)
            bild = ImageOps.exif_transpose(Image.open(quelle))
            bild = bild.convert("RGBA" if bild.mode in ("RGBA", "LA", "P") else "RGB")
            bild.thumbnail((1200, 1200))
            bild.save(os.path.join(pfad, f"{stamm}-{endung[1:].lower()}-klein.webp"), quality=80, method=6)
EOF
```

Shop-Produkte (`assets/shop/products.json`) sind kein Generator-Ziel mehr —
die Datei direkt bearbeiten (siehe "Shop-Daten vereinfacht").
