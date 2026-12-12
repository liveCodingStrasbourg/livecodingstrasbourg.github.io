---
title: "webFoxDot en ligne"
title_en: "webFoxDot online"
interactive: true
period: "depuis 2026"
links:
  - label: "Jouer / Play"
    url: "/lab/webfoxdot/"
description: "FoxDot dans le navigateur, sans rien installer : le vrai moteur de SuperCollider (scsynth) tourne dans la page. Cliquez sur boot, écrivez d1 >> play(\"x-o-\"), Ctrl+Entrée. Développé par Crash Server et Svdk ; ici en version solo, pour essayer et apprendre."
description_en: "FoxDot in the browser, nothing to install: SuperCollider's real engine (scsynth) runs inside the page. Click boot, type d1 >> play(\"x-o-\"), Ctrl+Enter. Developed by Crash Server and Svdk; here as a solo version, to try and learn."
tech: |
  ### Le moteur

  webFoxDot (crashDot) traduit le code FoxDot (Python) en JavaScript pendant qu'on tape, et envoie les notes à scsynth, le serveur audio de SuperCollider compilé en WebAssembly (SuperSonic). Les 142 synthés et effets sont précompilés.

  ### La version du site

  Une version allégée (8,5 Mo) : le code de l'application, le moteur et les synthés. Les échantillons (batterie, etc.) sont ceux de [FoxDot](https://github.com/Qirky/FoxDot) (licence CC BY-SA 4.0), servis par le site lui-même et chargés au premier usage de chaque lettre.

  ### Licence

  Logiciel libre sous [GPL-3.0 ou ultérieure](/lab/webfoxdot/LICENSE.txt), comme SuperCollider (scsynth) et la version de SuperSonic qu'il embarque. Synthés de Sonic Pi sous licence MIT, échantillons de FoxDot sous CC BY-SA 4.0 ([détails](/lab/webfoxdot/THIRD-PARTY-NOTICES.txt)).

  ### Soutenir

  crashDot est développé par [Crash Server](https://crashserver.fr) et [Svdk](https://svdk.fr), qui y passent beaucoup de temps. Pour soutenir ce travail : [svdk.fr](https://svdk.fr/about/#support).

  ### Limites

  Une version allégée : pas de jams à plusieurs ni de « galaxy » (il leur faut un serveur), pas de navigateur de scènes visuelles, de lien de partage, de vue partagée ni de mode bureau. Testé surtout avec Chrome.
---
