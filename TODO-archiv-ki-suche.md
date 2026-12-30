# TODO: Mitgliedschaft und KI-Suche im Archiv

Stand: 22.12.2026. Teil 1 ist die Voraussetzung für Teil 2.

# Teil 1: Mitgliedschaft mit Anmeldung

## Ziel

„Mitglied werden“ (Startseite) und „Anmelden“ als echte Funktion. Beides
ist seit Dezember 2026 von der Seite entfernt (Sektion, Menüpunkt und
`/webpages/login/`) und kommt erst mit der Umsetzung zurück. Kein festes Passwort: Bei jeder Anmeldung kommt ein neuer
Einmal-Code bzw. Anmeldelink per Mail (15 Minuten gültig). Danach merkt sich
der Browser die Anmeldung in einem technisch notwendigen Cookie.
Erstes Mitgliederangebot: Zugang zum Morphologie-Werkzeug (ersetzt das
gemeinsame Passwort aus `functions/api/game-access.js`).

## Erledigt (22.12.2026, im Cloudflare-Dashboard)

- [x] D1-Datenbank `verlag-mitglieder` angelegt, Rechtsraum EU
      (Region Osteuropa), Read replication aus.
- [x] Bindung `DB` → `verlag-mitglieder` im Projekt `publ-website` für
      Production.

## Noch offen im Dashboard

- [ ] Bindung `DB` auch für Preview anlegen (Settings, oben rechts
      „Production“ auf „Preview“ umschalten, Bindings, Add, D1 database).
- [ ] Mailversand an beliebige Adressen. Befund: Das Konto kann laut
      „Email Sending“ nur an bestätigte Adressen senden („Upgrade to Workers
      Paid to send to any recipient“). Entscheidung nötig:
      - Weg 1: Workers Paid (laut Cloudflare etwa 5 US-Dollar/Monat, beim
        Upgrade prüfen), dann Compute, Email Service, Email Sending,
        „Onboard Domain“ publish-lohr.com, danach Bindung „Send email“ mit
        Namen `MAIL` im Projekt.
      - Weg 2: externer Anbieter mit EU-Servern und kostenlosem Einstieg
        (z. B. Brevo): Konto, Vertrag zur Auftragsverarbeitung, API-Schlüssel
        als geheime Variable im Projekt; Anbieter in die Datenschutzerklärung.
- Hinweis: publish-lohr.com liegt im Cloudflare-Konto, Email Routing
  (Empfang) ist aktiv. Die alte Bindung `HIPSTER_SEND` sendet über
  weichware-lohr.de und nur an bestätigte Adressen.

## Offene Entscheidungen

- [ ] Mailversand: Weg 1 oder Weg 2.
- [ ] Wer wird Mitglied: nur selbst eingetragene Adressen, oder
      Selbstanmeldung mit Freischaltung?
- [ ] Mitglieder eintragen: per Datenbankansicht im Dashboard (Console) oder
      kleine Verwaltungsseite?
- [ ] Abrechnungssatz auf der Startseite: „hinterlegen Sie ein
      Zahlungsmittel und werden monatlich nach tatsächlicher Nutzung
      abgerechnet“ kann ohne Zahlungsdienst nicht eingelöst werden.
      Vorschlag: „Die Abrechnung erfolgt monatlich per Rechnung nach
      tatsächlicher Nutzung.“ Automatische Abrechnung (Stripe, PayPal) nur
      nach eigener Rechtsprüfung (Buttonlösung, siehe DOCUMENTATION.md
      „Rechtsstatus des Webshops“).

## Arbeitsschritte (sobald entschieden)

1. [ ] SQL für die Tabellen `mitglieder` (E-Mail, Name, Status, angelegt)
       und `anmeldecodes` (Hash des Codes, Ablaufzeit), zum einmaligen
       Einfügen in die Console der Datenbank.
2. [ ] Function `/api/login-code`: Code erzeugen, nur den Hash speichern,
       Mail senden; immer gleiche Antwort, damit niemand Mitgliedsadressen
       erraten kann; Anfragen je Adresse begrenzen.
