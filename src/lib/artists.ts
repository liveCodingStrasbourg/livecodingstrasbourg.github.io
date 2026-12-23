import { getCollection } from 'astro:content';
import youtube from '../data/youtube.json';

// Artists get their own page only when there's something more to show than the
// card: videos, posts they wrote, or YouTube videos in the Flux (src/data/youtube.json). Without it, the card stays a plain, non-clickable card.
const postAuthorIds = new Set((await getCollection('posts')).flatMap(p => p.data.authors.map(a => a.id)));
const youtubeArtists = new Set((youtube as { artist?: string }[]).map(v => v.artist).filter(Boolean));
export const hasArtistPage = (artist: { id: string; data: { videos?: string[] } }) =>
  (artist.data.videos?.length ?? 0) > 0 || postAuthorIds.has(artist.id) || youtubeArtists.has(artist.id);

// Where an artist's name leads: their page, or their card on the Artists page (community), or nowhere.
export const artistHref = (artist: { id: string; data: { videos?: string[]; collective?: boolean } }, lang: string) =>
  hasArtistPage(artist) ? artistPagePath(artist.id, lang) : artist.data.collective ? `${lang === 'en' ? '/en' : ''}/artists/#${artist.id}` : undefined;

export const artistPagePath = (id: string, lang: string) => `${lang === 'en' ? '/en' : ''}/artists/${id}/`;

// Same matching as event participants (case, spaces and "(…)" ignored).
export const artistKey = (name: string) => name.replace(/\s*\(.*?\)\s*/g, '').toLowerCase().replace(/\s+/g, '');
