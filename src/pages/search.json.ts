// Search index for the header search box: events, artists, tools, projects and
// main pages, in both languages. Fetched by the browser the first time someone
// focuses the search field.
import { getCollection } from 'astro:content';
import { hasArtistPage } from '../lib/artists';

type Entry = { k: string; t: string; te?: string; d: string; de?: string; u: string; ue?: string; y?: string; s?: string };

const short = (s = '', n = 140) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s);
const key = (s: string) => s.replace(/\s*\(.*?\)\s*/g, '').toLowerCase().replace(/\s+/g, '');

export async function GET() {
  const [events, artists, tools, projects] = await Promise.all(
    ['agenda', 'artists', 'tools', 'projects'].map(c => getCollection(c as 'agenda')),
  ) as [any[], any[], any[], any[]];
  const entries: Entry[] = [];

  const sorted = [...events].sort((a, b) => +b.data.date - +a.data.date);
  for (const e of sorted) {
    const d = e.data;
    entries.push({
      k: 'event', y: d.date.toISOString().slice(0, 10),
      t: d.subtitle ? `${d.title} — ${d.subtitle}` : d.title,
      te: d.title_en ? (d.subtitle_en ? `${d.title_en} — ${d.subtitle_en}` : d.title_en) : undefined,
      d: short([d.location, d.participants?.join(', '), d.tools?.join(', '), d.description].filter(Boolean).join(' · '), 400),
      de: d.description_en ? short([d.location, d.participants?.join(', '), d.tools?.join(', '), d.description_en].filter(Boolean).join(' · '), 400) : undefined,
      u: `/agenda/${e.id}/`, ue: `/en/agenda/${e.id}/`,
      // Address words too, so "chaos lab 12" finds "Chaos Lab XII".
      s: [e.id.replace(/-/g, ' '), d.short?.replace(/-/g, ' ')].filter(Boolean).join(' '),
    });
  }

  for (const a of artists) {
    const d = a.data;
    // Community members have a card on the Artists page; guests link to their latest event.
    const latest = sorted.find(e => e.data.participants?.some((p: string) => key(p) === key(d.name)));
    const page = hasArtistPage(a);
    const u = page ? `/artists/${a.id}/` : d.collective ? `/artists/#${a.id}` : latest && `/agenda/${latest.id}/`;
    if (!u) continue;
    entries.push({
      k: 'artist', t: d.name,
      d: short([d.bio, d.tools?.join(', ')].filter(Boolean).join(' · '), 300),
      de: d.bio_en ? short([d.bio_en, d.tools?.join(', ')].filter(Boolean).join(' · '), 300) : undefined,
      u, ue: page ? `/en/artists/${a.id}/` : d.collective ? `/en/artists/#${a.id}` : `/en${u}`,
    });
  }

  for (const t of tools) {
    entries.push({ k: 'tool', t: t.data.name, d: short([t.data.language, t.data.description].filter(Boolean).join(' · ')), de: t.data.description_en ? short([t.data.language, t.data.description_en].filter(Boolean).join(' · ')) : undefined, u: t.data.url });
  }

  for (const p of await getCollection('posts')) {
    const d = p.data;
    entries.push({ k: 'post', y: d.date?.toISOString().slice(0, 10), t: d.title, te: d.title_en, d: short(d.summary ?? ''), de: d.summary_en ? short(d.summary_en) : undefined, u: `/flux/${p.id}/`, ue: `/en/flux/${p.id}/` });
  }

  for (const p of projects) {
    entries.push({ k: 'project', t: p.data.title, d: short(p.data.description, 300), de: p.data.description_en ? short(p.data.description_en, 300) : undefined, u: `/projects/${p.id}/`, ue: `/en/projects/${p.id}/` });
  }

  entries.push(
    { k: 'page', t: 'Charte TOPLAP Strasbourg', te: 'TOPLAP Strasbourg charter', d: 'Valeurs et règles de vie : ouverture, partage, expérimentation, communauté, consentement.', de: 'Values and ground rules: openness, sharing, experimentation, community, consent.', u: '/charte/', ue: '/en/charter/' },
    { k: 'page', t: 'IBNIZ pour débutant·es (guide)', te: 'IBNIZ for beginners (guide)', d: 'Image et son avec quelques caractères : la pile, les instructions, premiers essais, commandes de l’éditeur.', de: 'Image and sound from a few characters: the stack, instructions, first programs, editor keys.', u: '/ressources/ibniz/', ue: '/en/resources/ibniz/' },
    { k: 'page', t: 'Introduction au live coding (cours)', d: 'Support de cours : définitions, histoire, outils, scène strasbourgeoise, glitch art, feedback, Pure Data, culture libre. PDF.', u: '/ressources/cours-live-coding/' },
    { k: 'page', t: 'Lab — projets, outils, ressources', te: 'Lab — projects, tools, resources', d: 'Projets de la communauté, œuvres à jouer dans le navigateur, outils maison, cours, environnements de live coding, Algorave, TOPLAP et liens.', de: 'Community projects, works to play in the browser, home-made tools, course, live coding environments, Algorave, TOPLAP and links.', u: '/lab/', ue: '/en/lab/' },
    { k: 'page', t: 'Nous inviter', te: 'Book us', d: 'Ateliers d’initiation, concerts, mapping et installations participatives, démos : pour écoles, médiathèques, festivals et lieux.', de: 'Beginner workshops, concerts, mapping and participatory installations, demos: for schools, media libraries, festivals and venues.', u: '/book-us/', ue: '/en/book-us/' },
    { k: 'page', t: 'Contact & soutien', te: 'Contact & support', d: 'Email, Discord, Signal, Mobilizon, Instagram, YouTube. Soutenir : dons, bénévolat, nous inviter.', de: 'Email, Discord, Signal, Mobilizon, Instagram, YouTube. Support: donations, volunteering, booking us.', u: '/contact/', ue: '/en/contact/' },
    { k: 'page', t: 'Presse & logos', te: 'Press & logos', d: 'Kit presse : texte de présentation, photos, vidéos et logo TOPLAP Strasbourg (SVG, PNG).', de: 'Press kit: presentation text, photos, videos and the TOPLAP Strasbourg logo (SVG, PNG).', u: '/contact/#presse', ue: '/en/contact/#presse' },
    { k: 'page', t: 'Calendrier (.ics)', te: 'Calendar (.ics)', d: "S'abonner à l'agenda dans son calendrier.", de: 'Subscribe to the agenda in your calendar.', u: '/agenda/', ue: '/en/agenda/' },
  );

  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json' } });
}
