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

  The code is free: [fantomes.js](https://github.com/liveCodingStrasbourg/livecodingstrasbourg.github.io/blob/main/public/lab/fantomes.js), one page of JavaScript. Take it for your own rooms.
---
