---
title: "IBNIZ en direct"
title_en: "IBNIZ live"
interactive: true
period: "depuis 2026"
links:
  - label: "Jouer / Play"
    url: "/lab/ibniz"
  - label: "Guide IBNIZ (FR)"
    url: "/ressources/ibniz"
  - label: "IBNIZ guide (EN)"
    url: "/en/resources/ibniz"
description: "IBNIZ, la machine de viznut qui fabrique image et son avec quelques caractères, directement dans le navigateur. On tape, l'image change à chaque frappe, et le lien de la page contient le programme : on le partage comme un message. Aussi en cadavre exquis, où chacun·e ajoute quelques caractères."
description_en: "IBNIZ, viznut's machine that makes image and sound from a few characters, right in the browser. You type, the image changes with every keystroke, and the page address holds the program: share it like a message. Also as an exquisite corpse, where everyone adds a few characters."
tech: |
  ### Le moteur

  Le site utilise [jibniz](https://github.com/flupe/jibniz), une version JavaScript d'IBNIZ écrite par flupe (licence MIT), servie par le site lui-même depuis `/lab/vendor/`. Chaque caractère du programme est traduit en un petit morceau de JavaScript fixe, puis l'ensemble est exécuté pour chacun des 65 536 pixels de l'image (256 × 256), 60 fois par seconde. La pile sert directement d'image : la valeur laissée par chaque pixel est sa couleur (en YUV, comme dans IBNIZ).

  ### Ce que nous avons changé

  Quelques corrections, marquées `TOPLAP` dans le fichier : un bug d'affichage, le son qui démarre coupé (on l'allume d'un clic), et une limite de calcul. Un programme qui boucle à l'infini (`[1]`) s'arrête après 4 096 sauts par pixel et 4 millions par image, au lieu de bloquer la page.

  ### Le lien

  Le programme et le mode vidéo sont écrits dans l'adresse de la page, après `#` : `#c=^xp&m=TYX`. Rien n'est envoyé à un serveur. C'est le même format que la démo de jibniz, donc les liens marchent dans les deux sens.

  ### Limites

  Le son est approximatif : jibniz calcule une seconde de son d'un coup, à une fréquence un peu différente de celle d'IBNIZ. Les programmes très lourds (Mandelbrot) peuvent ralentir. Pour l'expérience complète, installez [IBNIZ](http://viznut.fi/ibniz/).
date: 2026-12-12
image: "/images/lab/ibniz.webp"
---
