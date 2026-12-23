---
title: "Cadavre exquis codé"
title_en: "Coded exquisite corpse"
series: "cadavre-exquis"
order: 4
interactive: true
period: "depuis 2026"
links:
  - label: "Jouer / Play"
    url: "/lab/cadavre"
description: "Une œuvre qui n'existe que dans les liens qu'on se passe : un morceau (Strudel), une image (Hydra), un programme IBNIZ, un poème ou un dessin en pixels. Chaque personne ajoute sa ligne ou sa case, puis transmet le lien : l'œuvre grandit de main en main, sans serveur, et chaque lien garde sa propre version. La suite numérique de nos cadavres exquis sonores."
description_en: "A work that only exists in the links people pass on: a piece of music (Strudel), an image (Hydra), an IBNIZ program, a poem or a pixel drawing. Each person adds a line or a cell, then shares the link: the work grows from hand to hand, with no server, and every link keeps its own version. The digital follow-up to our sound cadavres exquis."
tech: |
  ### Toute l'œuvre tient dans le lien

  Il n'y a ni base de données ni serveur : le site est un simple site statique. Le cadavre entier (son type, son titre, et chaque ligne avec son pseudo) est rangé dans l'adresse, après `#p=`. C'est un petit objet JSON, par exemple `{"v":2,"m":"pixels","t":"Atelier","l":[["","2,2:0220222222220220"]]}`, converti en UTF-8 puis en base64 « url » pour pouvoir voyager dans un lien. La partie après `#` n'est jamais envoyée au serveur : elle reste dans votre navigateur.

  Ajouter sa part fabrique un nouveau lien ; l'ancien existe toujours. Une même œuvre peut donc avoir plusieurs branches, comme un arbre, et personne ne peut effacer la version d'un·e autre.

  ### Un lecteur enfermé dans un bac à sable

  Un lien peut contenir du code écrit par n'importe qui. Le lecteur tourne donc dans une `iframe` avec l'attribut `sandbox="allow-scripts allow-forms"`, sans `allow-same-origin` : pour le navigateur, c'est une origine anonyme, qui ne peut lire ni la page autour, ni ses cookies, ni son stockage. Le lecteur ne parle au site que par `postMessage`, pour dire sa hauteur et donner le nouveau lien. En deuxième barrière, les lignes qui contiennent des mots comme `window`, `document`, `fetch` ou `eval` sont refusées.

  ### Quatre façons de jouer

  Son : toutes les lignes sont réunies dans un `stack(...)` et jouées ensemble par [Strudel](https://strudel.cc/learn/), avec les échantillons de la collection Dirt de TidalCycles. Une ligne n'est acceptée que si elle joue vraiment.

  Image : la première ligne est une source [Hydra](https://hydra.ojack.xyz) (`osc(20, 0.1, 0.8)`), chaque personne ajoute une transformation à la chaîne (`.kaleid(4)`, `.modulate(noise(3))`…), puis `.out()` l'affiche.

  Texte : le poème est lu à voix haute par la synthèse vocale du navigateur (Web Speech API), sans rien installer.

  Pixels : l'image fait 6×6 cases de 4×4 pixels. Une case s'écrit `colonne,ligne:` suivi de 16 chiffres de 0 à 7, un par pixel, chaque chiffre étant une couleur d'une palette de 8. Une case déjà prise ne peut plus être redessinée.

  ### Petits détails

  Strudel et Hydra ne sont chargés que quand on appuie sur Jouer, depuis le site lui-même (`/lab/vendor/`), sans passer par un CDN. Les sons de Strudel, eux, viennent de dépôts publics sur GitHub. « Rejouer la construction » refait l'œuvre ligne après ligne. Le QR code du lien est calculé dans le navigateur. Limites : 140 caractères par ligne, 24 lignes (36 cases pour les pixels).

  Le code est libre et lisible : [le lecteur](https://github.com/liveCodingStrasbourg/livecodingstrasbourg.github.io/blob/main/public/lab/cadavre-app.html) et [la page](https://github.com/liveCodingStrasbourg/livecodingstrasbourg.github.io/blob/main/src/components/CadavrePage.astro). Reprenez-le, modifiez-le, faites-en un autre jeu.
tech_en: |
  ### The whole work fits in the link

  There is no database and no server: the site is a plain static site. The whole piece (its kind, its title, and every line with its nickname) is stored in the address, after `#p=`. It is a small JSON object, for example `{"v":2,"m":"pixels","t":"Workshop","l":[["","2,2:0220222222220220"]]}`, turned into UTF-8 then "url" base64 so it can travel in a link. The part after `#` is never sent to the server: it stays in your browser.

  Adding your part makes a new link; the old one still exists. One piece can therefore branch like a tree, and nobody can erase someone else's version.

  ### A player locked in a sandbox

  A link can contain code written by anyone. So the player runs in an `iframe` with `sandbox="allow-scripts allow-forms"` and no `allow-same-origin`: to the browser it is an anonymous origin that can read neither the page around it, nor its cookies, nor its storage. It only talks to the site through `postMessage`, to report its height and hand over the new link. As a second barrier, lines containing words like `window`, `document`, `fetch` or `eval` are refused.

  ### Four ways to play

  Sound: all lines are gathered in a `stack(...)` and played together by [Strudel](https://strudel.cc/learn/), with samples from TidalCycles' Dirt collection. A line is only accepted if it actually plays.

  Image: the first line is a [Hydra](https://hydra.ojack.xyz) source (`osc(20, 0.1, 0.8)`), each person adds a transformation to the chain (`.kaleid(4)`, `.modulate(noise(3))`…), then `.out()` shows it.

  Text: the poem is read aloud by the browser's speech synthesis (Web Speech API), nothing to install.

  Pixels: the image is 6×6 cells of 4×4 pixels. A cell is written `column,row:` followed by 16 digits from 0 to 7, one per pixel, each digit being a colour from a palette of 8. A cell that is taken cannot be redrawn.

  ### Small details

  Strudel and Hydra are only loaded when you press Play, from the site itself (`/lab/vendor/`), without a CDN. Strudel's sounds come from public repositories on GitHub. "Rejouer la construction" rebuilds the piece line by line. The link's QR code is computed in the browser. Limits: 140 characters per line, 24 lines (36 cells for pixels).

  The code is free and readable: [the player](https://github.com/liveCodingStrasbourg/livecodingstrasbourg.github.io/blob/main/public/lab/cadavre-app.html) and [the page](https://github.com/liveCodingStrasbourg/livecodingstrasbourg.github.io/blob/main/src/components/CadavrePage.astro). Take it, change it, make another game out of it.
date: 2026-11-01
image: "/images/lab/cadavre.webp"
---
