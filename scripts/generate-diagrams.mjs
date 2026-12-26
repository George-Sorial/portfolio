#!/usr/bin/env node
/**
 * Draws the explanatory diagrams for projects that have no photo or render.
 * Running this overwrites them, so remove an entry once you replace its image
 * with a real photo. Run: node scripts/generate-diagrams.mjs
 */
import sharp from "sharp";

const W = 1600;
const H = 1000;
const C = { navy: "#0B1F3A", panel: "#12294A", line: "#22385A", sky: "#7399C6", gold: "#C9A96E", stone: "#F7F4EE", muted: "#A9B6C8" };
const SANS = "Inter, DejaVu Sans, sans-serif";

const text = (x, y, t, { size = 28, fill = C.stone, anchor = "middle", weight = 500 } = {}) =>
  `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${t}</text>`;
const box = (x, y, w, h, stroke = C.sky, sw = 3, fill = C.panel) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const arrow = (x1, y1, x2, y2, col = C.sky, dash = "") => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d, o) => `${(x2 - d * Math.cos(a) + o * Math.sin(a)).toFixed(1)},${(y2 - d * Math.sin(a) - o * Math.cos(a)).toFixed(1)}`;
  return `<line x1="${x1}" y1="${y1}" x2="${x2 - 14 * Math.cos(a)}" y2="${y2 - 14 * Math.sin(a)}" stroke="${col}" stroke-width="4" stroke-dasharray="${dash}"/><polygon points="${x2},${y2} ${p(22, 11)} ${p(22, -11)}" fill="${col}"/>`;
};

