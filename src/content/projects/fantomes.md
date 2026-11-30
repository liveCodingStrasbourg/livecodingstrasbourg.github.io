---
title: "Fantômes"
title_en: "Ghosts"
interactive: true
period: "depuis 2026"
links:
  - label: "Entrer / Enter"
    url: "/lab/fantomes"
description: "Les visiteurs présents en même temps sur la page deviennent des pixels qui se voient, jouent ensemble sur une horloge commune et peuvent échanger quelques mots qui s'effacent. Connexion directe entre navigateurs, rien n'est enregistré — quand on part, la trace disparaît. Une petite jam accidentelle, et peut-être un jour un dispositif pour les Chaos Labs."
description_en: "Visitors on the page at the same moment become pixels that see each other, play together on a shared clock and can exchange a few words that fade away. Browsers connect directly, nothing is recorded — when you leave, your trace is gone. A tiny accidental jam, and maybe one day a device for the Chaos Labs."
tech: |
  ### Des navigateurs qui se parlent directement

  Il n'y a pas de serveur TOPLAP derrière Fantômes. Les navigateurs des personnes présentes se connectent directement entre eux, en pair-à-pair, grâce à WebRTC, la technologie des appels vidéo dans le navigateur. Pour se trouver la première fois, ils ont besoin d'un lieu de rendez-vous : la bibliothèque [Trystero](https://github.com/dmotz/trystero) utilise pour cela des relais publics du réseau [Nostr](https://nostr.com). Chaque navigateur y annonce qu'il entre dans la salle `fantomes` (ou `fantomes-nom` pour une salle privée, le nom venant de l'adresse après `#`), les autres répondent, puis la connexion directe s'établit et les relais ne servent plus.

  ### Ce qui circule

  Trois messages seulement : `move`, votre position (deux nombres entre 0 et 1), envoyée au plus toutes les 50 ms ; `hi`, votre instrument ; `say`, un mot de 80 caractères au plus, un toutes les 2 secondes, qui s'efface après 8 secondes. Rien n'est enregistré nulle part : quand vous fermez la page, vous disparaissez. Comme pour toute connexion directe, les navigateurs connectés connaissent l'adresse IP les uns des autres.

  ### Une horloge commune sans chef d'orchestre

  Pour jouer ensemble, il faut le même tempo. Plutôt que d'envoyer un top, chaque navigateur lit sa propre horloge (`Date.now()`) : les ordinateurs sont tous réglés sur l'heure mondiale à quelques millisecondes près. La musique est en croches à 112 BPM, soit un pas toutes les 267,86 ms (60 000 / 112 / 2) : le pas en cours est `Math.floor(Date.now() / 267.86)`, le même partout. Chaque note est ensuite programmée à l'instant exact avec la Web Audio API.

  ### Le son et l'image

  Votre position horizontale choisit la note, dans une gamme pentatonique sur deux octaves ; la position verticale ouvre ou ferme un filtre passe-bas (de 300 à 3 800 Hz). Plus vous bougez, plus vous jouez fort et souvent : un fantôme immobile s'éteint peu à peu, un fantôme agité joue à chaque pas. Chaque note est un oscillateur (triangle, carré, scie ou sinus) avec une attaque de 8 ms et une chute de 350 ms. À l'écran, tout est aligné sur une grille de pixels de 10 px, comme le logo ; chaque fantôme laisse une traîne de 24 positions qui s'estompe, et sa couleur est calculée à partir de son identifiant.

  ### Questions éthiques : de quoi dépend Fantômes ?

  « Sans serveur » ne veut pas dire « sans personne ». Fantômes s'appuie sur des services tenus par d'autres. L'hébergement du site, GitHub Pages (Microsoft), reçoit les visites comme pour toute page web. jsDelivr (via `esm.run`) sert le code de Trystero à chaque visite : si ce service tombait ou était compromis, Fantômes ne marcherait plus, ou exécuterait autre chose. La version est figée (`trystero@0.26.0`), mais son contenu n'est pas vérifié par une empreinte. Une trentaine de relais Nostr publics, tenus bénévolement, servent de lieu de rendez-vous ; quelques-uns sont contactés à chaque visite. Certains limitent le trafic ou disparaissent, d'où une connexion parfois lente. Enfin, des serveurs STUN de Google et de Cloudflare aident chaque navigateur à connaître sa propre adresse publique, pour ouvrir la connexion directe.

  Il n'y a pas de serveur de secours (TURN) : sur certains réseaux très fermés (entreprise, certains forfaits mobiles), deux navigateurs peuvent ne jamais réussir à se joindre.

  ### Quelles données circulent, et qui les voit ?

  Les relais Nostr voient votre adresse IP (comme tout site que vous visitez), l'heure, et les annonces de connexion. Ces annonces sont chiffrées (AES-GCM), mais avec une clé calculée à partir du nom de l'application et de la salle, qui sont écrits dans le code public : c'est une protection contre la lecture au passage, pas un secret. Elles contiennent ce qu'il faut pour se connecter, dont des adresses IP.

  Les serveurs STUN voient votre adresse IP. Les autres fantômes reçoivent votre position, votre instrument, vos mots, et votre adresse IP, connexion directe oblige. Ce qui passe entre navigateurs est chiffré par WebRTC (DTLS).

  Personne ne reçoit de nom, de compte, de cookie, ni le son de votre micro ou l'image de votre caméra : Fantômes ne les demande jamais. Le site n'a pas d'outil de mesure d'audience, et TOPLAP Strasbourg n'enregistre rien. Pour plus de discrétion : une salle privée limite qui vous croise, et un VPN cache votre adresse IP aux autres.

  ### Et la modération ?

  Les mots s'affichent chez tout le monde, sans filtre et sans archive : il n'y a personne pour modérer, et rien à signaler après coup. C'est le revers de l'absence de serveur. Les seules limites sont techniques : 80 caractères, un message toutes les 2 secondes, effacé après 8 secondes. Pour un atelier ou un groupe, mieux vaut une salle privée.

  ### Combien ça coûte ?

  Pour TOPLAP Strasbourg : rien. L'hébergement est gratuit et le travail des relais est offert par d'autres. C'est une forme de commun, qui peut disparaître si ces bénévoles arrêtent. L'énergie dépensée est surtout celle de vos appareils : quelques dizaines de petits messages par seconde, un son de synthèse et un dessin redessiné à chaque image. L'alternative serait un petit serveur à nous, pour quelques euros par mois : plus de contrôle, une modération possible, mais une machine à entretenir et des données qui passeraient par nous.

  Le code est libre : [fantomes.js](https://github.com/liveCodingStrasbourg/livecodingstrasbourg.github.io/blob/main/public/lab/fantomes.js), une seule page de JavaScript. Reprenez-le pour vos propres salles.
tech_en: |
  ### Browsers talking directly

  There is no TOPLAP server behind Ghosts. The browsers of the people on the page connect directly to each other, peer to peer, with WebRTC, the technology behind video calls in the browser. To find each other the first time they need a meeting point: the [Trystero](https://github.com/dmotz/trystero) library uses public relays of the [Nostr](https://nostr.com) network for that. Each browser announces there that it enters the room `fantomes` (or `fantomes-name` for a private room, the name coming from the address after `#`), the others answer, then the direct connection is made and the relays are no longer used.

  ### What travels

  Only three messages: `move`, your position (two numbers between 0 and 1), sent at most every 50 ms; `hi`, your instrument; `say`, a word of at most 80 characters, one every 2 seconds, gone after 8 seconds. Nothing is recorded anywhere: when you close the page, you vanish. As with any direct connection, connected browsers know each other's IP address.

  ### A shared clock with no conductor

  Playing together needs the same tempo. Instead of sending a beat, each browser reads its own clock (`Date.now()`): computers are all set to world time to within a few milliseconds. The music is in eighth notes at 112 BPM, one step every 267.86 ms (60,000 / 112 / 2): the current step is `Math.floor(Date.now() / 267.86)`, the same everywhere. Each note is then scheduled at the exact moment with the Web Audio API.

  ### Sound and image

  Your horizontal position picks the note, in a pentatonic scale over two octaves; the vertical position opens or closes a low-pass filter (300 to 3,800 Hz). The more you move, the louder and more often you play: a still ghost slowly fades, a restless one plays on every step. Each note is an oscillator (triangle, square, saw or sine) with an 8 ms attack and a 350 ms decay. On screen everything snaps to a 10 px pixel grid, like the logo; each ghost leaves a fading trail of 24 positions, and its colour is computed from its id.

  ### Ethical questions: what does Ghosts depend on?

  "Serverless" doesn't mean "nobody". Ghosts relies on services run by others. The site's host, GitHub Pages (Microsoft), receives the visits like any web page. jsDelivr (through `esm.run`) serves Trystero's code on every visit: if that service went down or were compromised, Ghosts would stop working, or run something else. The version is pinned (`trystero@0.26.0`), but its content isn't checked against a hash. About thirty public Nostr relays, run by volunteers, act as the meeting point; a few of them are contacted on each visit. Some rate-limit or disappear, hence a sometimes slow connection. Finally, STUN servers from Google and Cloudflare help each browser learn its own public address, to open the direct connection.

  There is no fallback server (TURN): on some very locked-down networks (companies, some mobile plans), two browsers may never manage to reach each other.

  ### What data travels, and who sees it?

  Nostr relays see your IP address (like any site you visit), the time, and the connection announcements. Those announcements are encrypted (AES-GCM), but with a key derived from the app and room names, which are written in the public code: it protects against casual reading, it isn't a secret. They contain what's needed to connect, including IP addresses.

  STUN servers see your IP address. The other ghosts receive your position, your instrument, your words, and your IP address, since the connection is direct. What travels between browsers is encrypted by WebRTC (DTLS).

  Nobody receives a name, an account, a cookie, or your microphone or camera: Ghosts never asks for them. The site has no audience tracking, and TOPLAP Strasbourg records nothing. For more discretion: a private room limits who you meet, and a VPN hides your IP address from the others.

  ### What about moderation?

  Words show up for everyone, unfiltered and unarchived: there is nobody to moderate, and nothing to report afterwards. That's the other side of having no server. The only limits are technical: 80 characters, one message every 2 seconds, erased after 8 seconds. For a workshop or a group, a private room is better.

  ### What does it cost?

  For TOPLAP Strasbourg: nothing. Hosting is free and the relays' work is offered by others. It's a kind of commons, which can vanish if those volunteers stop. The energy used is mostly your own devices': a few dozen small messages per second, a synthesised sound and a drawing redrawn every frame. The alternative would be a small server of our own, for a few euros a month: more control, moderation possible, but a machine to maintain and data passing through us.

  The code is free: [fantomes.js](https://github.com/liveCodingStrasbourg/livecodingstrasbourg.github.io/blob/main/public/lab/fantomes.js), one page of JavaScript. Take it for your own rooms.
---
