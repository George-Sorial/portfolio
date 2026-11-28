import type { Todo } from "@/lib/todo";

/* ==========================================================================
   Projects
   --------------------------------------------------------------------------
   Edit this file to change everything in the Work section, the /work index
   and every /work/[slug] case-study page.

   - Order in this array = order in the grid and prev/next on case studies.
   - Exactly one project should have `featured: true`. It is shown as the
     large Featured case study and is left out of the grid.
   - `coursework: true` projects appear only on the /work index.
   - Any "[TODO ...]" text renders as a visible placeholder chip.
   - Optional long-form write-up: set `mdx: true` and add
     /content/case-studies/<slug>.mdx
   ========================================================================== */

export type Category = "software" | "hardware";

export type Status = "In progress" | "Completed" | "Ongoing" | Todo;

export type Media =
  | {
      type: "image";
      /** Path inside /public, e.g. "/images/projects/my-project.webp" */
      src: string;
      alt: string;
      width: number;
      height: number;
    }
  | {
      type: "video";
      /** Path inside /public to an .mp4 / .webm file */
      src: string;
      /** WebP poster frame shown before playback */
      poster: string;
      alt: string;
      width: number;
      height: number;
    };

export type KeyFigure = { label: string; value: string };

export type Project = {
  /** URL segment: /work/<slug>. Lowercase, hyphenated, unique. */
  slug: string;
  title: string;
  category: Category;
  /** Shown as the gold domain label, e.g. "Mechanical", "Vision". */
  domain: string;
  year: `${number}` | Todo;
  status: Status;
  /** One line, used on cards. */
  description: string;
  /** Two or three lines, used on the featured block and case-study header. */
  summary: string;
  tags: string[];
  featured?: boolean;
  coursework?: boolean;
  media?: Media;
  /** Large serif figures (featured block + case-study results). */
  keyFigures?: KeyFigure[];
  /** "My role" bullets. The featured block shows the first four. */
  role?: { title: string; bullets: string[] };
  facts: {
    role: string;
    team: string;
    stack: string[];
  };
  caseStudy: {
    problem: string[];
    approach: string[];
    results: { figures?: KeyFigure[]; text: string[] };
    next: string[];
  };
  links?: { github?: string; paper?: string; demo?: string };
  /** true = render /content/case-studies/<slug>.mdx inside the case study. */
  mdx?: boolean;
};

const img = (slug: string, alt: string): Media => ({
  type: "image",
  src: `/images/projects/${slug}.webp`,
  alt,
  width: 1600,
  height: 1000,
});

