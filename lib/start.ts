/** Texte der PRESENCEO-Seiten. Grundlage ist Phillips Konzept vom 28.12.2026. */
export type ModuleId = "CRM" | "FLOW" | "INSIGHTS" | "LOCAL";

export type Question = { q: string; a: string };

type Module = {
  id: ModuleId;
  slug: string;
  /** Zwei, drei Wörter für die Auswahl im Formular */
  short: string;
  /** Eine Zeile für die Übersicht */
  line: string;
  when: string;
  /** Titel bei Google, ohne den Namen */
  seo: string;
  /** Beschreibung bei Google, bis etwa 155 Zeichen */
  meta: string;
  title: string;
  intro: string;
  demoText: string;
  features: { title: string; text: string }[];
  questions: Question[];
  /** Überschrift und Frage über dem Formular, sonst die allgemeinen */
  askTitle?: string;
  askQuestion?: string;
  askExample?: string;
};

export const modules: Module[] = [
  {
    id: "CRM",
    slug: "crm",
    short: "Anfragen und Angebote",
    line: "Anfragen, Angebote und Aufgaben in einer Übersicht, mit Erinnerung ans Nachfassen.",
    when: "Kommt zuerst",
    seo: "CRM mit Erinnerung ans Nachfassen",
    meta: "PRESENCEO CRM zeigt kleinen Betrieben alle Anfragen und Angebote auf einen Blick und erinnert ans Nachfassen. In Planung: jetzt früh dabei sein.",
    title: "Ein CRM, das ans Nachfassen denkt",
    intro: "Sie sehen alle Anfragen und Angebote auf einen Blick. Antwortet ein Kunde nicht, bekommen Sie eine Erinnerung.",
    demoText: "Beispiel mit erfundenen Kunden. Mit den Pfeilen schieben Sie eine Anfrage weiter.",
    features: [
      { title: "Anfragen erfassen", text: "Mit Name, Anliegen und Herkunft, zum Beispiel Website, Telefon oder Empfehlung." },
      { title: "Angebote verfolgen", text: "Wert, Stand und seit wann das Angebot offen ist." },
      { title: "Ans Nachfassen erinnern", text: "Automatisch, wenn sich ein Kunde länger nicht meldet." },
      { title: "Aufgaben verteilen", text: "Wer was übernimmt und was besprochen wurde, steht beim Kunden." },
    ],
    questions: [
      { q: "Was ist ein CRM?", a: "Ein CRM ist ein Programm, in dem alle Anfragen, Kunden und Angebote an einer Stelle stehen. Sie sehen, wer zuletzt mit wem gesprochen hat und was als Nächstes ansteht." },
      { q: "Für welche Betriebe ist es gedacht?", a: "Für kleine und mittlere Betriebe, die auf Anfragen Angebote schreiben, zum Beispiel im Handwerk oder in der Beratung." },
      { q: "Reicht dafür nicht eine Tabelle?", a: "Für wenige Anfragen oft schon. Eine Tabelle meldet sich aber nicht, wenn ein Angebot seit einer Woche offen ist. Genau das soll das CRM übernehmen." },
      { q: "Wann geht es los?", a: "Das CRM ist der erste Teil, an dem ich arbeite. Einen festen Termin gibt es noch nicht. Wenn Sie mir schreiben, bekommen Sie Bescheid." },
      { q: "Was wird es kosten?", a: "Der Preis steht noch nicht fest. Geplant ist ein monatlicher Betrag, den Sie vorher kennen." },
      { q: "Wer richtet es ein?", a: "Das mache ich, passend zu Ihrem Betrieb. Bei Fragen erreichen Sie mich persönlich." },
    ],
  },
  {
    id: "FLOW",
    slug: "flow",
    short: "Automatische Abläufe",
    line: "Nimmt Anfragen von der Website an und gibt sie an den richtigen Mitarbeiter.",
    when: "Kommt danach",
    seo: "Website-Anfragen automatisch verteilen",
    meta: "PRESENCEO FLOW soll Anfragen von der Website annehmen, bestätigen und an den zuständigen Mitarbeiter geben. Probieren Sie einen Ablauf aus.",
    title: "Anfragen automatisch annehmen und verteilen",
    intro: "FLOW legt aus jeder Anfrage einen Lead an, schickt eine Bestätigung und gibt sie an den Mitarbeiter, der zuständig ist.",
    demoText: "Stellen Sie einen Ablauf zusammen und starten Sie einen Testlauf.",
    features: [
      { title: "Anfragen verarbeiten", text: "Aus dem Website-Formular direkt ins CRM, ohne Abtippen." },
      { title: "Zuständigkeit festlegen", text: "Heizung geht an Tom, Bad geht an Mia. Das stellen Sie einmal ein." },
      { title: "Eigene Abläufe", text: "Welche Schritte in welcher Reihenfolge laufen, richtet sich nach Ihrem Betrieb." },
    ],
    questions: [
      { q: "Was heißt hier automatisch?", a: "Sie legen einmal fest, was nach einer Anfrage passieren soll. Danach laufen diese Schritte jedes Mal von selbst." },
      { q: "Welche Abläufe sind geplant?", a: "Zum Beispiel: Anfrage anlegen, Eingang bestätigen, den zuständigen Mitarbeiter benachrichtigen und nach ein paar Tagen erinnern." },
      { q: "Muss ich dafür programmieren können?", a: "Nein. Ich richte die Abläufe mit Ihnen ein." },
      { q: "Brauche ich dafür das CRM?", a: "Das CRM kommt zuerst, FLOW baut darauf auf. Buchen können sollen Sie jeden Teil einzeln." },
      { q: "Bekommen meine Kunden dann nur noch automatische Nachrichten?", a: "Nein. Automatisch kommt zum Beispiel die Bestätigung, dass die Anfrage da ist. Das Gespräch und das Angebot bleiben bei Ihnen." },
      { q: "Was wird es kosten?", a: "Der Preis steht noch nicht fest. Geplant ist ein monatlicher Betrag je Teil." },
    ],
  },
  {
    id: "INSIGHTS",
    slug: "insights",
    short: "Zahlen und Auswertung",
    line: "Zeigt, aus welcher Quelle Aufträge kommen und wie viele Angebote angenommen werden.",
    when: "Kommt danach",
    seo: "Woher kommen Ihre Aufträge? Quellen auswerten",
    meta: "PRESENCEO INSIGHTS soll zeigen, welche Werbung Anfragen bringt und welche Aufträge. Probieren Sie die Auswertung an einem Beispiel aus.",
    title: "Welche Werbung bringt Ihnen Aufträge?",
    intro: "INSIGHTS soll zeigen, woher Ihre Anfragen kommen und welche davon zu Aufträgen werden. Dann wissen Sie, welche Werbung sich lohnt und welche Sie sich sparen können.",
    demoText: "Erfundenes Beispiel mit 100 Anfragen aus sechs Monaten. Sortieren Sie die Quellen oder tippen Sie eine an.",
    features: [
      { title: "Quellen vergleichen", text: "Anfragen und Aufträge nebeneinander, zum Beispiel aus Google, von der Website oder über Empfehlungen." },
      { title: "Abschlussquote", text: "Wie viele Angebote angenommen werden und ob es mehr oder weniger werden." },
      { title: "Vertrieb im Verlauf", text: "Wie viele Anfragen jeden Monat kommen und was aus ihnen geworden ist." },
    ],
    questions: [
      { q: "Woher weiß das System, wie ein Kunde auf mich gekommen ist?", a: "Bei Anfragen über die Website lässt sich die Quelle meist mitschicken. Am Telefon fragen Sie kurz nach und wählen sie im CRM aus." },
      { q: "Was ist eine Abschlussquote?", a: "Der Anteil der Anfragen, aus denen ein Auftrag wird. Werden aus 18 Anfragen 13 Aufträge, sind das 72\u00a0Prozent." },
      { q: "Warum reicht die Zahl der Anfragen nicht?", a: "Viele Anfragen machen auch viel Arbeit. Im Beispiel oben bringt Google mehr als doppelt so viele Anfragen wie Empfehlungen, aber fast gleich viele Aufträge." },
      { q: "Ab wann lohnt sich das?", a: "Sobald Sie auf mehr als einem Weg Kunden gewinnen. Bei sehr wenigen Anfragen sind die Zahlen noch Zufall, dann hilft ein längerer Zeitraum." },
      { q: "Brauche ich dafür das CRM?", a: "Ausgewertet werden die Anfragen aus dem CRM, deshalb kommt INSIGHTS danach. Buchen können sollen Sie jeden Teil einzeln." },
      { q: "Was wird es kosten?", a: "Der Preis steht noch nicht fest. Geplant ist ein monatlicher Betrag je Teil." },
    ],
    askTitle: "Welche Zahlen fehlen Ihnen?",
    askQuestion: "Was würden Sie gern über Ihre Anfragen wissen?",
    askExample: "z.\u00a0B. was Instagram bringt",
  },
  {
    id: "LOCAL",
    slug: "local",
    short: "Google-Profil",
    line: "Hält Ihr Google-Profil aktuell und zeigt Ihnen neue Bewertungen.",
    when: "Kommt danach",
    seo: "Google-Unternehmensprofil aktuell halten",
    meta: "PRESENCEO LOCAL soll zeigen, was in Ihrem Google-Unternehmensprofil fehlt, und neue Bewertungen melden. Sehen Sie, was Kunden davon sehen.",
    title: "Ihr Profil bei Google, vollständig und aktuell",
    intro: "Wer in der Nähe sucht, sieht oft zuerst Ihr Google-Unternehmensprofil. LOCAL zeigt Ihnen, was dort fehlt, und meldet neue Bewertungen.",
    demoText: "Schalten Sie Angaben ein und aus. Das Profil zeigt, was ein Kunde davon sieht.",
    features: [
      { title: "Profil ergänzen", text: "Öffnungszeiten, Leistungen, Fotos und Beschreibung." },
      { title: "Bewertungen beantworten", text: "Neue Bewertungen sehen Sie sofort und antworten direkt." },
      { title: "In der Region gefunden werden", text: "Mit Angaben, die zu dem passen, wonach Kunden in Ihrer Gegend suchen." },
    ],
    questions: [
      { q: "Was ist ein Google-Unternehmensprofil?", a: "Das ist der Eintrag mit Adresse, Öffnungszeiten, Fotos und Bewertungen, der in der Google-Suche oder in Google Maps erscheint. Das Profil selbst ist kostenlos." },
      { q: "Warum ist ein vollständiges Profil wichtig?", a: "Wer in der Nähe sucht, entscheidet oft schon dort, wen er anruft. Fehlen Telefonnummer oder Öffnungszeiten, ruft er den nächsten Betrieb an." },
      { q: "Kann LOCAL einen Platz ganz oben versprechen?", a: "Nein, das kann niemand. Die Reihenfolge legt Google fest. Vollständige und richtige Angaben helfen aber dabei, gefunden zu werden." },
      { q: "Kann ich schlechte Bewertungen löschen lassen?", a: "Nur wenn sie gegen die Regeln von Google verstoßen. Sonst hilft eine ruhige, sachliche Antwort. LOCAL soll Ihnen neue Bewertungen melden, damit Sie schnell antworten können." },
      { q: "Bleibt das Profil in meiner Hand?", a: "Ja, das Profil gehört Ihrem Betrieb und bleibt in Ihrem Google-Konto." },
      { q: "Was wird es kosten?", a: "Der Preis steht noch nicht fest. Geplant ist ein monatlicher Betrag je Teil." },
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

export const faq: Question[] = [
  { q: "Kann ich das CRM schon nutzen?", a: "Nein, es ist noch in Planung. Wenn Sie mir schreiben, sage ich Ihnen Bescheid, sobald es losgeht." },
  { q: "Was wird es kosten?", a: "Die Preise stehen noch nicht fest. Geplant ist ein monatlicher Betrag je Teil." },
  { q: "Muss ich alle vier Teile nehmen?", a: "Nein. Sie sollen jeden Teil einzeln buchen können." },
  { q: "Wer richtet das ein?", a: "Ich richte es für Ihren Betrieb ein und helfe Ihnen, wenn Sie Fragen haben." },
];
