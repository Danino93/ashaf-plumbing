// Fix the 7 .jpg files that are actually HEIC.
// All 7 are identical (md5 fb6c7f7ea122e25cc60bbd229135dee6) — convert once, copy to all.

import { promises as fs } from "node:fs";
import path from "node:path";
import heicConvert from "heic-convert";
import sharp from "sharp";

const FILES = [
  "public/images/bath-blockage-service.jpg",
  "public/images/blockages-hero.jpg",
  "public/images/services/drain-cleaning.jpg",
  "public/images/services/sewage-services.jpg",
  "public/images/sink-blockage-1.jpg",
  "public/images/sink-blockage.jpg",
  "public/images/toilet-blockage-hero.jpg",
];

const BACKUP_ROOT = "C:/Users/danin/ashaf-images-backup-2026-04-26";

const source = await fs.readFile(FILES[0]);
console.log(`Converting HEIC (${(source.length / 1024).toFixed(0)}KB)...`);

const jpgBuffer = await heicConvert({
  buffer: source,
  format: "JPEG",
  quality: 0.9,
});

// resize + recompress to web-friendly size
const final = await sharp(Buffer.from(jpgBuffer))
  .rotate()
  .resize({ width: 1920, withoutEnlargement: true })
  .jpeg({ quality: 82, mozjpeg: true, progressive: true })
  .toBuffer();

console.log(`Final JPG: ${(final.length / 1024).toFixed(0)}KB`);

for (const f of FILES) {
  // backup first
  const rel = f.replace(/^public\/images\//, "");
  const backupPath = path.join(BACKUP_ROOT, rel);
  await fs.mkdir(path.dirname(backupPath), { recursive: true });
  try {
    await fs.access(backupPath);
  } catch {
    await fs.copyFile(f, backupPath);
  }
  await fs.writeFile(f, final);
  console.log(`✓ ${f}`);
}

console.log("Done.");
