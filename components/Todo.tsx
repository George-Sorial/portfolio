import { Fragment } from "react";
import { cn } from "@/lib/cn";

/** Dashed gold chip on cream — impossible to miss. */
export function Todo({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block border border-dashed border-gold-700 bg-todo-bg px-[0.5em] py-[0.15em] align-middle font-mono font-normal leading-snug tracking-normal text-gold-700 normal-case not-italic",
        className,
      )}
      style={{ fontSize: "max(0.75rem, 0.42em)" }}
    >
      {children ?? "[TODO]"}
    </span>
  );
}

/**
 * Renders a content string, turning every "[TODO ...]" inside it into a chip.
 * Use this for any text that comes from /content.
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[TODO[^\]]*\])/g).filter((p) => p !== "");
  return (
    <>
      {parts.map((part, i) =>
        /^\[TODO[^\]]*\]$/.test(part) ? (
          <Todo key={i}>{part}</Todo>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
