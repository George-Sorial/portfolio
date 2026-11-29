# George Sorial: portfolio

A fully static personal portfolio built with Next.js (App Router), TypeScript and Tailwind CSS.
`npm run build` writes a self-contained site to `out/`. That folder runs unchanged on Vercel,
GitHub Pages, Cloudflare Pages or Netlify. There is no server, database, API route or secret.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site → out/
npm start          # serve out/ locally (npx serve)
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

Requires Node 20.9 or newer.

---

## Where things live

| Path | What it is |
| --- | --- |
| `content/projects.ts` | Every project: the Work grid, the featured block, `/work` and each `/work/[slug]` page |
| `content/experience.ts` | Roles and leadership panels, including stealth roles |
| `content/about.ts` | Site settings, the hero, "At a glance", About, contact links |
| `content/case-studies/*.mdx` | Optional long-form write-ups for case studies |
| `public/` | Images, the CV PDF and the Open Graph image |
| `app/globals.css` | Design tokens (colours, fonts, spacing) |
| `app/fonts.ts` | Font families |
| `components/` | Hand-built components (no UI kit) |

**You can update the whole site by editing only the three files in `content/`.**

### Placeholders

Any text in `content/` that contains `[TODO]` or `[TODO: a hint]` is shown on the site as a
dashed gold chip, so gaps are impossible to miss. To make a chip go away, replace the whole
bracketed text with real content. To list what's left:

```bash
grep -rn "\[TODO" content
```

---

## Editing content

### Add a project

