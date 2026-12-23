import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

const agenda = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/agenda' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().optional(),
    type: z.enum(['atelier', 'chaos-lab', 'concert', 'jam', 'other']).default('atelier'),
    date: z.date(),
    time_start: z.string().optional(),
    time_end: z.string().optional(),
    duration: z.string().optional(),
    location: z.string().optional(),
    // The room inside the venue ("Cybergrange"), shown after its name.
    room: z.string().optional(),
    room_en: z.string().optional(),
    // An interactive page made for the event (a teaser to explore): a big button on its page and on the homepage.
    explore: z.string().optional(),
    // What comes next the same night (a friends' event): a link box under the details, to its own page.
    after: z.object({ href: z.string(), label: z.string(), label_en: z.string().optional(), sub: z.string().optional(), sub_en: z.string().optional() }).optional(),
    // Entry price, shown in the event's key facts ("Prix libre", "3€++"…).
    price: z.string().optional(),
    price_en: z.string().optional(),
    subtitle: z.string().optional(),
    subtitle_en: z.string().optional(),
    description: z.string(),
    description_en: z.string().optional(),
    // Longer text shown only on the event's own page; blank lines split paragraphs.
    details: z.string().optional(),
    details_en: z.string().optional(),
    // A thank-you note once the event is over, at the top of its page; same format as `details`.
    thanks: z.string().optional(),
    thanks_en: z.string().optional(),
    participants: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    cover_image: z.string().optional(),
    photos: z.array(z.string()).default([]),
    // groups the photos by author on the event page: `match` is a piece of the file names, `by` may hold a [link](url)
    photo_authors: z.array(z.object({ by: z.string(), match: z.string() })).default([]),
    video_url: z.string().optional(),
    teaser: z.string().optional(),
    clips: z.array(z.string()).default([]),
    short: z.string().regex(/^[a-z0-9-]+$/).optional(),
    credits: z.string().optional(),
  }),
});

const artists = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artists' }),
  schema: z.object({
    name: z.string(),
    collective: z.boolean().default(false),
    image: z.string().optional(),
    tools: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    bio: z.string().optional(),
    bio_en: z.string().optional(),
    videos: z.array(z.string()).default([]),
  }),
});

const tools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tools' }),
  schema: z.object({
    name: z.string(),
    category: z.enum(['audio', 'visual', 'other']),
    community: z.boolean().default(false),
    url: z.string().url(),
    // When it appeared: with a date, it shows in the Flux (/flux), linking to its page. 'month' when only the
    // month is known (shown as "avril 2025").
    date: z.date().optional(),
    date_precision: z.enum(['day', 'month']).default('day'),
    // A screenshot: its picture in the Flux.
    image: z.string().optional(),
    language: z.string().optional(),
    description: z.string(),
    description_en: z.string().optional(),
    // our own beginner's guide for this tool, shown as a "Notre guide" button on its Lab card
    guide: z.string().optional(),
    guide_en: z.string().optional(),   // the same guide in English, if there is one
  }),
});

const media = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/media' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().optional(),
    date: z.date(),
    type: z.enum(['video', 'audio', 'image', 'link']),
    url: z.string().optional(),
    description: z.string(),
    description_en: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().optional(),
    // Projects sharing a series (e.g. "cadavre-exquis") are grouped on the
    // Projects page, in `order`; see SERIES in src/lib/projects.ts.
    series: z.string().optional(),
    order: z.number().optional(),
    cover_image: z.string().optional(),
    // Something to use right here on the site (its first link under /lab/ is
    // the "play" button): shown in its own block near the top of Projects.
    interactive: z.boolean().default(false),
    // "How it works, technically": paragraphs (blank lines), "### " subtitles,
    // [label](url) links and `code`. Shown on the project's own page.
    tech: z.string().optional(),
    tech_en: z.string().optional(),
    // Open call: shown first with its deadline until that day has passed.
    deadline: z.date().optional(),
    rules: z.array(z.string()).default([]),
    rules_en: z.array(z.string()).default([]),
    // When it appeared: with a date, it shows in the Flux (/flux), linking to its page. 'month' when only the
    // month is known (shown as "avril 2025").
    date: z.date().optional(),
    date_precision: z.enum(['day', 'month']).default('day'),
    // A screenshot for the Flux only (cover_image is also shown at the top of the project's page).
    image: z.string().optional(),
    period: z.string().optional(),
    // Optional sections of the project's page, in this order (see webfoxdot-en-ligne.md):
    // how it works step by step, what it does, code examples to copy, and lists of names (synths, effects…).
    pipeline: z.array(z.object({ k: z.string(), d: z.string(), d_en: z.string().optional() })).default([]),
    features: z.array(z.object({ t: z.string(), d: z.string(), t_en: z.string().optional(), d_en: z.string().optional() })).default([]),
    examples: z.array(z.object({ t: z.string(), d: z.string(), t_en: z.string().optional(), d_en: z.string().optional(), code: z.string() })).default([]),
    words: z.array(z.object({ label: z.string(), label_en: z.string().optional(), list: z.array(z.string()) })).default([]),
    participants: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    description: z.string(),
    description_en: z.string().optional(),
  }),
});

// Posts from the community (a project, an event report, news), shown in the Flux (/flux) among the events. The text is the
// Markdown below the front matter, in the post's own language (`lang`). `authors`, `event` and `projects` are file
// names (without .md) from artists/, agenda/ and projects/: the build fails on a typo, and each of those pages
// links back to the post. A post written as .mdx can show photos with <Galerie … /> (components/Galerie.astro). A post with `coming: true` is announced but not written yet: no date, no text.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().optional(),
    type: z.enum(['projet', 'report', 'news', 'galerie']).default('projet'),
    lang: z.enum(['fr', 'en']).default('fr'),
    date: z.date().optional(),
    // 'month' when only the month is known: shown as "avril 2025", without a day
    date_precision: z.enum(['day', 'month']).default('day'),
    coming: z.boolean().default(false),
    authors: z.array(reference('artists')).default([]),
    event: reference('agenda').optional(),
    projects: z.array(reference('projects')).default([]),
    tools: z.array(z.string()).default([]),
    // friends named on the entry ("avec …"): a name from the friend or worldwide links (src/lib/resources.ts) gets their link
    with: z.array(z.string()).default([]),
    summary: z.string().optional(),
    summary_en: z.string().optional(),
    cover_image: z.string().optional(),
    photos: z.array(z.string()).default([]),
    photo_authors: z.array(z.object({ by: z.string(), match: z.string() })).default([]),
  }).refine(d => d.coming || d.date, { message: 'a post needs a `date` (or `coming: true` while it is not written yet)', path: ['date'] }),
});

export const collections = {
  posts,
  agenda,
  artists,
  tools,
  media,
  projects,
};
