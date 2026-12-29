# Übergabe: Website PRESENCEO (früher Vybs Graphics)

Live auf `main` ist noch die alte Seite von Vybs Graphics. Der Entwurf für PRESENCEO liegt nur auf dem Arbeitszweig.

## Entwurf PRESENCEO (Stand 28.12.2026)

Grundlage ist Phillips Konzept vom 28.12.2026: Software für kleine und mittlere Betriebe mit CRM, FLOW, INSIGHTS und LOCAL.

- **Seiten:** `/`, `/bausteine/crm|flow|insights|local` (je mit Demo), `/ueber`, `/kontakt`, `/impressum`, `/datenschutz`
- **Aufbau:** kurz und auf Anfragen ausgelegt. Formular im ersten Bildschirm, danach die CRM-Demo, am Handy ein fester Knopf unten.
  Bewusst keine langen Scroll-Strecken und keine Abschnitte, die beim Scrollen stehen bleiben (Francisco, 28.12.).
- **Code:** Texte in `lib/start.ts`, Kontaktdaten in `lib/site.ts`, Stile in `app/presenceo.css`, Komponenten in `components/start/`
- **Schrift:** Funnel Sans. Funnel Display ist wieder raus, weil das „b“ dort wie ein Darstellungsfehler aussieht.
- **Logo (Francisco, 29.12.):** Phillips Band-„P“ in Blau, Schriftzug in Syne (als Pfad). Dateien in `public/brand/`, im Code
  `components/start/mark.tsx`. Der Versuch mit Balken und Kreis ist verworfen (Commit 882d1cd).
- **Formulare:** öffnen das E-Mail-Programm mit fertiger Nachricht. Kein Server, keine Umgebungsvariablen.
- **Ansprache:** Besucher werden gesiezt (Francisco, 29.12.), auch in Formularen, E-Mail-Vorlagen und Demos.
- **Gestaltung (Francisco, 29.12.):** Grundlage ist die Fassung d0d70ad, nur ruhiger. Raus sind das Band durch den Ablauf, „Vier Bausteine, ein
  System“ und „Nimm, was du brauchst“. Reihenfolge: Startbild mit Band (ohne Karten und Text darin), CRM als Programmfenster, fünf Schritte zum Durchklicken,
  die vier Teile auf Blau, Rechner mit Umschlägen, Anfrage und Fragen. Das Band rollt sich einmal aus, sonst bewegt sich nur, was man bedient.
- **Alte Seiten** (Leistungen, Portfolio, FAQ, Über mich, kostenloses Beispiel) sind entfernt und werden weitergeleitet (`next.config.ts`).
  Bilder und Texte liegen noch in der Git-Historie von `main`.
- Die Software gibt es noch nicht, die Seiten sagen das offen. Namen und Zahlen in den Demos sind erfunden.

**Vor dem Livegang:** `noindex` in `app/layout.tsx` entfernen, Domain und `lib/site.ts`, strukturierte Daten, Impressum und Datenschutz umstellen
(dort steht noch „Vybs Graphics“), Texte, Logo und Preise von Phillip bestätigen lassen.

## Rechtstexte

- Impressum und Datenschutzerklärung stehen in `lib/legal.ts`, Grundlage sind die CRM-Texte (Stand 12.10.2026).
- Handelsregister, Umsatzsteuer-Identifikationsnummer und Datenschutzbeauftragten gibt es nicht, deshalb stehen sie nicht im Text.
- Abschnitt 6 der Datenschutzerklärung beschreibt den Formularweg über das E-Mail-Programm. Kommt ein echter Versand dazu, dort anpassen.

## Betrieb

- Vercel-Projekt `vybs-graphics`, `main` geht automatisch live. Vorschauen sind durch den Vercel-Login geschützt.
- Domain `vybs-graphics.de` bei INWX, leitet auf www um.
- Next.js 16, React 19, TypeScript, Tailwind v4.