1. Add an image (see [Adding images](#adding-images)), e.g. `public/images/projects/my-robot.webp`.
2. Add an object to the `projects` array in `content/projects.ts`. TypeScript tells you which
   fields are required. The array order sets the grid order and the prev/next links.

   ```ts
   {
     slug: "my-robot",                 // → /work/my-robot/
     title: "My robot",
     category: "hardware",             // "software" | "hardware": drives the filter tabs
     domain: "Robotics",               // gold label on the card
     year: "2026",
     status: "In progress",            // "In progress" shows the pill
     description: "One line for the card.",
     summary: "Two or three lines for the case-study header.",
     tags: ["ROS 2", "C++"],
     media: { type: "image", src: "/images/projects/my-robot.webp",
              alt: "What the image shows", width: 1600, height: 1000 },
     facts: { role: "…", team: "…", stack: ["…"] },
     caseStudy: {
       problem: ["…"],
       approach: ["…"],
       results: { figures: [{ label: "Latency", value: "1.2 ms" }], text: ["…"] },
       next: ["…"],
     },
     links: { github: "https://github.com/…", paper: "…", demo: "…" },
   },
   ```

3. Commit and push. The case-study page is generated automatically.

- **Coursework:** add `coursework: true`. The project then appears only on the `/work` index,
  not on the home page grid.
- **Video instead of an image:** use
  `media: { type: "video", src: "/videos/x.mp4", poster: "/images/x.webp", alt, width, height }`.
- **Long-form write-up (MDX):** set `mdx: true` and create `content/case-studies/<slug>.mdx`.
  It renders as a "Write-up" section between Approach and Results. Markdown works, and
  `<Todo>[TODO: …]</Todo>` is available for placeholders.

### Choose the featured project

Put `featured: true` on exactly one project, and remove it from the previous one. The featured
project is always shown in the large stone block and is left out of the grid. It shows:

- `keyFigures`: the large serif numerals
- the first four `role.bullets` (the full list appears on the case-study page)

If no project is marked, the first non-coursework project is used.

### Experience

Each entry in `content/experience.ts` follows the `Experience` type at the top of that file.
Panels are **sorted automatically by `start` (newest first)** within their `group`
(`"roles"` or `"leadership"`), so a new role can go anywhere in the array.
Use `"YYYY-MM"` for `start` and `end`. Delete the `end` line to show "Present".
Entries whose start date is still a `[TODO]` are listed first, in the order written.

- `keyFigure: { value: "40+", label: "researchers overseen" }` shows the large serif figure.
- `relatedProject: "adaptive-quadruped-foot"` adds a "Related project →" link.
- `research: { title, items }` shows a labelled list under the bullets (used for the research projects under Head of AI R&D).

### Revealing a stealth role

While an entry has `stealth: true`, the site shows **"Stealth startup"**, the optional
`sector` line (e.g. "Robotics · London") and a navy **Stealth** pill. The real company name,
link, logo and website are never rendered: not in the page, not in the metadata, not in the
JSON-LD. The entry is passed through `toPublic()`, which removes `org` and `orgUrl` before any
component sees it.

> This repository is public. Keep `org` and `orgUrl` **empty** in the file until you are
> ready to reveal the company. Anything committed to GitHub is visible to everyone.

To reveal it:

1. Open `content/experience.ts` and find the stealth entry.
2. Set `stealth: false`.
3. Fill in `org: "Company name"` and `orgUrl: "https://company.com"`.
   You can delete `sector` or keep it.
4. Commit and push. Vercel redeploys automatically.

### About, hero and contact

All in `content/about.ts`:

- `hero`: eyebrow, name, statement, buttons
- `atAGlance`: the fact panel. Add or remove rows freely.
- `about.statement`: the large personal statement
- `about.portrait`: set `src` (e.g. `/images/portrait.webp`) and the real `width`/`height`.
  While `src` is empty, a placeholder is shown.
- `about.education`, `about.skills`
- `contact`: email, GitHub, LinkedIn (put the full LinkedIn URL in place of the `[TODO]`)
- `site.url`: **update this after your first deploy** (see below). It is used for canonical
  URLs, the sitemap, robots.txt and Open Graph tags.

---

## Adding images

Images should be WebP, at most 1600 px on the long edge, and cropped to **16:10** for projects
(1600 × 1000 is ideal) or about 4:5 for the portrait. A script does the resizing and
compression:

```bash
mkdir -p assets-src/projects
# copy your originals (jpg/png/heic-exported/tiff) into assets-src/
npm run images
# → public/images/projects/<name>.webp, and the script prints width × height
```

Copy the printed `width` and `height` into the `media` entry. Explicit dimensions mean the
page never shifts while images load. `assets-src/` is git-ignored, so only the optimised files
are committed.

The images in `public/images/projects/` are **generated placeholder diagrams**. Each is
labelled "PLACEHOLDER" and can be regenerated with `node scripts/generate-placeholders.mjs`.
Replace each one with a real photo or render using the same file name, or point `media.src`
at a new file.

Project images are greyscale by default and turn to colour on hover. To turn that off for an
image, pass `mono={false}` to `<Media>`.

## Replacing the CV

`public/George_Sorial_CV.pdf` is currently a **placeholder**. Replace it with your real CV and
keep the exact same file name. The nav button and the footer link both point to it. To use a
different file name, change `site.cvPath` in `content/about.ts`.

## Swapping colours

All colours are CSS variables at the top of `app/globals.css` (`--navy-900`, `--gold-400` and
so on). Change a value there and every component follows. A few rules keep the site accessible:

- `--gold-400` is for use **on navy only**. On white or stone, use `--gold-700`.
- Keep gold to rules, eyebrows, the CV button and underlines. Never use it for large fills or
  body text.
- Check any new text colour against its background for a contrast ratio of at least 4.5:1.

## Swapping fonts

Fonts are self-hosted at build time via `next/font/google`, so visitors never request
anything from Google. Each family is a single token:

| Token (globals.css) | Used for | Defined in `app/fonts.ts` |
| --- | --- | --- |
| `--font-display` | headings, figures, statement | `Source_Serif_4` |
| `--font-body` | UI and body text | `Inter_Tight` |
| `--font-code` | years, tags, labels | `IBM_Plex_Mono` |

To swap one, change its import and call in `app/fonts.ts` (e.g. `Source_Serif_4` →
`Newsreader`) and keep the `variable` name the same.

## Open Graph image

`public/og.png` (1200 × 630) is a committed static PNG. To change its design, edit
`scripts/generate-og.cjs` and re-run it. It needs Playwright and Chromium installed locally;
neither is a project dependency.

---

## Deployment (free, on Vercel Hobby)

### a. Create the GitHub repository and push

1. On GitHub, create a new repository named `portfolio` under `George-Sorial`
   (`George-Sorial/portfolio`).
2. From this folder:

   ```bash
   git remote add origin https://github.com/George-Sorial/portfolio.git
   git push -u origin main
   ```

### b. Import it into Vercel

1. Go to [vercel.com](https://vercel.com) and **sign in with GitHub**.
2. Click **Add New → Project**.
3. **Import** the `George-Sorial/portfolio` repository.
4. Keep every default setting (Vercel detects Next.js and the static export) and click
   **Deploy**.
5. When the deploy finishes, copy the production URL (e.g. `https://portfolio-xyz.vercel.app`)
   into `site.url` in `content/about.ts`, then commit and push.

No `vercel.json`, environment variables or paid add-ons are needed.

### c. Automatic deploys

- Every `git push` to `main` redeploys the live site automatically.
- Every pull request gets its own preview URL, posted on the PR.

### d. Optional: a custom domain

In the Vercel dashboard, go to **Project → Settings → Domains**, add your domain and follow the
DNS instructions. HTTPS is set up for you. The only cost is the domain itself, paid to the
registrar. Afterwards, update `site.url` in `content/about.ts`.

### Other free hosts

`out/` is plain static files, so it also deploys as-is:

- **Cloudflare Pages / Netlify:** build command `npm run build`, output directory `out`.
- **GitHub Pages:** publish the `out/` folder, e.g. with the official "Deploy static content"
  action. `public/.nojekyll` is already included so `_next/` is served. For a *project* site served at
  `https://george-sorial.github.io/portfolio/`, build with `BASE_PATH=/portfolio npm run build`
  so assets resolve. A user site or a custom domain needs no base path.

---

## Quality checklist (verified at the time of writing)

- `npm run build`, `npm run lint` and `npm run typecheck` pass with zero errors or warnings.
- Responsive at 375 / 768 / 1024 / 1440 px with no horizontal overflow.
- Lighthouse (mobile and desktop, home and case study): Performance 98–100, Accessibility 100,
  Best Practices 100, SEO 100, CLS 0.
- One `h1` per page, landmarks, skip link, visible focus rings, keyboard-operable filter tabs
  (`role="tablist"`, arrow keys, Home/End), alt text on all images.
- Motion respects `prefers-reduced-motion`, and all content stays visible without JavaScript.
- Client-side JavaScript covers only the nav menu, the filter tabs and the reveal motion.
