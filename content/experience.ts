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
    role: "Machine Learning Engineer, Computer Vision (Contract)",
    org: "",
    orgUrl: "",
    stealth: true,
    sector: "Computer vision",
    start: "2026-08",
    location: "London",
    end: "2026-12",
    bullets: [
      "Owned an object-detection system end to end, from training and experiment tracking to a containerised, monitored inference service.",
      "Fine-tuned a YOLOv8 detector on 8,000 images across 6 classes, tracking 25+ runs in Weights & Biases and lifting mAP50-95 from 0.31 to 0.38 after fixing label errors and tuning augmentation and image size.",
      "Exported the model to ONNX and cut batch-1 GPU latency from 12 ms to 6 ms on an RTX 4060 with under 0.5 points of mAP loss; tested INT8 on CPU and rejected it after a 2.5-point accuracy drop.",
      "Served the model through a FastAPI image-upload endpoint returning bounding boxes as JSON, containerised with Docker and GPU passthrough for reproducible deployment.",
      "Added a GitHub Actions regression test that blocks any deploy if mAP on a fixed test set drops, plus logging of latency and prediction distributions to catch drift.",
      "Diagnosed small objects (under 32×32 px) as the main failure mode through error analysis, then raised input size from 640 to 960 px, improving mAP on that subset from 0.18 to 0.21 at a cost of 4 ms.",
    ],
    keyFigure: { value: "2×", label: "faster GPU inference" },
    group: "roles",
  },
  {
    role: "Head of AI R&D",
    org: "QMUL AI research lab",
    start: "2026-06",
    location: "London",
    keyFigure: { value: "40+", label: "researchers overseen" },
    bullets: [
      "Built the AI Research Lab's operating structure from zero by recruiting 4 pillar leads, designing a two-stage technical screening process, and selecting 40+ researchers from 200 applicants across AI, biomedical, healthcare, and robotics tracks.",
      "Converted the society's workshop pipeline into a research pipeline by routing 15 trained members from technical workshops directly into pillar teams, cutting ramp-up time for new researchers.",
      "Building an agentic RAG assistant for the lab, searching its papers and cross-institution partner datasets (Imperial, UCL, KCL, LSE).",
      "Proposed a QMUL Undergraduate Research Lab with PhD/postdoc mentorship.",
    ],
    relatedProject: "research-lab-copilot",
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
    role: "Technical Staff",
    org: "QMUL AI Society",
    start: "2025-12",
    end: "2026-05",
    location: "London",
    keyFigure: { value: "30+", label: "members upskilled in applied ML" },
    bullets: [
      "Upskilled 30+ members in applied ML by designing and delivering 2 hands-on technical workshops covering computer vision (OpenCV, HSV thresholding) and reinforcement learning (PPO, Gymnasium), building all starter code and supporting material from scratch.",
      "Enabled 80% of workshop attendees to independently build their own ML projects by engineering reusable Python codebases for computer vision and RL sessions, abstracting core concepts into structured, runnable templates.",
      "Led a 12-person committee tasked with corporate outreach and targeted advertising, expanding the society's sponsor network to secure £5,000+ in financial and in-kind backing while amplifying promotional reach across campus.",
    ],
    group: "roles",
  },
  {
    role: "Artificial Intelligence Undergraduate Researcher",
    org: "QMCUR",
    start: "2025-07",
    end: "2025-09",
    location: "London",
    keyFigure: { value: "95%", label: "success rate identifying root causes" },
    bullets: [
      "Achieved a 95% success rate in identifying root causes of mechanical failures in aircraft components by developing a custom metallographic analysis pipeline; processed 200+ images using HSV thresholding, CLAHE, and Cellpose to extract key ferrite properties across 3 material types.",
      "Validated material degradation trends by applying ANOVA and Mann-Whitney post-hoc tests (with Bonferroni correction) to micro-structural metrics, generating interactive segmentation visualizations for failure analysis.",
    ],
    group: "roles",
  },
  {
    role: "Board Member",
    org: "London Initiative for Collegiate AI (LICA): Imperial, UCL, KCL, QMUL, LSE",
    start: "2026-05",
    location: "London",
    keyFigure: { value: "5", label: "universities" },
    bullets: [
      "Extended shared compute, research, and sponsorship access to 3,000+ students by consolidating resources across 5 university societies that had each previously sourced and run them alone.",
      "Secured 10+ speakers from FAANG companies by building and running the initiative's shared cross-university speaker series.",
      "Launched cross-university hackathons off the pooled resource base, opening events to members of all 5 societies.",
    ],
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
