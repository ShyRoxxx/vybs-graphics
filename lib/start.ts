/** Inhalte der neuen Startseite (Entwurf), Grundlage ist Phillips Konzept vom 28.12.2026. */
export const brand = {
  name: "PRESENCEO",
  claim: "Digital Systems & Growth",
} as const;

export const startNav = [
  { href: "/bausteine/crm", label: "CRM" },
  { href: "/bausteine/flow", label: "FLOW" },
  { href: "/bausteine/insights", label: "INSIGHTS" },
  { href: "/bausteine/local", label: "LOCAL" },
  { href: "/ueber", label: "Über" },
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
    token: "Suche",
    module: "LOCAL",
    title: "Jemand findet dich",
    text: "Er sucht in deiner Gegend und stößt auf dich. Dafür müssen dein Google-Profil, deine Angaben und deine Bewertungen stimmen.",
  },
  {
    id: "erfassen",
    token: "Anfrage",
    module: "FLOW",
    title: "Die Anfrage landet im System",
    text: "Was über deine Website reinkommt, wird automatisch erfasst. Keiner muss etwas abtippen, und nichts geht im Postfach unter.",
  },
  {
    id: "angebot",
    token: "Angebot",
    module: "CRM",
    title: "Einer kümmert sich darum",
    text: "Der Lead geht an den richtigen Mitarbeiter. Der meldet sich, schreibt das Angebot und hält alles an einer Stelle fest.",
  },
  {
    id: "nachfassen",
    token: "Erinnerung",
    module: "CRM",
    title: "Nachfassen vergisst keiner mehr",
    text: "Liegt ein Angebot zu lange offen oder fehlt eine Rückmeldung, erinnert dich das System.",
  },
  {
    id: "auswerten",
    token: "Auftrag",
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

type ModulePage = {
  id: ModuleId;
  slug: string;
  title: string;
  intro: string;
  status: string;
  demoTitle: string;
  demoText: string;
  features: { title: string; text: string }[];
};

/** Unterseiten der Bausteine. Alles beschreibt die Planung aus Phillips Konzept, kein fertiges Produkt. */
export const modulePages: ModulePage[] = [
  {
    id: "CRM",
    slug: "crm",
    title: "Kein Angebot bleibt mehr liegen.",
    intro: "Alle Leads, Angebote und Aufgaben an einer Stelle. Du siehst, wer gerade wartet und was als Nächstes dran ist.",
    status: "In Planung. Das CRM kommt als Erstes.",
    demoTitle: "Bring die Anfragen bis zum Auftrag",
    demoText: "Zieh eine Karte in die nächste Spalte oder tipp auf den Pfeil. So ungefähr soll es sich anfühlen.",
    features: [
      { title: "Leads erfassen", text: "Jede Anfrage bekommt einen Eintrag, egal ob sie über die Website, per Telefon oder über einen Bekannten kam. Die Herkunft bleibt dabei." },
      { title: "Angebote verfolgen", text: "Du siehst, welches Angebot wo steht, wie viel es wert ist und seit wann es offen ist." },
      { title: "Nachfassen", text: "Meldet sich ein Kunde nicht, erinnert dich das System rechtzeitig." },
      { title: "Aufgaben und Absprachen", text: "Was besprochen wurde und wer was macht, steht direkt beim Kunden. Auch wenn der Kollege im Urlaub ist." },
    ],
  },
  {
    id: "FLOW",
    slug: "flow",
    title: "Was sich wiederholt, macht das System.",
    intro: "Anfragen annehmen, weitergeben, bestätigen, erinnern: Das sind jeden Tag dieselben Handgriffe. FLOW soll sie dir abnehmen.",
    status: "Kommt nach dem CRM.",
    demoTitle: "Bau dir einen Ablauf",
    demoText: "Wähl aus, was passieren soll, und starte einen Testlauf.",
    features: [
      { title: "Website-Anfragen verarbeiten", text: "Eine Anfrage wird automatisch zum Lead, ohne dass jemand sie abtippt." },
      { title: "An den Richtigen geben", text: "Heizung geht an Tom, Bad geht an Mia. Du legst einmal fest, wer was bekommt." },
      { title: "Eigene Abläufe", text: "Jeder Betrieb arbeitet anders. Deshalb wird der Ablauf an deinen angepasst und nicht umgekehrt." },
    ],
  },
  {
    id: "INSIGHTS",
    slug: "insights",
    title: "Sieh, woher deine Aufträge kommen.",
    intro: "Viele Anfragen heißen noch lange nicht viele Aufträge. INSIGHTS soll dir zeigen, welche Quelle sich wirklich lohnt.",
    status: "Kommt nach dem CRM.",
    demoTitle: "Verfolg eine Quelle bis zum Auftrag",
    demoText: "Tipp eine Quelle an. Die Zahlen sind ein erfundenes Beispiel mit 100 Anfragen.",
    features: [
      { title: "Quellen vergleichen", text: "Google, Website, Empfehlung oder Instagram: Du siehst, was reinkommt und was davon ein Auftrag wird." },
      { title: "Abschlussquote", text: "Wie viele Angebote werden angenommen, und wird es mehr oder weniger?" },
      { title: "Werbung prüfen", text: "Gib dein Geld dort aus, wo Kunden herkommen, und hör bei dem auf, was nichts bringt." },
    ],
  },
  {
    id: "LOCAL",
    slug: "local",
    title: "In deiner Gegend gefunden werden.",
    intro: "Wer in der Nähe sucht, sieht zuerst dein Google-Profil. LOCAL soll dafür sorgen, dass es stimmt und gut aussieht.",
    status: "Kommt nach dem CRM.",
    demoTitle: "Mach das Profil vollständig",
    demoText: "Schalte die Angaben ein und sieh, was ein Kunde dann findet.",
    features: [
      { title: "Google-Unternehmensprofil", text: "Öffnungszeiten, Leistungen, Fotos und Kontakt sind vollständig und aktuell." },
      { title: "Bewertungen im Blick", text: "Du siehst neue Bewertungen sofort und vergisst keine Antwort." },
      { title: "Kunden aus der Region", text: "Dein Betrieb soll dort auftauchen, wo deine Kunden wohnen." },
    ],
  },
];

export const principles = [
  { title: "Einfach", text: "Du sollst nach zehn Minuten wissen, wo alles ist." },
  { title: "Für dich eingerichtet", text: "Jeder Betrieb bekommt das System so, wie er arbeitet." },
  { title: "Bezahlbar", text: "Klare Preise, monatlich buchbar, jeder Baustein einzeln." },
  { title: "Persönlich", text: "Wenn du Hilfe brauchst, hilft dir ein Mensch." },
] as const;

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
