#!/usr/bin/env node
/**
 * Generates the abstract placeholder diagrams in public/images/projects/.
 * They are stand-ins only: replace each with a real photo or render
 * (see README → Adding images). Run: node scripts/generate-placeholders.mjs
 * Existing files are never overwritten, so real images are safe.
 */
import { mkdir, access } from "node:fs/promises";
import sharp from "sharp";

const W = 1600;
const H = 1000;
const C = { navy: "#0B1F3A", panel: "#12294A", line: "#22385A", sky: "#7399C6", gold: "#C9A96E", stone: "#F7F4EE" };

let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const grid = () => {
  let s = "";
  for (let x = 0; x <= W; x += 80) s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${C.line}" stroke-width="1"/>`;
  for (let y = 0; y <= H; y += 80) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${C.line}" stroke-width="1"/>`;
  return s;
};

const label = (slug) =>
  `<g font-family="DejaVu Sans Mono, monospace" font-size="22" fill="${C.sky}" letter-spacing="2">
     <rect x="48" y="${H - 96}" width="${slug.length * 13.4 + 420}" height="48" fill="${C.navy}" stroke="${C.line}"/>
     <text x="68" y="${H - 64}">PLACEHOLDER · replace ${slug}.webp</text>
   </g>`;

const motifs = {
  "adaptive-quadruped-foot": () => {
    const cx = 800, cy = 470;
    let s = "";
    for (const r of [330, 250, 170]) s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.line}" stroke-width="2"/>`;
    for (let i = 0; i < 8; i++) {
      const a = (i * 45 * Math.PI) / 180;
      const x = cx + Math.cos(a) * 190, y = cy + Math.sin(a) * 190;
      s += `<ellipse cx="${x}" cy="${y}" rx="120" ry="52" transform="rotate(${i * 45} ${x} ${y})" fill="${C.panel}" stroke="${C.sky}" stroke-width="3"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="96" fill="${C.navy}" stroke="${C.gold}" stroke-width="4"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="58" fill="none" stroke="${C.sky}" stroke-width="2" stroke-dasharray="6 8"/>`;
    s += `<line x1="${cx - 360}" y1="${cy}" x2="${cx + 360}" y2="${cy}" stroke="${C.gold}" stroke-width="1.5" stroke-dasharray="4 10"/>`;
    return s;
  },
  "video-to-3d-reconstruction": () => {
    let s = "";
    for (let i = 0; i < 900; i++) {
      const t = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 260;
      const x = 800 + Math.cos(t) * r * 1.35, y = 470 + Math.sin(t) * r * 0.75 - Math.max(0, 120 - r) * 0.6;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(rand() * 2.4 + 1).toFixed(1)}" fill="${rand() > 0.85 ? C.gold : C.sky}" opacity="${(0.5 + rand() * 0.5).toFixed(2)}"/>`;
    }
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.15 + i * 0.117);
      const x = 800 - Math.cos(a) * 640, y = 470 - Math.sin(a) * 380 + 260;
      s += `<g transform="translate(${x} ${y}) rotate(${(a * 180) / Math.PI - 90})"><polygon points="0,0 -34,-56 34,-56" fill="none" stroke="${C.stone}" stroke-width="2"/><rect x="-34" y="-62" width="68" height="6" fill="${C.gold}"/></g>`;
    }
    return s;
  },
  "vla-manipulation-from-demonstrations": () => {
    let s = `<rect x="300" y="760" width="1000" height="6" fill="${C.sky}"/>`;
    s += `<rect x="440" y="700" width="140" height="60" fill="${C.panel}" stroke="${C.sky}" stroke-width="3"/>`;
    const pts = [[440, 700], [520, 470], [820, 360], [1010, 560]];
    for (let i = 0; i < pts.length - 1; i++) s += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i + 1][0]}" y2="${pts[i + 1][1]}" stroke="${C.stone}" stroke-width="22" stroke-linecap="square"/>`;
    for (const [x, y] of pts.slice(1)) s += `<circle cx="${x}" cy="${y}" r="26" fill="${C.navy}" stroke="${C.gold}" stroke-width="5"/>`;
    s += `<rect x="1060" y="680" width="90" height="80" fill="${C.gold}"/>`;
    s += `<path d="M1010 560 C 1060 600, 1100 640, 1105 680" fill="none" stroke="${C.sky}" stroke-width="3" stroke-dasharray="10 10"/>`;
    s += `<rect x="1180" y="160" width="300" height="190" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>`;
    s += `<polygon points="1300,215 1300,295 1370,255" fill="${C.sky}"/>`;
    return s;
  },
  "rl-on-real-hardware": () => {
    let s = "";
    s += `<rect x="220" y="300" width="360" height="200" fill="${C.panel}" stroke="${C.sky}" stroke-width="3"/>`;
    s += `<rect x="1020" y="300" width="360" height="200" fill="${C.panel}" stroke="${C.sky}" stroke-width="3"/>`;
    s += `<path d="M580 360 H1020" stroke="${C.gold}" stroke-width="4"/><polygon points="1020,360 1000,348 1000,372" fill="${C.gold}"/>`;
    s += `<path d="M1020 440 H580" stroke="${C.stone}" stroke-width="4"/><polygon points="580,440 600,428 600,452" fill="${C.stone}"/>`;
    let d = "M220 820";
    for (let x = 0; x <= 1160; x += 20) d += ` L${220 + x} ${(820 - 220 * (1 - Math.exp(-x / 320)) + Math.sin(x / 17) * 12 * Math.exp(-x / 500)).toFixed(1)}`;
    s += `<path d="${d}" fill="none" stroke="${C.sky}" stroke-width="3"/>`;
    s += `<line x1="220" y1="840" x2="1380" y2="840" stroke="${C.line}" stroke-width="2"/>`;
    return s;
  },
  "raft-key-value-store": () => {
    let s = "";
    const nodes = Array.from({ length: 5 }, (_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      return [800 + Math.cos(a) * 300, 470 + Math.sin(a) * 300];
    });
    for (const [x, y] of nodes.slice(1)) s += `<line x1="${nodes[0][0]}" y1="${nodes[0][1]}" x2="${x}" y2="${y}" stroke="${C.sky}" stroke-width="2" stroke-dasharray="8 8"/>`;
    nodes.forEach(([x, y], i) => {
      s += `<circle cx="${x}" cy="${y}" r="64" fill="${C.panel}" stroke="${i === 0 ? C.gold : C.sky}" stroke-width="${i === 0 ? 6 : 3}"/>`;
      for (let k = 0; k < (i === 0 ? 5 : 3 + (i % 2)); k++) s += `<rect x="${x - 40 + k * 17}" y="${y - 8}" width="13" height="16" fill="${k < 3 ? C.stone : C.sky}"/>`;
    });
    return s;
  },
  "low-latency-benchmark-suite": () => {
    let s = "";
    const cx = 800, cy = 470, r1 = 210, r2 = 320, n = 16;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 0.9) / n) * 2 * Math.PI;
      const p = (r, a) => `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
      const filled = i >= 3 && i < 10;
      s += `<path d="M${p(r1, a0)} L${p(r2, a0)} A${r2} ${r2} 0 0 1 ${p(r2, a1)} L${p(r1, a1)} A${r1} ${r1} 0 0 0 ${p(r1, a0)} Z" fill="${filled ? C.sky : C.panel}" stroke="${C.line}" stroke-width="2"/>`;
    }
    const tip = (i, col) => {
      const a = (i / n) * 2 * Math.PI;
      return `<line x1="${cx + Math.cos(a) * 80}" y1="${cy + Math.sin(a) * 80}" x2="${cx + Math.cos(a) * 200}" y2="${cy + Math.sin(a) * 200}" stroke="${col}" stroke-width="6"/>`;
    };
    s += tip(3, C.gold) + tip(10, C.stone);
    s += `<circle cx="${cx}" cy="${cy}" r="18" fill="${C.gold}"/>`;
    return s;
  },
  "openmanipulator-x-kinematics": () => {
    let s = `<rect x="560" y="800" width="240" height="30" fill="${C.panel}" stroke="${C.sky}" stroke-width="2"/>`;
    const pts = [[680, 800], [680, 560], [900, 380], [1120, 470], [1200, 560]];
    for (let i = 0; i < pts.length - 1; i++) s += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i + 1][0]}" y2="${pts[i + 1][1]}" stroke="${C.stone}" stroke-width="18"/>`;
    for (const [x, y] of pts.slice(0, 4)) {
      s += `<circle cx="${x}" cy="${y}" r="24" fill="${C.navy}" stroke="${C.gold}" stroke-width="4"/>`;
      s += `<line x1="${x}" y1="${y}" x2="${x + 90}" y2="${y}" stroke="${C.sky}" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y - 90}" stroke="${C.sky}" stroke-width="2"/>`;
    }
    s += `<path d="M1180 600 l40 40 M1220 560 l40 40" stroke="${C.gold}" stroke-width="6"/>`;
    return s;
  },
  "ros2-gazebo-simulation": () => {
    let s = "";
    for (let i = -10; i <= 10; i++) s += `<line x1="${800 + i * 40}" y1="380" x2="${800 + i * 140}" y2="${H}" stroke="${C.sky}" stroke-width="1.5" opacity="0.6"/>`;
    for (let k = 0; k < 8; k++) {
      const y = 380 + Math.pow(k / 8, 1.6) * 620;
      s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${C.sky}" stroke-width="1.5" opacity="0.6"/>`;
    }
    const rx = 800, ry = 640;
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * 2 * Math.PI;
      s += `<line x1="${rx}" y1="${ry}" x2="${rx + Math.cos(a) * 260}" y2="${ry + Math.sin(a) * 120}" stroke="${C.gold}" stroke-width="1.5" opacity="0.7"/>`;
    }
    s += `<ellipse cx="${rx}" cy="${ry}" rx="70" ry="34" fill="${C.panel}" stroke="${C.stone}" stroke-width="4"/>`;
    s += `<rect x="300" y="440" width="140" height="160" fill="${C.panel}" stroke="${C.sky}" stroke-width="2"/>`;
    s += `<rect x="1150" y="470" width="200" height="110" fill="${C.panel}" stroke="${C.sky}" stroke-width="2"/>`;
    return s;
  },
  "research-lab-copilot": () => {
    let s = "";
    const bubble = (x, y, w, h, col, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${col}" stroke-width="3"/>`;
    s += bubble(240, 200, 520, 90, C.sky, C.panel) + bubble(840, 330, 520, 130, C.gold, C.panel);
    for (let i = 0; i < 3; i++) s += `<line x1="270" y1="${232 + i * 22}" x2="${700 - i * 90}" y2="${232 + i * 22}" stroke="${C.stone}" stroke-width="4" opacity="0.7"/>`;
    for (let i = 0; i < 4; i++) s += `<line x1="870" y1="${362 + i * 22}" x2="${1300 - i * 70}" y2="${362 + i * 22}" stroke="${C.stone}" stroke-width="4" opacity="0.7"/>`;
    for (let i = 0; i < 5; i++) {
      const x = 300 + i * 200;
      s += `<rect x="${x}" y="620" width="150" height="190" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/><rect x="${x + 18}" y="640" width="114" height="8" fill="${i === 1 || i === 3 ? C.gold : C.sky}"/>`;
      for (let k = 0; k < 5; k++) s += `<line x1="${x + 18}" y1="${672 + k * 22}" x2="${x + 132 - (k % 2) * 30}" y2="${672 + k * 22}" stroke="${C.line}" stroke-width="3"/>`;
      if (i === 1 || i === 3) s += `<path d="M${x + 75} 620 C ${x + 75} 520, ${i === 1 ? 700 : 1000} 480, ${i === 1 ? 700 : 1000} 462" fill="none" stroke="${C.gold}" stroke-width="2.5" stroke-dasharray="8 8"/>`;
    }
    return s;
  },
  "humanoid-effector-tracking": () => "",
  "lesson-slide-generator": () => {
    let s = `<rect x="200" y="220" width="560" height="400" fill="${C.panel}" stroke="${C.sky}" stroke-width="3"/>`;
    for (let r = 0; r < 6; r++) s += `<line x1="200" y1="${280 + r * 56}" x2="760" y2="${280 + r * 56}" stroke="${C.line}" stroke-width="2"/>`;
    for (let c = 1; c < 4; c++) s += `<line x1="${200 + c * 140}" y1="220" x2="${200 + c * 140}" y2="620" stroke="${C.line}" stroke-width="2"/>`;
    s += `<rect x="200" y="220" width="560" height="60" fill="${C.line}"/>`;
    s += `<path d="M780 420 H 880" stroke="${C.gold}" stroke-width="5"/><polygon points="880,420 856,406 856,434" fill="${C.gold}"/>`;
    for (let i = 0; i < 3; i++) {
      const x = 900 + i * 60, y = 300 + i * 50;
      s += `<rect x="${x}" y="${y}" width="360" height="230" fill="${C.navy}" stroke="${C.stone}" stroke-width="3"/><rect x="${x + 30}" y="${y + 36}" width="160" height="14" fill="${C.gold}"/>`;
      for (let k = 0; k < 4; k++) s += `<line x1="${x + 30}" y1="${y + 84 + k * 28}" x2="${x + 320 - (k % 2) * 60}" y2="${y + 84 + k * 28}" stroke="${C.sky}" stroke-width="4"/>`;
    }
    return s;
  },
  "autonomous-obstacle-course": () => {
    let d = "M120 780 C 400 780, 500 560, 760 560 S 1100 320, 1480 320";
    let s = `<path d="${d}" fill="none" stroke="${C.stone}" stroke-width="16" opacity="0.9"/>`;
    s += `<path d="M700 600 C 760 440, 900 420, 980 500" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="12 10"/>`;
    s += `<rect x="760" y="500" width="120" height="120" fill="${C.panel}" stroke="${C.sky}" stroke-width="4"/>`;
    s += `<rect x="1180" y="380" width="100" height="100" fill="${C.panel}" stroke="${C.sky}" stroke-width="4"/>`;
    s += `<g transform="translate(440 700) rotate(-25)"><rect x="-60" y="-36" width="120" height="72" fill="${C.navy}" stroke="${C.gold}" stroke-width="5"/><circle cx="62" cy="0" r="12" fill="${C.sky}"/></g>`;
    s += `<g stroke="${C.sky}" stroke-width="2" opacity="0.6"><line x1="440" y1="700" x2="620" y2="560"/><line x1="440" y1="700" x2="660" y2="640"/><line x1="440" y1="700" x2="560" y2="500"/></g>`;
    s += `<rect x="1400" y="260" width="120" height="120" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="6 8"/>`;
    return s;
  },
};

await mkdir("public/images/projects", { recursive: true });
for (const [slug, draw] of Object.entries(motifs)) {
  const out = `public/images/projects/${slug}.webp`;
  if (await access(out).then(() => true, () => false)) continue;
  if (slug === "humanoid-effector-tracking") continue; // real frame, see README
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="${C.navy}"/>${grid()}${draw()}${label(slug)}</svg>`;
  const info = await sharp(Buffer.from(svg)).webp({ quality: 78, effort: 6 }).toFile(out);
  console.log(out, `${info.width}×${info.height}`, `${(info.size / 1024).toFixed(0)} KB`);
}
