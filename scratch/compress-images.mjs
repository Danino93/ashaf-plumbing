// One-off image compression for public/images.
// - Walks public/images recursively
// - For each .jpg/.jpeg/.png larger than MIN_SIZE: backs up the original, then
//   resizes to max 1920px width and re-encodes (JPG q82 / PNG palette).
// - Skips .webp, .svg, .heic, and small files.
// - Backups go OUTSIDE the repo to keep git history clean.

import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(process.cwd(), "public/images");
const BACKUP_ROOT = "C:/Users/danin/ashaf-images-backup-2026-04-26";
const MAX_WIDTH = 1920;
const JPG_QUALITY = 82;
const MIN_SIZE = 300 * 1024; // skip files smaller than 300KB
const PROCESS_EXT = new Set([".jpg", ".jpeg", ".png"]);
const SKIP_EXT = new Set([".webp", ".svg", ".heic", ".gif"]);

let totalBefore = 0;
let totalAfter = 0;
let processed = 0;
let skipped = 0;
let errors = 0;

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full);
    } else if (entry.isFile()) {
      await processFile(full);
    }
  }
}

async function processFile(file) {
  const ext = path.extname(file).toLowerCase();
  if (SKIP_EXT.has(ext)) return;
  if (!PROCESS_EXT.has(ext)) return;

  const stat = await fs.stat(file);
  if (stat.size < MIN_SIZE) {
    skipped++;
    return;
  }

  const rel = path.relative(ROOT, file);
  const backupPath = path.join(BACKUP_ROOT, rel);

  try {
    await fs.mkdir(path.dirname(backupPath), { recursive: true });
    // backup once — don't overwrite an existing backup (re-runs are safe)
    try {
      await fs.access(backupPath);
    } catch {
      await fs.copyFile(file, backupPath);
    }

    const input = await fs.readFile(file);
    let pipeline = sharp(input, { failOn: "none" }).rotate();

    const meta = await sharp(input).metadata();
    if (meta.width && meta.width > MAX_WIDTH) {
      pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
    }

    let output;
    if (ext === ".png") {
      output = await pipeline
        .png({ compressionLevel: 9, palette: true, quality: 90 })
        .toBuffer();
    } else {
      output = await pipeline
        .jpeg({ quality: JPG_QUALITY, mozjpeg: true, progressive: true })
        .toBuffer();
    }

    if (output.length >= stat.size) {
      // compression made it bigger (already well-optimized) — keep original
      skipped++;
      return;
    }

    await fs.writeFile(file, output);

    totalBefore += stat.size;
    totalAfter += output.length;
    processed++;

    if (processed % 25 === 0) {
      console.log(
        `[${processed}] ${rel}  ${(stat.size / 1024).toFixed(0)}KB -> ${(output.length / 1024).toFixed(0)}KB`,
      );
    }
  } catch (err) {
    errors++;
    console.error(`ERR ${rel}: ${err.message}`);
  }
}

const start = Date.now();
console.log(`Walking ${ROOT}`);
console.log(`Backup -> ${BACKUP_ROOT}`);
await walk(ROOT);
const seconds = ((Date.now() - start) / 1000).toFixed(1);

console.log("\n=== DONE ===");
console.log(`Processed:  ${processed} files`);
console.log(`Skipped:    ${skipped} files`);
console.log(`Errors:     ${errors}`);
console.log(`Before:     ${(totalBefore / 1024 / 1024).toFixed(1)} MB`);
console.log(`After:      ${(totalAfter / 1024 / 1024).toFixed(1)} MB`);
console.log(`Saved:      ${((totalBefore - totalAfter) / 1024 / 1024).toFixed(1)} MB`);
console.log(`Time:       ${seconds}s`);
