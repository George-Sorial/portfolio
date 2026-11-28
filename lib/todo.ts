/**
 * Placeholders.
 *
 * Any string in /content that contains "[TODO]" or "[TODO: a hint]" is
 * rendered as a dashed gold chip so missing content is impossible to miss.
 * Replace the whole bracketed text with real content to make the chip go away.
 */
export type Todo = `[TODO${string}]`;

export const TODO_PATTERN = /\[TODO[^\]]*\]/g;

export function hasTodo(value: string | undefined | null): boolean {
  if (!value) return false;
  return /\[TODO[^\]]*\]/.test(value);
}

/** Remove placeholders (used for metadata / JSON-LD, never for visible UI). */
export function stripTodo(value: string | undefined | null): string {
  if (!value) return "";
  return value
    .replace(TODO_PATTERN, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([.,;:])/g, "$1")
    .trim();
}