export const projects: Project[] = [
  {
    slug: "adaptive-quadruped-foot",
    title: "Electronics-free adaptive foot for quadruped robots",
    category: "hardware",
    domain: "Mechanical",
    year: "2026",
    status: "In progress",
    featured: true,
    description:
      "A quadruped foot that adapts to sand, mud and hard ground with no electronics at all.",
    summary:
      "A quadruped foot that adapts to sand, mud and hard ground with no electronics at all. Its adaptive behaviour is purely fluidic: a weight-driven syringe, slave syringes and pinch valves flare an eight-petal mechanism as the foot sinks, increasing its surface area.",
    tags: ["Microfluidics", "Hydraulics", "CAD", "TPU printing"],
    media: img(
      "adaptive-quadruped-foot",
      "Placeholder diagram of an eight-petal adaptive foot, viewed from below.",
    ),
    keyFigures: [
      { label: "Electronics", value: "None" },
      { label: "Petals", value: "8" },
      { label: "Target venue", value: "IROS 2027" },
      { label: "Headline result", value: "[TODO]" },
    ],
    role: {
      title: "Foot mechanics",
      bullets: [
        "Designed and iterated the stepped concentric soles (0, 6 and 12 mm) and TPU studded caps",
        "Designed the eight-petal flare mechanism, including the ring, hinges and return springs",
        "Designed the hydraulic mechanism",
        "Sized the weight-driven syringe, slave syringes, tubing and pinch valves",
        "Did the pressure and force calculations (does 0.9 bar flare the petals against terrain loads?)",
        "Prototyped and tested sink-depth thresholds on sand, mud and hard ground",
        "Measured petal spread against sink depth, and the resulting surface-area gain",
        "Chose materials and settled the print, tolerance and waterproofing questions",
      ],
    },
    facts: {
      role: "Foot mechanics",
      team: "5-person group project",
      stack: ["CAD", "Hydraulics", "Microfluidics", "TPU printing"],
    },
    caseStudy: {
      problem: [
        "A quadruped foot has to work on sand, mud and hard ground. The goal is a foot that adapts its contact area to the terrain with no electronics at all.",
        "[TODO: one or two sentences on why existing feet fall short on soft terrain]",
      ],
      approach: [
        "The adaptive behaviour is purely fluidic. As the foot sinks, a weight-driven syringe pushes fluid through slave syringes and pinch valves, which flare an eight-petal mechanism and increase the foot's surface area.",
        "Stepped concentric soles (0, 6 and 12 mm) with TPU studded caps set the sink-depth thresholds at which the petals begin to open.",
      ],
      results: {
        figures: [
          { label: "Electronics", value: "None" },
          { label: "Petals", value: "8" },
          { label: "Sole steps", value: "0 / 6 / 12 mm" },
          { label: "Headline result", value: "[TODO]" }, // e.g. surface-area gain at a given sink depth
        ],
        text: [
          "[TODO: measured petal spread against sink depth, and the resulting surface-area gain on sand, mud and hard ground]",
        ],
      },
      next: ["[TODO: what you would do next]"],
    },
    links: {},
    mdx: true,
  },
  {
    slug: "video-to-3d-reconstruction",
    title: "Video-to-3D reconstruction",
    category: "software",
    domain: "Vision",
    year: "[TODO year]",
    status: "[TODO status]",
    description:
      "Two pipelines that turn video into 3D: hand-built SLAM with TSDF fusion, and Gaussian Splatting.",
    summary:
      "Two pipelines that reconstruct a scene from video: a hand-built SLAM pipeline (COLMAP + Depth Anything V2 + Open3D TSDF fusion) and a Gaussian Splatting pipeline.",
    tags: ["COLMAP", "Open3D", "3DGS"],
    media: img(
      "video-to-3d-reconstruction",
      "Placeholder diagram of camera poses around a reconstructed point cloud.",
    ),
    facts: {
      role: "[TODO]",
      team: "[TODO]",
      stack: ["COLMAP", "Depth Anything V2", "Open3D", "Gaussian Splatting"],
    },
    caseStudy: {
      problem: ["[TODO: what problem the reconstruction solves]"],
      approach: [
        "Pipeline 1 is a hand-built SLAM pipeline: COLMAP for camera poses, Depth Anything V2 for monocular depth, and Open3D TSDF fusion to build the mesh.",
        "Pipeline 2 reconstructs the same footage with Gaussian Splatting.",
      ],
      results: { text: ["[TODO: results and comparison between the two pipelines]"] },
      next: ["[TODO]"],
    },
    links: { github: "https://github.com/George-Sorial/video-to-3d-recon" },
  },
  {
    slug: "vla-manipulation-from-demonstrations",
    title: "Manipulation from my own demonstrations",
    category: "software",
    domain: "Robotics",
    year: "2026",
    status: "[TODO status]",
    description:
      "VLA challenge: driving a simulated robot arm from my own recorded manipulation videos.",
    summary:
      "For a VLA challenge, I drove a simulated robot arm from my own recorded manipulation videos, using vision-language-action models and world models.",
    tags: ["VLA", "World models", "Simulation"],
    media: img(
      "vla-manipulation-from-demonstrations",
      "Placeholder diagram of a robot arm reaching for an object.",
    ),
    facts: {
      role: "[TODO]",
      team: "[TODO]",
      stack: ["VLA", "World models", "[TODO]"],
    },
    caseStudy: {
      problem: ["[TODO]"],
      approach: [
        "I recorded my own manipulation videos and used them to drive a simulated robot arm with VLA / world-model methods.",
        "[TODO: more detail on the approach]",
      ],
      results: { text: ["[TODO]"] },
      next: ["[TODO]"],
    },
    links: { github: "https://github.com/George-Sorial/humanoid-VLA-challenge" },
  },
  {
    slug: "rl-on-real-hardware",
    title: "Reinforcement learning on real hardware",
    category: "hardware",
    domain: "Robotics",
    year: "2026",
    status: "In progress",
    description: "PPO trained and deployed on physical hardware.",
    summary: "PPO trained and deployed on physical hardware. [TODO: details]",
    tags: ["PPO", "Reinforcement learning"],
    media: img("rl-on-real-hardware", "Placeholder diagram of a policy-learning loop."),
    facts: {
      role: "[TODO]",
      team: "[TODO]",
      stack: ["PPO", "[TODO]"],
    },
    caseStudy: {
      problem: ["[TODO]"],
      approach: ["PPO, trained and deployed on physical hardware.", "[TODO: details]"],
      results: { text: ["[TODO]"] },
      next: ["[TODO]"],
    },
    links: {},
  },
  {
    slug: "raft-key-value-store",
    title: "Raft distributed key-value store",
    category: "software",
    domain: "Systems",
    year: "[TODO year]",
    status: "[TODO status]",
    description:
      "A Raft-replicated key-value store in Go, with a chaos test harness and benchmarks.",
    summary:
      "A distributed key-value store in Go built on Raft: leader election, log replication, a persistent log, an RPC layer, client redirection and crash/rejoin, tested with a chaos harness and benchmarked.",
    tags: ["Go", "Raft"],
    media: img(
      "raft-key-value-store",
      "Placeholder diagram of five Raft nodes with one leader replicating a log.",
    ),
    facts: {
      role: "[TODO]",
      team: "[TODO]",
      stack: ["Go", "Raft"],
    },
    caseStudy: {
      problem: ["[TODO]"],
      approach: [
        "Implemented in Go: leader election, log replication, a persistent log, an RPC layer, client redirection and crash/rejoin.",
        "A chaos test harness and a set of benchmarks exercise the cluster.",
      ],
      results: { text: ["[TODO: benchmark results and what the chaos harness found]"] },
      next: ["[TODO]"],
    },
    links: {},
  },
  {
    slug: "low-latency-benchmark-suite",
    title: "Low-latency benchmark suite",
    category: "software",
    domain: "Systems",
    year: "[TODO year]",
    status: "[TODO status]",
    description:
      "C++ queues under contention: a mutex baseline against a lock-free SPSC ring buffer.",
    summary:
      "A C++ benchmark suite comparing a mutex queue baseline with a lock-free SPSC ring buffer, with contention benchmarks and a false-sharing and cache-line layout study, profiled with perf and flamegraphs.",
    tags: ["C++", "Atomics", "perf"],
    media: img(
      "low-latency-benchmark-suite",
      "Placeholder diagram of a ring buffer with producer and consumer indices.",
    ),
    facts: {
      role: "[TODO]",
      team: "[TODO]",
      stack: ["C++", "Atomics", "perf", "Flamegraphs"],
    },
    caseStudy: {
      problem: ["[TODO]"],
      approach: [
        "A mutex-protected queue serves as the baseline against a lock-free single-producer / single-consumer ring buffer.",
        "Contention benchmarks, plus a false-sharing and cache-line layout study, profiled with perf and flamegraphs.",
      ],
      results: {
        figures: [
          { label: "Mutex queue baseline", value: "[TODO]" },
          { label: "Lock-free SPSC ring", value: "[TODO]" },
          { label: "Speed-up", value: "[TODO]" },
        ],
        text: ["[TODO: headline numbers and what the profiling showed]"],
      },
      next: ["[TODO]"],
    },
    links: {},
  },

  /* ---- Coursework: shown on the /work index only ---- */
  {
    slug: "openmanipulator-x-kinematics",
    title: "OpenMANIPULATOR-X kinematics (PoE) & TurtleBot3 control",
    category: "software",
    domain: "Coursework · EMS627",
    year: "[TODO year]",
    status: "[TODO status]",
    coursework: true,
    description:
      "Product-of-exponentials kinematics for the OpenMANIPULATOR-X and TurtleBot3 control. EMS627, QMUL.",
    summary:
      "Coursework for EMS627 at QMUL: product-of-exponentials (PoE) kinematics for the OpenMANIPULATOR-X arm, and control of a TurtleBot3.",
    tags: ["ROS 2", "Kinematics", "Control"],
    media: img(
      "openmanipulator-x-kinematics",
      "Placeholder diagram of a four-joint robot arm with joint axes.",
    ),
    facts: {
      role: "[TODO]",
      team: "[TODO]",
      stack: ["ROS 2", "Kinematics", "Control"],
    },
    caseStudy: {
      problem: ["[TODO]"],
      approach: ["[TODO]"],
      results: { text: ["[TODO]"] },
      next: ["[TODO]"],
    },
    links: {},
  },
  {
    slug: "ros2-gazebo-simulation",
    title: "ROS 2 + Gazebo Harmonic simulation",
    category: "software",
    domain: "Coursework",
    year: "[TODO year]",
    status: "[TODO status]",
    coursework: true,
    description: "Robot simulation with ROS 2 and Gazebo Harmonic.",
    summary: "Robot simulation with ROS 2 and Gazebo Harmonic. [TODO: details]",
    tags: ["ROS 2", "Gazebo"],
    media: img("ros2-gazebo-simulation", "Placeholder diagram of a mobile robot in a simulated grid world."),
    facts: {
      role: "[TODO]",
      team: "[TODO]",
      stack: ["ROS 2", "Gazebo Harmonic"],
    },
    caseStudy: {
      problem: ["[TODO]"],
      approach: ["[TODO]"],
      results: { text: ["[TODO]"] },
      next: ["[TODO]"],
    },
    links: {},
  },
];

/* ---- Helpers (no need to edit) ---- */

export function getFeaturedProject(): Project {
  return projects.find((p) => p.featured) ?? projects.filter((p) => !p.coursework)[0];
}

/** Home-page grid: everything except the featured project and coursework. */
export function getGridProjects(): Project[] {
  const featured = getFeaturedProject();
  return projects.filter((p) => !p.coursework && p.slug !== featured.slug);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return {
    prev: n > 1 ? projects[(i - 1 + n) % n] : undefined,
    next: n > 1 ? projects[(i + 1) % n] : undefined,
  };
}
