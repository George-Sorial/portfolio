import type { Todo } from "@/lib/todo";

/* ==========================================================================
   Projects
   --------------------------------------------------------------------------
   Edit this file to change everything in the Work section, the /work index
   and every /work/[slug] case-study page.

   - Order in this array = order in the grid and prev/next on case studies.
   - Exactly one project should have `featured: true`. It is shown as the
     large Featured case study and is left out of the grid.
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
    media: {
      type: "image",
      src: "/images/projects/adaptive-quadruped-foot.webp",
      alt: "3D render of the adaptive foot with its eight petals open, showing the slave syringes, return springs and stepped soles.",
      width: 789,
      height: 493,
    },
    keyFigures: [
      { label: "Electronics", value: "None" },
      { label: "Petals", value: "8" },
      { label: "Target venue", value: "IROS 2027" },
      { label: "Contact area, simulated", value: "17 → 150 cm²" },
    ],
    role: {
      title: "Foot mechanics and hydraulics",
      bullets: [
        "Designed and iterated the stepped concentric soles (0, 6 and 12 mm) and TPU studded caps",
        "Designed the eight-petal flare mechanism, including the ring, hinges and return springs",
        "Designed the hydraulic mechanism",
        "Sized the weight-driven syringe, slave syringes, tubing and pinch valves",
        "Did the pressure and force calculations (does 0.9 bar flare the petals against terrain loads?)",
        "Placed the petal hinge axis 17.5 mm above the peg face to help keep the hinges clear of mud",
        "Chose materials and settled the print, tolerance and waterproofing questions",
      ],
    },
    facts: {
      role: "Foot mechanics and hydraulics",
      team: "5-person group project",
      stack: ["CAD", "Hydraulics", "Microfluidics", "PETG and TPU printing", "MuJoCo"],
    },
    caseStudy: {
      problem: [
        "Most quadrupeds are built for dry, granular ground and often struggle on mud. Sinkage depends on bearing pressure, so a larger contact area sinks less. The aim is a foot that stays small on hard ground and opens only when the ground is soft.",
        "Most adaptive robotic feet rely on active actuation or compliance. This one uses only the robot's own weight, and little published work covers the risk that comes with that: a passive, multi-stage foot opening by accident on uneven ground.",
      ],
      approach: [
        "The adaptive behaviour is purely fluidic. As the foot sinks, a weight-driven syringe pushes fluid through pinch valves into slave syringes, which flare an eight-petal mechanism and increase the foot's contact area. Return springs fold the petals when the foot lifts.",
        "Three stepped concentric soles, at 0, 6 and 12 mm, touch the ground in turn as the foot sinks. Each one opens the valve for the next stage. Rigid parts are designed for PETG, with studded TPU 95A caps for grip.",
        "A MuJoCo model checks the petal kinematics against the CAD and tests the foot on flat floors and raised steps. A search over 49 combinations of ring height and valve threshold, on simulated gravel, then looks for the lowest trigger height that does not open the foot by mistake.",
      ],
      results: {
        figures: [
          { label: "Contact area at full deployment, against soles alone", value: "17 → 150 cm²" },
          { label: "Pressure at 15 N load, calculated", value: "0.91 bar" },
          { label: "Largest petal-angle error, model against CAD", value: "1.74°" },
          { label: "False triggers on new gravel, before and after tuning", value: "35% → 0%" },
        ],
        text: [
          "These are simulated and calculated results. The prototype has not been built yet, so none of them has been confirmed on a physical foot.",
          "The third stage gives an estimated 150 cm² of contact area, against about 17 cm² for the soles alone.",
          "The simulated petals follow the CAD to within 1.74° over their full travel, inside the 2° tolerance. On a flat floor, rings 2 and 3 stay disengaged up to 18 N, 20% over the design load.",
          "Raising ring 2 from 6 to 9 mm and lowering the valve threshold from 1.2 to 1.0 mm cut false triggers on 120 new gravel fields from 35% to 0% (95% interval 0 to 3.1%). With load, print error and stones varied together, the rate was 2%. The cost is a later response: in loam and sandy loam the foot sinks 2.0 to 2.4 mm further before the second stage fires.",
        ],
      },
      next: [
        "Print the foot and bench-test the circuit for leakage at 0.9 bar, valve closure and real slave force.",
        "Compare it with a rigid foot on a mud test rig, then on a quadruped, and use the data to correct the simulation.",
        "Add the open petals to the soil model and tune the remaining design parameters.",
      ],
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
        figures: [
          { label: "Camera poses registered", value: "[PLACEHOLDER]" },
          { label: "Trajectory error (ATE)", value: "[PLACEHOLDER]" },
          { label: "Mesh depth fit, scale and shift", value: "[PLACEHOLDER]" },
          { label: "Splat render quality", value: "[PLACEHOLDER]" },
        ],
        text: [
          "[PLACEHOLDER: first reconstruction of the room from the SLAM pipeline, and how consistent the fused mesh is]",
          "[PLACEHOLDER: the mesh-versus-splat comparison from the same viewpoints, geometric accuracy against visual fidelity]",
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
    slug: "raft-key-value-store",
    title: "Raft distributed key-value store",
    category: "software",
    domain: "Systems",
    year: "2026",
    status: "Completed",
    description:
      "A Raft-replicated key-value store in Go: 266,403 acknowledged writes and 26 random SIGKILLs with none lost.",
    summary:
      "A fault-tolerant key-value store in Go, built from the Raft paper over a CRC32-checksummed write-ahead log. A 4-minute chaos run on a 5-node cluster killed nodes at random 26 times. All 266,403 acknowledged writes survived and every node ended with identical state.",
    tags: ["Go", "Raft", "Write-ahead log"],
    media: img(
      "raft-key-value-store",
      "Placeholder diagram of five Raft nodes with one leader replicating a log.",
    ),
    facts: {
      role: "Design and implementation",
      team: "Individual project",
      stack: ["Go", "Raft", "Write-ahead logging", "net/rpc"],
    },
    caseStudy: {
      problem: [
        "A single server is a single point of failure, but a replicated store has to stay correct when nodes crash mid-write. Acknowledged writes must never be lost and replicas must never disagree.",
      ],
      approach: [
        "Leader election, log replication, crash recovery and snapshotting are implemented from the Raft paper, with no code from an existing library. The consensus package knows nothing about key-value stores, so it can be tested on its own over an in-memory network that drops, delays and partitions messages.",
        "Log entries go to a write-ahead log with CRC32 checksums and are fsynced before a node replies. Torn writes are repaired on restart.",
        "Reads come in three modes: from the leader's local map (fast, but can be stale), through the log, or with ReadIndex, which is linearizable without a disk write.",
        "A chaos harness kills and restarts nodes at random while clients write, then checks that every node has the same FNV-64 state hash, that no acknowledged write is missing, that no unknown key exists and that counters never went backwards. It also fails if it had nothing to check, after an early version passed while testing an almost empty store.",
      ],
      results: {
        figures: [
          { label: "Acknowledged writes, none lost", value: "266,403" },
          { label: "Random SIGKILLs in 4 minutes", value: "26" },
          { label: "Leader failover, p50", value: "553 ms" },
          { label: "Leader failover, p95", value: "765 ms" },
        ],
        text: [
          "All five nodes ended the chaos run with the same state hash across 114,185 keys, after 26 kills and 26 restarts.",
          "Failover is timed as a client sees it, from killing the leader to the next successful write, over 50 trials on 3 nodes with 400–700 ms election timeouts.",
          "Going from 3 to 5 nodes cost 43% of write throughput with 8 concurrent clients (1,787 to 1,017 ops/s), but only 9% with 64 (1,838 to 1,669 ops/s).",
          "Most of the cost of a write is the disk: one fsync takes about 122 μs, against 0.9 μs for the write itself. Sharing one fsync across 16 records cuts the cost to 9.8 μs per record, about 12 times less.",
          "The benchmarks ran on a 2-vCPU cloud container with every node sharing one disk, so the shape of the results matters more than the absolute numbers.",
        ],
      },
      next: [
        "Record the full operation history and check it with Porcupine, to test linearizability and not only the final state.",
        "Batch client commands into one log entry, and move the leader's fsync outside its main lock.",
        "Support changing the cluster's members while it runs.",
      ],
    },
    links: {},
  },
  {
    slug: "low-latency-benchmark-suite",
    title: "Low-latency benchmark suite",
    category: "software",
    domain: "Systems",
    year: "2026",
    status: "Completed",
    description:
      "How much does a mutex cost, and what does a lock-free ring buy? Eight queue designs in one test harness.",
    summary:
      "A C++20 benchmark suite that compares mutex-based queues with lock-free ring buffers, and measures how memory layout and false sharing affect speed. It is built to give numbers that hold up: pinned threads, exact percentiles and repeated runs.",
    tags: ["C++", "Atomics", "perf"],
    media: img(
      "low-latency-benchmark-suite",
      "Placeholder diagram of a ring buffer with producer and consumer indices.",
    ),
    facts: {
      role: "Design and implementation",
      team: "Individual project",
      stack: ["C++20", "CMake", "Atomics", "perf c2c", "ThreadSanitizer"],
    },
    caseStudy: {
      problem: [
        "A mutex-guarded queue puts a lock between threads, so one can hold up the other. The questions are how much that costs, what a lock-free design buys, and which optimisations matter.",
      ],
      approach: [
        "A mutex-guarded bounded queue is the baseline. It is compared with a lock-free single-producer / single-consumer ring buffer built on acquire/release atomics. Eight queue variants run in the same harness, including four versions of the ring that differ by one change each, so every optimisation can be measured separately.",
        "The queues are checked with ThreadSanitizer, AddressSanitizer and a soak test of over 100M messages. A deliberately broken ring confirms that ThreadSanitizer can catch this kind of bug.",
        "An open-loop, rate-paced harness with pinned threads and calibrated RDTSC timing drives the benchmarks. Messages go out on a fixed timetable, so a slow queue cannot hide its own worst latencies. A profiling script then uses perf counters, perf c2c and flame graphs to find out why a queue is slow.",
        "A false-sharing and cache-line layout study covers cache-line padding and producer-side index caching.",
      ],
      results: {
        figures: [
          { label: "Queue variants compared", value: "8" },
          { label: "Messages per ring in the soak test", value: "110M" },
          { label: "Data races found in the queues", value: "0" },
        ],
        text: [
          "All queues pass their correctness tests, ThreadSanitizer and AddressSanitizer. Each of the four lock-free rings also came through a 110M-message soak test, and ThreadSanitizer caught the deliberately broken ring, as it should.",
          "Latency and throughput figures are still to come. The suite only endorses numbers from a real machine with a fixed clock speed, not a virtual one.",
        ],
      },
      next: [
        "Do the full run on real hardware with a fixed clock speed, and publish the latency and throughput results.",
        "Profile the results to confirm which cache lines cause each slowdown.",
        "Make consumers do real work between messages, so the caches are not unrealistically warm.",
      ],
    },
    links: {},
  },

  {
    slug: "kuka-3d-effector-tracking",
    title: "3D end-effector RL tracking",
    category: "software",
    domain: "Robotics",
    year: "2026",
    status: "Completed",
    description:
      "A PPO controller that tracks a moving 3D target with a 7-DOF Kuka IIWA arm to a 0.64 cm RMSE under sensor noise.",
    summary:
      "A reinforcement-learning controller for a simulated 7-DOF Kuka IIWA that tracks a dynamic figure-eight trajectory in 3D under explicit sensor noise, trained with PPO against a six-term reward and an action-smoothing filter. It tracks to sub-centimetre accuracy (0.64 cm RMSE) with 1.34% excess path travelled.",
    tags: ["PPO", "PyBullet", "Gymnasium", "PyTorch"],
    media: {
      type: "image",
      src: "/images/projects/humanoid-effector-tracking.webp",
      alt: "A simulated Kuka IIWA arm tracking a moving target along a figure-eight path.",
      width: 640,
      height: 388,
      poster: "/images/projects/humanoid-effector-tracking-poster.webp",
    },
    facts: {
      role: "Sole author",
      team: "Individual challenge submission",
      stack: ["Python", "PyBullet", "MuJoCo", "Stable-Baselines3 (PPO)", "Gymnasium"],
    },
    caseStudy: {
      problem: [
        "Build a controller that keeps a robot arm's end-effector on a moving 3D target with high precision and smooth motion, while the sensor readings are noisy. Precision and smoothness normally trade off: pushing the joints hard to cut error makes the motion jittery.",
      ],
      approach: [
        "The observation is a 26-dimensional vector: joint positions and velocities, the end-effector position, the target position, the tracking-error vector and a lookahead target at a short horizon, all passed through an exponential moving-average filter to attenuate sensor noise. The policy outputs seven normalised joint actions, smoothed by a second low-pass filter (alpha 0.35) before they reach the motors.",
        "The reward has six terms: an adaptive Gaussian precision bonus whose tolerance widens with joint effort, linear and quadratic error penalties, an action-jerk cost, an effort cost and a heavily weighted jitter penalty. Targets follow a randomised 3D figure-eight, so the policy cannot overfit one path.",
        "I built the controller in three steps: a baseline, a plain PPO policy, then the final policy with an observation filter and a lookahead horizon that lets it anticipate path changes and pre-compensate for latency. A 2D MuJoCo prototype came first.",
      ],
      results: {
        figures: [
          { label: "RMSE", value: "0.64 cm" },
          { label: "P95 error", value: "1.02 cm" },
          { label: "Mean error", value: "0.59 cm" },
          { label: "Excess path", value: "1.34%" },
        ],
        text: [
          "The final lookahead policy reaches a 0.64 cm RMSE with 95% of steps under about 1.02 cm of error, against 0.85 cm RMSE for the plain PPO policy (a 24.7% reduction) and 1.15 cm for the baseline. Maximum error fell from 1.73 cm to 1.11 cm.",
          "The end-effector travels only 1.34% further than the ideal target path (0.753 m against 0.743 m), so the jitter penalty removed the micro-oscillations that precision rewards alone tend to cause.",
        ],
      },
      next: [
        "Test the policy on trajectories beyond the figure-eight and on other arms.",
        "Check how far the smoothing filter and jitter penalty carry over to a physical arm.",
      ],
    },
    links: { github: "https://github.com/George-Sorial/humanoid-effector-tracking-challenge" },
  },
  {
    slug: "research-lab-copilot",
    title: "Research Lab Copilot: agentic RAG assistant",
    category: "software",
    domain: "AI systems",
    year: "2026",
    status: "In progress",
    description:
      "A tool-calling research assistant for a 40+ researcher AI lab, with hybrid retrieval, reranking and checked citations.",
    summary:
      "An assistant for an AI research lab of 40+ researchers. A researcher asks in plain language what related work exists or which partner datasets could help, and a multi-step, tool-calling agent answers from a paper corpus and a catalogue of cross-institution datasets, with citations checked against what it actually retrieved. It runs on open-weights models with no paid API.",
    tags: ["RAG", "LLM agents", "LoRA", "Vector search"],
    media: img(
      "research-lab-copilot",
      "Placeholder diagram of a chat exchange citing retrieved papers.",
    ),
    facts: {
      role: "Design and implementation",
      team: "Individual project",
      stack: ["Python", "FastAPI", "Streamlit", "SQLite", "llama.cpp", "PEFT / LoRA"],
    },
    caseStudy: {
      problem: [
        "Researchers in a large lab need to find related work and partner datasets quickly, and a plain search box does not handle questions like which partner datasets could be used for a given project, and how to get access.",
      ],
      approach: [
        "An agent loop sees five tool schemas (search papers, search datasets, get paper details, compare papers, check dataset availability), emits validated tool calls, and answers from what the tools return. Session state and retrieved context live in SQLite.",
        "Retrieval is hybrid: BM25 and dense search combined with reciprocal rank fusion, then a cross-encoder reranker. Every arXiv or dataset citation in an answer is checked: does the id exist, and did a tool return it in this session? Anything else is flagged as unsupported.",
        "A domain embedding model is fine-tuned with contrastive learning and hard negatives, and a LoRA-tuned classifier triages papers into research pillars. Heavy work runs in Kaggle notebooks on a free GPU, and the chat app runs on a CPU-only laptop.",
      ],
      results: {
        figures: [
          { label: "Title queries, BM25 Recall@1", value: "0.958" },
          { label: "Paraphrase queries, BM25 Recall@1", value: "0.843" },
          { label: "Triage macro-F1, held-out", value: "0.746" },
        ],
        text: [
          "Measured so far: BM25 retrieval over a 2,795-paper development corpus, and a TF-IDF plus logistic-regression triage baseline on 200 held-out papers. Results that need pretrained weights or a GPU (dense and reranked retrieval, the fine-tuning gain, the LoRA classifier and the Qwen-based agent) are not measured yet.",
          "Caveats: the partner dataset catalogue is synthetic, and title-to-abstract retrieval is too easy to separate systems, so the paraphrase set is the more informative number.",
        ],
      },
      next: [
        "Run the Kaggle notebooks to measure dense, hybrid and reranked retrieval, the fine-tuned embedder, the LoRA classifier and the agent.",
        "Judge the systems on real researcher queries instead of model-written ones.",
      ],
    },
    links: { github: "https://github.com/George-Sorial/Research-Lab-Copilot" },
  },
  {
    slug: "grid-oracle",
    title: "Grid Oracle: electricity demand forecasting",
    category: "software",
    domain: "Forecasting",
    year: "2026",
    status: "In progress",
    description:
      "A pipeline that forecasts Great Britain's electricity demand a day ahead, using only what was known at the time.",
    summary:
      "A pipeline built to forecast Great Britain's national electricity demand for each half-hour of the next day. It saves each forecast before the day begins, then scores it against what happened, next to the system operator's own forecast and the same time last week.",
    tags: ["Python", "PostgreSQL", "PySpark", "scikit-learn"],
    media: img(
      "grid-oracle",
      "Placeholder diagram of a daily demand curve with a forecast continuing past a cut-off line.",
    ),
    facts: {
      role: "Goal, data sources and project rules",
      team: "Individual project, code written with Claude",
      stack: ["Python", "PostgreSQL", "PySpark", "scikit-learn", "systemd"],
    },
    caseStudy: {
      problem: [
        "Forecasting demand is easy to get wrong in a way that looks right. If a model sees any number that was not available when the forecast was made, its score is too good and cannot be repeated live.",
        "The public data makes this harder. The official demand figures arrive about 21 days late, some files are corrected after they are published, and the clock changes give one day a year 46 half-hours and another 50.",
      ],
      approach: [
        "I set the goal, the data sources and the rules of the project, and approved the plan. The code, tests and documentation were written with Claude.",
        "Demand, generation, weather and bank-holiday data come from four public sources: NESO, Elexon, Open-Meteo and GOV.UK. Everything is stored in PostgreSQL, where a correction is added as a new version and never overwrites the old one, so it is always clear what was known and when.",
        "Every forecast is made at 09:15 UK time. Each input carries the time it became available, and anything later is dropped. The tests attack this rule by replacing every later value with an absurd one and checking that the features do not change.",
        "PySpark builds the features and gradient-boosted trees make the forecast. Every choice is made on one validation year. A separate test year is locked, and used only to score the final model.",
        "Live forecasts go into a ledger table. The database refuses edits and deletes, and refuses any forecast made after its half-hour has started.",
      ],
      results: {
        figures: [
          { label: "Forecast cut-off, UK time", value: "09:15" },
          { label: "Benchmarks it is scored against", value: "2" },
          { label: "Length of the locked test period", value: "1 year" },
        ],
        text: [
          "There is no accuracy result yet. The pipeline has been tested on invented data only, and has not been run on the real data.",
        ],
      },
      next: [
        "Download the real data, choose the model on the validation year and score it once on the test year.",
        "Start the daily forecast, so that a live record builds up next to the system operator's.",
        "Publish the result either way, with a breakdown of where the forecast wins and loses.",
      ],
    },
    links: {},
  },
  {
    slug: "lesson-slide-generator",
    title: "AI-powered lesson slide generator",
    category: "software",
    domain: "Automation",
    year: "2026",
    status: "Completed",
    description:
      "A Google Sheets-driven pipeline that turns a student list into tailored lesson decks, cutting prep from 30 minutes to under one.",
    summary:
      "A Google Apps Script pipeline that reads a sheet of students, asks the Perplexity Sonar API for a lesson tailored to each student's exam board and target grade, and builds a Google Slides deck for every row. It cut lesson preparation from about 30 minutes to under one.",
    tags: ["Apps Script", "JavaScript", "Perplexity API"],
    media: img(
      "lesson-slide-generator",
      "Placeholder diagram of a spreadsheet feeding generated slide decks.",
    ),
    facts: {
      role: "Design and implementation",
      team: "Individual project",
      stack: ["Google Apps Script", "JavaScript", "Perplexity Sonar API", "Google Sheets and Slides APIs"],
    },
    caseStudy: {
      problem: [
        "Building a lesson deck by hand for each student took about 30 minutes, and it had to match the student's exam board and predicted grade.",
      ],
      approach: [
        "The script grew over three versions. The prototype generated a three-part lesson into hard-coded text boxes. The second moved to a 60-minute lesson plan in seven pedagogical sections (learning objectives, definition, teacher modelling, guided practice, independent practice, challenge and plenary) written into a pre-styled template slide.",
        "The final version reads rows from a Google Sheet (name, year, subject, predicted grade, exam board), injects the grade and board into the prompt so difficulty and terminology match, and generates a deck for every student in one batch run through the Sonar API and the Slides API.",
      ],
      results: {
        figures: [
          { label: "Prep time per lesson", value: "<1 min" },
          { label: "Before", value: "30 min" },
          { label: "Students", value: "50+" },
        ],
        text: [
          "Lesson preparation fell from about 30 minutes to under one minute per lesson, and the batch pipeline produced decks for 50+ students without any manual slide authoring.",
        ],
      },
      next: [
        "Add a review step so a tutor can check generated decks before they reach students.",
        "Extend the pipeline to more exam boards and lesson types.",
      ],
    },
    links: { github: "https://github.com/George-Sorial/tutor-tools" },
  },
  {
    slug: "autonomous-obstacle-course-robot",
    title: "Autonomous obstacle course robot",
    category: "hardware",
    domain: "Robotics",
    year: "2025",
    status: "Completed",
    description:
      "An Arduino robot that follows a line, wall-follows around obstacles and rejoins its path. First place in line-following accuracy.",
    summary:
      "An Arduino robot that combines closed-loop line following with ultrasonic wall following, in the style of the Bug-2 navigation algorithm: it follows its path, traces an obstacle's boundary when blocked, and resumes the path once clear. I led a team of six, and we placed first for line-following accuracy.",
    tags: ["Arduino", "PID", "UART", "Path planning"],
    media: img(
      "autonomous-obstacle-course",
      "Placeholder diagram of a robot following a line around an obstacle.",
    ),
    facts: {
      role: "Team lead",
      team: "Team of 6",
      stack: ["Arduino", "PID control", "Ultrasonic and IR sensing", "UART"],
    },
    caseStudy: {
      problem: [
        "Complete a dynamic obstacle course by following a line, avoiding obstacles that block it, and returning to the line, with the fastest and most accurate run.",
      ],
      approach: [
        "The robot is a finite state machine with two modes. In line-following mode, a five-channel infrared array feeds a closed-loop controller, using forward and inverse kinematics and tuned PWM drive signals, to keep the robot centred on the line, which acts as the Bug-2 m-line.",
        "When an ultrasonic sensor on a servo sees an obstacle closer than 12 cm, or the line is lost, it switches to wall following: it sweeps the servo to three angles and holds about 12 cm from the right-hand wall. Once the array sees the line again it leaves the wall and resumes line following. Five sensors on a solid black line mark the goal.",
      ],
      results: {
        figures: [
          { label: "Tracking error", value: "-83%" },
          { label: "Precision at speed", value: "+78%" },
          { label: "Line-following accuracy", value: "87%" },
          { label: "Course time", value: "23.4 s" },
        ],
        text: [
          "The hybrid navigation system cut trajectory tracking errors by 83% across the course, and the closed-loop controller improved tracking precision by 78% during high-speed manoeuvres. Our team of six placed first for line-following accuracy (87%) and speed, completing the course in 23.4 seconds.",
        ],
      },
      next: [
        "Tune the global planner and the potential-field terms for faster courses.",
        "Add more sensing to the closed-loop controller to push line-following accuracy past 87%.",
      ],
    },
    links: { github: "https://github.com/George-Sorial/autonomous-obstacle-course-robot" },
  },
  {
    slug: "lidar-obstacle-avoidance",
    title: "LiDAR obstacle avoidance in ROS\u00a02 and Gazebo",
    category: "software",
    domain: "Simulation",
    year: "2026",
    status: "Completed",
    description:
      "A simulated robot that explores a building and avoids obstacles using only a 2D LiDAR.",
    summary:
      "A differential-drive robot that explores a simulated training academy in Gazebo Harmonic. It has no map and no goal: a ROS 2 node turns each LiDAR scan into a velocity command and keeps the robot clear of walls and furniture.",
    tags: ["ROS 2", "Gazebo", "LiDAR", "Python"],
    media: {
      type: "image",
      src: "/images/projects/lidar-obstacle-avoidance.webp",
      alt: "The robot in the corridor of the simulated academy in Gazebo, with rooms and furniture on both sides.",
      width: 583,
      height: 364,
    },
    facts: {
      role: "Design and implementation",
      team: "Individual project",
      stack: ["ROS 2 Jazzy", "Gazebo Harmonic", "Python", "URDF / xacro", "RViz"],
    },
    caseStudy: {
      problem: [
        "Drive a robot through an unknown indoor space without hitting anything, using one 2D LiDAR and no map.",
        "Simple avoidance rules tend to fail in two ways: the robot flickers between driving and turning when an obstacle sits right at the threshold, or it swings left and right in a corner without getting out.",
      ],
      approach: [
        "The robot is described in xacro, with its own mass, inertia, collision and friction, a differential drive and a 360-sample LiDAR with added noise. The world is a 16 × 10 m building with a hall, a corridor, two classrooms and a workshop.",
        "Ten times a second, the node takes the nearest reading in three sectors: front, left and right. If the front is closer than 0.75 m, the robot stops and turns toward the clearer side. Otherwise it drives forward and steers gently away from any side closer than 0.55 m.",
        "Two choices deal with the common failures. The robot only drives again once the front is open beyond 1.10 m, which stops the flickering, and it commits to one direction for the whole turn, which stops the swinging in corners.",
        "It also fails safely. If the newest scan is more than half a second old the robot holds still, and it sends a final stop command on shutdown.",
      ],
      results: {
        figures: [
          { label: "Control rate", value: "10 Hz" },
          { label: "Stop distance", value: "0.75 m" },
          { label: "Distance to drive again", value: "1.10 m" },
        ],
        text: [
          "The robot runs on its own in Gazebo, with the live scan shown in RViz. These figures are design settings: collisions and coverage have not been measured yet.",
          "The avoidance logic has automated tests that run without a simulator. They cover different LiDAR resolutions, invalid and out-of-range readings, turn direction, committing to a turn and steering away from walls.",
        ],
      },
      next: [
        "Measure collisions and floor coverage over repeated runs from different starting points.",
        "Add mapping and a goal, because without them the robot wanders and revisits places.",
      ],
    },
    links: {},
  },
  {
    slug: "openmanipulator-x-kinematics",
    title: "OpenMANIPULATOR-X kinematics: DH and product of exponentials",
    category: "software",
    domain: "Robotics",
    year: "2026",
    status: "Completed",
    description:
      "Forward kinematics and the space Jacobian of a 4-joint arm, modelled twice (DH and PoE) in MATLAB.",
    summary:
      "The OpenMANIPULATOR-X is modelled with standard DH parameters and with the product of exponentials, in MATLAB. The two models give the same end-effector pose, and the PoE model also gives the space Jacobian and the end-effector velocity Jacobian.",
    tags: ["MATLAB", "Kinematics", "DH", "Product of exponentials"],
    media: {
      type: "image",
      src: "/images/projects/openmanipulator-x-kinematics.webp",
      alt: "Side view of the OpenMANIPULATOR-X at its home pose, with DH frames, joint angles and link dimensions in metres.",
      width: 1600,
      height: 1000,
    },
    facts: {
      role: "Software developer",
      team: "Team of 6",
      stack: ["MATLAB", "Denavit–Hartenberg", "Product of exponentials"],
    },
    caseStudy: {
      problem: [
        "Model the kinematics of the OpenMANIPULATOR-X, a four-joint arm, from its dimensions and joint conventions. Then compare two ways of building the model.",
      ],
      approach: [
        "DH: frames assigned with the standard convention. Link 2 is slanted by 10.62°, so 79.38° is added to θ2 and taken off θ3. Transforms come from a MATLAB function built on make_tfMatrix and are multiplied left to right.",
        "PoE: a screw axis for each joint and a home pose M, all in the space frame, then T(q) = e^[S1]q1 … e^[S4]q4 M. The matrix exponential is written out from its closed form, with no toolbox functions.",
        "The space Jacobian is built with the adjoint map, then converted to the end-effector linear velocity Jacobian.",
        "Compared on setup effort, changing the geometry, velocities, parallel or misaligned axes, and where DH is better.",
      ],
      results: {
        figures: [
          { label: "Home pose, end-effector position", value: "(0.274, 0, 0.205) m" },
          { label: "Random poses checked vs closed form", value: "1,000" },
        ],
        text: [
          "At the home pose the end effector sits at (0.274, 0, 0.205) m, which agrees with the arm's dimensions.",
          "The DH and PoE models give the same pose to rounding error, and the two matrices are algebraically identical. The DH position also matches the hand-derived trigonometry at 1,000 random poses.",
          "PoE needed two frames instead of five, and changing the joint 3 axis meant changing one number instead of four. PoE is also better suited to calibration. DH uses four numbers per joint instead of six and gives the pose of every link. The write-up recommends building the model with PoE and keeping DH as an independent check.",
        ],
      },
      next: [
        "Use the PoE model for inverse kinematics and control of the arm, keeping DH as an independent check and for the link frames.",
      ],
    },
    links: {},
  },
];

/* ---- Helpers (no need to edit) ---- */

export function getFeaturedProject(): Project {
  return projects.find((p) => p.featured) ?? projects[0];
}

/** Home-page list: everything except the featured project. */
export function getGridProjects(): Project[] {
  const featured = getFeaturedProject();
  return projects.filter((p) => p.slug !== featured.slug);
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
