import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import Layout from "@/components/Layout";
import ReferenceCard from "@/components/home/ReferenceCard";
import { homeCases, homeContent, homeFaqs, type ReferenceCase } from "@/content/home";
import { useCtaExperiment } from "@/hooks/useCtaExperiment";

const HOME_CTA_EXPERIMENT = {
  id: "home_cta_01",
  page: "home",
  ctaId: "home_hero_project_request",
} as const;

const primaryLink =
  "inline-flex min-h-14 items-center justify-center gap-3 bg-system-lime px-6 py-4 text-center text-sm font-semibold text-operator-black transition-[background-color,transform] duration-150 hover:bg-[#cbf47d] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-system-lime";
const textLink =
  "inline-flex min-h-11 items-center gap-3 text-sm font-medium text-system-lime transition-colors hover:text-signal-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-system-lime";
const kicker =
  "font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-system-lime sm:text-xs";

export default function Home() {
  const { variant, onCtaClick } = useCtaExperiment(HOME_CTA_EXPERIMENT);
  const [caseFilter, setCaseFilter] = useState<"Alle" | ReferenceCase["category"]>("Alle");
  const visibleCases = caseFilter === "Alle"
    ? homeCases
    : homeCases.filter(reference => reference.category === caseFilter);

  return (
    <Layout>
      {/* 1. Hero — one headline, two direct and crawlable routes. */}
      <section
        aria-labelledby="home-hero-title"
        className="border-b border-tactical-grey bg-operator-black py-16 sm:py-20 lg:py-24"
      >
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
            <div className="lg:col-span-7">
              <p className={kicker}>{homeContent.hero.kicker}</p>
              <h1
                id="home-hero-title"
                className="mt-7 text-[clamp(2.5rem,5.2vw,5rem)] leading-[1.06] tracking-[-0.055em]"
              >
                <span className="block">{homeContent.hero.heading[0]}</span>
                <span className="block text-geenie-gold">
                  {homeContent.hero.heading[1]}
                </span>
              </h1>
              <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-slate-300 sm:text-xl">
                {homeContent.hero.text}
              </p>
              <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6">
                <a
                  href="/projektanfrage"
                  onClick={() => onCtaClick("hero")}
                  data-test-id={HOME_CTA_EXPERIMENT.id}
                  data-variant={variant}
                  className={primaryLink}
                >
                  {homeContent.hero.primaryLabel}{" "}
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="/showroom"
                  className={`${textLink} justify-center sm:justify-start`}
                >
                  {homeContent.hero.secondaryLabel}{" "}
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
              <p className="mt-8 max-w-[32rem] text-sm leading-relaxed text-slate-400">
                Webdesign, Markenauftritt und Print für KMU und Handwerk. Aus
                Muttenz, für die Region Basel und die Schweiz.
              </p>
            </div>
            <figure className="lg:col-span-5">
              <div className="border-l-2 border-geenie-gold pl-4 sm:pl-6">
                <img
                  src="/assets/home-arbeitsalltag-1280.webp"
                  srcSet="/assets/home-arbeitsalltag-640.webp 640w, /assets/home-arbeitsalltag-1280.webp 1280w"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  width="1280"
                  height="853"
                  alt="Hände halten ein offenes Notizbuch; daneben stehen Kaffee und Laptop."
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-4 pl-4 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-slate-400 sm:pl-6">
                Digital wie auf Papier. · Symbolbild, kein Kundenprojekt
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Conflict — an illustrative everyday scene, not a client claim. */}
      <section
        id="problem"
        aria-labelledby="home-conflict-title"
        className="scroll-mt-28 border-b border-tactical-grey bg-graphite py-20 sm:py-24 lg:py-28"
      >
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className={kicker}>01 / Der Alltag</p>
            <h2
              id="home-conflict-title"
              className="mt-5 max-w-[32rem] text-3xl leading-tight sm:text-4xl lg:text-5xl"
            >
              {homeContent.conflict.heading}
            </h2>
          </div>
          <div className="lg:col-span-7">
            <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-slate-300">
              {homeContent.conflict.paragraphs.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="border-l-2 border-geenie-gold py-1 pl-5 text-xl font-medium text-signal-white">
                {homeContent.conflict.closing}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Resolution — three clear pillars, without a wall of service boxes. */}
      <section
        id="services"
        aria-labelledby="home-approach-title"
        className="scroll-mt-28 border-b border-tactical-grey bg-operator-black py-20 sm:py-24 lg:py-28"
      >
        <div className="container">
          <p className={kicker}>02 / Wie wir arbeiten</p>
          <h2
            id="home-approach-title"
            className="mt-5 max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-5xl"
          >
            {homeContent.approach.intro}
          </h2>
          <div className="mt-12 grid gap-8 sm:mt-16 md:grid-cols-3 md:gap-10">
            {homeContent.approach.pillars.map(pillar => (
              <article
                key={pillar.number}
                className="flex flex-col border-t border-tactical-grey pt-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-sm text-geenie-gold">
                    {pillar.number}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {pillar.subtitle}
                  </p>
                </div>
                <h3 className="mt-6 text-2xl leading-tight lg:text-3xl">
                  {pillar.title}
                </h3>
                <p className="mt-5 flex-1 text-base leading-relaxed text-slate-300">
                  {pillar.text}
                </p>
                <a href={pillar.href} className={`${textLink} mt-7 self-start`}>
                  {pillar.linkLabel}{" "}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
          <div className="mt-12 flex flex-col justify-between gap-5 border-y border-tactical-grey py-6 sm:mt-16 sm:flex-row sm:items-center">
            <p className="text-sm leading-relaxed text-slate-300">
              Lieber erst etwas in der Hand halten? Dein kostenloses
              Broschüren-Muster gibt es hier.
            </p>
            <a href="/musterdruck" className={`${textLink} shrink-0`}>
              Musterdruck konfigurieren{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. References — story template with explicit evidence status. */}
      <section
        id="referenzen"
        aria-labelledby="home-proof-title"
        className="scroll-mt-28 border-b border-tactical-grey bg-graphite py-20 sm:py-24 lg:py-28"
      >
        <div className="container">
          <p className={kicker}>Referenzen &amp; Geschichten</p>
          <h2
            id="home-proof-title"
            className="mt-5 max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-5xl"
          >
            {homeContent.proof.heading}
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
            {homeContent.proof.subheadline}
          </p>
          <div className="mt-9 flex flex-wrap gap-2 border-y border-tactical-grey py-4" aria-label="Referenzen filtern">
            {(["Alle", "Web & System", "Kreation & Marke", "Print & Showroom"] as const).map(filter => (
              <button
                key={filter}
                type="button"
                onClick={() => setCaseFilter(filter)}
                aria-pressed={caseFilter === filter}
                className={`min-h-10 border px-3 py-2 text-left font-mono text-[10px] uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-system-lime ${caseFilter === filter ? "border-system-lime bg-system-lime text-operator-black" : "border-tactical-grey text-slate-400 hover:border-system-lime hover:text-signal-white"}`}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {visibleCases.map(reference => (
              <ReferenceCard key={reference.id} reference={reference} />
            ))}
          </div>
          <aside className="mt-10 border-l-2 border-geenie-gold bg-operator-black px-5 py-5 text-sm leading-relaxed text-slate-300" aria-label="Redaktioneller Hinweis">
            <p className="font-mono text-[10px] uppercase tracking-wider text-geenie-gold">Redaktioneller Status</p>
            <p className="mt-2">{homeContent.proof.editorialNote}</p>
          </aside>
          <div className="mt-9 border-t border-tactical-grey pt-10 sm:mt-12">
            <div className="grid gap-9 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className={kicker}>Bereits veröffentlichte Kundenstimme</p>
                <blockquote className="mt-5 max-w-2xl">
                  <p className="text-xl leading-relaxed text-signal-white sm:text-2xl">
                    «Besonders wertvoll waren die klaren, konkreten
                    Handlungsanweisungen, die wir direkt in unseren
                    Arbeitsalltag integrieren konnten.»
                  </p>
                  <footer className="mt-5 text-sm text-slate-400">
                    Gian Jonasch · Confiserie Jonasch
                  </footer>
                </blockquote>
              </div>
              <div className="lg:col-span-5">
                <p className={kicker}>Eine echte Printreferenz</p>
                <h3 className="mt-5 text-2xl">Das Bâléro-Booklet.</h3>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Für unseren Kunden Bâléro realisiert. Öffne die fertige
                  Broschüre als PDF und blättere sie direkt im Browser durch.
                </p>
                <a
                  href="/assets/balero-booklet-geenie-media.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${textLink} mt-5`}
                >
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />{" "}
                  Referenz-Booklet ansehen (PDF){" "}
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
            <details className="group mt-9 border-t border-tactical-grey pt-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-sm text-slate-400 marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-system-lime">
                Weitere veröffentlichte Kundenstimmen{" "}
                <ChevronDown
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="grid gap-8 pt-6 md:grid-cols-2">
                <blockquote className="text-base leading-relaxed text-slate-300">
                  <p>
                    «Präzise Analyse statt Standardlösungen. Die Zusammenarbeit
                    war ein entscheidender Schritt nach vorn. Absolut
                    professionell und zielgerichtet.»
                  </p>
                  <footer className="mt-4 text-sm text-slate-400">
                    Michael Schnepf · Forst &amp; Bagger Schnepf
                  </footer>
                </blockquote>
                <blockquote className="text-base leading-relaxed text-slate-300">
                  <p>
                    «Ein digitaler Auftritt, der nicht nur gut aussieht, sondern
                    echtes Geschäft generiert. Wer Ergebnisse will, ist hier
                    richtig.»
                  </p>
                  <footer className="mt-4 text-sm text-slate-400">
                    Joël Kunz · Produktionsleiter, Balero
                  </footer>
                </blockquote>
              </div>
            </details>
          </div>
          <div className="mt-14 border-t border-tactical-grey pt-10 sm:mt-16 sm:flex sm:items-end sm:justify-between sm:gap-10">
            <div>
              <p className={kicker}>Der nächste Schritt</p>
              <h3 className="mt-4 text-3xl leading-tight sm:text-4xl">Dein Projekt hat eine eigene Vorgeschichte.</h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">Lass uns kurz prüfen, ob ein System-Check, eine Starter-Website oder ein Showroom-Muster der sinnvollste nächste Schritt ist.</p>
            </div>
            <a href="/projektanfrage" onClick={() => onCtaClick("mid_page")} className={`${primaryLink} mt-7 shrink-0 sm:mt-0`}>
              Erstgespräch anfragen <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Entry — two low-friction options; existing FAQs stay accessible. */}
      <section
        id="einstieg"
        aria-labelledby="home-entry-title"
        className="scroll-mt-28 border-b border-tactical-grey bg-operator-black py-20 sm:py-24 lg:py-28"
      >
        <div className="container">
          <p className={kicker}>04 / Ein guter Anfang</p>
          <h2
            id="home-entry-title"
            className="mt-5 max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-5xl"
          >
            {homeContent.entry.heading}
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:gap-16">
            <article className="border-t border-tactical-grey pt-7">
              <p className="font-mono text-xs uppercase tracking-wider text-geenie-gold">
                Das Fundament setzen
              </p>
              <h3 className="mt-5 text-2xl sm:text-3xl">
                {homeContent.entry.quickStart.title}
              </h3>
              <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-slate-300">
                {homeContent.entry.quickStart.text}
              </p>
              <a href="/starter-website" className={`${textLink} mt-6`}>
                Starter-Website ansehen{" "}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </article>
            <article className="border-t border-tactical-grey pt-7">
              <p className="font-mono text-xs uppercase tracking-wider text-geenie-gold">
                Erst gemeinsam hinschauen
              </p>
              <h3 className="mt-5 text-2xl sm:text-3xl">
                {homeContent.entry.conversation.title}
              </h3>
              <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-slate-300">
                {homeContent.entry.conversation.text}
              </p>
              <a
                href="/projektanfrage"
                onClick={() => onCtaClick("mid_page")}
                className={`${textLink} mt-6`}
              >
                Erstgespräch vereinbaren{" "}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </article>
          </div>
          <div
            id="faq"
            className="mt-16 scroll-mt-28 sm:mt-20"
            aria-labelledby="home-faq-title"
          >
            <h3 id="home-faq-title" className="mb-6 text-2xl">
              Klarheit vor dem ersten Gespräch.
            </h3>
            <div className="divide-y divide-tactical-grey border-y border-tactical-grey">
              {homeFaqs.map(faq => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-base font-medium text-signal-white marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-system-lime sm:text-lg">
                    {faq.question}
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-system-lime transition-transform duration-150 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-4 max-w-3xl pr-8 leading-relaxed text-slate-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Closing — no modal, no artificial urgency, no new form. */}
      <section
        aria-labelledby="home-closing-title"
        className="border-b border-tactical-grey bg-graphite py-20 sm:py-24 lg:py-28"
      >
        <div className="container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-8">
            <p className={kicker}>05 / Der nächste Schritt</p>
            <h2
              id="home-closing-title"
              className="mt-5 max-w-3xl text-4xl leading-tight sm:text-5xl lg:text-6xl"
            >
              {homeContent.closing.heading}
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              {homeContent.closing.text}
            </p>
            <a
              href="/projektanfrage"
              onClick={() => onCtaClick("footer")}
              className={`${primaryLink} mt-8 w-full sm:w-auto`}
            >
              {homeContent.closing.label}{" "}
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <figure className="flex items-center gap-5 lg:col-span-4 lg:flex-col lg:items-start">
            <img
              src="/assets/portrait-yannis-optimized.webp"
              width="2752"
              height="1536"
              alt="Yannis Denzler, deine persönliche Ansprechperson bei Geenie Media in Muttenz."
              loading="lazy"
              decoding="async"
              className="h-24 w-20 shrink-0 object-cover object-[65%_center] lg:h-48 lg:w-40"
            />
            <figcaption className="text-sm leading-relaxed text-slate-400">
              <span className="block text-base font-medium text-signal-white">
                Yannis Denzler
              </span>
              Deine Ansprechperson bei Geenie Media.
              <br />
              Muttenz &amp; Region Basel.
            </figcaption>
          </figure>
        </div>
      </section>
    </Layout>
  );
}
