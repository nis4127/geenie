import { useEffect } from "react";
import { ArrowDown, ArrowRight, Check, Clock3, Mail, MapPin, Search, Zap } from "lucide-react";
import Layout from "../components/Layout";
import { FitCheck, OpenFactNote, PlotSteps, StoryCta, StoryFaq } from "../components/StoryBlocks";

const starterProjectUrl = "/projektanfrage?projekt=starter-website";
const starterPageUrl = "https://www.geenie-media.ch/starter-website";
const starterTitle = "Starter-Website für 499.– CHF | Geenie Media";
const starterDescription = "Eine klare Starter-Website für Handwerker und KMU: strukturierter One-Pager, mobile Anfrage und sauberes technisches Fundament – ohne unnötigen Ballast.";
const starterKeywords = "Website Handwerker Schweiz, Starter Website KMU, Webdesign Schweiz, One Pager Website";
const starterOgTitle = "Starter-Website für CHF 499.– | Geenie Media";
const starterOgDescription = "Wenn der Auftritt nicht länger aufgeschoben werden soll: ein klarer One-Pager für regionale Betriebe.";
const starterOgImage = "https://www.geenie-media.ch/assets/og-starter-website.png";

const included = [
  "Ein klar strukturierter One-Pager mit Leistungen, Über-uns-Bereich und Kontakt.",
  "Mobile-first Umsetzung auf einem schlanken High-Performance-Setup.",
  "Saubere technische Basis für grundlegende lokale Auffindbarkeit.",
  "Kontakt- und Maps-Integration, damit der nächste Schritt nicht gesucht werden muss.",
  "Keine laufenden Agentur-Abokosten; reguläre Hosting- und Domainkosten bleiben separat.",
];

const faqs = [
  { question: "Was, wenn ich noch keine fertigen Texte habe?", answer: "Das ist kein Grund, weiter aufzuschieben. Stichworte, bestehende PDFs oder ein kurzes Gespräch reichen für den Start. Welche redaktionelle Unterstützung im konkreten Fall nötig ist, klären wir vor der Umsetzung; sie ist nicht automatisch im Standardumfang enthalten." },
  { question: "Warum kein Standard-Template aus dem Baukasten?", answer: "Wir arbeiten mit einem bewährten Setup, aber nicht mit einer beliebigen Oberfläche. Struktur, Sprache, Bilder und Anfrageweg werden auf deinen Betrieb angepasst. So bleibt die Technik schlank, ohne dass der Auftritt austauschbar wirken muss." },
  { question: "Wie läuft die Freigabe ab?", answer: "Du erhältst einen vollständigen Entwurf, prüfst Inhalte und Links und gibst die Seite gesammelt frei. Offene Punkte werden vor dem Livegang festgehalten. Der genannte Zeitrahmen beginnt erst, wenn die nötigen Inhalte und Zugänge vorliegen." },
  { question: "Ist der Preis von CHF 499.– verbindlich?", answer: "Der Betrag beschreibt den aktuellen Standardumfang der Starter-Website. Zusätzliche Unterseiten, komplexe Funktionen, umfangreiche Texterstellung oder Sonderintegrationen werden separat besprochen. Preis und Liefertermin werden vor Projektstart bestätigt." },
];

