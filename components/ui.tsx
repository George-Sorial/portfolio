import Link from "next/link";
import { cn } from "@/lib/cn";

type Tone = "navy" | "white" | "stone";

const toneClass: Record<Tone, string> = {
  navy: "bg-navy-900 text-on-navy on-navy",
  white: "bg-surface text-ink",
  stone: "bg-stone-100 text-ink",
};

/** A full-width colour band with the standard 112px / 72px vertical rhythm. */
export function Band({
  tone,
  id,
  labelledBy,
  as: Tag = "section",
  className,
  children,
}: {
  tone: Tone;
  id?: string;
  labelledBy?: string;
  as?: "section" | "div" | "header" | "footer";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag id={id} aria-labelledby={labelledBy} className={cn(toneClass[tone], "band-y", className)}>
      <div className="container-page">{children}</div>
    </Tag>
  );
}

/** Gold uppercase label. `rule` adds the 40px gold rule before it. */
export function Eyebrow({
  children,
  onNavy = false,
  rule = false,
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  onNavy?: boolean;
  rule?: boolean;
  className?: string;
  as?: "p" | "span" | "h2" | "h3";
}) {
  return (
    <Tag
      className={cn(
        "type-eyebrow flex items-center gap-4",
        onNavy ? "text-gold-400" : "text-gold-700",
        className,
      )}
    >
      {rule && <span aria-hidden className={cn("h-px w-10 shrink-0", onNavy ? "bg-gold-400" : "bg-gold-700")} />}
      <span>{children}</span>
    </Tag>
  );
}

/** 48 × 2px gold accent bar. */
export function AccentBar({ className, onNavy = false }: { className?: string; onNavy?: boolean }) {
  return <span aria-hidden className={cn("block h-[2px] w-12", onNavy ? "bg-gold-400" : "bg-gold-700", className)} />;
}

type ButtonVariant = "solid" | "outline" | "gold";

const buttonClass: Record<ButtonVariant, string> = {
  solid: "bg-surface text-navy-900 hover:bg-stone-100",
  outline: "border border-sky-500 text-on-navy hover:bg-navy-800",
  gold: "bg-gold-400 text-navy-900 hover:bg-[#d6ba85]",
};

export function Button({
  href,
  variant,
  children,
  className,
  download,
  external,
}: {
  href: string;
  variant: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  download?: boolean;
  external?: boolean;
}) {
  const cls = cn(
    "inline-flex h-12 items-center justify-center gap-2 px-6 text-[15px] font-medium tracking-[0.01em] transition-colors duration-200 ease-out",
    buttonClass[variant],
    className,
  );
  if (download || external) {
    return (
      <a href={href} className={cls} download={download || undefined}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** "In progress" / "Stealth" pill. Navy with white text; `onNavy` inverts it. */
export function Pill({
  children,
  className,
  onNavy = false,
}: {
  children: React.ReactNode;
  className?: string;
  onNavy?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-[3px] text-[11px] font-medium leading-none tracking-[0.04em] whitespace-nowrap",
        onNavy ? "bg-surface text-navy-900" : "bg-navy-900 text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Gold em-dash list marker (a glyph, so it stays crisp at any offset). */
export function Dash() {
  return (
    <span aria-hidden className="shrink-0 select-none text-gold-700">
      —
    </span>
  );
}

export function Tags({ tags, className }: { tags: string[]; className?: string }) {
  if (!tags.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Tags">
      {tags.map((t) => (
        <li key={t} className="bg-tag px-2 py-1 font-mono text-[11px] leading-none text-ink-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Text link with an arrow, used for "Read case study →" etc. */
export function ArrowLink({
  href,
  children,
  className,
  onNavy = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onNavy?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/arrow inline-flex items-center gap-2 text-[15px] font-medium underline-offset-[6px] hover:underline",
        onNavy ? "text-on-navy decoration-gold-400" : "text-navy-900 decoration-gold-700",
        className,
      )}
    >
      {children}
      <span aria-hidden className="transition-transform duration-200 ease-out group-hover/arrow:translate-x-1">
        →
      </span>
    </Link>
  );
}
