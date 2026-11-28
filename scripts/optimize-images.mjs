#!/usr/bin/env node
/**
 * Pre-size and compress images before committing them.
 *
 *   npm run images                       # assets-src/ → public/images/
 *   npm run images -- path/in path/out   # custom folders
 *
 * Every .jpg/.jpeg/.png/.webp/.tif/.avif in the input folder (recursively) is
 * resized to at most 1600px on its long edge, converted to WebP (quality 80)
 * and written to the same relative path in the output folder. The script
 * prints width/height for each file so you can paste them into /content.
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [inDir = "assets-src", outDir = "public/images"] = process.argv.slice(2);
const MAX = 1600;
const EXT = /\.(jpe?g|png|webp|tiff?|avif)$/i;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (EXT.test(entry.name)) yield p;
  }
}

try {
  await stat(inDir);
} catch {
  console.error(`Input folder "${inDir}" not found. Put source images there first.`);
  process.exit(1);
}

for await (const file of walk(inDir)) {
  const rel = path.relative(inDir, file).replace(EXT, ".webp");
  const out = path.join(outDir, rel);
  await mkdir(path.dirname(out), { recursive: true });
  const info = await sharp(file)
    .rotate()
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80, effort: 6 })
    .toFile(out);
  const kb = (info.size / 1024).toFixed(0);
  console.log(`${out}  ${info.width}×${info.height}  ${kb} KB   → width: ${info.width}, height: ${info.height}`);
}
