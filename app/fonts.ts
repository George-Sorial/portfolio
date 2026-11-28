import { IBM_Plex_Mono, Inter_Tight, Source_Serif_4 } from "next/font/google";

/*
 * Fonts are downloaded at build time and self-hosted from /_next/static —
 * no request ever goes to Google from a visitor's browser.
 *
 * To swap a family: change the import + call below and keep the `variable`
 * name. globals.css maps each variable to a single token
 * (--font-display, --font-body, --font-code).
 */

export const display = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-source-serif",
});

export const body = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter-tight",
});

export const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});
