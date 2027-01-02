import type { ReactNode } from "react";
import { ArrowRight, Check, X } from "lucide-react";

const section = "border-b border-[#242832] px-6 py-20 sm:py-28 lg:px-12 lg:py-36";
const container = "container mx-auto max-w-7xl";
const kicker = "font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#DEFF9A]";

export function PlotSteps({
  steps,
  label = "03 / Der Ablauf",
  title = "Vom Engpass zum System.",
}: {
  steps: Array<{ number: string; title: string; text: string }>;
  label?: string;
  title?: string;
}) {
  return (
    <section className={section} aria-labelledby="plot-title">
      <div className={container}>
        <div className="mb-12 max-w-2xl sm:mb-16">
          <p className={kicker}>{label}</p>
          <h2 id="plot-title" className="mt-5 text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">{title}</h2>
        </div>
        <div className="grid gap-px border border-[#242832] bg-[#242832] md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="bg-[#050505] p-7 sm:p-9">
              <p className="font-mono text-sm font-bold text-[#DEFF9A]">{step.number}</p>
              <h3 className="mt-12 text-2xl font-bold tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-slate-400">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FitCheck({
  fits,
  misses,
  label = "04 / Kante & Passung",
  title = "Nicht für alle. Und genau deshalb klar.",
}: {
  fits: string[];
  misses: string[];
  label?: string;
  title?: string;
}) {
  return (
    <section className={section} aria-labelledby="fit-title">
      <div className={container}>
        <p className={kicker}>{label}</p>
        <h2 id="fit-title" className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-px border border-[#242832] bg-[#242832] md:grid-cols-2">
          <div className="bg-[#111318] p-7 sm:p-10">
            <h3 className="text-xl font-bold text-[#F6F4EA]">Passt gut, wenn …</h3>
            <ul className="mt-7 space-y-5 text-base leading-relaxed text-slate-300">
              {fits.map((item) => <li key={item} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-[#DEFF9A]" aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
          <div className="bg-[#050505] p-7 sm:p-10">
            <h3 className="text-xl font-bold text-[#F6F4EA]">Passt weniger, wenn …</h3>
            <ul className="mt-7 space-y-5 text-base leading-relaxed text-slate-400">
              {misses.map((item) => <li key={item} className="flex gap-3"><X className="mt-1 h-5 w-5 shrink-0 text-slate-600" aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StoryFaq({
  items,
  label = "05 / Ungeschönt gefragt",
  title = "Was vor dem Start klar sein sollte.",
}: {
  items: Array<{ question: string; answer: string }>;
  label?: string;
  title?: string;
}) {
  return (
    <section className={section} aria-labelledby="story-faq-title">
      <div className={container}>
        <div className="mb-12 max-w-2xl">
          <p className={kicker}>{label}</p>
          <h2 id="story-faq-title" className="mt-5 text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">{title}</h2>
        </div>
        <div className="max-w-4xl divide-y divide-[#242832] border-y border-[#242832]">
          {items.map((item) => (
            <details key={item.question} className="py-6">
              <summary className="cursor-pointer list-none pr-8 text-xl font-bold text-[#F6F4EA] marker:hidden">{item.question}</summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-slate-400">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StoryCta({
  title,
  text,
  href,
  label,
  children,
}: {
  title: string;
  text: string;
  href: string;
  label: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-[#242832] bg-[#111318] px-6 py-20 sm:py-28 lg:px-12 lg:py-36" aria-labelledby="story-cta-title">
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end`}>
        <div>
          <p className={kicker}>06 / Der nächste Schritt</p>
          <h2 id="story-cta-title" className="mt-5 max-w-4xl text-4xl font-bold leading-[0.96] tracking-[-0.05em] sm:text-6xl">{title}</h2>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-300">{text}</p>
          {children}
        </div>
        <a href={href} className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#DEFF9A] px-7 py-4 font-mono text-sm font-bold uppercase tracking-wider text-[#050505] transition-colors hover:bg-[#cbf47d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DEFF9A]">
          {label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function OpenFactNote({ children }: { children: ReactNode }) {
  return <p className="mt-5 border-l-2 border-[#DEFF9A] pl-4 text-xs leading-relaxed text-slate-500">Offener Fakt / vor Projektstart bestätigen: {children}</p>;
}
