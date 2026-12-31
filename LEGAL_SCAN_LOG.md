# Rechtlicher Scan-Log

Dünner, datierter Index: wann wurde zuletzt geprüft, im welchem Modus
(voll/delta), was geprüft und was gefunden. Die eigentlichen Details zu
jedem Fund stehen in `DOCUMENTATION.md` (Abschnitte "Buchpreisbindung",
"Rechtsstatus des Webshops" usw.) — hier nur die Kurzfassung, damit die
`.claude/skills/legal-check`-Skill weiß, wann der letzte Scan war und wo
sie die letzte Delta-Grenze ziehen muss.

Neuester Eintrag zuerst.

<!-- Neue Einträge hier oben einfügen, Format:

## YYYY-MM-DD — Modus (voll/delta) — Anlass
- Geprüfte Bereiche: ...
- Ergebnis: ...
- Quellen: ...

-->

## 2026-12-31 — delta — Vergleichstabelle „Was unterscheidet Sie von anderen Verlagen?“ (Startseite)

- Geprüfte Bereiche: vergleichende Werbung und Herabsetzung (§ 6 UWG).
- Ergebnis: Vergleich nur mit Verlagsarten (großer Publikumsverlag,
  Zuschussverlag), keine Namen, keine Bewertungen einzelner Verlage zitiert.
  Zahlen belegt: unter 1 % (Tausende unverlangte Manuskripte, ein oder zwei
  Bücher im Jahr, netzpolitik.org 2018 nach Initiative Fairer Buchmarkt),
  Honorar 5 bis 12 %. Aussagen zu Mitsprache und Ansprechpartnern bei
  Zuschussverlagen nach Angabe von Bettina. Neue Zeilen nur mit Beleg oder
  eigener Erfahrung, nie abwertend.
- Quellen: https://www.gesetze-im-internet.de/uwg_2004/__6.html ,
  https://www.frankfurt-main.ihk.de/recht/uebersicht-alle-rechtsthemen/wettbewerbsrecht/unlauterer-wettbewerb/vergleichende-werbung/verunglimpfung-5196258 ,
  https://netzpolitik.org/2018/bestseller-algorithmus-ist-das-kunst-oder-kann-das-weg/ ,
  https://bildungsportal.sachsen.de/opal/oer/5AYipox2po1w

## 2026-12-31 — delta — Anfrage: Cookie-Richtlinie, Speicher im Browser, Einwilligungsbanner

- Geprüfte Bereiche: § 25 TDDDG (alle Zugriffe auf das Endgerät, nicht nur
  Cookies), Datenschutzerklärung und Cookie-Richtlinie gegen den Code,
  Drittanbieter-Einbindungen, Stand Digital Omnibus.
- Ergebnis: Kein Banner nötig. Der Code setzt keine Cookies; er speichert nur
  den Warenkorb (localStorage) und den Gestalten-Entwurf (IndexedDB), beides
  für den vom Besucher gewünschten Dienst (§ 25 Abs. 2 Nr. 2 TDDDG). Keine
  Analyse, kein Tracking, Schriften und Freistellen-Modell selbst gehostet.
  Niedrig: Cookie-Richtlinie und Datenschutz sprechen von „Cookies“, gemeint
  ist Speicher im Browser (Wortlaut ungenau). Niedrig: /webpages/ar/ lädt
  aframe.io und cdn.jsdelivr.net (IP an Drittanbieter), nicht verlinkt, nicht
  in der Datenschutzerklärung. Offen: ob im Cloudflare-Dashboard Web Analytics
  oder Bot-Cookies aktiv sind; wer den Mail-Relay (RELAY_URL) betreibt.
  Digital Omnibus: noch nicht geltendes Recht. BGH I ZR 5/26 (17.12.2026)
  betrifft Drittanbieter-Cookies, hier nicht einschlägig.
- Quellen: https://www.gesetze-im-internet.de/ttdsg/__25.html ,
  https://datenschutzkonferenz-online.de/media/oh/OH_Digitale_Dienste.pdf ,
  https://www.datenschutz.sachsen.de/download/20260130_Cookies_und_Drittanbieter_in_Websites_und_Apps_datenschutzkonform_einbinden.pdf ,
  https://www.heuking.de/de/news-events/newsletter-fachbeitraege/artikel/cookie-einwilligung-nach-dem-digital-omnibus-geplante-aenderungen-und-technische-umsetzung.html ,
  https://www.e-recht24.de/datenschutz/13548-digital-omnibus.html ,
  https://ppc.land/content/files/2026/12/I_ZR___5-26.pdf