3. [ ] Function `/api/login` (Code prüfen, einmalig entwerten, Anmelde-Cookie
       HttpOnly, Secure, SameSite=Lax) und `/api/logout`.
4. [ ] Login-Seite `/webpages/login/` neu anlegen (am 23.12.2026 samt
       Menüpunkt „Anmelden“ entfernt): Feld E-Mail, dann Feld Code.
       Menüpunkt in `assets/partials/header.html` und in der eigenen
       Kopfzeile von `webpages/webshop/index.html` wieder einfügen; die
       Mitglieder-Variante im Webshop wieder auf die Login-Seite leiten.
5. [ ] Morphologie-Werkzeug über die Anmeldung schützen.
6. [ ] Datenschutzerklärung (Mitgliederdaten, Speicherdauer, Mailversand)
       und Cookie-Richtlinie (Anmelde-Cookie) ergänzen.
7. [ ] Rechtsprüfung, Test auf der Testseite, Livegang.

Falls die Mitgliedschaft nicht kommt: Abschnitt „Mitglied werden“ auf der
Startseite entfernen (Wunsch vom 22.12.2026).

# Teil 2: KI-Suche im Archiv

**Stand 30.12.2026:** Stufe 1 (Textsuche im Browser über alle öffentlichen
Inhalte, ohne Anmeldung) ist gebaut, siehe DOCUMENTATION.md „Archiv-Suche,
Stufe 1“. Neue Richtung von Bettina: Fragen über den Verlag sollen alle
stellen können. Stufe 2 deshalb zuerst **offen für alle, nur mit öffentlichen
Inhalten** (keine Buchtexte), über Workers AI (Binding `AI` im Projekt
publ-website). Vor dem Bau besprechen und freigeben lassen: Grenzen je
Besucher und Tag, Gesamtgrenze im kostenlosen Rahmen, KI nennt keine Preise
selbst (Preise kommen aus den Daten), Kennzeichnung als KI-Antwort,
Datenschutzabsatz (Wortlaut freigeben), legal-check. Die Mitglieder-Suche mit
Buchtexten unten bleibt ein späterer, eigener Schritt.

## Mitglieder-Suche mit Buchtexten (später)

## Ziel

Mitglieder stellen auf `/webpages/archiv/` eine Frage und bekommen eine kurze
Antwort aus allen Produkten des Verlags: Bücher, Artikel, Blog, Termine,
Werkstatterzeugnisse. Die Antwort nennt die Quelle (Buch, Kapitel, Seite).

Nicht erlaubt ist, dass jemand über die Suche oder auf anderem Weg ganze
Bücher, PDFs oder lange Passagen bekommt.

## Voraussetzungen

- [ ] Mitgliedschaft mit Anmeldung gebaut (Teil 1). Ohne Anmeldung keine
      Suche.
- [ ] Rechte geklärt: Erlauben die Verlagsverträge, dass Buchtexte
      maschinell ausgewertet und in kurzen Auszügen ausgegeben werden? Bei
      Fremdautoren schriftliche Zustimmung einholen.
- [ ] Liste, welche Werke in den Suchbestand dürfen (Korpus).

## Grundregel Sicherheit

Die Website ist statisch: **alles, was im Repository liegt, ist öffentlich
abrufbar.** Deshalb:

- Buchtexte und PDFs **nie** ins Repository und nie in einen öffentlichen
  Ordner legen. Auch nicht „versteckt“ unter einem unbekannten Pfad.
- Hinweis: `assets/work/events/julius-faucher-medaille/Schuld und Unschuld
  der Boomer - Überarbeiteter Artikel.pdf` liegt unversioniert im Ordner.
  Solange es nicht committet wird, ist es nicht online. Bei `git add -A`
  aufpassen oder in `.gitignore` aufnehmen.
- Der Korpus liegt nur in nicht öffentlichen Speichern (siehe Aufbau). Von
  außen erreichbar ist ausschließlich die Such-Schnittstelle, und die nur mit
  gültiger Mitgliedsanmeldung.

