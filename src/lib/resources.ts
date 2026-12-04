// Texts of the Lab page's resource sections (LabIndex.astro), in French and English: course and charter,
// live coding around the world, and the Strasbourg friend network. Tools (ours and external) come from the
// "tools" collection, projects from the "projects" collection.
export type LinkItem = { name: string; url: string; desc: string; tag?: string };

const docItemsFr: LinkItem[] = [
  {
    name: 'Introduction au live coding',
    tag: '8 chapitres',
    desc: 'Support de cours complet : définitions, histoire, cartographie des outils, scène strasbourgeoise, glitch art, feedback, Pure Data, culture libre.',
    url: '/ressources/cours-live-coding',
  },
  {
    name: 'Charte TOPLAP Strasbourg',
    tag: 'Règlement',
    desc: "Les valeurs et règles de vie de l'association : ouverture, partage, expérimentation, communauté.",
    url: '/ressources/charte',
  },
];

const docItemsEn: LinkItem[] = [
  {
    name: 'Introduction to live coding',
    tag: '8 chapters (FR)',
    desc: 'Full course material: definitions, history, tool landscape, the Strasbourg scene, glitch art, feedback, Pure Data, free/libre culture.',
    url: '/ressources/cours-live-coding',
  },
  {
    name: 'TOPLAP Strasbourg charter',
    tag: 'Charter',
    desc: "The association's values and ground rules: openness, sharing, experimentation, community.",
    url: '/en/ressources/charte',
  },
];

const worldFr: LinkItem[] = [
  { name: "Algorave", url: "https://algorave.com/", desc: "Le mouvement Algorave : des soirées où l'on danse sur de la musique et des visuels faits d'algorithmes, souvent live-codés. Agenda des évènements dans le monde." },
  { name: "TOPLAP", url: "https://toplap.org/", desc: "L'organisation internationale du live coding, née en 2004 : son manifeste, ses actualités et ses projets communs." },
  { name: "Nœuds TOPLAP", url: "https://toplap.org/nodes/", desc: "La liste des groupes locaux TOPLAP dans le monde, TOPLAP Strasbourg compris. Pour trouver la scène d'une autre ville." },
  { name: "Forum TOPLAP", url: "https://forum.toplap.org/", desc: "Le forum de la communauté : questions, annonces, idées et discussions autour du live coding." },
  { name: "ICLC", url: "https://iclc.toplap.org/", desc: "International Conference on Live Coding : la conférence de référence, entre recherche et performance, avec ses actes en ligne." },
  { name: "Live Coding: A User's Manual", url: "https://livecodingbook.toplap.org/", desc: "Le livre de référence sur le live coding (MIT Press), lisible gratuitement en ligne." },
  { name: "Eulerroom", url: "https://eulerroom.com/", desc: "Évènements et streams de live coding en ligne : marathons de performances et archives vidéo." },
  { name: "Uzu (Tidal Club)", url: "https://club.tidalcycles.org/", desc: "Le forum pour apprendre et partager des patterns avec TidalCycles, Strudel et leurs cousins." },
  { name: "Flok", url: "https://flok.cc/", desc: "Éditeur collaboratif dans le navigateur pour live-coder à plusieurs sur le même écran (Tidal, Strudel, Hydra…)." },
  { name: "Awesome Live Coding", url: "https://github.com/toplap/awesome-livecoding", desc: "La grande liste collaborative de TOPLAP : langages, outils, articles, vidéos, communautés." },
];

