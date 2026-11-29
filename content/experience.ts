/* ==========================================================================
   Experience
   --------------------------------------------------------------------------
   Panels are sorted automatically by `start` (newest first) within each
   group, so you can add a new role anywhere in this array.
   Entries whose `start` is not yet a "YYYY-MM" date (e.g. a [TODO]) are
   treated as current and listed first, in the order written here.

   STEALTH ROLES
   While `stealth: true`, the site shows "Stealth startup" (plus `sector`)
   and never renders `org`, `orgUrl`, a logo or a website — not in the page,
   the metadata or the JSON-LD. This repository is public, so keep `org`
   and `orgUrl` EMPTY in this file until you are ready to reveal them.
   ========================================================================== */

export type Experience = {
  role: string;
  org: string; // ignored on the site while stealth is true
  orgUrl?: string;
  stealth?: boolean;
  sector?: string; // short descriptor shown for stealth roles
  start: string; // "YYYY-MM", used for sorting
  end?: string; // "YYYY-MM", or leave empty for "Present"
  location?: string;
  keyFigure?: { value: string; label: string };
  bullets: string[];
  relatedProject?: string; // project slug
  /** Optional labelled list shown under the bullets, e.g. research projects led. */
  research?: { title: string; items: string[] };
  group: "roles" | "leadership";
};

export const experience: Experience[] = [
  /*
   * HOW TO REVEAL THIS COMPANY LATER
   * 1. Change `stealth: true` to `stealth: false`.
   * 2. Fill in `org: "Company name"` and `orgUrl: "https://company.com"`.
   * 3. Commit and push — Vercel redeploys automatically.
   * (You can delete `sector` at the same time, or keep it.)
   * Until then leave `org` / `orgUrl` empty: this file is public on GitHub.
   */
  {
    role: "[TODO role]",
    org: "",
    orgUrl: "",
    stealth: true,
    sector: "[TODO, e.g. Robotics · London]",
    start: "[TODO start]",
    end: "[TODO end]", // "YYYY-MM", or delete this line for "Present"
    bullets: [
      "[TODO outcome 1 — describe the work, not the company]",
      "[TODO outcome 2]",
      "[TODO outcome 3, optional]",
    ],
    // keyFigure: { value: "[TODO]", label: "[TODO]" },
    group: "roles",
  },
  {
    role: "Head of AI R&D",
    org: "QMUL AI research lab",
    start: "[TODO start]",
    end: "[TODO end]", // "YYYY-MM", or delete this line for "Present"
    location: "London",
    keyFigure: { value: "40+", label: "researchers overseen" },
    bullets: [
      "[TODO outcomes, e.g. projects shipped, papers]",
      "Proposed a QMUL Undergraduate Research Lab with PhD/postdoc mentorship.",
    ],
    research: {
      title: "Research projects led, 2026–27",
      items: [
        "Credit default and stress testing",
        "LLM assistant for risk reports",
        "Medical robotics: ARThA, DHARMia, CAMA4BCI",
        "Thermal-mapping snake robot",
        "Backpack vine robot",
      ],
    },
    group: "roles",
  },
  {
    role: "Board Member",
    org: "London Initiative for Collegiate AI (LICA): Imperial, UCL, KCL, QMUL, LSE",
    start: "[TODO start]",
    end: "[TODO end]", // "YYYY-MM", or delete this line for "Present"
    location: "London",
    keyFigure: { value: "5", label: "universities" },
    bullets: ["[TODO, e.g. cross-university project-tracking database]"],
    group: "leadership",
  },
];

/* ---- Helpers (no need to edit) ---- */

export const GROUP_LABELS: Record<Experience["group"], string> = {
  roles: "Roles",
  leadership: "Leadership",
};

const isYearMonth = (v?: string) => !!v && /^\d{4}-(0[1-9]|1[0-2])$/.test(v);

/** Public view of an entry: strips the real organisation while stealth. */
export type PublicExperience = Omit<Experience, "org" | "orgUrl"> & {
  org?: string;
  orgUrl?: string;
};

export function toPublic(e: Experience): PublicExperience {
  if (e.stealth) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { org, orgUrl, ...rest } = e;
    return rest;
  }
  return e;
}

/** Newest first. Undated ([TODO]) entries count as current. Stable. */
export function sortByStartDesc<T extends { start: string }>(items: T[]): T[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const ad = isYearMonth(a.item.start);
      const bd = isYearMonth(b.item.start);
      if (ad && bd) return b.item.start.localeCompare(a.item.start) || a.index - b.index;
      if (ad !== bd) return ad ? 1 : -1;
      return a.index - b.index;
    })
    .map(({ item }) => item);
}

export function getExperienceGroups() {
  const visible = experience.map(toPublic);
  return (Object.keys(GROUP_LABELS) as Experience["group"][])
    .map((group) => ({
      group,
      label: GROUP_LABELS[group],
      items: sortByStartDesc(visible.filter((e) => e.group === group)),
    }))
    .filter((g) => g.items.length > 0);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-09" → "Sep 2025". Anything else (e.g. a [TODO]) is returned as-is. */
export function formatYearMonth(v: string): string {
  if (!isYearMonth(v)) return v;
  const [y, m] = v.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
}
