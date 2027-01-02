export const homeContent = {
  hero: {
    kicker: "Geenie Media · Muttenz & Region Basel",
    heading: ["Weniger Marketing.", "Mehr System."],
    text: "Wenn Website, Flyer und Offerte nicht zusammenpassen, erklärst du deinen Betrieb in jedem Gespräch neu. Wir bringen Ruhe in deinen Auftritt – digital wie auf Papier.",
    primaryLabel: "Erstgespräch vereinbaren",
    secondaryLabel: "Muster im Showroom ansehen",
  },
  conflict: {
    heading:
      "Du machst gute Arbeit. Warum sieht man das nicht auf den ersten Blick?",
    paragraphs: [
      "Die meisten KMU starten mit einzelnen Bausteinen: eine Website vom Bekannten, ein Logo aus den Anfangsjahren, dazu ein PDF-Angebot aus dem eigenen Textprogramm. Für sich genommen funktioniert das irgendwie – bis ein wichtiger Kunde genau hinschaut.",
      "Plötzlich fehlt der rote Faden. Das Team sucht nach dem richtigen Logo, die Offerte wirkt wie ein Formular und die Website erklärt nicht, was euch eigentlich ausmacht.",
    ],
    closing: "Gutes Handwerk verdient keinen Flickenteppich.",
  },
  approach: {
    intro:
      "Statt lauter Werbesprüche bauen wir ein System, das dir den Rücken freihält:",
    pillars: [
      {
        number: "01",
        title: "Web & Struktur",
        subtitle: "Digitales Fundament",
        text: "Websites, die Besucher ruhig führen, Fragen vorwegnehmen und Anfragen sauber einsammeln – ohne Technik-Ballast für deinen Alltag.",
        href: "/starter-website",
        linkLabel: "Websites ansehen",
      },
      {
        number: "02",
        title: "Kreation & Marke",
        subtitle: "Klare Kante",
        text: "Ein Auftritt mit Wiedererkennungswert. Nicht, weil er allen gefällt, sondern weil er genau zu den Menschen passt, mit denen du arbeiten willst.",
        href: "/kreation",
        linkLabel: "Kreation ansehen",
      },
      {
        number: "03",
        title: "Print & Showroom",
        subtitle: "Fühlbarer Beweis",
        text: "Ein PDF ist schnell weggeklickt. Eine Mappe auf Naturkarton mit sauberer Prägung bleibt auf dem Tisch liegen – und verändert den Ton im Gespräch.",
        href: "/showroom",
        linkLabel: "Muster im Showroom ansehen",
      },
    ],
  },
  proof: {
    heading: "Aus der Praxis statt aus dem Lehrbuch.",
    placeholderNote:
      "Hier entstehen unsere Kundengeschichten. Die Projektkarten sind noch Platzhalter – echte Beispiele veröffentlichen wir nach Freigabe.",
  },
  entry: {
    heading: "Noch nicht sicher, wo du anfangen sollst?",
    quickStart: {
      title: "Schnellstart",
      text: "Unsere Starter-Website bringt dich in klaren Schritten online – ideal, wenn das Fundament endlich sitzen muss.",
    },
    conversation: {
      title: "Ehrlichkeits-Check",
      text: "Im kurzen Erstgespräch schauen wir gemeinsam auf deinen aktuellen Auftritt und sagen dir direkt, was Priorität hat – und was du dir sparen kannst.",
    },
  },
  closing: {
    heading: "Kein Pitch-Deck. Ein klares Gespräch.",
    text: "Erzähl uns kurz, wo es bei deinem Auftritt gerade hakt. Wir melden uns persönlich zurück.",
    label: "Gespräch anfragen",
  },
} as const;

export const homeFaqs = [
  {
    question: "Was macht Geenie Media?",
    answer:
      "Geenie Media entwickelt schnelle Websites, klare Markenauftritte und digitale Systeme für Handwerksbetriebe, regionale Dienstleister und KMU.",
  },
  {
    question: "Für welche Unternehmen arbeitet Geenie Media?",
    answer:
      "Geenie Media arbeitet vor allem für Handwerksbetriebe, regionale Dienstleister und KMU in Muttenz, Basel, Basel-Landschaft und der Schweiz.",
  },
  {
    question: "Welche digitalen Leistungen bietet Geenie Media an?",
    answer:
      "Zum Angebot gehören Webdesign, Webentwicklung, strategische Positionierung, Branding, Printumsetzung und digitale Kontaktwege wie Formulare, Maps-Anbindung und Tracking.",
  },
  {
    question: "Wie kann ich ein Projekt bei Geenie Media starten?",
    answer:
      "Du kannst eine unverbindliche Projektanfrage senden. In einem kurzen System-Check klären wir Ausgangslage, Ziel und den passenden nächsten Schritt.",
  },
] as const;

export interface ReferenceBase {
  id: string;
  category: string;
  customer: string;
  industry: string;
  conflict: string;
  solution: string;
  sensoryProof: string;
}

/** Only a released case can have a story URL; drafts cannot create dead links. */
export type ReferenceCase = ReferenceBase &
  (
    | { status: "placeholder"; storyHref?: never }
    | { status: "published"; storyHref: string }
  );

/** Replace editorial placeholders with approved facts, then set status and storyHref. */
export const homeCases: ReferenceCase[] = [
  {
    id: "web-struktur",
    category: "Web & Struktur",
    status: "placeholder",
    customer: "Kundenname folgt",
    industry: "Branche nach Freigabe",
    conflict: "Die konkrete Ausgangslage ergänzen wir mit dem Kunden.",
    solution: "Das umgesetzte System zeigen wir nach Freigabe.",
    sensoryProof: "Hier folgt ein echtes Detail aus dem Webprojekt.",
  },
  {
    id: "kreation-marke",
    category: "Kreation & Marke",
    status: "placeholder",
    customer: "Kundenname folgt",
    industry: "Branche nach Freigabe",
    conflict: "Die konkrete Ausgangslage ergänzen wir mit dem Kunden.",
    solution: "Den realisierten Markenauftritt zeigen wir nach Freigabe.",
    sensoryProof: "Hier folgt ein echtes Gestaltungsdetail.",
  },
  {
    id: "print-showroom",
    category: "Print & Showroom",
    status: "placeholder",
    customer: "Kundenname folgt",
    industry: "Branche nach Freigabe",
    conflict: "Die konkrete Ausgangslage ergänzen wir mit dem Kunden.",
    solution: "Die realisierte Printlösung zeigen wir nach Freigabe.",
    sensoryProof: "Hier folgt ein echtes Material- oder Druckdetail.",
  },
];
