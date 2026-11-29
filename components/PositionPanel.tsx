import { formatYearMonth, type PublicExperience } from "@/content/experience";
import { hasTodo } from "@/lib/todo";
import { Rich } from "./Todo";
import { AccentBar, ArrowLink, Dash, Pill } from "./ui";

function Dates({ start, end }: { start: string; end?: string }) {
  const endLabel = end && end.trim() ? formatYearMonth(end) : "Present";
  return (
    <span className="tabular font-mono text-[12px] text-ink-subtle">
      <Rich text={formatYearMonth(start)} /> – <Rich text={endLabel} />
    </span>
  );
}

export function PositionPanel({ entry }: { entry: PublicExperience }) {
  const stealth = !!entry.stealth;
  // For stealth roles the real organisation never reaches this component:
  // `toPublic()` strips `org` / `orgUrl` before rendering.
  const orgName = stealth ? "Stealth startup" : entry.org;
  const orgUrl = stealth ? undefined : entry.orgUrl;
  const meta = [stealth ? entry.sector : undefined, entry.location].filter(Boolean) as string[];

  return (
    <article className="bg-surface p-7 sm:p-9">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="font-serif text-[28px] leading-[1.15] tracking-[-0.01em] text-navy-900">
          <Rich text={entry.role} />
        </h3>
        <div className="flex shrink-0 items-center gap-3 sm:justify-end">
          {stealth && <Pill>Stealth</Pill>}
          <Dates start={entry.start} end={entry.end} />
        </div>
      </div>

      <p className="mt-1.5 text-[15px] text-ink-muted">
        {orgUrl && !hasTodo(orgUrl) ? (
          <a
            href={orgUrl}
            className="underline decoration-rule underline-offset-4 hover:decoration-gold-700"
            rel="noopener noreferrer"
          >
            {orgName}
          </a>
        ) : (
          <Rich text={orgName ?? ""} />
        )}
        {meta.map((m) => (
          <span key={m}>
            <span aria-hidden className="mx-2 text-rule">
              ·
            </span>
            <Rich text={m} />
          </span>
        ))}
      </p>

      <AccentBar className="mt-6" />

      <div className={`mt-6 grid gap-6 ${entry.keyFigure ? "sm:grid-cols-[minmax(120px,180px)_1fr] sm:gap-8" : ""}`}>
        {entry.keyFigure && (
          <p className="flex flex-col gap-1">
            <span className="type-figure text-[48px] text-navy-900">
              <Rich text={entry.keyFigure.value} />
            </span>
            <span className="text-[13px] leading-snug text-ink-subtle">
              <Rich text={entry.keyFigure.label} />
            </span>
          </p>
        )}
        <ul className="space-y-2.5">
          {entry.bullets.map((b) => (
            <li key={b} className="flex gap-3 text-[15px] leading-[1.6] text-ink-muted">
              <Dash />
              <span>
                <Rich text={b} />
              </span>
            </li>
          ))}
        </ul>
      </div>

      {entry.research && (
        <div className="mt-7 border-t border-rule pt-5">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">{entry.research.title}</h4>
          <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {entry.research.items.map((r) => (
              <li key={r} className="flex gap-3 text-[15px] leading-[1.55] text-ink-muted">
                <Dash />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {entry.relatedProject && (
        <div className="mt-7 border-t border-rule pt-5">
          <ArrowLink href={`/work/${entry.relatedProject}/`}>Related project</ArrowLink>
        </div>
      )}
    </article>
  );
}
