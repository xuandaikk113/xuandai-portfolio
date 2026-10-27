// Resize + recompress large raster assets in place (same path/format).
// Run: npm run optimize:img
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "assets");

// folder (relative to src/assets) -> max width in px
const targets = [
  { dir: "projects", maxW: 900 },
  { dir: "certificates", maxW: 800 },
];
const singles = [{ file: "herobg.png", maxW: 1920 }];

const kb = (n) => (n / 1024).toFixed(0) + "KB";

async function optimize(path, maxW) {
  const ext = extname(path).toLowerCase();
  if (![".png", ".jpg", ".jpeg"].includes(ext)) return;
  const before = (await stat(path)).size;
  const input = await readFile(path);
  let pipe = sharp(input).resize({ width: maxW, withoutEnlargement: true });
  pipe =
    ext === ".png"
      ? pipe.png({ compressionLevel: 9, quality: 80, effort: 10, palette: true })
      : pipe.jpeg({ quality: 80, mozjpeg: true });
  const out = await pipe.toBuffer();
  if (out.length < before) {
    await writeFile(path, out);
    console.log(`  ${path.replace(root, "assets")}  ${kb(before)} -> ${kb(out.length)}`);
    return before - out.length;
  }
  return 0;
}

let saved = 0;
for (const { dir, maxW } of targets) {
  const d = join(root, dir);
  for (const f of await readdir(d)) saved += (await optimize(join(d, f), maxW)) || 0;
}
for (const { file, maxW } of singles) saved += (await optimize(join(root, file), maxW)) || 0;
console.log(`\nTotal saved: ${kb(saved)}`);
