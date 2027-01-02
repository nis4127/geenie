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
    subheadline:
      "Keine Leistungskataloge, sondern echte Engpässe, Entscheidungen und Systeme – dort, wo Marke im Alltag greifen muss.",
    editorialNote:
      "Echte Zahlen, Namen und Zitate erscheinen nur mit Freigabe. Wo noch Platzhalter stehen, arbeiten wir mit anonymisierten Mustern aus dem Alltag.",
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
  category: "Web & System" | "Kreation & Marke" | "Print & Showroom";
  customer: string;
  industry: string;
  scope: string;
  statusLabel: "Freigegeben" | "Entwurf";
  message: string;
  conflict: string;
  actor: string;
  plot: string;
  sensoryProof: string;
  outcome: string;
  nextStep: string;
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
    category: "Web & System",
    status: "placeholder",
    statusLabel: "Entwurf",
    customer: "Handwerksbetrieb Region Basel",
    industry: "Handwerk · System-Check + Website",
    scope: "System-Check + Website",
    message: "Gute Arbeit wird verständlich, wenn der digitale Weg dorthin ruhig und klar führt.",
    conflict: "Die konkrete Ausgangslage wird anonymisiert ergänzt, sobald sie für die Veröffentlichung freigegeben ist.",
    actor: "Geschäftsleitung und Team · Geenie Media als Strukturpartnerin",
    plot: "Anfang: Einzelne Inhalte stehen nebeneinander. Zuspitzung: Interessierte müssen zu viel zusammensuchen. Auflösung: Die freigegebene Website ordnet Fragen, Leistungen und Anfrageweg.",
    sensoryProof: "Hier folgt ein belegtes Detail aus Navigation, Kontaktweg oder mobiler Ansicht.",
    outcome: "Platzhalter für den belegten Effekt oder einen freigegebenen O-Ton.",
    nextStep: "Freigabe der anonymisierten Geschichte und des Webdetails.",
  },
  {
    id: "kreation-marke",
    category: "Kreation & Marke",
    status: "placeholder",
    statusLabel: "Entwurf",
    customer: "Regionaler Dienstleister",
    industry: "Dienstleistung · Markenauftritt",
    scope: "Markensystem + Gestaltung",
    message: "Ein eigenständiger Auftritt muss nicht allen gefallen – er muss den richtigen Menschen Orientierung geben.",
    conflict: "Die konkrete Reibung zwischen bisherigem Auftritt und gewünschter Positionierung wird nach Freigabe eingetragen.",
    actor: "Unternehmensleitung · Geenie Media als Marken- und Umsetzungspartnerin",
    plot: "Anfang: Die Qualität des Angebots bleibt im Auftritt uneinheitlich. Zuspitzung: Jedes Medium erzählt die Marke anders. Auflösung: Ein verbindliches System gibt Sprache, Bild und Gestaltung eine gemeinsame Richtung.",
    sensoryProof: "Hier folgt ein freigegebenes Detail aus Typografie, Bildsprache oder einem konkreten Touchpoint.",
    outcome: "Platzhalter für den belegten Effekt oder einen freigegebenen O-Ton.",
    nextStep: "Freigabe der Kundenbezeichnung und des sichtbaren Markendetails.",
  },
  {
    id: "print-showroom",
    category: "Print & Showroom",
    status: "placeholder",
    statusLabel: "Entwurf",
    customer: "KMU aus der Region Basel",
    industry: "KMU · Print- und Präsentationsmaterial",
    scope: "Print-Mappe + Showroom-Muster",
    message: "Wenn ein Auftritt im Gespräch auf dem Tisch liegt, wird Qualität nicht nur erklärt, sondern spürbar.",
    conflict: "Die konkrete Ausgangslage und der frühere Medienmix werden nach Freigabe sachlich ergänzt.",
    actor: "Geschäftsleitung im Kundentermin · Geenie Media als Kreations- und Systempartnerin",
    plot: "Anfang: Das Angebot wird digital verschickt und schnell weggeklickt. Zuspitzung: Im Gespräch fehlt ein gemeinsamer Bezugspunkt. Auflösung: Eine abgestimmte Printlösung bringt Inhalt, Material und Gespräch an einen Ort.",
    sensoryProof: "Hier folgt das belegte Detail: Papier, Grammatur, Bindung, Prägung oder ein freigegebenes Muster.",
    outcome: "Platzhalter für den belegten Effekt im Kundentermin oder einen freigegebenen O-Ton.",
    nextStep: "Freigabe des Materials und des sinnlichen Belegs.",
  },
];
