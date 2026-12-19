// Light versions of heavy media for places where they show small (made by scripts/thumbs.mjs before each build).
// Each falls back to the original when no light version exists.
import { existsSync } from 'node:fs';

// "/images/artists/x.webp" → "/thumbs/artists/x.webp" (max 640 px wide)
export const thumb = (src?: string) => {
  if (!src?.startsWith('/images/')) return src;
  const out = src.replace(/^\/images\//, '/thumbs/').replace(/\.[^.\/]+$/, '.webp');
  return existsSync(`public${out}`) ? out : src;
};

// <img> attributes for a picture shown small: the browser picks the 400 px or the 640 px copy from the width it is
// shown at (`sizes`, as in HTML). Use as <img {...thumbImg(src, '180px')} alt="…" loading="lazy" />.
export const thumbImg = (src: string, sizes: string) => {
  const large = thumb(src)!;
  const small = large.replace(/^\/thumbs\//, '/thumbs/400/');
  return small !== large && existsSync(`public${small}`)
    ? { src: large, srcset: `${small} 400w, ${large} 640w`, sizes }
    : { src: large };
};

// "/videos/teaser.mp4" → "/videos/thumbs/teaser.mp4" (8 s silent loop), or undefined when there is none
export const teaserThumb = (src?: string) => {
  if (!src?.startsWith('/videos/')) return undefined;
  const out = src.replace(/^\/videos\//, '/videos/thumbs/');
  return existsSync(`public${out}`) ? out : undefined;
};
