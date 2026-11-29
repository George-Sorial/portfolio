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
  url: "https://www.george-sorial.com",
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
  statement:
    "I'm George, a Robotics Engineering student at Queen Mary University of London. I build systems that connect AI to the physical world, from RL-controlled robots to agentic LLM tools, and I lead AI research as Head of AI R&D at QMUL's AI research lab.",
  /** Portrait in /public (WebP). Leave `src` empty to show a placeholder. */
  portrait: {
    src: "/images/portrait.webp",
    alt: "Portrait of George Sorial",
    width: 200,
    height: 200,
  },
  education: {
    degree: "MEng Robotics Engineering",
    university: "Queen Mary University of London",
    year: "Expected 2028",
    modules: [
      "Experimental Design and Practice 1",
      "Computational and Mathematical Modelling 1",
      "Procedural Programming",
      "Exploring Robotics Engineering",
      "Experimental Design and Practice 2",
      "Computational and Mathematical Modelling 2",
      "Object-Oriented Programming",
      "Introduction to Robotics",
      "Instrumentation and Measurements",
      "Introduction to Artificial Intelligence",
      "Introduction to Spacecraft Dynamics",
      "Control System Analysis and Design",
      "Robot Design and Mechatronics",
      "Numerical Methods and Data Science in Engineering",
      "Modelling and Control of Robotic Systems",
      "Advanced Robotic Systems",
      "Neural Networks and Deep Learning",
    ],
  },
  /**
   * Skills, in groups. An item is either a plain string, or
   * { name, note } to show a short muted note after the name.
   */
  skills: [
    {
      label: "Languages",
      items: [
        { name: "Python", note: "CV, ML, RL, RAG and robotics work" },
        { name: "C++", note: "lock-free benchmark suite" },
        { name: "Go", note: "Raft key-value store, smart mirror backend" },
        { name: "TypeScript / React", note: "smart mirror frontend" },
        { name: "JavaScript / Google Apps Script", note: "lesson slide generator" },
        { name: "SQL (PostgreSQL)", note: "smart mirror" },
        { name: "GraphQL", note: "smart mirror API and subscriptions" },
        { name: "C#", note: "Unity racing optimisation" },
        { name: "C / Arduino", note: "obstacle course robot, robot arm" },
        { name: "MATLAB & Simulink", note: "robot arm control, EMS627 kinematics" },
      ],
    },
    {
      label: "Frameworks & Tools",
      items: [
        "Docker / Docker Compose, Git, CMake",
        "Raspberry Pi, Arduino, ESP32, UART",
        "CODESYS PLC, Factory I/O, Modbus, HMI design",
        "REST APIs, Google Sheets/Slides APIs, Perplexity Sonar API, WebSockets",
        "Unity",
        "Performance tooling: perf c2c, top-down analysis, ThreadSanitizer, RDTSC timing",
        "Distributed systems: Raft consensus, write-ahead logging, chaos testing, Porcupine linearizability checks",
        "Concurrency: atomics (acquire/release), lock-free data structures, cache-line optimisation",
        "FDM 3D printing and design for manufacture",
        "LaTeX / Overleaf",
      ],
    },
    {
      label: "ML & Data Analysis",
      items: [
        "PyTorch",
        "OpenCV, HSV thresholding, CLAHE, Cellpose, ArUco/homography, hand tracking",
        "Edge vision for defect detection (Raspberry Pi)",
        "Behaviour cloning, data augmentation",
        "RAG, hybrid vector + keyword retrieval, reranking, LLM agents and tool calling",
        "Contrastive embedding fine-tuning, LoRA / PEFT",
        "Statistics: ANOVA, Mann-Whitney, Bonferroni correction",
        "3D vision: SLAM, COLMAP, Depth Anything V2, Open3D TSDF, Gaussian Splatting",
        "Finance risk: VaR backtesting, credit default and stress testing",
      ],
    },
    {
      label: "Robotics",
      items: [
        "MuJoCo, robosuite, PyBullet, Gymnasium",
        "PPO, reward shaping, action smoothing, RL on real hardware",
        "Franka Panda, Kuka IIWA, TurtleBot3, OpenMANIPULATOR-X",
        "Forward/inverse kinematics, DH parameters, PoE",
        "PID control, encoder feedback, model-based design with code generation",
        "Path planning: potential fields, trajectory tracking",
        "Human-demo retargeting",
        "ROS 2, Gazebo Harmonic, RViz",
        "Mechanical design: hydraulic/microfluidic mechanisms, pneumatics sizing",
      ],
    },
  ] as { label: string; items: (string | { name: string; note?: string })[] }[],
};

export const contact = {
  email: "g.sorial@se24.qmul.ac.uk",
  github: "https://github.com/George-Sorial",
  /** Full URL, e.g. "https://www.linkedin.com/in/your-handle". */
  linkedin: "https://www.linkedin.com/in/george-sorial/",
};
