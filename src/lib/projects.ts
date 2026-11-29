import { isUpcoming } from './events';

type Project = { id: string; data: { title: string; title_en?: string; deadline?: Date; series?: string; order?: number } };

export const projectPath = (id: string, lang: string) => `${lang === 'en' ? '/en' : ''}/projects/${id}/`;
export const projectTitle = (p: Project, lang: string) => (lang === 'en' && p.data.title_en) ? p.data.title_en : p.data.title;
export const isOpenCall = (p: Project) => !!p.data.deadline && isUpcoming(p.data.deadline);

// Series shown as one group on the Projects page.
export const SERIES: Record<string, { title: string; title_en: string; intro: string; intro_en: string }> = {
  'cadavre-exquis': {
    title: 'Cadavres exquis',
    title_en: 'Exquisite corpses',
    intro: "Une œuvre qui passe de main en main : chacun·e ajoute sa part sans voir l'ensemble, puis transmet. Trois relais sonores pendant le confinement de 2020, puis une version codée qui circule par simples liens.",
    intro_en: "A work passed from hand to hand: each person adds their part without seeing the whole, then passes it on. Three sound relays during the 2020 lockdown, then a coded version that travels as plain links.",
  },
};

export const bySeriesOrder = (a: Project, b: Project) =>
  (a.data.order ?? 99) - (b.data.order ?? 99) || a.data.title.localeCompare(b.data.title);

// YouTube watch/short links → embed URL (for project pages).
export const youtubeEmbed = (url: string) => {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : undefined;
};