## 2026-12-30 — delta — Tab „Gestalten“ (Upload R2, IndexedDB, Preise), Archiv-Textsuche, Tab-Schalter

- Geprüfte Bereiche: DSGVO/Drittlandübermittlung (Cloudflare R2, EU-Speicherort,
  DPF/SCC), § 25 TDDDG (IndexedDB-Entwurf), Widerrufsrecht bei
  personalisierten Waren (§ 312g Abs. 2 Nr. 1 BGB), PAngV/UWG (Richtpreise im
  Konfigurator, Versandkosten), Buttonlösung (§ 312j BGB), BFSG
  (Kleinstunternehmen), Buchpreisbindung (Fotobücher, Archiv-Preise).
  Archiv-Textsuche und Tab-Schalter: keine Daten, kein Risiko.
- Ergebnis: Hoch: Platzhalterpreise im Tab dürfen nicht live gehen
  (Irreführung). Mittel: Widerrufsbelehrung ohne Ausschluss für
  Anfertigungen nach Kundenwunsch; kein Versandkostenhinweis im Tab;
  Datenschutz ohne Hinweis auf US-Anbieter/Drittland. Niedrig: Knopf
  „Abschließen und senden“ missverständlich; IndexedDB wird schon beim
  Laden geöffnet. BFSG: Ausnahme für Kleinstunternehmen (Dienstleistung).
  Buchpreisbindung: Fotobücher nicht erfasst; Archiv nutzt die Webshop-Regel.
- Quellen: https://www.cloudflare.com/de-de/dpa/ ,
  https://datenschutz-generator.de/?p=36632 ,
  https://iapp.org/news/a/iapp-global-summit-2026-on-the-state-of-the-trans-atlantic-data-transfer-agreement ,
  https://www.gesetze-im-internet.de/ttdsg/__25.html ,
  https://www.datenschutz.sachsen.de/download/20260130_Cookies_und_Drittanbieter_in_Websites_und_Apps_datenschutzkonform_einbinden.pdf ,
  https://www.it-recht-kanzlei.de/Ausschluss-des-Verbraucher-Widerrufsrechts-Verbraucher-Bestimmung-Personalisierung.html ,
  https://www.it-recht-kanzlei.de/lg-cottbus-widerrufsrecht-personalisierte-ware.html ,
  https://www.it-recht-kanzlei.de/lg-muenchen-preis-auf-anfrage.html ,
  https://www.ihk.de/berlin/pangv ,
  https://ohn.haendlerbund.de/recht/rechtsfragen/kleinstunternehmen-bfsg-ausnahme ,
  https://www.bakertilly.de/fileadmin/public/Images/Publikationen/BFSG_-_geltende_Anforderungen.pdf

## 2026-12-22 — delta — Verantwortlicher in der Datenschutzerklärung

- Geprüfte Bereiche: Art. 13 Abs. 1 lit. a DSGVO (Name und Kontaktdaten des
  Verantwortlichen). Sonst nichts berührt.
- Ergebnis: „Adresse auf Anfrage“ genügte nicht. Ein bloßer Verweis aufs
  Impressum ist nicht sicher belegt; empfohlen wird, Name und Anschrift in
  der Datenschutzerklärung selbst zu nennen. Umgesetzt: Bettina Lohr,
  Thalheimer Str. 14, 09387 Jahnsdorf, wie im Impressum.
- Quellen: https://www.ihk-muenchen.de/de/Service/Recht-und-Steuern/Datenschutz/Die-EU-Datenschutz-Grundverordnung/Datenschutzerklärung/ ,
  https://www.goingelectric.de/datenschutzerklaerung/

## 2026-12-22 — delta — Haftungsausschluss der Startseite verschieben/verkleinern?

- Geprüfte Bereiche: Impressumspflicht (§ 5 DDG), Haftung für eigene/fremde
  Inhalte, Abgrenzung Heilkunde (HeilprG/UWG) für den Hinweis „keine
  Psychotherapie“. Rest nicht berührt (keine Daten-, Preis- oder
  Checkout-Änderung).
- Ergebnis: Disclaimer ist keine Pflichtangabe, Ort und Schriftgröße frei;
  Verschieben ins Impressum oder kleiner Footer-Text zulässig. Pauschaler
  Haftungsausschluss für eigene/verlegte Inhalte wirkt ohnehin nicht. Der
  Hinweis „keine Psychotherapie/medizinische Behandlung“ hilft nur, wenn er
  zum Angebot passt; er ersetzt keine zulässige Außenwerbung.
