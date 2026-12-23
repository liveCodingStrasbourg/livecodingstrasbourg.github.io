// npm run youtube: fetches the latest videos (YouTube gives the 15 newest) of the channels listed in
// src/data/youtube-channels.json (and the single videos listed there under `videos`), saves them to src/data/youtube.json and their thumbnails to
// public/images/youtube/ (so the Flux shows them without calling YouTube). Videos fetched earlier are kept.
// Run it by hand, then publish: the build itself never goes to YouTube.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import sharp from 'sharp';

const { channels } = JSON.parse(readFileSync('src/data/youtube-channels.json', 'utf8'));
const out = 'src/data/youtube.json';
const known = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : [];
const byId = new Map(known.map(v => [v.id, v]));
const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
mkdirSync('public/images/youtube', { recursive: true });

const saveThumb = async id => {
  const thumb = `/images/youtube/${id}.webp`;
  if (!existsSync(`public${thumb}`)) {
    const img = await fetch(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
    if (img.ok) await sharp(Buffer.from(await img.arrayBuffer())).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`public${thumb}`);
  }
  return thumb;
};
const key = ch => ch.feed ?? ch.artist ?? ch.name;
// A video's description, made short: its first paragraph, without links or hashtags, at most ~200 characters.
const shorten = text => {
  const para = (text ?? '').split(/\n\s*\n/).map(p => p.replace(/https?:\/\/\S+/g, '').replace(/#\S+/g, '').replace(/\s+/g, ' ').trim()).find(p => p.length > 0) ?? '';
  return para.length > 200 ? para.slice(0, 199).replace(/\s+\S*$/, '') + '…' : para;
};

for (const ch of channels) {
  // single videos: title from YouTube's oEmbed, date from the video page
  for (const id of ch.videos ?? []) {
    if (byId.get(id)?.text !== undefined) continue;
    const meta = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`);
    if (!meta.ok) { console.error(`youtube: video ${id}: ${meta.status}, skipped`); continue; }
    const { title } = await meta.json();
    const page = await (await fetch(`https://www.youtube.com/watch?v=${id}`, { headers: { 'Accept-Language': 'en' } })).text();
    const date = page.match(/"(?:uploadDate|publishDate)":"(\d{4}-\d\d-\d\d)/)?.[1];
    if (!date) { console.error(`youtube: video ${id}: no date found, skipped`); continue; }
    let desc = '';
    try { desc = JSON.parse(`"${page.match(/"shortDescription":"((?:[^"\\]|\\.)*)"/)?.[1] ?? ''}"`); } catch {}
    byId.set(id, { id, channel: key(ch), ...(ch.artist ? { artist: ch.artist } : { name: ch.name }), title, date, text: shorten(desc), thumb: await saveThumb(id) });
  }
  if (!ch.feed) continue;
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?${ch.feed}`);
  if (!res.ok) { console.error(`youtube: ${ch.feed}: ${res.status}, skipped`); continue; }
  const xml = await res.text();
  for (const entry of xml.split('<entry>').slice(1, 1 + (ch.max ?? 15))) {
    const id = entry.match(/<yt:videoId>([^<]+)/)?.[1];
    if (!id || ch.exclude?.includes(id)) continue;
    const title = decode(entry.match(/<title>([^<]*)/)?.[1] ?? '');
    const date = entry.match(/<published>([^<]+)/)?.[1]?.slice(0, 10);
    const text = shorten(decode(entry.match(/<media:description>([^<]*)/)?.[1] ?? ''));
    if (byId.get(id)?.artist && !ch.artist) continue;   // already credited to an artist: keep that
    const thumb = await saveThumb(id);
    byId.set(id, { id, channel: key(ch), ...(ch.artist ? { artist: ch.artist } : { name: ch.name }), title, date, text, thumb });
  }
}
const excluded = new Set(channels.flatMap(c => c.exclude ?? []));
const list = [...byId.values()].filter(v => !excluded.has(v.id) && channels.some(c => key(c) === v.channel))
  .sort((a, b) => b.date.localeCompare(a.date));
writeFileSync(out, JSON.stringify(list, null, 2) + '\n');
console.log(`youtube: ${list.length} videos in ${out}`);