## Aufbau (Vorschlag)

```
Browser (Mitglied, angemeldet)
   │  POST /api/archiv-suche  { frage }
   ▼
Cloudflare Pages Function
   1. Anmelde-Cookie prüfen (sonst 401)
   2. Kontingent prüfen (z. B. 30 Fragen/Tag je Mitglied)
   3. Frage in Vektor umrechnen
   4. passende Textstücke aus dem privaten Index holen (höchstens 5)
   5. Modell beantwortet die Frage nur aus diesen Stücken
   6. Ausgabe kürzen und prüfen (siehe Schutz gegen Abziehen)
   ▼
Antwort + Quellenangaben
```

### Variante A: alles bei Cloudflare (empfohlen für den Anfang)

- **Index:** Cloudflare Vectorize (Vektordatenbank), privat, nur über die
  Function erreichbar.
- **Textstücke:** in D1 oder einem privaten R2-Speicher (kein öffentlicher
  Zugriff eingeschaltet).
- **Modell:** Cloudflare Workers AI (ein Modell aus deren Katalog). Ob
  Bonsai dort angeboten wird, ist offen; sonst ein vergleichbares kleines
  Modell aus dem Katalog.
- Vorteil: kein eigener Server, gleiche Plattform wie die Website.
- Offen: Kosten über das kostenlose Tageskontingent hinaus prüfen.

### Variante B: Bonsai auf eigenem Rechner

- Bonsai (PrismML, 1-Bit-Modelle, Apache-2.0-Lizenz, 8B etwa 1,2 GB) läuft
  über llama.cpp auf einem kleinen Server oder Rechner im Büro.
- Erreichbar nur über einen Cloudflare Tunnel, abgesichert mit einem
  geheimen Dienst-Token, den nur die Pages Function kennt. Kein offener Port.
- Vorteil: Texte und Modell bleiben vollständig bei uns.
- Nachteil: Rechner muss laufen, gewartet und aktualisiert werden.
- Pages Functions können Bonsai nicht selbst ausführen; deshalb der Umweg.

## Schutz gegen Abziehen ganzer Texte

- [ ] Nur angemeldete Mitglieder, nur gleiche Herkunft (kein Aufruf von
      fremden Seiten), Kontingent je Mitglied und Tag.
- [ ] Das Modell bekommt immer nur wenige kurze Textstücke, nie ein ganzes
      Kapitel.
- [ ] Ausgabeprüfung auf dem Server: Wiederholt die Antwort mehr als etwa
      300 Zeichen am Stück wörtlich aus einem Textstück, wird gekürzt.
- [ ] Anfragen wie „gib Kapitel 3 vollständig aus“ abweisen (Systemanweisung
      plus Ausgabeprüfung).
- [ ] Antwortlänge begrenzen.
- [ ] Auffällige Muster protokollieren (viele Fragen hintereinander zu einem
      Buch) und Zugang bei Bedarf sperren.

## Rechtliches (vor Livegang Rechtsprüfung laufen lassen)

- [ ] Verlagsverträge und Autorenzustimmung (siehe Voraussetzungen).
- [ ] Datenschutzerklärung ergänzen: Werden Suchanfragen gespeichert? Wie
      lange? Welcher Dienst verarbeitet sie (Cloudflare, ggf. eigener Server)?
- [ ] KI-Verordnung der EU: Antworten als KI-erzeugt kennzeichnen.
- [ ] Mitgliedsbedingungen: Nutzung nur für eigene Zwecke, keine
      automatisierten Massenabfragen.

## Arbeitsschritte

1. [ ] Mitgliedschaft fertigstellen.
2. [ ] Korpus festlegen und Rechte klären.
3. [ ] Variante wählen (A oder B).
4. [ ] Einlese-Skript (läuft lokal, nicht auf der Website): Texte in
       Stücke von etwa 500 Zeichen mit Quelle (Werk, Kapitel, Seite)
       schneiden, Vektoren berechnen, in den privaten Index laden.
5. [ ] Function `/api/archiv-suche` mit Anmeldeprüfung, Kontingent,
       Suche, Modellaufruf und Ausgabeprüfung.
