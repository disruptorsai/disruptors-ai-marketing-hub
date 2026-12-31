/**
 * Compress oversized rasters in public/images and write AVIF/WebP siblings
 * plus 480px-wide variants for responsive srcset. Original paths stay valid.
 */
import { readdirSync, statSync, existsSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import sharp from 'sharp';

const ROOTS = [
  join(process.cwd(), 'public', 'images'),
  join(process.cwd(), 'public', 'blog-images'),
  join(process.cwd(), 'public', 'site-assets', 'videos', 'dmsite', 'services', 'heroes-2026-12-28'),
];
const RASTER = new Set(['.png', '.jpg', '.jpeg', '.webp']);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function sibling(file, ext) {
  return file.replace(/\.(png|jpe?g|webp|avif)$/i, ext);
}

async function writeIfSmallerOrMissing(pipeline, dest, maxBytes) {
  const buf = await pipeline.toBuffer();
  if (existsSync(dest) && statSync(dest).size <= buf.length && (!maxBytes || statSync(dest).size <= maxBytes)) {
    return false;
  }
  await sharp(buf).toFile(dest);
  return true;
}

const files = ROOTS.flatMap((root) => {
  try {
    return walk(root);
  } catch {
    return [];
  }
}).filter((file) => RASTER.has(extname(file).toLowerCase()));
let wrote = 0;

for (const file of files) {
  if (/-480\.(png|jpe?g|webp|avif)$/i.test(file)) continue;
  const image = sharp(file, { failOn: 'none' });
  const meta = await image.metadata();
  const width = meta.width || 0;
  const ext = extname(file).toLowerCase();

  if (ext === '.png' && statSync(file).size > 80_000) {
    const compressed = await sharp(file).png({ compressionLevel: 9, palette: true, quality: 80, effort: 10 }).toBuffer();
    if (compressed.length < statSync(file).size) {
      await sharp(compressed).toFile(file);
      wrote += 1;
    }
  } else if ((ext === '.jpg' || ext === '.jpeg') && statSync(file).size > 40_000) {
    const compressed = await sharp(file).jpeg({ quality: 78, mozjpeg: true }).toBuffer();
    if (compressed.length < statSync(file).size) {
      await sharp(compressed).toFile(file);
      wrote += 1;
    }
  }

  const avifPath = sibling(file, '.avif');
  const webpPath = sibling(file, '.webp');
  if (await writeIfSmallerOrMissing(sharp(file).avif({ quality: 48, effort: 4 }), avifPath)) wrote += 1;
  if (webpPath !== file) {
    if (await writeIfSmallerOrMissing(sharp(file).webp({ quality: 74 }), webpPath)) wrote += 1;
  } else if (statSync(file).size > 80_000) {
    const compressed = await sharp(file).webp({ quality: 74 }).toBuffer();
    if (compressed.length < statSync(file).size) {
      await sharp(compressed).toFile(file);
      wrote += 1;
    }
  }

  if (width > 480) {
    const avif480 = sibling(file, '-480.avif');
    const webp480 = sibling(file, '-480.webp');
    if (await writeIfSmallerOrMissing(sharp(file).resize({ width: 480, withoutEnlargement: true }).avif({ quality: 48, effort: 4 }), avif480)) wrote += 1;
    if (await writeIfSmallerOrMissing(sharp(file).resize({ width: 480, withoutEnlargement: true }).webp({ quality: 74 }), webp480)) wrote += 1;
  }

  console.log('optimized', relative(process.cwd(), file));
}

console.log(`wrote or updated ${wrote} image file(s)`);
