import type { KeyFigure } from "@/content/projects";
import { cn } from "@/lib/cn";
import { Rich } from "./Todo";

/** A row of large serif numerals with small labels, separated by hairlines. */
export function KeyFigures({
  figures,
  className,
  size = "md",
}: {
  figures: KeyFigure[];
  className?: string;
  size?: "md" | "lg";
}) {
  if (!figures.length) return null;
  return (
    <dl
      className={cn(
        "grid grid-cols-2 border-t border-rule",
        size === "lg" ? "md:grid-cols-4" : "",
        className,
      )}
    >
      {figures.map((f) => (
        <div key={f.label} className="flex flex-col-reverse justify-end gap-2 border-b border-rule py-5 pr-4">
          <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">{f.label}</dt>
          <dd
            className={cn(
              "type-figure text-navy-900",
              size === "lg" ? "text-[clamp(32px,3.4vw,44px)]" : "text-[clamp(28px,2.6vw,36px)]",
            )}
          >
            <Rich text={f.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