export default function StarterWebsite() {
  useEffect(() => {
    document.title = starterTitle;
    const setMeta = (selector: string, attribute: "name" | "property", value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, selector.includes("property=") ? selector.split('property="')[1].split('"')[0] : selector.split('name="')[1].split('"')[0]);
        document.head.appendChild(element);
      }
      element.setAttribute("content", value);
    };
    setMeta('meta[name="description"]', "name", starterDescription);
    setMeta('meta[name="keywords"]', "name", starterKeywords);
    setMeta('meta[property="og:title"]', "property", starterOgTitle);
    setMeta('meta[property="og:description"]', "property", starterOgDescription);
    setMeta('meta[property="og:url"]', "property", starterPageUrl);
    setMeta('meta[property="og:type"]', "property", "website");
    setMeta('meta[property="og:site_name"]', "property", "Geenie Media");
    setMeta('meta[property="og:locale"]', "property", "de_CH");
    setMeta('meta[property="og:image"]', "property", starterOgImage);
    setMeta('meta[property="og:image:alt"]', "property", "Starter-Website Vorschau Geenie Media");
    setMeta('meta[name="twitter:card"]', "name", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", starterOgTitle);
    setMeta('meta[name="twitter:description"]', "name", starterOgDescription);
    setMeta('meta[name="twitter:image"]', "name", starterOgImage);
    const productSchema = {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: "Starter-Website für Handwerker & KMU",
      image: starterOgImage,
      description: "Standardisierte One-Pager-Website für regionale Betriebe; Preis und Umfang werden vor Projektstart bestätigt.",
      brand: { "@type": "Brand", name: "Geenie Media" },
      seller: { "@id": "https://www.geenie-media.ch/#organization" },
      mainEntityOfPage: { "@id": "https://www.geenie-media.ch/starter-website#webpage" },
      offers: { "@type": "Offer", priceCurrency: "CHF", price: "499.00", availability: "https://schema.org/InStock", url: starterPageUrl },
    };
    let schemaScript = document.head.querySelector<HTMLScriptElement>('script[data-starter-product-schema="true"]');
    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.type = "application/ld+json";
      schemaScript.dataset.starterProductSchema = "true";
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(productSchema);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = starterPageUrl;
  }, []);

  return (
    <Layout>
      <div className="relative overflow-hidden pb-16 sm:pb-0">
        <section className="border-b border-[#242832] px-6 pb-20 pt-16 sm:pb-28 sm:pt-24 lg:px-12 lg:pb-36 lg:pt-28">
          <div className="container mx-auto">
            <div className="grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
              <div>
                <div className="mb-7 flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#DEFF9A]"><span className="h-2 w-2 bg-[#DEFF9A]" />Starter-Website / digitales Fundament</div>
                <h1 className="max-w-4xl text-5xl font-bold leading-[0.9] tracking-[-0.055em] text-[#F6F4EA] sm:text-7xl lg:text-[6.4rem]">Wenn der Auftritt nicht länger warten soll: <span className="text-[#DEFF9A]">klar starten.</span></h1>
                <p className="mt-7 max-w-2xl text-xl font-bold leading-relaxed tracking-[-0.02em] text-slate-300 sm:text-2xl">Zwischen Baustelle, Telefon und Offerte bleibt die Website oft liegen. Wir bauen einen ruhigen One-Pager, der erklärt, führt und die wichtigsten Anfragen sauber einsammelt.</p>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">Für Handwerker, regionale Dienstleister und KMU, die kein digitales Grossprojekt brauchen, sondern ein solides Fundament für den Alltag.</p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-start"><div className="flex flex-col items-center sm:items-start"><a href={starterProjectUrl} className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#DEFF9A] px-7 py-4 font-mono text-sm font-bold uppercase tracking-wider text-[#050505] transition-colors hover:bg-[#cbf47d]">Starter-Website anfragen <ArrowRight className="h-4 w-4" /></a><span className="mt-2 text-center text-[10px] text-slate-500 sm:text-left">Unverbindliche Anfrage · aktueller Standardumfang prüfen</span></div><a href="#plot" className="inline-flex min-h-12 items-center justify-center gap-2 px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest text-slate-400 transition-colors hover:text-[#DEFF9A]">Ablauf verstehen <ArrowDown className="h-4 w-4" /></a></div>
                <OpenFactNote>CHF 499.– und «live in 7 Tagen» stammen aus dem aktuellen Standardangebot. Preis, Frist und Zusatzaufwand werden vor Projektstart bestätigt.</OpenFactNote>
              </div>
              <div className="space-y-7"><div className="relative border border-[#DEFF9A] bg-[#111318] p-7 sm:p-10"><div className="absolute -right-px -top-px h-16 w-16 border-l border-b border-[#DEFF9A]" /><div className="mb-8 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-slate-500"><span>System 01</span><span className="text-[#DEFF9A]">Starter</span></div><div className="text-[5.5rem] font-bold leading-none tracking-[-0.09em] text-[#F6F4EA] sm:text-[7rem]">499.–</div><div className="mt-3 font-mono text-base font-bold uppercase tracking-[0.18em] text-[#DEFF9A]">CHF / einmalig*</div><div className="my-8 h-px bg-[#242832]" /><div className="grid gap-4 text-sm text-slate-300"><div className="flex items-center gap-3"><Zap className="h-4 w-4 text-[#DEFF9A]" /> One-Pager für lokale Betriebe</div><div className="flex items-center gap-3"><Clock3 className="h-4 w-4 text-[#DEFF9A]" /> Klarer Umsetzungsrahmen</div><div className="flex items-center gap-3"><Mail className="h-4 w-4 text-[#DEFF9A]" /> Anfrage ohne Umwege</div></div><p className="mt-6 text-xs leading-relaxed text-slate-500">* Aktueller Richtwert für den Standardumfang; verbindliche Offerte vor Start.</p></div><div className="border border-[#242832] bg-[#0b0c0e] p-3 sm:p-4"><div className="mb-3 flex items-center gap-2 px-2 text-[10px] font-mono uppercase tracking-widest text-slate-600"><span className="h-2 w-2 rounded-full bg-[#DEFF9A]" /> Praxisbild / Handwerk-One-Pager</div><div className="overflow-hidden border border-[#242832] bg-[#F6F4EA] text-[#111318]"><div className="flex h-7 items-center gap-1 border-b border-[#d7d8d2] bg-[#e8e9e4] px-3"><span className="h-2 w-2 rounded-full bg-[#ff6b6b]" /><span className="h-2 w-2 rounded-full bg-[#ffd166]" /><span className="h-2 w-2 rounded-full bg-[#77dd77]" /><div className="ml-3 h-3 flex-1 bg-white/70" /></div><div className="grid min-h-[190px] grid-cols-[1.25fr_0.75fr] gap-3 p-4 sm:min-h-[220px] sm:p-6"><div className="flex flex-col justify-between"><div><div className="mb-5 h-2 w-20 bg-[#111318]" /><div className="h-5 w-4/5 bg-[#111318] sm:h-7" /><div className="mt-2 h-5 w-3/5 bg-[#DEFF9A] sm:h-7" /><p className="mt-4 max-w-[190px] text-[9px] leading-relaxed text-slate-500 sm:text-[10px]">Saubere Arbeit. Klare Beratung. Ihr Partner für regionale Projekte.</p></div><div className="flex items-center gap-2"><div className="bg-[#111318] px-3 py-2 text-[8px] font-bold text-[#F6F4EA]">Kontakt aufnehmen</div><MapPin className="h-4 w-4 text-[#111318]" /></div></div><div className="relative overflow-hidden bg-[#242832]"><div className="absolute inset-0 bg-gradient-to-br from-[#687263] via-[#3f493c] to-[#111318]" /><div className="absolute bottom-3 left-3 right-3 flex items-end justify-between"><span className="text-[8px] font-bold text-white">PRAXISBEISPIEL</span><Search className="h-4 w-4 text-[#DEFF9A]" /></div></div></div></div></div></div>
            </div>
          </div>
        </section>

        <section id="plot" className="border-b border-[#242832] px-6 py-20 sm:py-28 lg:px-12 lg:py-36"><div className="container mx-auto max-w-7xl"><p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#DEFF9A]">01 / Der Reibungsmoment</p><h2 className="mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">Nicht die Website fehlt. Es fehlt ein klarer nächster Schritt.</h2><p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate-300">Wenn Informationen über WhatsApp, E-Mail und Telefon verteilt ankommen, kostet nicht nur die Umsetzung Zeit. Auch das erste Gespräch beginnt jedes Mal bei null. Die Starter-Website bringt die wichtigsten Fragen an einen Ort und lässt Raum für das, was dein Betrieb wirklich kann.</p></div></section>
        <PlotSteps steps={[{ number: "01", title: "Ausgangslage", text: "Du schickst Logo, Bilder und Stichworte. Wir klären, was Kundinnen und Kunden vor der Anfrage wirklich wissen müssen." }, { number: "02", title: "System setzen", text: "Wir ordnen Inhalte, mobile Darstellung und Anfrageweg in einem schlanken One-Pager. Kein Baukasten-Chaos, keine unnötigen Unterseiten." }, { number: "03", title: "Im Alltag entlasten", text: "Nach deiner Prüfung führt die Seite zum nächsten Schritt: anrufen, Weg finden oder Anfrage mit den wichtigsten Eckdaten senden." }]} />
        <section className="border-b border-[#242832] px-6 py-20 sm:py-28 lg:px-12 lg:py-36"><div className="container mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-28"><div><p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#DEFF9A]">02 / Sinnlicher Beweis</p><h2 className="mt-5 max-w-md text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">Ruhe, wenn jemand auf dem Handy sucht.</h2></div><div className="max-w-3xl"><p className="text-xl leading-relaxed text-[#F6F4EA] sm:text-2xl">Eine gute Starter-Website fühlt sich nicht wie ein System an. Sie macht den Weg kürzer: Leistung verstehen, Vertrauen fassen, Anfrage senden.</p><p className="mt-7 text-base leading-relaxed text-slate-400 sm:text-lg">Der konkrete Beweis liegt in Struktur und Nutzung: klare Abschnitte, gut lesbare Typografie und ein Anfrageweg, der nicht erst nach dem dritten Scroll auftaucht.</p></div></div></section>
        <section className="border-b border-[#242832] px-6 py-20 sm:py-28 lg:px-12 lg:py-36"><div className="container mx-auto max-w-7xl"><p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#DEFF9A]">03 / Leistungsumfang</p><h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">Was im Standardfundament steckt.</h2><div className="mt-12 divide-y divide-[#242832] border-y border-[#242832]">{included.map((item) => <div key={item} className="flex gap-5 py-7 text-base leading-relaxed text-slate-300 sm:text-lg"><Check className="mt-1 h-5 w-5 shrink-0 text-[#DEFF9A]" aria-hidden="true" />{item}</div>)}</div><OpenFactNote>Zusätzliche Unterseiten, umfangreiche Texterstellung, komplexes Tracking und Sonderintegrationen sind keine stillschweigend enthaltenen Leistungen.</OpenFactNote></div></section>
        <FitCheck fits={["du einen klaren digitalen Einstieg für dein Unternehmen brauchst", "Logo, Bilder oder vorhandene Unterlagen liefern kannst – auch wenn Texte noch nicht perfekt sind", "du einen überschaubaren Start willst, der später modular wachsen kann"]} misses={["du primär den tiefstmöglichen Baukastenpreis suchst", "du kurzfristige Werbeslogans ohne belastbare Inhalte erwartest"]} />
        <StoryFaq items={faqs} />
        <StoryCta title="Ein solides Fundament ist kein Grossprojekt." text="Schick uns kurz, wo deine Website heute hakt. Wir prüfen, ob die Starter-Website passt oder ob ein anderer nächster Schritt ehrlicher wäre." href={starterProjectUrl} label="Starter-Website anfragen" />
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#242832] bg-[#050505]/95 p-3 backdrop-blur-sm sm:hidden"><a href={starterProjectUrl} className="flex min-h-12 items-center justify-center gap-2 bg-[#DEFF9A] px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#050505]">Starter-Website anfragen <ArrowRight className="h-4 w-4" /></a></div>
    </Layout>
  );
}
