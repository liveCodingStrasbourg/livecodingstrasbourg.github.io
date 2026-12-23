import { getCollection } from 'astro:content';

// Artists get their own page only when there's something more to show than the
// card: videos, or posts they wrote in the journal. Without it, the card stays a plain, non-clickable card.
const journalAuthors = new Set((await getCollection('journal')).flatMap(p => p.data.authors.map(a => a.id)));
export const hasArtistPage = (artist: { id: string; data: { videos?: string[] } }) =>
  (artist.data.videos?.length ?? 0) > 0 || journalAuthors.has(artist.id);

export const artistPagePath = (id: string, lang: string) => `${lang === 'en' ? '/en' : ''}/artists/${id}/`;

// Same matching as event participants (case, spaces and "(…)" ignored).
export const artistKey = (name: string) => name.replace(/\s*\(.*?\)\s*/g, '').toLowerCase().replace(/\s+/g, '');
