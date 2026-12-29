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
    intro: "Sie sehen alle Anfragen und Angebote auf einen Blick. Antwortet ein Kunde nicht, bekommen Sie eine Erinnerung.",
    demoText: "Beispiel mit erfundenen Kunden. Mit den Pfeilen schieben Sie eine Anfrage weiter.",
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
    demoText: "Stellen Sie einen Ablauf zusammen und starten Sie einen Testlauf.",
    features: [
      { title: "Anfragen verarbeiten", text: "Aus dem Website-Formular direkt ins CRM, ohne Abtippen." },
      { title: "Zuständigkeit festlegen", text: "Heizung geht an Tom, Bad geht an Mia. Das stellen Sie einmal ein." },
      { title: "Eigene Abläufe", text: "Welche Schritte in welcher Reihenfolge laufen, richtet sich nach Ihrem Betrieb." },
    ],
  },
  {
    id: "INSIGHTS",
    slug: "insights",
    line: "Zeigt, aus welcher Quelle Aufträge kommen und wie viele Angebote angenommen werden.",
    when: "Kommt danach",
    title: "Welche Werbung bringt Ihnen Aufträge?",
    intro: "INSIGHTS vergleicht, woher Anfragen kommen und was daraus wird. Im Beispiel bringt Google die meisten Anfragen, Empfehlungen werden aber doppelt so oft zum Auftrag.",
    demoText: "Erfundenes Beispiel mit 100 Anfragen. Wählen Sie eine Quelle aus.",
    features: [
      { title: "Quellen vergleichen", text: "Anfragen und Aufträge je Quelle, zum Beispiel Google, Website oder Instagram." },
      { title: "Abschlussquote", text: "Wie viele Ihrer Angebote angenommen werden und wie sich das entwickelt." },
      { title: "Vertrieb im Verlauf", text: "Wie viele Angebote offen, gewonnen und verloren sind." },
    ],
  },
  {
    id: "LOCAL",
    slug: "local",
    line: "Hält Ihr Google-Profil aktuell und zeigt Ihnen neue Bewertungen.",
    when: "Kommt danach",
    title: "Ihr Profil bei Google, vollständig und aktuell",
    intro: "Wer in der Nähe sucht, sieht oft zuerst Ihr Google-Profil. LOCAL zeigt Ihnen, was dort fehlt, und meldet neue Bewertungen.",
    demoText: "Schalten Sie Angaben ein und aus. Das Profil zeigt, was ein Kunde davon sieht.",
    features: [
      { title: "Profil ergänzen", text: "Öffnungszeiten, Leistungen, Fotos und Beschreibung." },
      { title: "Bewertungen beantworten", text: "Neue Bewertungen sehen Sie sofort und antworten direkt." },
      { title: "In der Region gefunden werden", text: "Mit Angaben, die zu dem passen, wonach Kunden in Ihrer Gegend suchen." },
    ],
  },
];

export const steps = [
  { id: "finden", title: "Ein Kunde findet Sie", text: "Er sucht in Ihrer Gegend und stößt auf Ihren Betrieb. Dafür müssen Ihr Google-Profil, Ihre Angaben und Ihre Bewertungen stimmen." },
  { id: "erfassen", title: "Die Anfrage landet im System", text: "Was über Ihre Website kommt, wird automatisch erfasst. Niemand muss etwas abtippen." },
  { id: "angebot", title: "Ein Mitarbeiter übernimmt", text: "Er meldet sich beim Kunden, schreibt das Angebot und hält alles an einer Stelle fest." },
  { id: "nachfassen", title: "Das System erinnert ans Nachfassen", text: "Liegt ein Angebot zu lange offen oder fehlt eine Rückmeldung, bekommen Sie eine Erinnerung." },
  { id: "auswerten", title: "Sie sehen, was sich lohnt", text: "Welche Anfragen sind Aufträge geworden, und woher kamen sie?" },
] as const;

export const faq = [
  { q: "Kann ich das CRM schon nutzen?", a: "Nein, es ist noch in Planung. Wenn Sie sich melden, sagt Phillip Franke Ihnen Bescheid, sobald es losgeht." },
  { q: "Was wird es kosten?", a: "Die Preise stehen noch nicht fest. Geplant ist ein monatlicher Betrag je Teil." },
  { q: "Muss ich alle vier Teile nehmen?", a: "Nein. Sie sollen jeden Teil einzeln buchen können." },
  { q: "Wer richtet das ein?", a: "Phillip Franke richtet es für Ihren Betrieb ein und hilft Ihnen, wenn Sie Fragen haben." },
] as const;
