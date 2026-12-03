// Build-time picking of an event's photos and clips for the media page: many photos are frames taken from the clips,
// and several are near-identical shots of the same scene. Each image gets a small "difference hash" (a 9×8 greyscale
// thumbnail: is each pixel brighter than its right neighbour?), and two images whose hashes differ in only a few of
// the 64 bits are treated as the same picture. Clips are considered first, so a clip wins over its own still.
import sharp from 'sharp';
import path from 'node:path';

export type MediaItem = { src: string; video?: string };

const cache = new Map<string, Promise<bigint | null>>();

function hash(publicPath: string): Promise<bigint | null> {
  if (!cache.has(publicPath)) {
    const file = path.join(process.cwd(), 'public', publicPath);
    cache.set(publicPath, sharp(file).greyscale().resize(9, 8, { fit: 'fill' }).raw().toBuffer()
      .then((px) => {
        let h = 0n;
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) h = (h << 1n) | (px[r * 9 + c] > px[r * 9 + c + 1] ? 1n : 0n);
        return h;
      })
      .catch(() => null));                                   // a missing or unreadable file: never counted as a duplicate
  }
  return cache.get(publicPath)!;
}

const distance = (a: bigint, b: bigint) => { let x = a ^ b, n = 0; while (x) { n += Number(x & 1n); x >>= 1n; } return n; };

/** Up to `max` distinct items. Clips are considered before photos, and any item within `threshold` bits of one
 *  already kept is skipped. If more than `max` remain, photos and clips are taken in turn so both show.
 *  Returned in display order: photos as listed, then clips. */
export async function pickDistinct(photos: string[], clips: string[], max = 8, threshold = 14): Promise<MediaItem[]> {
  const candidates: MediaItem[] = [
    ...clips.map((c) => ({ src: `/videos/clips/${c}.webp`, video: `/videos/clips/${c}.mp4` })),
    ...photos.map((p) => ({ src: p })),
  ];
  const kept: { item: MediaItem; h: bigint | null }[] = [];
  for (const item of candidates) {
    const h = await hash(item.src);
    if (h !== null && kept.some((k) => k.h !== null && distance(k.h, h) <= threshold)) continue;
    kept.push({ item, h });
  }
  const p = kept.map((k) => k.item).filter((i) => !i.video), c = kept.map((k) => k.item).filter((i) => i.video);
  const np = Math.min(p.length, Math.max(max - c.length, Math.ceil(max / 2)));
  const nc = Math.min(c.length, max - np);
  return [...p.slice(0, np + (max - np - nc)), ...c.slice(0, nc)].slice(0, max);
}
