---
title: "webFoxDot en ligne"
title_en: "webFoxDot online"
interactive: true
period: "depuis 2026"
links:
  - label: "Jouer / Play"
    url: "/lab/webfoxdot/"
description: "FoxDot dans le navigateur, sans rien installer : le vrai moteur de SuperCollider (scsynth) tourne dans la page. Cliquez sur boot, écrivez d1 >> play(\"x-o-\"), Ctrl+Entrée. Développé par Crash Server ; ici en version solo, pour essayer et apprendre."
description_en: "FoxDot in the browser, nothing to install: SuperCollider's real engine (scsynth) runs inside the page. Click boot, type d1 >> play(\"x-o-\"), Ctrl+Enter. Developed by Crash Server; here as a solo version, to try and learn."
tech: |
  ### Le moteur

  webFoxDot (crashDot) traduit le code FoxDot (Python) en JavaScript pendant qu'on tape, et envoie les notes à scsynth, le serveur audio de SuperCollider compilé en WebAssembly (SuperSonic). Les 142 synthés et effets sont précompilés.

  ### La version du site

  Une version allégée (8,5 Mo) : le code de l'application, le moteur et les synthés. Les échantillons (batterie, etc.) sont ceux de [FoxDot](https://github.com/Qirky/FoxDot) (licence CC BY-SA 4.0), servis par le site lui-même et chargés au premier usage de chaque lettre. Le bouton « share » de l'application met le code dans le lien : on le partage comme un message.

  ### Limites

  Pas de jams à plusieurs ni de « galaxy » : il leur faut un serveur, que cette version n'a pas. Testé surtout avec Chrome.

  Licence GPL-3.0.
---
