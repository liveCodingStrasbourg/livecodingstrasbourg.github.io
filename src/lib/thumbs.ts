// Light versions of heavy media for places where they show small (made by scripts/thumbs.mjs before each build).
// Each falls back to the original when no light version exists.
import { existsSync } from 'node:fs';

// "/images/artists/x.webp" → "/thumbs/artists/x.webp" (max 640 px wide)
export const thumb = (src?: string) => {
  if (!src?.startsWith('/images/')) return src;
  const out = src.replace(/^\/images\//, '/thumbs/').replace(/\.[^.\/]+$/, '.webp');
  return existsSync(`public${out}`) ? out : src;
};

// "/videos/teaser.mp4" → "/videos/thumbs/teaser.mp4" (8 s silent loop), or undefined when there is none
export const teaserThumb = (src?: string) => {
  if (!src?.startsWith('/videos/')) return undefined;
  const out = src.replace(/^\/videos\//, '/videos/thumbs/');
  return existsSync(`public${out}`) ? out : undefined;
};
