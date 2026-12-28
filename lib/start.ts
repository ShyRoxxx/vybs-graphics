/** Texte der PRESENCEO-Seiten (Entwurf). Grundlage ist Phillips Konzept vom 28.12.2026. */
export type ModuleId = "CRM" | "FLOW" | "INSIGHTS" | "LOCAL";

type Module = {
  id: ModuleId;
  slug: string;
  /** Eine Zeile für die Übersicht */
  line: string;
  when: string;
  title: string;
  intro: string;
  demoText: string;
  features: { title: string; text: string }[];
};

export const modules: Module[] = [
  {
    id: "CRM",
    slug: "crm",
    line: "Anfragen, Angebote und Aufgaben in einer Übersicht, mit Erinnerung ans Nachfassen.",
    when: "Kommt zuerst",
    title: "Ein CRM, das ans Nachfassen denkt",
    intro: "Du siehst alle Anfragen und Angebote auf einen Blick. Antwortet ein Kunde nicht, bekommst du eine Erinnerung.",
    demoText: "Beispiel mit erfundenen Kunden. Zieh eine Karte weiter oder tipp auf den Pfeil.",
    features: [
      { title: "Anfragen erfassen", text: "Mit Name, Anliegen und Herkunft, zum Beispiel Website, Telefon oder Empfehlung." },
      { title: "Angebote verfolgen", text: "Wert, Stand und seit wann das Angebot offen ist." },
      { title: "Ans Nachfassen erinnern", text: "Automatisch, wenn sich ein Kunde länger nicht meldet." },
      { title: "Aufgaben verteilen", text: "Wer was übernimmt und was besprochen wurde, steht beim Kunden." },
    ],
  },
  {
    id: "FLOW",
    slug: "flow",
    line: "Nimmt Anfragen von der Website an und gibt sie an den richtigen Mitarbeiter.",
    when: "Kommt danach",
    title: "Anfragen automatisch annehmen und verteilen",
    intro: "FLOW legt aus jeder Anfrage einen Lead an, schickt eine Bestätigung und gibt sie an den Mitarbeiter, der zuständig ist.",
    demoText: "Stell einen Ablauf zusammen und starte einen Testlauf.",
    features: [
      { title: "Anfragen verarbeiten", text: "Aus dem Website-Formular direkt ins CRM, ohne Abtippen." },
      { title: "Zuständigkeit festlegen", text: "Heizung geht an Tom, Bad geht an Mia. Das stellst du einmal ein." },
      { title: "Eigene Abläufe", text: "Welche Schritte in welcher Reihenfolge laufen, richtet sich nach deinem Betrieb." },
    ],
  },
  {
    id: "INSIGHTS",
    slug: "insights",
    line: "Zeigt, aus welcher Quelle Aufträge kommen und wie viele Angebote angenommen werden.",
    when: "Kommt danach",
    title: "Welche Werbung bringt dir Aufträge?",
    intro: "INSIGHTS vergleicht, woher Anfragen kommen und was daraus wird. Im Beispiel bringt Google die meisten Anfragen, Empfehlungen werden aber doppelt so oft zum Auftrag.",
    demoText: "Erfundenes Beispiel mit 100 Anfragen. Tipp eine Quelle an.",
    features: [
      { title: "Quellen vergleichen", text: "Anfragen und Aufträge je Quelle, zum Beispiel Google, Website oder Instagram." },
      { title: "Abschlussquote", text: "Wie viele deiner Angebote angenommen werden und wie sich das entwickelt." },
      { title: "Vertrieb im Verlauf", text: "Wie viele Angebote offen, gewonnen und verloren sind." },
    ],
  },
  {
    id: "LOCAL",
    slug: "local",
    line: "Hält dein Google-Profil aktuell und zeigt dir neue Bewertungen.",
    when: "Kommt danach",
    title: "Dein Profil bei Google, vollständig und aktuell",
    intro: "Wer in der Nähe sucht, sieht oft zuerst dein Google-Profil. LOCAL zeigt dir, was dort fehlt, und meldet neue Bewertungen.",
    demoText: "Schalte Angaben ein und aus. Das Profil zeigt dir, was ein Kunde davon sieht.",
    features: [
      { title: "Profil ergänzen", text: "Öffnungszeiten, Leistungen, Fotos und Beschreibung." },
      { title: "Bewertungen beantworten", text: "Neue Bewertungen siehst du sofort und antwortest direkt." },
      { title: "In der Region gefunden werden", text: "Mit Angaben, die zu dem passen, wonach Kunden in deiner Gegend suchen." },
    ],
  },
];

/** Karten auf dem Band im ersten Bildschirm: oben Anfrage, nach der Falte Auftrag. Beispiele. */
export const bandCards = [
  { job: "Badsanierung", from: "über Google" },
  { job: "Wartung", from: "über die Website" },
  { job: "Umzug", from: "auf Empfehlung" },
  { job: "Gartenpflege", from: "über Instagram" },
] as const;

export const faq = [
  { q: "Kann ich das CRM schon nutzen?", a: "Nein, es ist noch in Planung. Wenn du dich meldest, sagt Phillip dir Bescheid, sobald es losgeht." },
  { q: "Was wird es kosten?", a: "Die Preise stehen noch nicht fest. Geplant ist ein monatlicher Betrag je Teil." },
  { q: "Muss ich alle vier Teile nehmen?", a: "Nein. Du sollst jeden Teil einzeln buchen können." },
  { q: "Wer richtet das ein?", a: "Phillip richtet es für deinen Betrieb ein und hilft dir, wenn du Fragen hast." },
] as const;
