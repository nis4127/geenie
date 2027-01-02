import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import type { ReferenceCase } from "@/content/home";

export default function ReferenceCard({
  reference,
}: {
  reference: ReferenceCase;
}) {
  return (
    <article
      className="flex h-full flex-col border-t border-tactical-grey py-7 sm:py-9"
      data-case-id={reference.id}
      data-case-status={reference.status}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-wider text-system-lime">
          {reference.category}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
          {reference.statusLabel}
        </span>
      </div>
      <p className="mt-7 font-mono text-[10px] uppercase tracking-wider text-slate-400">
        {reference.tag}
      </p>
      <h3 className="mt-3 text-2xl leading-tight text-signal-white">{reference.title}</h3>
      <p className="mt-2 text-sm text-slate-400">
        {reference.industry} · {reference.scope}
      </p>
      <dl className="mt-7 flex-1 space-y-5 text-sm leading-relaxed">
        <div>
          <dt className="mb-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Ausgangslage / Konflikt
          </dt>
          <dd className="text-slate-300">{reference.conflict}</dd>
        </div>
        <div>
          <dt className="mb-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Akteur
          </dt>
          <dd className="text-slate-300">{reference.actor}</dd>
        </div>
        <div>
          <dt className="mb-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Lösung / System
          </dt>
          <dd className="text-slate-300">{reference.solution}</dd>
        </div>
        <div>
          <dt className="mb-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Sinnlicher Beweis
          </dt>
          <dd className="text-slate-300">{reference.sensoryProof}</dd>
        </div>
      </dl>
      {reference.status === "published" ? (
        <a
          href={reference.storyHref}
          className="mt-7 inline-flex min-h-11 items-center gap-3 self-start text-sm font-medium text-system-lime transition-colors hover:text-signal-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-system-lime"
        >
          Geschichte lesen <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : reference.relatedHref ? (
        <div className="mt-7">
          <a
            href={reference.relatedHref}
            className="inline-flex min-h-11 items-center gap-3 text-sm font-medium text-system-lime transition-colors hover:text-signal-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-system-lime"
          >
            {reference.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <p className="mt-2 text-xs text-slate-400">Praxisbeispiel · keine freigegebene Kundenreferenz</p>
        </div>
      ) : (
        <div className="mt-7">
          <button
            type="button"
            onClick={() =>
              toast.info(
                "Diese Kundengeschichte ist noch nicht veröffentlicht. Die Projektkarte ist ein Platzhalter."
              )
            }
            className="inline-flex min-h-11 items-center gap-3 text-left text-sm text-slate-400 transition-colors hover:text-signal-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-system-lime"
            aria-label={`${reference.category}: Geschichte lesen – noch nicht veröffentlicht`}
          >
            Geschichte lesen{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="text-xs text-slate-400">Noch nicht veröffentlicht</p>
        </div>
      )}
    </article>
  );
}