const diagrams = {
  "raft-key-value-store": () => {
    // Committed entries are solid; entries still waiting for a majority are outlined.
    const log = (x, y, n, committed) =>
      Array.from({ length: n }, (_, i) =>
        `<rect x="${x + i * 50}" y="${y}" width="42" height="42" fill="${i < committed ? C.stone : "none"}" stroke="${i < committed ? C.stone : C.gold}" stroke-width="3"/>`).join("");
    let s = box(70, 430, 210, 140) + text(175, 490, "Client", { size: 34 }) + text(175, 530, "PUT key", { size: 26, fill: C.muted });
    s += arrow(280, 500, 400, 500, C.gold);
    s += box(400, 370, 440, 260, C.gold, 5) + text(620, 432, "Leader", { size: 38 }) + log(450, 470, 7, 6) + text(620, 585, "Write-ahead log, fsynced", { size: 26, fill: C.muted });
    [7, 6, 6, 5].forEach((n, i) => {
      const y = 100 + i * 205;
      s += arrow(840, 500, 1080, y + 85, C.sky, i === 3 ? "10 10" : "");
      s += box(1080, y, 440, 170) + text(1300, y + 52, `Follower ${i + 1}`, { size: 32 }) + log(1130, y + 84, n, Math.min(n, 6));
    });
    s += `<rect x="70" y="880" width="30" height="30" fill="${C.stone}"/>` + text(116, 905, "Committed", { size: 26, anchor: "start", fill: C.muted });
    s += `<rect x="290" y="880" width="30" height="30" fill="none" stroke="${C.gold}" stroke-width="3"/>` + text(336, 905, "Waiting for a majority", { size: 26, anchor: "start", fill: C.muted });
    return s;
  },
  "low-latency-benchmark-suite": () => {
    const cx = 800, cy = 500, R = 340, r = 215, n = 16, head = 2, tail = 9;
    const pt = (rad, a) => `${(cx + rad * Math.cos(a)).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`;
    const ang = (i) => -Math.PI + (i * 2 * Math.PI) / n;
    let s = "";
    for (let i = 0; i < n; i++) {
      const a = ang(i) + 0.018, b = ang(i + 1) - 0.018, full = i >= head && i < tail;
      s += `<path d="M${pt(R, a)} A${R} ${R} 0 0 1 ${pt(R, b)} L${pt(r, b)} A${r} ${r} 0 0 0 ${pt(r, a)} Z" fill="${full ? C.sky : C.panel}" stroke="${full ? C.sky : C.line}" stroke-width="3"/>`;
    }
    const at = (rad, i) => { const a = ang(i + 0.5); return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)]; };
    s += text(cx, cy - 14, "Lock-free ring", { size: 42 }) + text(cx, cy + 34, "one producer, one consumer", { size: 27, fill: C.muted });
    const [hx, hy] = at(R + 12, head), [tx, ty] = at(R + 12, tail);
    s += box(70, 130, 330, 150, C.stone, 4) + text(235, 192, "Consumer", { size: 36 }) + text(235, 238, "head, own cache line", { size: 26, fill: C.muted }) + arrow(400, 215, hx, hy, C.stone);
    s += box(1200, 720, 330, 150, C.gold, 4) + text(1365, 782, "Producer", { size: 36 }) + text(1365, 828, "tail, own cache line", { size: 26, fill: C.muted }) + arrow(1200, 750, tx, ty, C.gold);
    s += `<rect x="70" y="880" width="30" height="30" fill="${C.sky}"/>` + text(116, 905, "Message waiting", { size: 26, anchor: "start", fill: C.muted });
    s += `<rect x="370" y="880" width="30" height="30" fill="${C.panel}" stroke="${C.line}" stroke-width="3"/>` + text(416, 905, "Free slot", { size: 26, anchor: "start", fill: C.muted });
    return s;
  },
  "grid-oracle": () => {
    let s = "";
    ["NESO", "Elexon", "Open-Meteo", "GOV.UK"].forEach((n, i) => {
      const y = 160 + i * 135;
      s += box(70, y, 250, 95) + text(195, y + 58, n, { size: 32 }) + arrow(320, y + 47, 440, 410);
    });
    s += box(440, 310, 290, 200) + text(585, 395, "PostgreSQL", { size: 36 }) + text(585, 440, "every version kept", { size: 26, fill: C.muted });
    s += `<line x1="800" y1="190" x2="800" y2="640" stroke="${C.gold}" stroke-width="5" stroke-dasharray="14 12"/>` + text(800, 130, "09:15 cut-off", { size: 38, fill: C.gold }) + text(800, 170, "anything later is dropped", { size: 26, fill: C.muted });
    s += arrow(730, 410, 870, 410, C.gold);
    s += box(870, 310, 290, 200) + text(1015, 395, "Features", { size: 36 }) + text(1015, 440, "PySpark", { size: 26, fill: C.muted }) + arrow(1160, 410, 1240, 410);
    s += box(1240, 310, 290, 200, C.gold, 5) + text(1385, 395, "Forecast", { size: 36 }) + text(1385, 440, "boosted trees", { size: 26, fill: C.muted }) + arrow(1385, 510, 1385, 700, C.gold);
    s += box(1240, 700, 290, 160) + text(1385, 770, "Ledger", { size: 36 }) + text(1385, 814, "append-only", { size: 26, fill: C.muted }) + arrow(1240, 780, 1100, 780);
    s += box(440, 700, 660, 160) + text(770, 770, "Scored against the real demand", { size: 36 }) + text(770, 814, "next to NESO’s forecast and the same time last week", { size: 25, fill: C.muted });
    return s;
  },
  "video-to-3d-reconstruction": () => {
    const node = (x, y, w, a, b, col, sw) => box(x, y, w, 150, col, sw) + text(x + w / 2, y + 68, a, { size: 34 }) + text(x + w / 2, y + 112, b, { size: 25, fill: C.muted });
    let s = node(70, 425, 250, "Phone video", "ffmpeg, blur filter") + arrow(320, 500, 400, 500);
    s += node(400, 425, 270, "COLMAP", "poses, sparse points");
    s += arrow(535, 425, 535, 330) + node(400, 180, 270, "Depth", "Depth Anything V2") + arrow(670, 255, 760, 255);
    s += node(760, 180, 270, "Align", "scale and shift") + arrow(1030, 255, 1120, 255);
    s += node(1120, 180, 410, "Textured mesh", "Open3D TSDF fusion", C.gold, 5);
    s += arrow(535, 575, 535, 745);
    s += node(400, 745, 270, "Same poses", "same video") + arrow(670, 820, 760, 820);
    s += node(760, 745, 270, "Train splat", "splatfacto or gsplat") + arrow(1030, 820, 1120, 820);
    s += node(1120, 745, 410, "Radiance field", "Gaussian Splatting", C.gold, 5);
    s += arrow(1325, 330, 1325, 425, C.gold) + arrow(1325, 745, 1325, 575, C.gold) + node(1120, 425, 410, "Compare", "geometry against visual quality", C.stone, 4);
    s += text(760, 130, "Hand-built SLAM pipeline", { size: 30, fill: C.sky, anchor: "start" }) + text(760, 700, "Gaussian Splatting pipeline", { size: 30, fill: C.sky, anchor: "start" });
    return s;
  },
  "research-lab-copilot": () => {
    let s = box(70, 400, 260, 170) + text(200, 475, "Researcher", { size: 36 }) + text(200, 520, "asks a question", { size: 26, fill: C.muted }) + arrow(330, 485, 440, 485, C.gold);
    s += box(440, 370, 310, 230, C.gold, 5) + text(595, 465, "Agent loop", { size: 40 }) + text(595, 512, "picks tools, reads results", { size: 24, fill: C.muted });
    s += arrow(750, 455, 860, 455) + arrow(860, 520, 750, 520);
    s += box(860, 230, 310, 510) + text(1015, 290, "Five tools", { size: 36 });
    ["Search papers", "Search datasets", "Paper details", "Compare papers", "Dataset access"].forEach((t, i) => { s += box(890, 325 + i * 78, 250, 60, C.line, 3, C.navy) + text(1015, 364 + i * 78, t, { size: 26 }); });
    s += arrow(1170, 485, 1260, 485);
    s += box(1260, 230, 270, 510) + text(1395, 290, "Retrieval", { size: 36 });
    ["BM25 + dense", "Rank fusion", "Reranker"].forEach((t, i) => { s += box(1285, 335 + i * 130, 220, 80, C.line, 3, C.navy) + text(1395, 384 + i * 130, t, { size: 27 }); if (i < 2) s += arrow(1395, 415 + i * 130, 1395, 465 + i * 130); });
    s += arrow(595, 600, 595, 760, C.gold) + box(440, 760, 310, 130) + text(595, 818, "Citation check", { size: 34 }) + text(595, 858, "was it really retrieved?", { size: 25, fill: C.muted });
    s += `<path d="M440 825 H200 V590" fill="none" stroke="${C.gold}" stroke-width="4"/>` + arrow(200, 600, 200, 570, C.gold) + text(320, 805, "cited answer", { size: 26, fill: C.gold });
    s += box(440, 110, 310, 130) + text(595, 168, "Session memory", { size: 34 }) + text(595, 208, "SQLite", { size: 25, fill: C.muted }) + arrow(570, 240, 570, 370) + arrow(620, 370, 620, 240);
    return s;
  },
  "lesson-slide-generator": () => {
    // Column names only: no invented students.
    let s = text(270, 250, "Google Sheet", { size: 36 });
    ["Name", "Year", "Subject", "Grade", "Board"].forEach((c, i) => {
      s += `<rect x="${70 + i * 82}" y="290" width="82" height="56" fill="${C.line}" stroke="${C.sky}" stroke-width="2"/>` + text(111 + i * 82, 326, c, { size: 19 });
      for (let r = 0; r < 5; r++) s += `<rect x="${70 + i * 82}" y="${346 + r * 62}" width="82" height="62" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/><rect x="${84 + i * 82}" y="${372 + r * 62}" width="${34 + ((r * 3 + i * 2) % 4) * 6}" height="10" fill="${r === 0 ? C.gold : C.sky}"/>`;
    });
    s += text(275, 710, "one row per student", { size: 26, fill: C.muted }) + arrow(480, 500, 600, 500, C.gold);
    s += box(600, 390, 340, 220, C.gold, 5) + text(770, 480, "Perplexity Sonar", { size: 36 }) + text(770, 526, "lesson for that grade", { size: 26, fill: C.muted }) + text(770, 560, "and exam board", { size: 26, fill: C.muted }) + arrow(940, 500, 1060, 500, C.gold);
    s += text(1295, 250, "Google Slides", { size: 36 });
    for (let i = 2; i >= 0; i--) {
      const x = 1060 + i * 45, y = 290 + (2 - i) * 60;
      s += box(x, y, 380, 240, C.stone, 3, C.navy) + `<rect x="${x + 28}" y="${y + 34}" width="170" height="16" fill="${C.gold}"/>`;
      for (let k = 0; i === 0 && k < 4; k++) s += `<rect x="${x + 28}" y="${y + 84 + k * 32}" width="${310 - (k % 2) * 70}" height="8" fill="${C.sky}"/>`;
    }
    s += text(1295, 710, "one deck per student", { size: 26, fill: C.muted });
    return s;
  },
  "autonomous-obstacle-course": () => {
    let s = `<path d="M70 620 H1400" stroke="${C.stone}" stroke-width="16"/><path d="M1400 520 V720" stroke="${C.stone}" stroke-width="22"/>`;
    s += box(660, 500, 260, 240, C.sky, 4) + text(790, 632, "Obstacle", { size: 34 });
    s += `<path d="M540 620 V400 H1040 V606" fill="none" stroke="${C.gold}" stroke-width="7" stroke-dasharray="20 13"/>` + arrow(1040, 560, 1040, 610, C.gold);
    s += `<path d="M325 620 L520 545 V695 Z" fill="${C.sky}" opacity="0.28"/>`;
    for (const [x, y] of [[235, 545], [235, 677]]) s += `<rect x="${x}" y="${y}" width="66" height="20" fill="${C.sky}"/>`;
    s += box(200, 565, 130, 110, C.gold, 5) + `<circle cx="330" cy="620" r="13" fill="${C.sky}"/>`;
    for (let i = 0; i < 5; i++) s += `<circle cx="300" cy="${582 + i * 19}" r="5" fill="${i === 2 ? C.gold : C.muted}"/>`;
    const step = (x, y, n, a, b) => `<circle cx="${x}" cy="${y - 11}" r="26" fill="none" stroke="${C.gold}" stroke-width="3"/>` + text(x, y, n, { size: 28, fill: C.gold }) + text(x + 44, y - 6, a, { size: 31, anchor: "start" }) + text(x + 44, y + 32, b, { size: 25, anchor: "start", fill: C.muted });
    s += step(100, 810, "1", "Follow the line", "five infrared sensors") + step(480, 810, "2", "Blocked", "closer than 12 cm");
    s += step(600, 320, "3", "Follow the edge", "hold about 12 cm") + step(1085, 460, "4", "Rejoin the line", "back to step 1") + step(1240, 810, "5", "Goal", "all five see black");
    return `<g transform="translate(0 -80)">${s}</g>`;
  },
};

for (const [slug, draw] of Object.entries(diagrams)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.navy}"/>${draw()}</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 86, effort: 6 }).toFile(`public/images/projects/${slug}.webp`);
}
