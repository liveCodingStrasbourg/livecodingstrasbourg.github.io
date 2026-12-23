# Editing the site

How to change the content of the TOPLAP Strasbourg / LiveCoding Strasbourg site.
Most edits are plain text files: no code knowledge needed.

- [Quick start](#quick-start)
- [Where everything lives](#where-everything-lives)
- [Text file basics (frontmatter)](#text-file-basics-frontmatter)
- [Agenda: events & workshops](#agenda-events--workshops)
- [Artists](#artists)
- [Resources: tools & software](#resources-tools--software)
- [Media](#media)
- [Projects](#projects)
- [Images](#images)
- [Keywords, tags & categories](#keywords-tags--categories)
- [Links](#links)
- [Pages that are written directly in code](#pages-that-are-written-directly-in-code)
- [Menu, interface words & translations](#menu-interface-words--translations)
- [Adding a new page](#adding-a-new-page)
- [Publishing](#publishing)
- [When something breaks](#when-something-breaks)

---

## Quick start

```sh
npm install        # once, after cloning
npm run dev        # starts the site at http://localhost:4321
```

Leave `npm run dev` running: every time you save a file, the page in your
browser refreshes. If you made a mistake in a file, the terminal (and the
browser) shows an error naming the file and the field.

Before publishing, check that the full build works:

```sh
npm run build
```

---

## Where everything lives

| What you want to change | Where |
|---|---|
| Events, workshops, Chaos Labs | `src/content/agenda/*.md` |
| Artists ("Collectif & ami·es" page, `/artists`, + pop-ups on events) | `src/content/artists/*.md` |
| Software on the Lab page (ours and external) | `src/content/tools/*.md` |
| Presse & logos (section of Contact & soutien, `/contact#presse`): presentation text, photo and video selection | `src/data/press.json` |
| Archive items with no event (shown in the Flux) | `src/content/media/*.md` |
| Projects on the Lab page | `src/content/projects/*.md` |
| Images | `public/images/…` |
| Contact & soutien page (email, Discord, socials; donations, volunteering) | `src/components/ContactPage.astro`; donation links in `src/data/support.json` |
| Lab page: "Apprendre" row and "Live coding worldwide"; "Le réseau ami" on the Collectif & ami·es page (FR and EN) | `src/lib/resources.ts` |
| Lab page layout and section order | `src/components/LabIndex.astro` |
| Charter | `src/pages/charte.astro` and `src/pages/en/charter.astro` |
| Course "Introduction au live coding" | `src/pages/ressources/cours-live-coding.astro` |
| Homepage text and buttons | `src/components/HomePage.astro` (both languages, in `T`) |
| Menu labels, page titles, tagline | `src/i18n/index.ts` |
| Colours (dark & light mode) | top of `src/styles/global.css` |
| Old URLs that should redirect | `redirects` in `astro.config.mjs` |

**Rule of thumb:** things in `src/content/` are bilingual in one file
(`title` + `title_en`, `description` + `description_en`…). Things in
`src/pages/` usually exist twice: once in French (`src/pages/…`) and once in
English (`src/pages/en/…`) — **edit both**.

---

## Text file basics (frontmatter)

Every content file is a `.md` file that starts and ends with `---`. Between
the two lines are fields, one per line:

```yaml
---
title: "Atelier livecoding au Shadok"
date: 2026-10-21
participants:
  - Crash Server
  - 520Still
links:
  - label: "Billetterie"
    url: "https://example.org/tickets"
---
```

Rules that avoid 90% of errors:

- **Put text in double quotes**: `title: "…"`. Inside the text, apostrophes
  are fine (`"L'atelier"`), but a double quote must be written `\"`.
- **Dates** are `YYYY-MM-DD`, without quotes: `date: 2026-10-21`.
- **Lists** are one item per line, starting with two spaces, a dash and a space
  (`  - Crash Server`). An empty list is `[]`.
- **Indentation uses spaces, never tabs.**
- Fields marked *optional* below can simply be left out.
- **Anything you write under the closing `---` is not shown on the site.**
  Put all visible text in `description` / `description_en` (and, for a longer
  text on the event page only, `details` / `details_en`).

The **file name becomes the URL**: `src/content/agenda/2026-10-21-atelier-shadok.md`
→ `/agenda/2026-10-21-atelier-shadok`. Use lowercase, no spaces or accents,
dashes between words. Renaming a file changes its URL (and breaks links people
already shared — add a redirect if it was public, see [Links](#links)).

---

## Agenda: events & workshops

One file per event in `src/content/agenda/`. Name it `YYYY-MM-DD-short-name.md`
so files stay in date order.

**Upcoming vs past is automatic**: events appear under "À venir" and on the
homepage (the next 4) through the end of their day, Strasbourg time, then move to
the past list. The site rebuilds every night just after midnight to make that
happen, so there's nothing to do when an event is over.

**Agenda thumbnail**: the card uses, in this order, `teaser`, the first of `clips`,
`cover_image`, or a generated pattern.

The quickest way to add one: **copy an existing similar event**, rename it,
change the fields.

```yaml
---
title: "Atelier livecoding au Shadok"                  # required
title_en: "Live coding workshop at Le Shadok"           # optional
type: "atelier"                                         # optional, see below
date: 2026-10-21                                        # required
time_start: "18h"                                       # optional
time_end: "22h"                                         # optional
duration: "21h++"                                       # optional, free text, instead of times
location: "Le Shadok, 25 Presqu'île André Malraux, 67100 Strasbourg"   # optional
price: "Prix libre"                                     # optional – entry, shown in the info boxes
room: "Cybergrange"                                     # optional – the room inside the venue, after its name (room_en too)
explore: "/lab/chaoslab14/"                             # optional – an interactive page for the event: a big button on its page and on the homepage
after: { href: "/agenda/…/b8b/", label: "…", sub: "…" }   # optional – what comes next that night (a friends' event): a link box under the details (label_en / sub_en for English)
price_en: "Pay what you want"                           # optional
subtitle: "Thème : les filtres"                         # optional, shown in orange under the title
subtitle_en: "Theme: filters"                           # optional
description: "Texte en français…"                       # required
description_en: "English text…"                         # optional
details: |                                             # optional – longer text, event page only;
  Premier paragraphe…                                   #   indent by 2 spaces, a blank line
                                                        #   starts a new paragraph
  Deuxième paragraphe, avec un [lien](https://exemple.org)…
details_en: |                                           # optional
  First paragraph…
participants:                                           # optional – artist names
  - Crash Server
  - Pierre Danger
tools:                                                  # optional – software used
  - FoxDot
  - Hydra
tags:                                                   # optional – keywords
  - atelier
  - shadok
links:                                                  # optional – buttons under the text
  - label: "Billetterie HelloAsso"
    url: "https://www.helloasso.com/…"
cover_image: "/images/chaos-labs/cl12-poster.webp"      # optional – poster/cover
photos:                                                 # optional – gallery at the bottom
  - "/images/chaos-labs/cl12-01.webp"
  - "/images/chaos-labs/cl12-02.webp"
video_url: "https://www.youtube.com/embed/VIDEO_ID"     # optional – embedded video
teaser: "/videos/2026-11-04-teaser-8bit.mp4"         # optional – video file (mp4) played on the event page
---
```

Details:

- **`type`** must be one of: `atelier` (default), `chaos-lab`, `concert`,
  `jam`, `other`. It sets the label on the card ("Atelier", "Chaos Lab", …).
- **Event page layout**: the type label and title, then four info boxes (date,
  time, place with a map link, `price`), the `description` as the lead text,
  then `details`, then the line-up.
- **Venue info**: when `location` starts with a venue listed in
  `src/lib/venues.ts` (for now: Le Shadok), the "Where" box also shows its tram
  stop and links to its accessibility sheet and website. Add a venue there once
  and every event there gets it.
- **`participants`**: shown on the event page as line-up cards with the
  artist's picture, bio and links when the name matches an artist file (see
  [Artists](#artists)); without one, the card just shows the name ("Présentation
  à venir" for upcoming events). Matching ignores case, spaces and anything in
  parentheses. Text in parentheses is shown as a role label, and people with a
  role come last: `Aurélie Verdun (scénographie)`.
- **Homepage**: the big card shows the next concert, Chaos Lab or jam (with its
  line-up and price), even if a workshop comes first; the next other dates are
  listed just below it.
- **`teaser`** is for a video *file* (e.g. a square teaser): put the `.mp4` in
  `public/videos/` (H.264, ideally under ~15 MB — export a "web" version) and
  write its path starting with `/videos/`. It shows with play controls under the
  description, and plays muted in a loop as the event's thumbnail on the agenda
  (and on the homepage when it's the next event), instead of `cover_image`.
  For YouTube, use `video_url` instead.
- **`tools`**: a tool links to its website when it has the same name as an
  entry on the Lab page (`src/content/tools/`); otherwise it's plain text.
- **`short`**: short address for flyers, e.g. `short: "chaos-lab-13"` gives
  livecodingstrasbourg.github.io/chaos-lab-13. Without it, an event gets one
  automatically from its file name minus the date, when that name is unique
  (so the four `…-atelier-shadok` files need a `short:`). Lowercase, digits and dashes.
- **`clips`** is a list of short videos shown in a grid on the event page, playing
  muted while on screen. Put `name.mp4` (about 8 s, 720 px) and a poster `name.webp`
  in `public/videos/clips/`, and list just the name: `  - cl8-1`.
- **`photo_authors`** groups an event's `photos` by author, each with a title: a list of `by:` (the name, can hold
  a link) and `match:` (a piece of that author's file names, e.g. `timo-merc`).
- **`credits`** shows "Images : …" at the bottom of the event page; it can hold links: `[Name](https://…)`.
- **`thanks`** / **`thanks_en`**: a thank-you note once the event is over, in a box at the top of its page
  (same format as `details`).
- **No `cover_image`?** A random pattern is generated from the title. That's fine.
- **`video_url`** must be the **embed** form of a YouTube link:
  `https://www.youtube.com/watch?v=Ercyh2hE0HE` → `https://www.youtube.com/embed/Ercyh2hE0HE`.
  For extra videos, use `links` with the normal YouTube URL instead.
- If the English fields are missing, the English site shows the French text.

**Updating an event later** (e.g. the theme is announced): just edit the
`subtitle` / `subtitle_en` / `description` in the same file.

**Cancelling an event**: delete the file, or keep it and say so in the
`subtitle` ("Annulé" / "Cancelled").

New events also appear automatically in the RSS feed (`/rss.xml`).

---

## Artists

One file per artist or collective in `src/content/artists/`, e.g. `noisk8.md`.

```yaml
---
name: "Noisk8"                        # required – must match how you write it in events
collective: true                      # optional – see below
image: "/images/artists/noisk8.webp"  # optional
tools:                                # optional
  - FoxDot
  - SuperCollider
links:                                # optional
  - label: "Bandcamp"
    url: "https://noisk8.bandcamp.com"
bio: "Bio en français…"               # optional
bio_en: "English bio…"                # optional
---
```

- **`videos`**: list of video names. An artist with videos gets a dedicated
  page (`/artists/<file-name>/`): the card becomes clickable and the videos are
  shown there, not on the card. Without videos, the card stays plain. Put `name.mp4` (720p, H.264) and a poster `name.webp` in
  `public/videos/artists/`, and list just the name: `  - sac-a-dos-1`.
- **`collective: true`** → the artist is shown on the **Artists page** (members
  of the TOPLAP Strasbourg community).
  **Without it** (or `false`), the artist does *not* appear on the Artists page,
  but their name is still clickable in events they played (guests, invited
  artists).
- The `name` is what links an artist to events: write it the same way in the
  event's `participants` list.

---

## Resources: tools & software

One file per tool in `src/content/tools/`, e.g. `ibniz.md`. They appear
automatically on the Lab page, sorted alphabetically.

```yaml
---
name: "IBNIZ"                                   # required
category: "other"                               # required: audio | visual | other
community: false                                # optional – true = "made by the community" row
url: "http://viznut.fi/ibniz/"                  # required – must be a full https:// or http:// link
language: "Stack-based (Forth-like)"            # optional – coloured label on the card
description: "Description en français…"         # required
description_en: "English description…"         # optional
guide: "/ressources/ibniz"                      # optional – our own guide, a "Notre guide" button on the card
guide_en: "/en/resources/ibniz"                # optional – the same guide in English (used on the English Lab page)
---
```

- Each tool is a card on the Lab page (name, label, description, web address).
  A filter box at the top of the Lab finds tools and links by any word.
- **"Dans la communauté"** on a card lists the community members whose artist
  file has this tool in its `tools` list (same spelling, case ignored): add the
  tool to an artist to show them there.
- `category` decides the group: **Audio**, **Visuel / Visual**, **Autre / Other**.
- `community: true` moves it to the "Outils faits par la communauté" row.
- To remove a tool, delete its file.

---

## Media

One file per item in `src/content/media/`: photos, videos, audio or links that
belong to **no agenda event**. They are shown in the Flux (« Photos & vidéos »).
A photo of an event goes in that event's `photos` instead.

```yaml
---
title: "Atelier & jam session"         # required
title_en: "Workshop & jam session"     # optional
date: 2019-01-01                       # required (approximate is fine)
type: "image"                          # required: video | image | audio | link
url: "/images/media/atelier-jam.webp"  # optional – image path, or a YouTube/SoundCloud/… link
description: "…"                       # required
description_en: "…"                    # optional
---
```

---

## Projects

One file per project in `src/content/projects/`, sorted alphabetically in the
Projects part of the Lab page (`/lab`; the old `/projects` address redirects there).

```yaml
---
title: "BACK2THESTREAM"               # required
period: "confinement 2020"            # optional, free text
participants:                         # optional
  - Crash Server
  - Noisk8
links:                                # optional
  - label: "YouTube"
    url: "https://youtube.com/watch?v=…"
description: "…"                      # required
description_en: "…"                   # optional
---
```

### Longer project pages

A project's page can have more sections, shown in this order under the
description (see `webfoxdot-en-ligne.md`, taken from the crashDot site):

- `pipeline:` steps, each `k:` (name) and `d:` / `d_en:` → "Du code au son"
- `features:` cards, each `t:` / `t_en:` (title) and `d:` / `d_en:` → "Ce que ça fait"
- `examples:` each `t:`, `d:` (and `_en`) and `code: |` → "Exemples à copier", with a Copy button
- `words:` lists of names, each `label:` / `label_en:` and `list: [a, b, c]`

Then `tech:` ("Comment ça marche, techniquement") as before.

### Apps that run on the site

`interactive: true` puts a project in "À essayer ici, maintenant" with a ▶ Jouer
button (its first link). Three apps live in the site itself:

- **IBNIZ en direct** – `/lab/ibniz` (`src/components/IbnizPlayer.astro`, engine in
  `public/lab/vendor/jibniz-009c312/`). The program is in the address: `#c=^xp&m=TYX`.
- **Cadavre exquis codé** – `/lab/cadavre`, modes Strudel, Hydra, texte, pixels, IBNIZ.
- **webFoxDot** – `/lab/webfoxdot/`, a solo build of Crash Server's FoxDot app, copied
  into `public/lab/webfoxdot/` (don't edit it there). To update it after the app changed:
  `./scripts/webfoxdot.sh` (needs `~/webfoxDot` on its `pages-build` branch), then
  publish. Jams need the full app and its server; this copy is solo only. Drum samples
  (FoxDot's bank, CC BY-SA 4.0) are in `public/lab/webfoxdot-kit/`; the script points the
  app at that folder.

---

## Images

1. Put the file in `public/images/`, in the matching folder:
   - `public/images/chaos-labs/` – event posters & photos
   - `public/images/media/` – archive items with no event (src/content/media)
   - `public/images/artists/` – artist pictures (create it if needed)
2. Refer to it **starting from `/images/`** — without `public`:
   `cover_image: "/images/chaos-labs/cl12-poster.webp"`.

Tips:

- **File names**: lowercase, no spaces or accents (`cl12-01.webp`, not `CL 12 (1).JPG`).
  Names are case-sensitive once online.
- **Format & size**: prefer `.webp`, about 1600 px wide max for photos, and keep
  each file under ~500 KB. `.jpg` and `.png` work too.
  To convert: `cwebp -q 80 photo.jpg -o photo.webp`, or export as WebP
  from GIMP / Squoosh (squoosh.app).
- Covers are cropped to 16:9 on the agenda cards; the full poster is shown on
  the event page.
- **Light copies, made for you**: before each build, `scripts/thumbs.mjs` makes
  two light copies (640 and 400 px wide) of every image in `public/thumbs/` (not saved in
  git, remade when missing). Grids, cards and artist pictures use those, and
  the full file stays for the photo viewer and downloads. Event teasers
  (`public/videos/*.mp4`) also get an 8-second silent loop in
  `public/videos/thumbs/`, used as the moving thumbnail on the homepage and
  agenda instead of the full video. That one needs `ffmpeg` on your computer;
  without it, the poster is shown instead. `./publish.sh` runs all of this.
- The homepage logo is drawn from `src/components/ToplapLogo.astro` (generated
  from the designer's `TOPLAP-logo-couleur.svg`). The downloadable logo files
  are in `public/downloads/logo/`.
- The browser-tab icon is `public/favicon.svg` (+ `favicon.ico`,
  `apple-touch-icon.png`); the image used when the site is shared on social
  media is `public/images/og-toplap-strasbourg.png` (1200×630). Replace a file
  (same name) to change it.

---

## Keywords, tags & categories

There are two kinds of "keywords":

**Free keywords — create as many as you want, just type them:**

| Field | Where | Shown as |
|---|---|---|
| `tags` | agenda | small tags on the card and event page |
| `tools` | agenda, artists | tags listing the software used |

There is no list to update: writing a new word in `tags:` creates it. Keep the
spelling consistent (`shadok`, not sometimes `Shadok` and sometimes `Le Shadok`),
lowercase for tags.

**Fixed categories — only these values are accepted**, anything else stops the
site from building:

| Field | Allowed values |
|---|---|
| agenda `type` | `atelier`, `chaos-lab`, `concert`, `jam`, `other` |
| tools `category` | `audio`, `visual`, `other` |
| media `type` | `video`, `image`, `audio`, `link` |

Adding a new value to a fixed category is a code change: add it in
`src/content.config.ts` **and** give it a label in the page that displays it
(`typeLabel` in `src/pages/agenda.astro` and `src/pages/en/agenda.astro`, or
`categories` in `src/components/LabIndex.astro`, or `typeLabel` in the two
`media.astro`).

---

## Links

- **In content files**: links are always a `label` + `url` pair inside `links:`
  (see examples above). Change the `url` to fix a link, the `label` to change the
  button text.
- **Contact & soutien page** (`/contact`, FR and EN in one file,
  `src/components/ContactPage.astro`): the contact list at the top (`label`,
  displayed `value`, `url`), then « Soutenir »: donations, volunteering, booking us.
- **Donations**: `src/data/support.json`, one entry per way to give:
  `{ "name": "PayPal", "url": "https://…", "desc": "…", "desc_en": "…" }`, or with
  `"address": "…"` instead of (or with) `url` for a crypto wallet or an IBAN (shown
  with a copy button). While the list is empty, the « Faire un don » block is hidden.
- **Lab page links** (`/lab`, which replaced the Projects and Ressources pages):
  everything is in `src/lib/resources.ts`, a French and an English list each:
  `docItems` (the "Apprendre" row: course, charter), `world` (live coding
  worldwide: Algorave, TOPLAP…) and `friends` (the Strasbourg friend network,
  "Le réseau ami", shown on the Collectif & ami·es page, `/artists#links`).
- **Links between pages of the site** start with `/`: `/agenda`, `/contact`,
  `/charte`. For the English version, add `/en`: `/en/agenda`.
- **Redirects** (when a page moved or was renamed): add a line in `redirects`
  in `astro.config.mjs`:

  ```js
  '/old-address': '/new-address',
  ```

---

## Pages that are written directly in code

These pages are not in `src/content/`: their text is inside `.astro` files.
You can still edit the text safely — **change only the words between the tags**
(`<p>…</p>`, `<h2>…</h2>`, `<li>…</li>`) and leave everything between `<` and `>`
or between `{ }` as it is.

| Page | French | English |
|---|---|---|
| Homepage (hero buttons, intro text) | `src/components/HomePage.astro` (`fr:`) | same file (`en:`) |
| Contact & soutien | `src/components/ContactPage.astro` (both languages) | |
| Book us (both languages in one file) | `src/components/BookUs.astro` | same file |
| Charter | `src/pages/charte.astro` | `src/pages/en/charter.astro` |
| Course (FR only) | `src/pages/ressources/cours-live-coding.astro` | — |
| 404 page (the "crashing" terminal; FR and EN lines at the top of the file) | `src/pages/404.astro` | same file |

In these files, write `{` and `}` as `&#123;` and `&#125;` (e.g. in code
examples), otherwise they are read as code.

---

## Menu, interface words & translations

`src/i18n/index.ts` holds the short interface texts in both languages: menu
items, page titles, the tagline under the logo, "no upcoming events", etc.
Each line exists once under `fr:` and once under `en:` — change both.

The menu order and entries are in `navLinks` in `src/layouts/Base.astro`.

Dark & light mode colours are the variables at the top of
`src/styles/global.css` (`--bg`, `--fg`, `--accent`, …): the first block is the
dark theme, the two blocks after it are the light theme (keep them identical).

---

## Adding a new page

1. Copy a simple page, e.g. `src/pages/charte.astro`, to a new name:
   `src/pages/ressources/mon-guide.astro` → URL `/ressources/mon-guide`.
2. Do the same for English under `src/pages/en/…` (fix the `../` in the
   `import` line at the top: one more `../` per folder level).
3. Change the `title` / `description` at the top and the text.
4. Link to it from somewhere — e.g. add an entry to `docItems` on the Resources
   page, or to `navLinks` for the main menu.

---

## Publishing

**Every push to `main` is built and published automatically** to
https://livecodingstrasbourg.github.io in 1–2 minutes (`.github/workflows/deploy.yml`).

```sh
npm run build          # check it builds locally first
git add -A
git commit -m "Add Shadok workshop 21 Oct"
git push
```

Step-by-step recipes, editing on github.com, the switch from the old site and
how to undo a change are in **[update.md](update.md)**.

---

## When something breaks

- **Build error mentioning a field** (e.g. `date: Expected date`,
  `type: Invalid enum value`): look at the file and field named in the message —
  usually a missing quote, a wrong date format, a tab instead of spaces, or a
  value not in the allowed list.
- **`url: Invalid url`** in a tool: the link must start with `https://` or `http://`.
- **Image not showing**: check the path starts with `/images/` (not `public/`),
  and that the file name matches exactly, including upper/lower case.
- **Artist name not clickable in an event**: the spelling in `participants`
  doesn't match the artist's `name`, or the artist file has no bio, tools or links.
- **Text I added doesn't appear**: it's probably below the closing `---` of the
  file; move it into `description`.
- **English page shows French**: the `_en` field is missing — add it.

---

## Flux and community posts

The Flux (`/flux`, menu "Flux") is one stream of everything, newest first:
community posts, agenda events (with a strip of their photos and clips) and the
archive items with no event (src/content/media), plus the Lab's works and tools that have a `date`,
with filters (Tout, Billets, Évènements, Lab, Photos & vidéos). Events and media
need nothing more: they come from their own files. A Lab work or tool shows up
on its `date` (add `date_precision: month` when only the month is known), with
its `image` (a screenshot, for the Flux only) or else its `cover_image`, and links to its own
page or app: no post needed, its text stays in one place.

**Friends on a video**: add `"with": ["nuance"]` to the entry that lists its id in
`src/data/youtube-channels.json`; it shows "avec nuance" (no need to run `npm run youtube`).

**YouTube channels in the Flux**: list them in `src/data/youtube-channels.json`
(an artist's file name, or a name; the channel's feed, and/or single `videos` by id;
videos to leave out), then
run `npm run youtube` and publish. It saves the latest videos to
`src/data/youtube.json` (title, date, the first paragraph of the description)
and their thumbnails to `public/images/youtube/`. An artist with videos there gets
an artist page listing them, and their name links to it in the Flux. Run it
again from time to time to bring in new videos: the build never goes to YouTube.

Posts by the community live in `src/content/posts/`, one `.md` (or `.mdx`) file
each. The file name is the address: `2027-01-15-mon-projet.md` →
`/flux/2027-01-15-mon-projet/`.

```yaml
---
title: "Mon projet"
title_en: "My project"                  # optional – title on the English site
type: projet                            # projet (default), report, news or galerie
lang: fr                                # language of the text: fr (default) or en
date: 2027-01-15
date_precision: month                   # optional – only the month is known: shows "janvier 2027"
authors: [crash-server]                 # file names from src/content/artists/, without .md
event: 2026-12-18-concert-shadok        # optional – file name from src/content/agenda/
projects: [webfoxdot-en-ligne]          # optional – file names from src/content/projects/
tools: [Strudel, Hydra]                 # optional – same as for events
with: [TOPLAP Karlsruhe]                # optional – friends named "avec …"; a name from the friend or
                                        #   worldwide links (src/lib/resources.ts) links to their site
summary: "One or two sentences."        # optional – shown in the Flux, and when the link is shared
summary_en: "…"                         # optional
cover_image: "/images/posts/x.webp"   # optional
photos: []                              # optional – same as for events, with photo_authors
---
The text, in Markdown: paragraphs, ## subtitles, [links](https://…), `code`,
![pictures](/images/posts/x.webp)…
```

- **One text, one language**: the English site shows the same text, with a note
  when it's in French. No need to translate a post.
- **Links both ways**: the post links to its authors, event and projects, and
  their pages list it under "Dans le flux". An artist who writes a post gets
  an artist page. A wrong file name in `authors`, `event` or `projects` stops the
  build, with the name in the error.
- **Announced, not written yet**: `coming: true` instead of `date`, and no text.
  It shows "à venir" until you remove `coming` and add the date and the text.
- Put pictures in `public/images/posts/`.
- **Photos in the text**: name the file `.mdx` instead of `.md`, then put a
  `<Galerie … />` line where the photos should go (alone, with a blank line
  before and after). Click a photo: full screen, as on event pages.

  ```
  <Galerie event="2026-12-18-concert-shadok" />                       all of an event's photos
  <Galerie event="2026-12-18-concert-shadok" by="aurelie-verdun" />   one photographer (a `match` of its photo_authors)
  <Galerie event="2026-12-18-concert-shadok" max={6} />               only the first 6
  <Galerie photos={["/images/posts/a.webp", "/images/posts/b.webp"]} caption="…" />   any pictures
  ```

  `<YouTube id="qbl1J0NPpSg" />` embeds a YouTube video (the id is the end of its address).

  Under an event's photos: a link to the event and the photographers' names.
  Photos hidden on the event stay hidden. The event's page lists the post under
  "Dans le flux". A wrong event name stops the build. In `.mdx`, `{`, `}` and
  `<` in the text need a backslash: `\{`.

## Presse & logos (Contact & soutien page, `/contact#presse`)

A press kit, a section of the Contact & soutien page (`src/components/PressKit.astro`),
linked from the footer and Nous inviter; the old `/media` address leads there. Event
photos and videos are on the event pages and in the Flux.

- **Text, photos, videos**: `src/data/press.json`.
  - `text` / `text_en`: the presentation to copy.
  - `photos`: `{ "src": "/images/…", "event": "<agenda file name>", "credit": "Name" }`;
    an empty `credit` shows none.
  - `videos`: `{ "id": "<YouTube id>", "credit": "nuance" }`; the video must be in
    `src/data/youtube.json` (see YouTube channels in the Flux).
- **Logos**: the `logos` list at the top of `src/components/PressKit.astro`,
  files in `public/downloads/logo/`.
- **Instagram posts**: paste post links into `src/data/instagram.json`, newest
  first. Each one is shown with Instagram's own embed:

  ```json
  "posts": [
    "https://www.instagram.com/p/ABC123xyz/",
    "https://www.instagram.com/reel/DEF456uvw/"
  ]
  ```

---

## Projects: open calls

A project can be an open call (compilation, residency…). Add a `deadline` and,
if useful, a short list of rules. Until the deadline has passed the card is shown
first, full width, with an "Appel ouvert · jusqu'au …" badge; afterwards it falls
back into the normal list.

```yaml
title_en: "English title"          # optional
deadline: 2027-01-31               # optional – date, no quotes
rules:                             # optional – shown as a list
  - "Live coding : son et image codés en direct"
rules_en:                          # optional
  - "Live coding: sound and image coded live"
```
