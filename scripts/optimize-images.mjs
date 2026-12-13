/**
 * Converts photos into responsive WebP files (+ a 1200×630 JPEG for social sharing).
 *
 *   1. Put original JPG/PNG photos in  photos/<folder>/<name>.jpg
 *      (folder = solar | water | projects | branding), or pass another folder:
 *      node scripts/optimize-images.mjs /path/to/photos
 *   2. Run  npm run images
 *   3. Output: public/images/<folder>/<name>-640.webp, -960.webp, -1280.webp, <name>-og.jpg
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.resolve(process.argv[2] ?? path.join(root, 'photos'));
const widths = [640, 960, 1280];

const exists = await fs.stat(src).then(() => true, () => false);
if (!exists) {
  console.log(`No ${src} folder found. Create photos/<solar|water|projects>/ and add images.`);
  process.exit(0);
}

for (const folder of await fs.readdir(src)) {
  const dir = path.join(src, folder);
  if (!(await fs.stat(dir)).isDirectory()) continue;
  for (const file of await fs.readdir(dir)) {
    if (!/\.(jpe?g|png|webp|tiff?)$/i.test(file)) continue;
    const name = path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const outDir = path.join(root, 'public', 'images', folder);
    await fs.mkdir(outDir, { recursive: true });
    const input = sharp(path.join(dir, file)).rotate();
    const set = [];
    for (const w of widths) {
      const out = `${name}-${w}.webp`;
      await input
        .clone()
        .resize({ width: w, height: Math.round((w * 3) / 4), fit: 'cover', position: 'attention' })
        .webp({ quality: 74 })
        .toFile(path.join(outDir, out));
      set.push(`/images/${folder}/${out} ${w}w`);
    }
    await input.clone().resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' }).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(outDir, `${name}-og.jpg`));
    console.log(`${folder}/${name}: ${set.join(', ')}`);
  }
}
