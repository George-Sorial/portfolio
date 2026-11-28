import { cn } from "@/lib/cn";
import { Eyebrow } from "./ui";

export function SectionHeader({
  eyebrow,
  title,
  id,
  intro,
  onNavy = false,
  className,
}: {
  eyebrow: string;
  title: string;
  /** id of the h2, used for aria-labelledby on the section */
  id: string;
  intro?: React.ReactNode;
  onNavy?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-[640px]", className)}>
      <Eyebrow onNavy={onNavy}>{eyebrow}</Eyebrow>
      <h2 id={id} className={cn("type-h2 mt-4", onNavy ? "text-on-navy" : "text-navy-900")}>
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-5 text-[16px] leading-[1.65]", onNavy ? "text-on-navy-muted" : "text-ink-muted")}>
          {intro}
        </p>
      )}
    </div>
  );
}
