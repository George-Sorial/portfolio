import Link from "next/link";
import { Rich } from "./Todo";
import { Eyebrow } from "./ui";

export type FactRow = { label: string; value: React.ReactNode; href?: string };

/**
 * "At a glance" fact panel: slightly lighter navy with a 2px gold top border,
 * label/value pairs separated by hairlines. Reused for case-study facts.
 */
export function GlancePanel({
  title = "At a glance",
  rows,
  id,
}: {
  title?: string;
  rows: FactRow[];
  id: string;
}) {
  return (
    <aside aria-labelledby={id} className="on-navy border-t-2 border-gold-400 bg-navy-800 px-7 pt-7 pb-3 sm:px-8">
      <Eyebrow as="h2" onNavy className="mb-3">
        <span id={id}>{title}</span>
      </Eyebrow>
      <dl>
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={`grid grid-cols-[104px_1fr] gap-4 py-4 ${i > 0 ? "border-t border-navy-line" : ""}`}
          >
            <dt className="pt-[3px] font-mono text-[11px] uppercase tracking-[0.12em] text-on-navy-muted">
              {row.label}
            </dt>
            <dd className="text-[15px] leading-[1.5] text-on-navy">
              {row.href ? (
                <Link
                  href={row.href}
                  className="underline decoration-sky-500 underline-offset-4 transition-colors duration-200 hover:decoration-gold-400"
                >
                  {row.value}
                </Link>
              ) : (
                row.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export function textRow(label: string, value: string, href?: string): FactRow {
  return { label, value: <Rich text={value} />, href };
}
