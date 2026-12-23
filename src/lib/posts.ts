// Posts (src/content/posts, see content.config.ts), shown in the Flux: addresses, labels and the links between
// the rest of the site (artists, events, projects).
import { getCollection, type CollectionEntry } from 'astro:content';
import { hasArtistPage, artistPagePath } from './artists';

export type Post = CollectionEntry<'posts'>;

export const postPath = (id: string, lang: string) => `${lang === 'en' ? '/en' : ''}/flux/${id}/`;
export const postTitle = (p: Post, lang: string) => (lang === 'en' && p.data.title_en) ? p.data.title_en : p.data.title;
export const postSummary = (p: Post, lang: string) => (lang === 'en' && p.data.summary_en) ? p.data.summary_en : p.data.summary;

const typeLabels = {
  fr: { projet: 'Projet', report: 'Report', news: 'Nouvelles', galerie: 'Galerie' },
  en: { projet: 'Project', report: 'Report', news: 'News', galerie: 'Gallery' },
} as const;
export const postType = (p: Post, lang: string) => typeLabels[lang === 'en' ? 'en' : 'fr'][p.data.type];

// Newest first; posts still to come at the top.
export const byNewest = (a: Post, b: Post) =>
  Number(b.data.coming) - Number(a.data.coming) || (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0);

export const postDate = (p: Post, lang: string) => p.data.coming
  ? (lang === 'en' ? 'coming soon' : 'à venir')
  : p.data.date!.toLocaleDateString(lang === 'en' ? 'en-GB' : 'fr-FR', { ...(p.data.date_precision === 'month' ? {} : { day: 'numeric' }), month: 'long', year: 'numeric', timeZone: 'UTC' });

// An author's name and where it leads: their artist page when they have one, else their card on the Artists page.
export const postAuthors = async (p: Post, lang: string) => {
  const artists = await getCollection('artists');
  return p.data.authors.flatMap(({ id }) => {
    const a = artists.find(x => x.id === id);
    if (!a) return [];
    return [{ name: a.data.name, href: hasArtistPage(a) ? artistPagePath(a.id, lang) : `${lang === 'en' ? '/en' : ''}/artists/#${a.id}` }];
  });
};

// Events whose photos a post shows with <Galerie event="…" />.
export const galleryEvents = (p: Post) => [...(p.body ?? '').matchAll(/<Galerie\b[^>]*\bevent=["']([^"']+)["']/g)].map(m => m[1]);

// Posts that point at a given artist, event or project.
export const postsAbout = async (what: { artist?: string; event?: string; project?: string }) =>
  (await getCollection('posts')).filter(p =>
    (what.artist && p.data.authors.some(a => a.id === what.artist)) ||
    (what.event && (p.data.event?.id === what.event || galleryEvents(p).includes(what.event))) ||
    (what.project && p.data.projects.some(x => x.id === what.project))).sort(byNewest);
