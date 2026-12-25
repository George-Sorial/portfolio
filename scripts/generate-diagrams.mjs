#!/usr/bin/env node
/**
 * Draws the explanatory diagrams for projects that have no photo or render.
 * Unlike generate-placeholders.mjs these are finished images, and running this
 * overwrites them. Run: node scripts/generate-diagrams.mjs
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
};

for (const [slug, draw] of Object.entries(diagrams)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.navy}"/>${draw()}</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 86, effort: 6 }).toFile(`public/images/projects/${slug}.webp`);
}
