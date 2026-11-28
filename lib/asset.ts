/**
 * Prefix a /public path with the optional base path (only set when the site is
 * served from a sub-path, e.g. a GitHub Pages project site). Next's <Link>
 * handles this itself; plain <a>, <img> and <video> URLs need this helper.
 */
export function asset(path: string): string {
  if (!path || /^(https?:)?\/\//.test(path) || path.startsWith("mailto:")) return path;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