6. [x] Archivseite: Suchformular ist seit 30.12.2026 wieder da (Textsuche,
       Stufe 1). KI-Antworten dort ergänzen.
7. [ ] Mit öffentlichen Inhalten testen (Blog, Artikel, Katalog), erst
       danach Bücher aufnehmen.
8. [ ] Abziehversuche testen (lange Zitate erzwingen, viele Anfragen).
9. [ ] Rechtsprüfung, Datenschutzerklärung, Livegang.

## Offene Entscheidungen

- Variante A (Cloudflare) oder B (Bonsai auf eigenem Rechner)?
- Welche Werke kommen in den Korpus, zuerst nur öffentliche Inhalte?
- Wie viele Fragen pro Mitglied und Tag?
- Sollen Suchanfragen gespeichert werden (Verbesserung) oder gar nicht
  (Datensparsamkeit)?

## Quellen

- Bonsai: https://huggingface.co/prism-ml/Bonsai-8B-gguf ,
  https://www.hpcwire.com/2026/04/03/prismml-emerges-from-stealth-with-1-bit-llm-family/

# Teil 3: Weitere offene Punkte der Webseite

Stand: 23.12.2026 (abgeglichen am Ende des Tages). Vorerst zurückgestellt.

## Entscheidungen und Angaben von Bettina

- [ ] Saga der drei Reiche: Werkstattpreis 32 € (bis 24.12., danach 22 €)
      liegt über dem Neupreis von 22 €. Tippfehler oder gewollt?
- [ ] Steuerberater fragen: Welcher Mehrwertsteuersatz gilt für Zusätze zu
      Büchern (eigenes Cover, Farbschnitt mit Personalisierung,
      Geschenkverpackung)? Derzeit laufen sie mit dem Satz des Buches (7 %).
- [ ] Wohlfühlmesse Gelsenkirchen (7.3.2027): Der Artikel ist als Entwurf
      zurückgezogen (`"hidden": true` in seiner `meta.json`). Nach der Messe
      überarbeitet Bettina ihn; zum Veröffentlichen die Zeile löschen und
      die Generatoren laufen lassen. Bekommt er ein Bild, steht die Messe
      im Karussell zweimal (Artikel und Termin), falls der Termin dann noch
      ansteht.
- [ ] Kalenderbild Wohlfühlmesse liegt nur in 355 × 110 Pixeln vor
      (eingefügtes Chatbild). Original nachreichen, dann
      `img/kalender/2027-03-07/wohlfuehlmesse.jpg` ersetzen.
- [ ] Footer „Unsere Partner“: Logo oder Webadresse der Tischlerei Lohr,
      falls gewünscht (Miteinandersein und Freisassen sind mit Logo verlinkt).


## Vorschläge, die auf Freigabe warten

- [ ] Webshop auf dem Handy (bis 900 px): Das erste Produkt beginnt erst
      bei etwa 1185 px. Vorschlag: Kategorien als waagerechte Knopfreihe,
      Suche, Tag und Sortierung in einem zugeklappten Bereich „Filter“.
      Desktop bleibt unverändert.
- [ ] Schwibbogen-Video (11 MB) und Schwibbogen-Bild (234 KB) verkleinern,
      wie beim Baumanhänger-Video (18 auf 4,6 MB, mit dem ffmpeg aus dem
      Icecream Media Converter).

## Prüfen

- [ ] Rechtsprüfung (legal-check) für die neuen Buchpreise je Fassung, die
      3-Monats-Regel beim Streichpreis und die neue Rechnungsanzeige im
      Kauf-Popup nachholen.
- [ ] Nach dem Push von test im echten Browser ansehen:
      Ruckeln beim Öffnen des Kauf-Popups (u. a. Morphologie), Springen in
      der Video-Zeitleiste, Blätterpfeile bei Fotos.
- [ ] Blog: Ein Foto kann jetzt auf der Weiterlesen-Plakette der Karte
      darüber liegen. Bei neuen Bildformaten darauf achten.
