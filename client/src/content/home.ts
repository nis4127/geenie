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
      "Echte Engpässe, Entscheidungen und Systeme aus der Praxis – wo Marke im Alltag greifen muss.",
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
  tag: string;
  title: string;
  customer: string;
  industry: string;
  scope: string;
  statusLabel: "Freigegeben" | "Entwurf";
  message: string;
  conflict: string;
  actor: string;
  solution: string;
  plot: string;
  sensoryProof: string;
  outcome: string;
  nextStep: string;
  relatedHref?: string;
  linkLabel?: string;
}

/** Only a released case can have a story URL; drafts cannot create dead links. */
export type ReferenceCase = ReferenceBase &
  (
    | { status: "placeholder"; storyHref?: never }
    | { status: "published"; storyHref: string }
  );

/** Replace practice examples with approved facts, then set status and storyHref. */
export const homeCases: ReferenceCase[] = [
  {
    id: "web-struktur",
    category: "Web & System",
    status: "placeholder",
    statusLabel: "Entwurf",
    tag: "Praxisbeispiel · Handwerk (Region Basel)",
    title: "Vom Zettel-Chaos zur klaren Anfrage.",
    customer: "Anonymisierter Handwerksbetrieb",
    industry: "Handwerk · Praxisbeispiel",
    scope: "Starter-Website + Anfrageformular",
    message: "Eine klare Anfrage beginnt mit einem ruhigen digitalen Weg.",
    conflict: "Gute Arbeit auf der Baustelle, aber eine veraltete Website ohne Struktur. Anfragen kamen per WhatsApp, Mail und Telefon rein – und die Hälfte der wichtigen Eckdaten fehlte.",
    actor: "Betriebsleitung und Kundschaft · Geenie Media als Strukturpartnerin",
    solution: "Eine ruhige Starter-Website mit klarem Aufbau und einem geführten Anfrage-Formular, das die wichtigsten Projektfragen vorab sauber einsammelt.",
    plot: "Aus verstreuten Nachrichten wird ein geführter Anfrageweg: Die Website ordnet die ersten Fragen, bevor der Betrieb zum Telefon greift.",
    sensoryProof: "Übersichtliche mobile Ansicht ohne Scroll-Ballast – in 3 Klicks zur vollständigen Anfrage.",
    outcome: "Praxisbeispiel ohne behauptete Kennzahlen oder Kundenerfolg.",
    nextStep: "Freigegebene Kundendaten können diesen Entwurf später ersetzen.",
    relatedHref: "/starter-website",
    linkLabel: "Beispiel ansehen",
  },
  {
    id: "print-showroom",
    category: "Print & Showroom",
    status: "placeholder",
    statusLabel: "Entwurf",
    tag: "Praxisbeispiel · Beratung & Treuhand",
    title: "Ein Angebot, das auf dem Tisch liegen bleibt.",
    customer: "Anonymisierte Beratungs- und Treuhandpraxis",
    industry: "Beratung & Treuhand · Praxisbeispiel",
    scope: "Präsentationsmappe + Printsystem",
    message: "Ein Angebot kann mehr sein als eine Zahl unten rechts.",
    conflict: "Hochwertige Beratung, aber Offerten als austauschbares Standard-PDF. Im Preisvergleich zählte am Ende nur noch die Zahl unten rechts.",
    actor: "Beratungsteam und Kundschaft im Gespräch · Geenie Media als Umsetzungspartnerin",
    solution: "Einheitliche Präsentationsmappe mit strukturierten Einlegern, abgestimmt auf Website und Briefschaft – ein Auftritt aus einem Guss.",
    plot: "Das Gespräch startet nicht mehr beim Preis: Eine abgestimmte Mappe gibt Leistungen, Haltung und nächstem Schritt einen gemeinsamen Ort.",
    sensoryProof: "Schwerer Naturkarton, ruhige Typografie und dezente Blindprägung. Das Papier gibt dem Gespräch Gewicht, bevor der erste Satz fällt.",
    outcome: "Praxisbeispiel ohne behauptete Kennzahlen oder Kundenerfolg.",
    nextStep: "Freigegebene Kundendaten können diesen Entwurf später ersetzen.",
    relatedHref: "/showroom",
    linkLabel: "Muster im Showroom ansehen",
  },
  {
    id: "kreation-marke",
    category: "Kreation & Marke",
    status: "placeholder",
    statusLabel: "Entwurf",
    tag: "Praxisbeispiel · Regionaler Dienstleister",
    title: "Raus aus dem Flickenteppich.",
    customer: "Anonymisierter regionaler Dienstleister",
    industry: "Dienstleistung · Praxisbeispiel",
    scope: "Markenfundament + Alltagstemplates",
    message: "Ein klares Markenfundament macht gute Arbeit auf jedem Kanal erkennbar.",
    conflict: "Über die Jahre gewachsen mit drei verschiedenen Logos, unterschiedlichen Farben auf Fahrzeug, Flyer und Website – jeder Mitarbeitende erklärte das Angebot anders.",
    actor: "Unternehmensleitung und Mitarbeitende · Geenie Media als Markenpartnerin",
    solution: "Ein klares Markenfundament ohne unnötigen Schnickschnack: reduzierte Gestaltung, klare Sprachregelung und sofort nutzbare Vorlagen für den Alltag.",
    plot: "Aus drei Versionen wird eine gemeinsame Sprache: Gestaltung und Vorlagen helfen dem Team, das Angebot gleich klar zu erklären.",
    sensoryProof: "Vom Fahrzeug-Aufkleber bis zur E-Mail-Signatur wirkt alles wie aus einer Hand – erkennbar auf den ersten Blick.",
    outcome: "Praxisbeispiel ohne behauptete Kennzahlen oder Kundenerfolg.",
    nextStep: "Freigegebene Kundendaten können diesen Entwurf später ersetzen.",
    relatedHref: "/ueber-uns",
    linkLabel: "Arbeitsweise entdecken",
  },
];