const worldEn: LinkItem[] = [
  { name: "Algorave", url: "https://algorave.com/", desc: "The Algorave movement: nights of dancing to music and visuals made from algorithms, often live-coded. A worldwide calendar of events." },
  { name: "TOPLAP", url: "https://toplap.org/", desc: "The international live coding organisation, founded in 2004: its manifesto, news and shared projects." },
  { name: "TOPLAP nodes", url: "https://toplap.org/nodes/", desc: "The list of local TOPLAP groups around the world, TOPLAP Strasbourg included. Find the scene in another city." },
  { name: "TOPLAP forum", url: "https://forum.toplap.org/", desc: "The community forum: questions, announcements, ideas and discussions around live coding." },
  { name: "ICLC", url: "https://iclc.toplap.org/", desc: "International Conference on Live Coding: the main conference, between research and performance, with proceedings online." },
  { name: "Live Coding: A User's Manual", url: "https://livecodingbook.toplap.org/", desc: "The reference book on live coding (MIT Press), free to read online." },
  { name: "Eulerroom", url: "https://eulerroom.com/", desc: "Online live coding events and streams: performance marathons and video archives." },
  { name: "Uzu (Tidal Club)", url: "https://club.tidalcycles.org/", desc: "The forum for learning and sharing patterns with TidalCycles, Strudel and friends." },
  { name: "Flok", url: "https://flok.cc/", desc: "A collaborative editor in the browser, to live code together on one screen (Tidal, Strudel, Hydra…)." },
  { name: "Awesome Live Coding", url: "https://github.com/toplap/awesome-livecoding", desc: "TOPLAP's big collaborative list: languages, tools, articles, videos, communities." },
];

const friendsFr: LinkItem[] = [
  { name: 'Le Shadok', url: 'https://shadok-strasbourg.eu/', desc: "Fabrique du numérique de l'Eurométropole. Lieu d'accueil historique des Chaos Labs et ateliers TOPLAP Strasbourg." },
  { name: 'Hackstub', url: 'https://hackstub.eu/', desc: "Hackerspace associatif strasbourgeois, culture du logiciel libre et éducation populaire critique aux technologies." },
  { name: 'La Semencerie', url: 'https://www.lasemencerie.org/', desc: "Entrepôt d'ateliers d'artistes en autogestion, ouvert en 2010, quartier Gare." },
  { name: 'Alsace Réseau Neutre', url: 'https://arn-fai.net/', desc: "Fournisseur d'accès associatif et neutre, promotion d'un internet libre et décentralisé." },
  { name: 'CLI — Coopérative Libre Informatique', url: 'https://www.cli.coop/', desc: "Coopérative strasbourgeoise d'informatique libre et éthique." },
  { name: 'La Quadrature du Net', url: 'https://www.laquadrature.net/', desc: "Association de défense des libertés fondamentales dans l'environnement numérique. Pas locale à Strasbourg, mais un allié naturel sur les enjeux de vie privée et de neutralité du net." },
];

const friendsEn: LinkItem[] = [
  { name: 'Le Shadok', url: 'https://shadok-strasbourg.eu/', desc: "The Eurométropole's digital factory. Longtime host venue for Chaos Labs and TOPLAP Strasbourg workshops." },
  { name: 'Hackstub', url: 'https://hackstub.eu/', desc: "Strasbourg's community hackerspace, free/libre software culture and critical popular education on technology." },
  { name: 'La Semencerie', url: 'https://www.lasemencerie.org/', desc: "Self-managed artist workshop warehouse, opened in 2010, near Strasbourg's train station." },
  { name: 'Alsace Réseau Neutre', url: 'https://arn-fai.net/', desc: "Non-profit, neutral internet service provider, promoting a free and decentralized internet." },
  { name: 'CLI — Coopérative Libre Informatique', url: 'https://www.cli.coop/', desc: "Strasbourg cooperative for free/libre and ethical IT." },
  { name: 'La Quadrature du Net', url: 'https://www.laquadrature.net/', desc: "French digital-rights advocacy group. Not Strasbourg-local, but a natural ally on privacy and net neutrality issues." },
];

export const docItems = (lang: 'fr' | 'en') => (lang === 'fr' ? docItemsFr : docItemsEn);
export const world = (lang: 'fr' | 'en') => (lang === 'fr' ? worldFr : worldEn);
export const friends = (lang: 'fr' | 'en') => (lang === 'fr' ? friendsFr : friendsEn);
