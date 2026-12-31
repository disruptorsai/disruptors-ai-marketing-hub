/**
 * Re-encode oversized local hero MP4s with H.264 CRF 28, no audio, faststart.
 * Keeps the original when the new file is not smaller. Renaissance-art heroes
 * stay visually close because CRF 28 is a light recompress of already-small loops.
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, statSync, renameSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';

const ROOTS = [
  'public/site-assets/videos/dmsite/services/heroes-2026-12-28',
  'public/site-videos/dmsite/home',
  'public/site-videos/blog',
];

function walk(dir, out = []) {
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, name.name);
    if (name.isDirectory()) walk(full, out);
    else if (name.name.endsWith('.mp4')) out.push(full);
  }
  return out;
}

for (const file of ROOTS.flatMap((root) => walk(root))) {
  const before = statSync(file).size;
  if (before < 700_000) {
    console.log('skip small', file, before);
    continue;
  }
  const tmp = `${file}.tmp.mp4`;
  execFileSync('ffmpeg', [
    '-y', '-i', file,
    '-an',
    '-c:v', 'libx264',
    '-preset', 'slow',
    '-crf', '28',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    tmp,
  ], { stdio: 'ignore' });
  const after = statSync(tmp).size;
  if (after < before * 0.95) {
    renameSync(tmp, file);
    console.log('compressed', file, before, '->', after);
  } else {
    unlinkSync(tmp);
    console.log('kept', file, before, 'new', after);
  }
}
