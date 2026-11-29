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
      /** "contain" shows wide images (e.g. side-by-side demos) uncropped in cards. Default "cover". */
      fit?: "cover" | "contain";
      /** Still frame shown until hover, for animated WebP/GIF sources. */
      poster?: string;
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
    year: "2026",
    status: "In progress",
    description:
      "Two pipelines that turn a phone video of a room into 3D: hand-built SLAM with TSDF fusion, and Gaussian Splatting.",
    summary:
      "Reconstructing a room from a short handheld phone video, two ways: a hand-built, modular SLAM pipeline (COLMAP poses, Depth Anything V2 depth, Open3D TSDF fusion) that produces a textured mesh, and a Gaussian Splatting pipeline that produces a navigable radiance field.",
    tags: ["COLMAP", "Open3D", "3DGS"],
    media: img(
      "video-to-3d-reconstruction",
      "Placeholder diagram of camera poses around a reconstructed point cloud.",
    ),
    facts: {
      role: "Design and implementation",
      team: "Individual project",
      stack: ["Python", "COLMAP", "Depth Anything V2", "Open3D", "Gaussian Splatting"],
    },
    caseStudy: {
      problem: [
        "Reconstruct a geometrically consistent 3D scene of a small indoor space from a single handheld phone video, and compare two very different routes: an explicit mesh built from the ground up against an implicit radiance field built on existing frameworks.",
        "Monocular depth is only correct up to an unknown scale and shift that changes from frame to frame, so fusing it naively gives an inconsistent mesh.",
      ],
      approach: [
        "The SLAM pipeline has five stages. Frames are sampled with ffmpeg and filtered for blur. COLMAP recovers camera poses and a sparse point cloud. Depth Anything V2 (metric, indoor) predicts per-frame depth. Each frame's depth is then fitted to COLMAP's sparse depths with a least-squares scale and shift, so all depth lives in one coordinate frame. Finally, Open3D's TSDF volume fuses everything into a single textured mesh.",
        "The Gaussian Splatting pipeline reuses the same video and COLMAP poses, and trains a splat with Nerfstudio's splatfacto or gsplat. Running both on the same input gives a like-for-like comparison of geometric accuracy against visual fidelity.",
        "Capture matters as much as code: the camera has to translate through the space, not just rotate, or COLMAP cannot triangulate and the reconstruction fragments.",
      ],
      results: {
        text: [
          "[TODO: first reconstructions, and the mesh-versus-splat comparison, once they are produced]",
        ],
      },
      next: [
        "Add trajectory metrics (ATE and RPE) against the COLMAP reference, and test whether hloc or Metric3D v2 reduce scale drift.",
        "Run the Gaussian Splatting pipeline end to end and compare it with the mesh from the same viewpoints.",
      ],
    },
    links: { github: "https://github.com/George-Sorial/video-to-3d-recon" },
  },
  {
    slug: "vla-manipulation-from-demonstrations",
    title: "Manipulation from my own demonstrations",
    category: "software",
    domain: "Robotics",
    year: "2026",
    status: "Completed",
    description:
      "20 webcam demos retargeted onto a simulated Panda: 60/60 successful pick-and-places with anchoring, against 2/60 for naive replay.",
    summary:
      "For a VLA challenge, I recorded 20 demonstrations of myself moving a pyramid between two printed markers, turned each video into a hand trajectory in a metric table frame, and retargeted it onto a simulated Franka Panda. A behaviour-cloning policy trained on those replays then solves 38% of unseen layouts closed loop.",
    tags: ["Retargeting", "MuJoCo", "Behaviour cloning", "OpenCV"],
    media: {
      type: "image",
      src: "/images/projects/vla-manipulation-from-demonstrations.webp",
      alt: "A simulated Franka Panda arm picking up a cube from a white table, replaying a demonstration with anchoring.",
      width: 320,
      height: 240,
      poster: "/images/projects/vla-manipulation-from-demonstrations-poster.webp",
    },
    keyFigures: [
      { label: "Anchored replay", value: "60/60" },
      { label: "Naive replay", value: "2/60" },
      { label: "Learned policy, unseen layouts", value: "38%" },
      { label: "Median placement error", value: "0.2 cm" },
    ],
    facts: {
      role: "Sole author",
      team: "Individual challenge submission",
      stack: ["Python", "OpenCV (ArUco)", "MuJoCo", "robosuite", "scikit-learn"],
    },
    caseStudy: {
      problem: [
        "Turn my own webcam demonstrations into robot manipulation. The camera moves, so raw hand pixels mean nothing on their own, and a cheap hand tracker is only accurate to a few centimetres, which is not enough to drive a gripper directly.",
      ],
      approach: [
        "Two printed ArUco markers give a per-frame homography from the image to the table plane, so every frame becomes the same rectified top-down view in centimetres. The table frame is calibrated automatically: the second marker is measured through the first marker's homography, with nothing measured by hand.",
        "The pick and place points come from differencing the first and last frames, and the hand path from the foreground that differs from both. Grasp and release are the closest approaches of a robustly smoothed fingertip track to those two points.",
        "The path is retargeted onto a Franka Panda in robosuite with an operational-space controller and the same 7-D action space as LIBERO. Naive replay applies one fixed transform to my hand path. Anchored replay applies a 2-D similarity warp that pins my grasp onto the cube and my release onto the target, keeping the shape and timing of my motion in between.",
        "I then trained a goal-conditioned MLP on 117 successful anchored episodes (about 40k steps, with DART-style noise) and evaluated it closed loop on 40 layouts drawn with held-out seeds.",
      ],
      results: {
        figures: [
          { label: "Anchored replay", value: "60/60" },
          { label: "Naive replay", value: "2/60" },
          { label: "Learned policy", value: "15/40" },
          { label: "Median placement error", value: "0.2 cm" },
        ],
        text: [
          "Across all 20 demos, anchored replay succeeded in 60 of 60 trials (recorded layout and layouts shifted by up to 3 cm and 6 cm), with a median placement error of 0.2 cm. Naive replay succeeded in 2 of 60, with a median error of 6.7 cm.",
          "The learned behaviour-cloning policy solved 15 of 40 unseen layouts (38%), placing the cube with a median error of 0.6 cm when it succeeded. Almost every failure (22 of 25) was a failure to grasp, caused by averaging multimodal demonstrations into near-zero motion near the cube, an ambiguous gripper decision, and no notion of being done.",
          "A caveat: anchored success is partly by construction, because the simulator knows the cube and target poses. What the experiment shows is that my recorded path shape, timing and gripper schedule turn into feasible robot motion, and that tracking error alone makes direct replay fail.",
        ],
      },
      next: [
        "Fine-tune SmolVLA on image versions of the same rollouts and compare base against fine-tuned at layout shifts of 0, 3 and 6 cm. Action-chunking and generative policies are built to fix exactly the failure modes above.",
        "Replace the hand-model-free tracker with a learned hand-keypoint model, to remove the systematic fingertip bias that makes naive replay fail.",
      ],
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
