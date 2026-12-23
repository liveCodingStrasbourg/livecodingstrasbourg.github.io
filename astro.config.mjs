// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://livecodingstrasbourg.github.io',
  base: '/',
  // Keep the spaces between inline elements (Astro 7 removes them by default).
  compressHTML: true,
  // Browsers the CSS is built for: keeps the -webkit- prefixes older Safari versions need.
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] } },
  integrations: [mdx(), sitemap({ filter: (page) => !/\/lab\/(live|scene)\/?$/.test(page) })],
  build: {
    format: 'directory',
  },
  redirects: {
    // the Presse & logos page became a section of Contact & soutien (December 2026)
    '/media': '/contact#presse',
    '/en/media': '/en/contact#presse',
    // the Journal became the Flux (December 2026)
    '/journal': '/flux',
    '/en/journal': '/en/flux',
    '/journal/2026-12-18-chaos-lab-14-report': '/flux/2026-12-18-chaos-lab-14-report',
    '/en/journal/2026-12-18-chaos-lab-14-report': '/en/flux/2026-12-18-chaos-lab-14-report',
    // Lab works and tools are Flux entries linking to their own pages, not posts
    '/flux/2026-12-23-outils-sur-le-site': '/flux#lab',
    '/en/flux/2026-12-23-outils-sur-le-site': '/en/flux#lab',
    '/flux/2026-12-23-webfoxdot': '/projects/webfoxdot-en-ligne',
    '/en/flux/2026-12-23-webfoxdot': '/en/projects/webfoxdot-en-ligne',
    // Plouf is credited by their Instagram name, timo.merc
    '/flux/2026-12-23-plouf-chaos-lab-14': '/flux/2026-12-23-timo-merc-chaos-lab-14',
    '/en/flux/2026-12-23-plouf-chaos-lab-14': '/en/flux/2026-12-23-timo-merc-chaos-lab-14',
    '/artists/plouf': '/artists/timo-merc',
    '/en/artists/plouf': '/en/artists/timo-merc',
    // Chaos Lab VII archive pages from the previous site
    '/chaoslab': '/agenda/2025-05-chaos-lab-7',
    '/chaoslab_backup': '/agenda/2025-05-chaos-lab-7',
    '/chaos-lab-vii': '/agenda/2025-05-chaos-lab-7',
    '/chaoslab_en': '/en/agenda/2025-05-chaos-lab-7',
    '/tools': '/lab#tools',
    '/en/tools': '/en/lab#tools',
    // Projects and Ressources were merged into the Lab page
    '/projects': '/lab#projects',
    '/en/projects': '/en/lab#projects',
    '/ressources': '/lab#learn',
    '/en/ressources': '/en/lab#learn',
    // the 18 December event was first announced as a workshop showcase
    '/agenda/2026-12-18-restitution-shadok': '/agenda/2026-12-18-concert-shadok',
    '/en/agenda/2026-12-18-restitution-shadok': '/en/agenda/2026-12-18-concert-shadok',
    // the charter moved to a short address
    '/ressources/charte': '/charte',
    '/en/ressources/charte': '/en/charter',
    '/en/charte': '/en/charter',
    '/charter': '/en/charter',
    '/chaos-labs': '/agenda',
    '/en/chaos-labs': '/en/agenda',
    '/chaos-labs/2022-07-chaos-lab-1': '/agenda/2022-07-chaos-lab-1',
    '/chaos-labs/2022-10-chaos-lab-2': '/agenda/2022-10-chaos-lab-2',
    '/chaos-labs/2023-03-chaos-lab-3': '/agenda/2023-03-chaos-lab-3',
    '/chaos-labs/2023-11-chaos-lab-4': '/agenda/2023-11-chaos-lab-4',
    '/chaos-labs/2023-11-chaos-lab-5': '/agenda/2023-11-chaos-lab-5',
    '/chaos-labs/2024-08-chaos-lab-6': '/agenda/2024-08-chaos-lab-6',
    '/chaos-labs/2024-12-chaos-lab-6-5': '/agenda/2024-12-chaos-lab-6-5',
    '/chaos-labs/2025-05-chaos-lab-7': '/agenda/2025-05-chaos-lab-7',
    '/chaos-labs/2025-10-chaos-lab-8': '/agenda/2025-10-chaos-lab-8',
    '/chaos-labs/2025-11-chaos-lab-8-2': '/agenda/2025-11-chaos-lab-8-2',
    '/chaos-labs/2026-01-chaos-bits': '/agenda/2026-01-chaos-bits',
    '/chaos-labs/2026-06-chaos-lab-11': '/agenda/2026-06-chaos-lab-11',
    '/chaos-labs/2026-07-chaos-lab-12': '/agenda/2026-07-chaos-lab-12',
    '/en/chaos-labs/2022-07-chaos-lab-1': '/en/agenda/2022-07-chaos-lab-1',
    '/en/chaos-labs/2022-10-chaos-lab-2': '/en/agenda/2022-10-chaos-lab-2',
    '/en/chaos-labs/2023-03-chaos-lab-3': '/en/agenda/2023-03-chaos-lab-3',
    '/en/chaos-labs/2023-11-chaos-lab-4': '/en/agenda/2023-11-chaos-lab-4',
    '/en/chaos-labs/2023-11-chaos-lab-5': '/en/agenda/2023-11-chaos-lab-5',
    '/en/chaos-labs/2024-08-chaos-lab-6': '/en/agenda/2024-08-chaos-lab-6',
    '/en/chaos-labs/2024-12-chaos-lab-6-5': '/en/agenda/2024-12-chaos-lab-6-5',
    '/en/chaos-labs/2025-05-chaos-lab-7': '/en/agenda/2025-05-chaos-lab-7',
    '/en/chaos-labs/2025-10-chaos-lab-8': '/en/agenda/2025-10-chaos-lab-8',
    '/en/chaos-labs/2025-11-chaos-lab-8-2': '/en/agenda/2025-11-chaos-lab-8-2',
    '/en/chaos-labs/2026-01-chaos-bits': '/en/agenda/2026-01-chaos-bits',
    '/en/chaos-labs/2026-06-chaos-lab-11': '/en/agenda/2026-06-chaos-lab-11',
    '/en/chaos-labs/2026-07-chaos-lab-12': '/en/agenda/2026-07-chaos-lab-12',
  },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
