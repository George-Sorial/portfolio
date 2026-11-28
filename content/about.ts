/* ==========================================================================
   About, hero and contact content
   --------------------------------------------------------------------------
   Everything about *you* that is not a project or a role lives here:
   site settings, the hero cover page, the About section and the footer.
   ========================================================================== */

export const site = {
  name: "George Sorial",
  /**
   * The public URL of the deployed site, used for canonical URLs, the sitemap,
   * robots.txt and Open Graph tags. Update it after your first Vercel deploy
   * (Vercel → Project → Domains shows it) or when you add a custom domain.
   */
  url: "https://portfolio-orcin-eta-dv9ur9q06i.vercel.app",
  location: "London",
  title: "George Sorial — Robotics & AI · London",
  description:
    "Robotics engineer working on robot learning, 3D perception and the systems underneath them. MEng Robotics Engineering, Queen Mary University of London.",
  /** File in /public. Replace it with your real CV, keeping the name. */
  cvPath: "/George_Sorial_CV.pdf",
  /** Static Open Graph image in /public (1200 × 630 PNG). */
  ogImage: "/og.png",
  copyrightYear: 2026,
};

export const hero = {
  eyebrow: "Robotics & AI · London",
  firstName: "George",
  lastName: "Sorial",
  statement:
    "Robotics engineer working on robot learning, 3D perception and the systems underneath them.",
  primaryCta: { label: "View work", href: "/#work" },
  secondaryCta: { label: "Get in touch", href: "/#contact" },
};

/** Short intros shown under section headings. */
export const sectionIntros = {
  experience: "Research leadership, industry work and the communities I help run.",
  workIndex: "Every project, with the coursework behind it.",
};

export type GlanceItem = { label: string; value: string; href?: string };

export const atAGlance: GlanceItem[] = [
  { label: "Studying", value: "MEng Robotics Engineering, QMUL · 2028" },
  { label: "Leading", value: "Director of AI R&D · 40+ researchers" },
  { label: "Board", value: "London Initiative for Collegiate AI" },
  {
    label: "Currently",
    value: "Electronics-free adaptive quadruped foot → IROS 2027",
    href: "/work/adaptive-quadruped-foot/",
  },
];

export const about = {
  /** One sentence in your own words. Shown large, in the serif. */
  statement: "[TODO: one sentence in your own words]",
  /**
   * Portrait in /public, pre-sized to WebP (see README → Adding images).
   * Leave `src` empty to show a placeholder.
   */
  portrait: {
    src: "",
    alt: "Portrait of George Sorial",
    width: 1200,
    height: 1500,
  },
  education: {
    degree: "MEng Robotics Engineering",
    university: "Queen Mary University of London",
    year: "Expected 2028",
    modules: [
      "Modelling & Control of Robotic Systems",
      "Medical Imaging",
      "Design for Human Interaction",
      "Integrated Design Project",
    ],
  },
  capabilities: [
    { label: "Mechanical & fluidic design", items: ["CAD", "Hydraulics", "TPU printing"] },
    { label: "Robot learning", items: ["PPO", "CPG", "Curriculum learning"] },
    { label: "Perception & 3D", items: ["COLMAP", "Open3D", "Gaussian Splatting"] },
    { label: "Systems", items: ["Python", "C++", "Go", "ROS 2", "Linux"] },
  ],
};

export const contact = {
  email: "g.sorial@se24.qmul.ac.uk",
  github: "https://github.com/George-Sorial",
  /** Full URL, e.g. "https://www.linkedin.com/in/your-handle". */
  linkedin: "[TODO LinkedIn URL]",
};
