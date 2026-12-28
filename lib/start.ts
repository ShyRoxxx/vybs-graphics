/** Inhalte der neuen Startseite (Entwurf), Grundlage ist Phillips Konzept vom 28.12.2026. */
export const brand = {
  name: "PRESENCEO",
  claim: "Digital Systems & Growth",
} as const;

export const startNav = [
  { href: "#ablauf", label: "So läuft es" },
  { href: "#bausteine", label: "Bausteine" },
  { href: "#rechner", label: "Rechner" },
  { href: "#stand", label: "Stand" },
  { href: "#fragen", label: "Fragen" },
] as const;

/** Karten auf dem Band im ersten Bildschirm: oben Anfrage, nach der Falte Auftrag. Beispiele. */
export const bandCards = [
  { job: "Badsanierung", from: "über Google" },
  { job: "Wartung", from: "über die Website" },
  { job: "Umzug", from: "auf Empfehlung" },
  { job: "Gartenpflege", from: "über Instagram" },
] as const;

export const steps = [
  {
    id: "finden",
    module: "LOCAL",
    title: "Jemand findet dich",
    text: "Er sucht in deiner Gegend und stößt auf dich. Dafür müssen dein Google-Profil, deine Angaben und deine Bewertungen stimmen.",
  },
  {
    id: "erfassen",
    module: "FLOW",
    title: "Die Anfrage landet im System",
    text: "Was über deine Website reinkommt, wird automatisch erfasst. Keiner muss etwas abtippen, und nichts geht im Postfach unter.",
  },
  {
    id: "angebot",
    module: "CRM",
    title: "Einer kümmert sich darum",
    text: "Der Lead geht an den richtigen Mitarbeiter. Der meldet sich, schreibt das Angebot und hält alles an einer Stelle fest.",
  },
  {
    id: "nachfassen",
    module: "CRM",
    title: "Nachfassen vergisst keiner mehr",
    text: "Liegt ein Angebot zu lange offen oder fehlt eine Rückmeldung, erinnert dich das System.",
  },
  {
    id: "auswerten",
    module: "INSIGHTS",
    title: "Du siehst, was sich lohnt",
    text: "Welche Anfragen sind Aufträge geworden, und woher kamen sie? Danach weißt du, wo du weitermachst.",
  },
] as const;

export type ModuleId = "CRM" | "FLOW" | "INSIGHTS" | "LOCAL";

export const modules: { id: ModuleId; what: string; points: string[] }[] = [
  {
    id: "CRM",
    what: "Leads und Vertrieb",
    points: ["Leads erfassen und verwalten", "Angebote und Abschlüsse verfolgen", "Erinnerungen zum Nachfassen", "Aufgaben und Absprachen an einer Stelle"],
  },
  {
    id: "FLOW",
    what: "Automatische Abläufe",
    points: ["Website-Anfragen verarbeiten", "Leads an den richtigen Mitarbeiter geben", "Eigene Vertriebsabläufe einrichten"],
  },
  {
    id: "INSIGHTS",
    what: "Auswertung",
    points: ["Quellen und Abschlussquoten", "Entwicklung im Vertrieb", "Welche Werbung wirklich Kunden bringt"],
  },
  {
    id: "LOCAL",
    what: "Sichtbar in der Region",
    points: ["Google-Unternehmensprofil verbessern", "Bewertungen im Blick behalten", "Kunden aus der Umgebung gewinnen"],
  },
];

export const stages = [
  { when: "Zuerst", title: "Das CRM", text: "Das erste eigene Produkt. Daran wird gerade geplant." },
  { when: "Danach", title: "FLOW, INSIGHTS und LOCAL", text: "Kommen Schritt für Schritt dazu. Jeder Baustein einzeln buchbar, bedient wie eine einzige Software." },
  { when: "Später denkbar", title: "Selbst auf neue Kunden zugehen", text: "Passende Betriebe finden und gezielt ansprechen, je nach Branche. Was davon kommt, ist noch offen." },
] as const;

export const startFaq = [
  {
    q: "Kann ich PRESENCEO schon benutzen?",
    a: "Noch nicht. Das CRM ist in der Planung und kommt als Erstes. Wenn du dich jetzt meldest, erfährst du, wann es losgeht, und kannst sagen, was du im Alltag brauchst.",
  },
  {
    q: "Muss ich alle vier Bausteine nehmen?",
    a: "Nein. Du sollst jeden einzeln buchen können und später ergänzen, was dir fehlt.",
  },
  {
    q: "Für wen ist das gedacht?",
    a: "Für kleine und mittlere Unternehmen, die Anfragen bekommen und daraus mehr Aufträge machen wollen, oder die überhaupt erst mehr Anfragen brauchen.",
  },
  {
    q: "Was wird es kosten?",
    a: "Geplant ist ein monatlicher Preis pro Baustein, bezahlbar und ohne Überraschungen. Die genauen Preise stehen noch nicht fest.",
  },
  {
    q: "Muss ich das selbst einrichten?",
    a: "Nein. Das System wird für deinen Betrieb eingerichtet, und wenn du Hilfe brauchst, hast du einen persönlichen Ansprechpartner.",
  },
] as const;
