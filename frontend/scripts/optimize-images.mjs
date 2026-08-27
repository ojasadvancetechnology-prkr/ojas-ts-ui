/**
 * One-shot image optimizer for src/assets.
 *
 * Converts every .jpg/.jpeg/.png under src/assets to a resized .webp sitting
 * next to the original. Sizing is picked from the filename:
 *   *hero* / *-sub*  -> full-bleed background art     -> max 1920px wide
 *   *logo*           -> UI logo (keeps transparency)  -> max 512px wide
 *   everything else  -> card / thumbnail art          -> max 1000px wide
 *
 * After running this, update the imports (.jpg -> .webp) and delete the
 * originals. Re-runnable: it always rewrites the .webp from the source.
 *
 *   npm run optimize:images
 */
import { glob } from "glob";
import sharp from "sharp";
import { statSync } from "node:fs";
import path from "node:path";

const ROOT = "src/assets";
const SKIP_UNDER_BYTES = 3 * 1024; // only skip truly trivial files

function plan(file) {
  const name = path.basename(file).toLowerCase();
  if (name.includes("logo")) return { width: 512, quality: 82 };
  if (name.includes("hero")) return { width: 1920, quality: 70 }; // full-viewport bg
  if (name.includes("-sub")) return { width: 1280, quality: 68 }; // constrained bg art
  return { width: 1000, quality: 72 }; // cards / thumbnails
}

const files = await glob(`${ROOT}/**/*.{jpg,jpeg,JPG,JPEG,png,PNG}`);
let inTotal = 0;
let outTotal = 0;
let converted = 0;

for (const file of files.sort()) {
  const inBytes = statSync(file).size;
  if (inBytes < SKIP_UNDER_BYTES) continue;

  const out = file.replace(/\.(jpe?g|png)$/i, ".webp");
  const { width, quality } = plan(file);

  try {
    await sharp(file, { failOn: "none" })
      .rotate() // respect EXIF orientation before we drop the metadata
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(out);
  } catch (err) {
    console.error(`  !! ${file}: ${err.message}`);
    continue;
  }

  const outBytes = statSync(out).size;
  inTotal += inBytes;
  outTotal += outBytes;
  converted++;

  const pct = ((1 - outBytes / inBytes) * 100).toFixed(0);
  console.log(
    `${(inBytes / 1024).toFixed(0).padStart(6)} KB -> ${(outBytes / 1024)
      .toFixed(0)
      .padStart(5)} KB  (-${pct}%)  ${path.relative(ROOT, out)}`
  );
}

const mb = (b) => (b / 1024 / 1024).toFixed(1);
console.log(
  `\n${converted} images  ${mb(inTotal)} MB -> ${mb(outTotal)} MB  ` +
    `(-${((1 - outTotal / inTotal) * 100).toFixed(0)}%)`
);
console.log(
  "\nNext: swap imports .jpg/.jpeg/.png -> .webp, then delete the originals."
);
