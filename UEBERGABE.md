# Übergabe: Website PRESENCEO (früher Vybs Graphics)

## Aufbau (Stand 29.12.2026)

Grundlage ist Phillips Konzept vom 28.12.2026: Software für kleine und mittlere Betriebe mit CRM, FLOW, INSIGHTS und LOCAL.

- **Seiten:** `/`, `/bausteine/crm|flow|insights|local` (je mit Demo), `/ueber`, `/kontakt`, `/impressum`, `/datenschutz`
- **Aufbau:** kurz und auf Anfragen ausgelegt. Formular im ersten Bildschirm, danach die CRM-Demo, am Handy ein fester Knopf unten.
  Bewusst keine langen Scroll-Strecken und keine Abschnitte, die beim Scrollen stehen bleiben (Francisco, 28.12.).
- **Code:** Texte in `lib/start.ts`, Kontaktdaten in `lib/site.ts`, Stile in `app/presenceo.css`, Komponenten in `components/start/`
- **Schrift:** Funnel Sans. Funnel Display ist wieder raus, weil das „b“ dort wie ein Darstellungsfehler aussieht.
- **Logo (Francisco, 29.12.):** Phillips Band-„P“ in Blau, Schriftzug in Syne (als Pfad). Dateien in `public/brand/`, im Code
  `components/start/mark.tsx`. Der Versuch mit Balken und Kreis ist verworfen (Commit 882d1cd).
- **Formulare:** gehen an `app/api/anfrage` und von dort über Resend an `FORM_TO`, Antworten gehen an den Besucher. Prüfung in `lib/inquiry.ts` (Browser und Server).
  Ohne JavaScript führt der Weg auf `/anfrage/gesendet` oder `/anfrage/fehler`. Umgebungsvariablen: `FORM_TO`, `RESEND_API_KEY`, `NEXT_PUBLIC_SITE_URL`.
- **Ansprache:** Besucher werden gesiezt (Francisco, 29.12.), auch in Formularen, E-Mail-Vorlagen und Demos.
- **Gestaltung (Francisco, 29.12.):** Grundlage ist die Fassung d0d70ad, nur ruhiger. Raus sind das Band durch den Ablauf, „Vier Bausteine, ein
  System“ und „Nimm, was du brauchst“. Reihenfolge: Startbild mit Band (ohne Karten und Text darin), CRM als Programmfenster, fünf Schritte zum Durchklicken,
  die vier Teile auf Blau, Rechner mit Umschlägen, Anfrage und Fragen. Das Band rollt sich einmal aus, sonst bewegt sich nur, was man bedient.
- **Alte Seiten** (Leistungen, Portfolio, FAQ, Über mich, kostenloses Beispiel) sind entfernt und werden weitergeleitet (`next.config.ts`).
  Bilder und Texte liegen noch in der Git-Historie von `main`.
- Die Software gibt es noch nicht, die Seiten sagen das offen. Namen und Zahlen in den Demos sind erfunden.

## Abweichungen vom Entwurf und warum

- **Kurzformular:** zusätzliches Feld für die E-Mail-Adresse. Bisher kam sie über das E-Mail-Programm mit, ohne sie kann Phillip nicht antworten.
- **Kontaktformular:** E-Mail (Pflicht) und Telefon (freiwillig) ergänzt, „CRM“ ist nicht mehr vorausgewählt.
- **Texte in Ich-Form**, weil Phillip allein arbeitet („Ich richte es ein“ statt „Phillip Franke richtet es ein“). Die Rechtstexte bleiben in der CRM-Fassung.
- **Baustein-Seiten:** je sechs Fragen mit Antworten ergänzt, damit Google und Besucher genug Text finden.
- **Rechner:** als Richtwert gekennzeichnet, Link „Mit diesen Zahlen anfragen“ füllt das Formular vor.
- **Fußzeile:** Anschrift, Telefon, E-Mail und „Alle Rechte vorbehalten“.
- **INSIGHTS und Über:** auf Wunsch geändert, siehe `docs/UMSETZUNG.md`.
- **Startseite:** Die Hauptüberschrift für Google ist die Zeile „PRESENCEO wird ein CRM …“. Sichtbar ist alles gleich.

## Geprüft (29.12.2026)

- Terminanfrage und Öffnungszeiten-Status gibt es nicht: Beides ist weder im Entwurf noch im Angebot, Öffnungszeiten sind nicht bekannt.
- Widerrufsbutton nicht nötig: Auf der Seite gibt es nur Anfragen, niemand kann online einen Vertrag schließen. Preise stehen keine auf der Seite.
- Lighthouse mobil lokal: Startseite 97, INSIGHTS und Kontakt 100, sonst überall 100. axe ohne Befunde in Hell und Dunkel.
- Die Begrenzung des Formulars (fünf Anfragen in zehn Minuten) zählt je Server-Instanz. Bei echtem Missbrauch eine Regel in der Vercel-Firewall für `/api/anfrage` anlegen.
- Live geht es nur über `main`. Eine Vorschau in Vercel nicht per „Promote“ live schalten, sie ist mit `noindex` gebaut.
- Offene Pflichtangaben in eckigen Klammern in `lib/legal.ts` sperren den Produktions-Build (`scripts/check-offen.mjs`).

## Rechtstexte

- Impressum und Datenschutzerklärung stehen in `lib/legal.ts`, Grundlage sind die CRM-Texte vom 29.12.2026.
- Handelsregister, Umsatzsteuer-Identifikationsnummer und Datenschutzbeauftragten gibt es nicht (Francisco, 12.10.2026), deshalb stehen sie nicht im Text.
- **Abweichung:** Als Anbieter steht „Phillip Franke Grafikdesign, Auftritt als PRESENCEO“. Im CRM-Text stand im Impressum „Vybs Graphics“ und in der Datenschutzerklärung „Presenceo“.
  Beides sind Auftrittsnamen, ein Einzelunternehmen muss mit dem Namen des Inhabers auftreten. Rechtlicher Name laut Kundenstamm. Von Francisco bestätigt am 29.12.2026.
- **Ergänzungen, von Francisco zu prüfen:** Ziffer 6 (IP-Adresse wird für etwa zehn Minuten zur Begrenzung gehalten) und Ziffer 7 (Wahl Hell/Dunkel wird im Browser gespeichert).

## Betrieb

- Vercel-Projekt `vybs-graphics`, `main` geht automatisch live. Vorschauen sind ohne Login erreichbar und auf `noindex`.
- Domain `vybs-graphics.de` bei INWX, leitet auf www um.
- Next.js 16, React 19, TypeScript, Tailwind v4.
