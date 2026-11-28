#!/usr/bin/env node
/**
 * One-off generator for public/og.png (1200×630) and a placeholder
 * public/George_Sorial_CV.pdf. Needs Playwright + Chromium installed locally
 * (it is NOT a project dependency). The outputs are committed, so you only
 * re-run this if you want to change the OG design:
 *   npx -y playwright@latest install chromium && node scripts/generate-og.cjs
 */
const { chromium } = require("playwright");
const path = require("node:path");

const FONTS =
  "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,400;1,400&family=Inter+Tight:wght@500&family=IBM+Plex+Mono&display=block";

const og = `<!doctype html><html><head><link rel="stylesheet" href="${FONTS}"><style>
  html,body{margin:0;width:1200px;height:630px;background:#0B1F3A;color:#fff}
  .wrap{position:absolute;inset:0;padding:84px 96px;display:flex;flex-direction:column;justify-content:space-between}
  .eyebrow{display:flex;align-items:center;gap:18px;font:500 20px/1 'Inter Tight';letter-spacing:.16em;color:#C9A96E;text-transform:uppercase}
  .eyebrow i{display:block;width:56px;height:2px;background:#C9A96E}
  h1{margin:0;font:400 132px/0.96 'Source Serif 4';letter-spacing:-.025em}
  p{margin:28px 0 0;font:italic 400 32px/1.35 'Source Serif 4';color:#B8C7DA;max-width:1010px}
  .foot{display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid #22385A;padding-top:24px;font:400 18px/1 'IBM Plex Mono';color:#A9B6C8}
</style></head><body><div class="wrap">
  <div class="eyebrow"><i></i>Robotics &amp; AI · London</div>
  <div><h1>George Sorial</h1><p>Robot learning, 3D perception and the systems underneath them.</p></div>
  <div class="foot"><span>Portfolio</span><span>MEng Robotics Engineering · QMUL</span></div>
</div></body></html>`;

const cv = `<!doctype html><html><head><link rel="stylesheet" href="${FONTS}"><style>
  @page{size:A4;margin:0} body{margin:0;font-family:'Inter Tight';color:#1A1A1A}
  .band{background:#0B1F3A;color:#fff;padding:72px 64px}
  .band small{display:block;color:#C9A96E;font:500 12px 'Inter Tight';letter-spacing:.16em;text-transform:uppercase}
  .band h1{font:400 56px/1 'Source Serif 4';margin:20px 0 0;letter-spacing:-.02em}
  .body{padding:56px 64px;font-size:15px;line-height:1.6}
  .todo{display:inline-block;border:1px dashed #8A6A2F;background:#FFF8E6;color:#8A6A2F;font:400 14px 'IBM Plex Mono';padding:8px 12px}
</style></head><body>
  <div class="band"><small>Curriculum vitae</small><h1>George Sorial</h1></div>
  <div class="body"><p class="todo">[TODO] Placeholder file. Replace public/George_Sorial_CV.pdf with your real CV, keeping the same file name.</p></div>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(og, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join("public", "og.png") });

  const pdfPage = await browser.newPage();
  await pdfPage.setContent(cv, { waitUntil: "networkidle" });
  await pdfPage.evaluate(() => document.fonts.ready);
  await pdfPage.pdf({ path: path.join("public", "George_Sorial_CV.pdf"), format: "A4", printBackground: true });
  await browser.close();
  console.log("Wrote public/og.png and public/George_Sorial_CV.pdf");
})();