- Quellen: https://www.ihk-muenchen.de/de/Service/Recht-und-Steuern/Internetrecht/Haftung-im-Internet/ ,
  https://www.ihk.de/duesseldorf/recht-und-steuern/recht/merkblaetter-von-a-bis-z/website-checkliste-fuer-eine-rechtssichere-webseite-5866022 ,
  https://www.dahag.de/c/ebs/internetrecht/reicht-ein-haftungsausschluss-im-impressum-der-webseite-4752 ,
  https://www.onwalt.de/akademie/heilversprechen-coaching

## 2026-10-25 — voll — erster Baseline-Scan nach Einrichtung der Skill

- Geprüfte Bereiche: Buchpreisbindung, Fernabsatzrecht/Buttonlösung,
  DSGVO/TTDSG (Cookies + localStorage), Impressumspflicht,
  Widerrufsrecht, Barrierefreiheitsstärkungsgesetz (BFSG), EU DSA/DMA.
- Ergebnis:
  - 🟡 Impressum listet nur E-Mail als Kontaktweg — rechtlich fragil,
    Empfehlung: bestehendes Kontaktformular dort verlinken/erwähnen.
    **Umgesetzt** (noch am selben Tag): `/regulation/imprint/` verlinkt
    jetzt zusätzlich auf `/#contact`.
  - 🟡 BFSG: Kleinstunternehmen-Ausnahme gilt nur für
    Dienstleistungen, nicht für die hier verkauften Produkte (Bücher/
    Merch). Vermutlich Übergangsfrist bis 2030 (Produkte/Dienstleistungen
    vor dem 28.06.2025 am Markt) — nicht dringend, aber vor 2030 aktiv
    prüfen (Alt-Texte, Tastaturbedienbarkeit, Kontraste, Formulare).
  - 🔵 Buchpreisbindung: Referentenentwurf (Okt. 2024) zur Verschärfung
    bei Online-Vermittlungsplattformen — Verabschiedungsstatus unklar
    (Stand Lobbyregister Juni 2026). Zielt auf Vermittlungsplattformen,
    nicht auf Direktverkauf eines Verlags — vermutlich nicht einschlägig,
    beim nächsten Scan Status erneut prüfen.
  - 🟢 Keine Tracking-/Analytics-Skripte im Code gefunden — Aussagen auf
    Cookie-/Datenschutzseite sind faktisch korrekt. Kleinigkeit:
    Cookie-Seite erwähnt nur "Cookies", nicht explizit "lokaler
    Speicher" (localStorage/Warenkorb) — kosmetisch, keine Pflicht, da
    inhaltlich ohnehin durch die "technisch notwendig"-Ausnahme gedeckt
    (DSK-Leitfaden 2024 bestätigt das für Warenkörbe ausdrücklich).
  - 🟢 Fernabsatzrecht/Buttonlösung-Positionierung weiterhin sauber
    (bereits am selben Tag im Rahmen der SumUp-Integration geprüft).
    Widerrufsbelehrung vollständig, folgt Standardmuster.
  - ⚪ EU DSA/DMA: nicht einschlägig bei dieser Seitengröße.
- Quellen:
  - [E-Mail-Pflichtangabe im Impressum – e-recht24.de](https://www.e-recht24.de/news/haftunginhalte/7641-impressumspflicht-e-mail-adresse-oder-kontaktformular-im-impressum.html)
  - [Barrierefreiheitsstärkungsgesetz – IHK Karlsruhe](https://www.ihk.de/karlsruhe/fachthemen/recht/internetrecht/fallback1433495812828/bfsg-6348406)
  - [BFSG Kleinstunternehmen-Ausnahme – IHK Bonn](https://www.ihk-bonn.de/fileadmin/dokumente/Downloads/Recht_und_Steuern/Recht_Allgemein/Barrierefreiheitsstaerkungsgesetz.pdf)
  - [Cookie-Banner-Pflicht nach TTDSG/TDDDG – nexvyra.de](https://nexvyra.de/fakten/cookie-banner-ttdsg.html)
  - [Änderung des Buchpreisbindungsgesetzes – Bitkom](https://www.bitkom.org/Bitkom/Publikationen/Aenderung-des-Buchpreisbindungsgesetzes)
