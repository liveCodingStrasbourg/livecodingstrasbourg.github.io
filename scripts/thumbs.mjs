// Runs before every build (npm "prebuild"). Makes light copies of heavy media for the places where they
// are shown small; the full files stay for the photo viewer, downloads and the event pages.
//   public/images/**      → public/thumbs/**.webp        (max 640 px wide; not committed, remade when missing)
//                         → public/thumbs/400/**.webp    (max 400 px wide, for phones and small tiles)
//   public/videos/*.mp4   → public/videos/thumbs/*.mp4   (event teasers as 8 s silent 480 px loops, used as
//                                                        moving thumbnails; committed, needs ffmpeg to remake)
// A file is only (re)made when it is missing or older than its source, so builds stay fast.
import { readdirSync, statSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const walk = dir => readdirSync(dir, { withFileTypes: true })
  .flatMap(e => e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
const stale = (src, out) => !existsSync(out) || statSync(out).mtimeMs < statSync(src).mtimeMs;

let made = 0;
for (const src of walk('public/images').filter(f => /\.(webp|png|jpe?g)$/i.test(f))) {
  for (const [dir, width] of [['public/thumbs', 640], ['public/thumbs/400', 400]]) {
    const out = join(dir, relative('public/images', src)).replace(/\.[^.]+$/, '.webp');
    if (!stale(src, out)) continue;
    mkdirSync(dirname(out), { recursive: true });
    await sharp(src).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 72 }).toFile(out);
    made++;
  }
}

let ffmpeg = true;
try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); } catch { ffmpeg = false; }
for (const src of readdirSync('public/videos').filter(f => extname(f) === '.mp4').map(f => join('public/videos', f))) {
  const out = join('public/videos/thumbs', relative('public/videos', src));
  if (!stale(src, out)) continue;
  if (!ffmpeg) { console.warn(`thumbs: no ffmpeg, ${out} not made (the full teaser is not used as a thumbnail)`); continue; }
  mkdirSync(dirname(out), { recursive: true });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-t', '8', '-an',
    '-vf', 'scale=480:-2,fps=24', '-c:v', 'libx264', '-crf', '30', '-preset', 'slow', '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart', out]);
  made++;
}
if (made) console.log(`thumbs: ${made} made`);
