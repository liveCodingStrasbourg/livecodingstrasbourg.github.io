// Texts of the Lab page's resource sections (LabIndex.astro), in French and English: course and charter,
// live coding around the world (international community, groups near us), and the Strasbourg link directory
// (friend venues and collectives, musiques actuelles). Tools (ours and external) come from the
// "tools" collection, projects from the "projects" collection.
export type LinkItem = { name: string; url?: string; desc: string; tag?: string };   // no url: a card without a link

const docItemsFr: LinkItem[] = [
  {
    name: 'Introduction au live coding',
    tag: '8 chapitres',
    desc: 'Support de cours complet : définitions, histoire, cartographie des outils, scène strasbourgeoise, glitch art, feedback, Pure Data, culture libre.',
    url: '/ressources/cours-live-coding',
  },
  {
    name: 'IBNIZ pour débutant·es',
    tag: 'Guide',
    desc: "Image et son avec quelques caractères de code : la pile, les instructions de base, cinq programmes à essayer, les commandes de l'éditeur.",
    url: '/ressources/ibniz',
  },
  {
    name: 'Charte TOPLAP Strasbourg',
    tag: 'Règlement',
    desc: "Les valeurs et règles de vie de l'association : ouverture, partage, expérimentation, communauté.",
    url: '/charte',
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
    name: 'IBNIZ for beginners',
    tag: 'Guide',
    desc: 'Image and sound from a few characters of code: the stack, the basic instructions, five programs to try, the editor keys.',
    url: '/en/resources/ibniz',
  },
  {
    name: 'TOPLAP Strasbourg charter',
    tag: 'Charter',
    desc: "The association's values and ground rules: openness, sharing, experimentation, community.",
    url: '/en/charter',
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
  { name: "Le Diamant d'Or", desc: "Lieu de vie." },
  { name: 'nuance', url: 'https://www.nuancestudio.fr', desc: "Projet audiovisuel et label basé à Strasbourg, où musique électronique et art numérique audioréactif se rencontrent pour des expériences immersives. A filmé des Chaos Labs." },
  { name: 'Alsace Réseau Neutre', url: 'https://arn-fai.net/', desc: "Fournisseur d'accès associatif et neutre, promotion d'un internet libre et décentralisé." },
  { name: 'CLI — Coopérative Libre Informatique', url: 'https://www.cli.coop/', desc: "Coopérative strasbourgeoise d'informatique libre et éthique." },
  { name: 'La Quadrature du Net', url: 'https://www.laquadrature.net/', desc: "Association de défense des libertés fondamentales dans l'environnement numérique. Pas locale à Strasbourg, mais un allié naturel sur les enjeux de vie privée et de neutralité du net." },
  // Festivals where Crash Server played (crashserver.fr/events)
  { name: "Merci Beaucoup Festival", url: "https://www.festivalenfrance.com/festival/merci-beaucoup-festival", desc: "Festival de musiques électroniques à Strasbourg, chaque mois de mai depuis 2016. Crash Server y a joué en 2025.", tag: "Festival" },
  { name: "Cosmik Festival", url: "https://crashserver.fr/events/cosmik-festival-secret-place-alsace-fr-23-aug-2019", desc: "Deux jours de musique non-stop dans un lieu secret en Alsace. Crash Server y a joué en 2019, à 6h30 du matin.", tag: "Festival" },
];

const friendsEn: LinkItem[] = [
  { name: 'Le Shadok', url: 'https://shadok-strasbourg.eu/', desc: "The Eurométropole's digital factory. Longtime host venue for Chaos Labs and TOPLAP Strasbourg workshops." },
  { name: 'Hackstub', url: 'https://hackstub.eu/', desc: "Strasbourg's community hackerspace, free/libre software culture and critical popular education on technology." },
  { name: 'La Semencerie', url: 'https://www.lasemencerie.org/', desc: "Self-managed artist workshop warehouse, opened in 2010, near Strasbourg's train station." },
  { name: "Le Diamant d'Or", desc: "A living space." },
  { name: 'nuance', url: 'https://www.nuancestudio.fr', desc: "Audiovisual project and label based in Strasbourg, where electronic music and audioreactive digital art come together in immersive experiences. Has filmed Chaos Labs." },
  { name: 'Alsace Réseau Neutre', url: 'https://arn-fai.net/', desc: "Non-profit, neutral internet service provider, promoting a free and decentralized internet." },
  { name: 'CLI — Coopérative Libre Informatique', url: 'https://www.cli.coop/', desc: "Strasbourg cooperative for free/libre and ethical IT." },
  { name: 'La Quadrature du Net', url: 'https://www.laquadrature.net/', desc: "French digital-rights advocacy group. Not Strasbourg-local, but a natural ally on privacy and net neutrality issues." },
  // Festivals where Crash Server played (crashserver.fr/events)
  { name: "Merci Beaucoup Festival", url: "https://www.festivalenfrance.com/festival/merci-beaucoup-festival", desc: "An electronic music festival in Strasbourg, every May since 2016. Crash Server played there in 2025.", tag: "Festival" },
  { name: "Cosmik Festival", url: "https://crashserver.fr/events/cosmik-festival-secret-place-alsace-fr-23-aug-2019", desc: "Two days of non-stop music at a secret place in Alsace. Crash Server played there in 2019, at 6:30 in the morning.", tag: "Festival" },
];

const chatFr: LinkItem[] = [
  { name: "Discord TOPLAP", url: "https://discord.gg/D4Enr5u7Rp", desc: "Le serveur Discord de la communauté TOPLAP : discussions, entraide et annonces, en anglais surtout." },
  { name: "TOPLAP Social", url: "https://social.toplap.org/", desc: "L'instance Mastodon de la communauté live coding, où beaucoup de groupes et d'artistes publient." },
  { name: "Liste livecode", url: "https://we.lurk.org/postorius/lists/livecode.we.lurk.org/", desc: "La liste de diffusion historique du live coding, hébergée par lurk.org." },
];

const chatEn: LinkItem[] = [
  { name: "TOPLAP Discord", url: "https://discord.gg/D4Enr5u7Rp", desc: "The TOPLAP community's Discord server: discussions, help and announcements, mostly in English." },
  { name: "TOPLAP Social", url: "https://social.toplap.org/", desc: "The live coding community's Mastodon instance, where many groups and artists post." },
  { name: "livecode list", url: "https://we.lurk.org/postorius/lists/livecode.we.lurk.org/", desc: "The long-running live coding mailing list, hosted by lurk.org." },
];

const nearFr: LinkItem[] = [
  { name: "TOPLAP Karlsruhe", url: "https://toplap-ka.de/", desc: "Les voisins d'outre-Rhin : la communauté live coding de Karlsruhe, ses soirées et ses jams." },
  { name: "Cookie Collective", url: "https://cookie.paris/", desc: "Collectif parisien d'artistes de la création en temps réel : live coding, demoscene, mapping, jeux vidéo, installations." },
  { name: "TOPLAP Rennes", url: "https://toplap-rennes.fr/", desc: "Le groupe TOPLAP de Rennes : ateliers, soirées et algoraves en Bretagne." },
  { name: "Ordinateur dans la tête", url: "https://ordinateurdanslatete.bandcamp.com/", desc: "Le nœud TOPLAP de Lyon : musiques live-codées, à écouter sur leur Bandcamp." },
];

const nearEn: LinkItem[] = [
  { name: "TOPLAP Karlsruhe", url: "https://toplap-ka.de/", desc: "Our neighbours across the Rhine: the Karlsruhe live coding community, its nights and jams." },
  { name: "Cookie Collective", url: "https://cookie.paris/", desc: "A Paris collective of real-time digital artists: live coding, demoscene, mapping, video games, installations." },
  { name: "TOPLAP Rennes", url: "https://toplap-rennes.fr/", desc: "The Rennes TOPLAP group: workshops, nights and algoraves in Brittany." },
  { name: "Ordinateur dans la tête", url: "https://ordinateurdanslatete.bandcamp.com/", desc: "The Lyon TOPLAP node: live-coded music, to listen to on their Bandcamp." },
];

const musicFr: LinkItem[] = [
  { name: "La Laiterie (Artefact)", url: "https://www.artefact.org/", desc: "Artefact gère et programme depuis 1994 les salles de musiques actuelles de la ville, dont La Laiterie." },
  { name: "Espace Django", url: "https://www.espacedjango.eu/", desc: "Salle de concerts du Neuhof : programmation, action culturelle et accompagnement d'artistes." },
  { name: "L'Ososphère", url: "https://www.ososphere.org/", desc: "Évènements autour des cultures électroniques et numériques à Strasbourg." },
  { name: "Pelpass", url: "https://www.pelpass.net/", desc: "Festival de découvertes au Jardin des Deux Rives, et toute une saison de concerts et de spectacles." },
  { name: "Molodoï", url: "https://www.molodoi.net/", desc: "Centre autonome jeunes : salle culturelle et sociale autogérée, concerts et soirées." },
  { name: "FEDELIMA", url: "https://www.fedelima.org/", desc: "Fédération nationale des lieux de musiques actuelles : plus de 150 lieux en France." },
  // Festivals where Crash Server played (crashserver.fr/events)
  { name: "Algorave Lyon", url: "https://grrrndzero.org/index.php/2773-sam-02-05-algorave", desc: "La grande nuit du live coding à Grrrnd Zero (Lyon) : 46 artistes de 18h à 6h en 2026. Crash Server y a joué en 2023, 2024, 2025 et 2026.", tag: "Festival" },
  { name: "Algorave Karlsruhe", url: "https://crashserver.fr/events/algorave-Jubez-karlsruhe-21-november-2026", desc: "Algorave au Jubez, à Karlsruhe. Crash Server y a joué en novembre 2026.", tag: "Festival" },
  { name: "Algorave Riga", url: "https://crashserver.fr/events/algorave-Riga-suns-studio-15-november-2026", desc: "Algorave au Suns Studio, à Riga (Lettonie), suivie d'un atelier-concert au Kaņepes Kultūras centrs. Crash Server y a joué en novembre 2026.", tag: "Festival" },
  { name: "Superexstatic", url: "https://crashserver.fr/events/superexstatic-2-chateau-saint-martin-montieramey-05-september-2026", desc: "Micro festival de théâtre et de musique au Château Saint-Martin, à Montiéramey (près de Troyes). Crash Server y a joué en 2026.", tag: "Festival" },
  { name: "Uroboros Festival", url: "https://www.uroboros.design/uroboros-live-coding-session", desc: "Festival de Prague, en ligne en 2020, avec une session de live coding. Crash Server y a joué.", tag: "Festival" },
  { name: "Endless Festival", url: "https://crashserver.fr/events/endless-festival-live-streaming-05-dec-2020", desc: "48 heures de festival en streaming non-stop. Crash Server y a joué en 2020.", tag: "Festival" },
];

const musicEn: LinkItem[] = [
  { name: "La Laiterie (Artefact)", url: "https://www.artefact.org/", desc: "Since 1994, Artefact has run and programmed the city's contemporary music venues, including La Laiterie." },
  { name: "Espace Django", url: "https://www.espacedjango.eu/", desc: "A concert venue in the Neuhof district: programming, cultural outreach and support for artists." },
  { name: "L'Ososphère", url: "https://www.ososphere.org/", desc: "Events around electronic and digital cultures in Strasbourg." },
  { name: "Pelpass", url: "https://www.pelpass.net/", desc: "A discovery festival at the Jardin des Deux Rives, and a whole season of concerts and shows." },
  { name: "Molodoï", url: "https://www.molodoi.net/", desc: "A self-managed youth centre: cultural and social venue, concerts and parties." },
  { name: "FEDELIMA", url: "https://www.fedelima.org/", desc: "The national federation of contemporary music venues: over 150 venues across France." },
  // Festivals where Crash Server played (crashserver.fr/events)
  { name: "Algorave Lyon", url: "https://grrrndzero.org/index.php/2773-sam-02-05-algorave", desc: "The big live coding night at Grrrnd Zero (Lyon): 46 artists from 6pm to 6am in 2026. Crash Server played there in 2023, 2024, 2025 and 2026.", tag: "Festival" },
  { name: "Algorave Karlsruhe", url: "https://crashserver.fr/events/algorave-Jubez-karlsruhe-21-november-2026", desc: "An Algorave at Jubez, in Karlsruhe. Crash Server played there in November 2026.", tag: "Festival" },
  { name: "Algorave Riga", url: "https://crashserver.fr/events/algorave-Riga-suns-studio-15-november-2026", desc: "An Algorave at Suns Studio, in Riga (Latvia), followed by a workshop-concert at Kaņepes Kultūras centrs. Crash Server played there in November 2026.", tag: "Festival" },
  { name: "Superexstatic", url: "https://crashserver.fr/events/superexstatic-2-chateau-saint-martin-montieramey-05-september-2026", desc: "A micro festival of theatre and music at Château Saint-Martin, in Montiéramey (near Troyes). Crash Server played there in 2026.", tag: "Festival" },
  { name: "Uroboros Festival", url: "https://www.uroboros.design/uroboros-live-coding-session", desc: "A Prague festival, online in 2020, with a live coding session. Crash Server played there.", tag: "Festival" },
  { name: "Endless Festival", url: "https://crashserver.fr/events/endless-festival-live-streaming-05-dec-2020", desc: "48 hours of non-stop streamed festival. Crash Server played there in 2020.", tag: "Festival" },
];

export const docItems = (lang: 'fr' | 'en') => (lang === 'fr' ? docItemsFr : docItemsEn);
export type LinkGroup = { label: string; items: LinkItem[] };
/** "Live coding worldwide": the international community (its sites, then where to talk), then groups near us. */
export const world = (lang: 'fr' | 'en'): LinkGroup[] => lang === 'fr'
  ? [{ label: 'Communauté internationale', items: [...worldFr, ...chatFr] }, { label: 'Près de chez nous', items: nearFr }]
  : [{ label: 'International community', items: [...worldEn, ...chatEn] }, { label: 'Near us', items: nearEn }];
/** The Strasbourg link directory: friend venues and collectives, then contemporary music (musiques actuelles). */
export const friends = (lang: 'fr' | 'en'): LinkGroup[] => lang === 'fr'
  ? [{ label: 'Lieux et collectifs amis', items: friendsFr }, { label: 'Musiques actuelles', items: musicFr }]
  : [{ label: 'Friend venues and collectives', items: friendsEn }, { label: 'Contemporary music venues', items: musicEn }];
