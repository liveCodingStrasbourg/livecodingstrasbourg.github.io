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
pipeline:
  - k: "Éditeur"
    d: "Du Python façon FoxDot, dans un éditeur CodeMirror"
    d_en: "FoxDot-style Python in a CodeMirror editor"
  - k: "Transpileur"
    d: "Python → JavaScript en temps réel (opérateur >>, arguments nommés)"
    d_en: "Python → JavaScript in real time (>> operator, kwargs)"
  - k: "Moteur des players"
    d: "Une horloge JS planifie les notes et les pas des patterns"
    d_en: "A JS clock schedules notes & pattern steps"
  - k: "scsynth (WASM)"
    d: "Le serveur de SuperCollider compilé en WebAssembly"
    d_en: "SuperCollider server compiled to WebAssembly"
  - k: "Web Audio"
    d: "Un AudioWorklet sort le son à l'échantillon près"
    d_en: "AudioWorklet streams sample-accurate audio out"
features:
  - t: "Rien à installer"
    d: "scsynth tourne en WebAssembly directement dans l'onglet : pas de SuperCollider, pas de Python, pas de guide d'installation en 47 étapes qui casse à la 46e."
    t_en: "Zero install"
    d_en: "scsynth runs as WebAssembly right in the tab — no SuperCollider, no Python, no 47-step build guide that breaks on step 46."
  - t: "La syntaxe de FoxDot"
    d: "Le fameux player >> synth() que vos doigts connaissent par cœur, transpilé en JS en direct. Vos anciens sets FoxDot marchent pour la plupart. Pour la plupart."
    t_en: "FoxDot syntax"
    d_en: "The player >> synth() idiom you already muscle-memorized, transpiled to JS live. Your old FoxDot sets mostly just work. Mostly."
  - t: "46+ synthés"
    d: "dbass, hoover, acidbass, cs80, tout un pack électro français, la machine à glitch ikea : portés de FoxDot et des réserves SuperCollider de Crash Server. Le hoover n'est pas négociable."
    t_en: "46+ synths"
    d_en: "dbass, hoover, acidbass, cs80, a whole French-electro pack, the ikea glitch machine — ported from FoxDot & CrashServer's SuperCollider stash. The hoover is non-negotiable."
  - t: "50+ façons d'abîmer un son"
    d: "Reverb, drive, bitcrush, fold, vowel, shimmer, clouds, octclean, squiz… branchés seulement quand il le faut, pour que les players propres restent propres. Empilez jusqu'à la plainte des voisins."
    t_en: "50+ ways to ruin a sound"
    d_en: "Reverb, drive, bitcrush, fold, vowel, shimmer, clouds, octclean, squiz… routed lazily so clean players stay clean. Stack them until the neighbours file a complaint."
  - t: "Enregistrer le geste"
    d: "Armez n'importe quel nombre, tournez-le en direct : votre geste est capturé et remplacé dans le code par le bon TimeVar. Une rampe devient linvar, une ondulation devient sinvar. Jouez l'automation, gardez le code."
    t_en: "Record the knob-twist"
    d_en: "Arm any number, nudge it live, and your gesture is captured and swapped into the code as the right TimeVar — a ramp becomes linvar, a wobble becomes sinvar. Perform the automation, keep the code."
  - t: "Patterns et automation"
    d: "PRand, PEuclid, PWalk, PLorenz et une trentaine d'amis, plus var / linvar / sinvar pour balayer n'importe quel paramètre au fil des temps. Lancez le mouvement, puis faites comme si c'était prévu."
    t_en: "Patterns & automation"
    d_en: "PRand, PEuclid, PWalk, PLorenz and 30-odd friends, plus var / linvar / sinvar to sweep any parameter over beats. Set it moving, then pretend you planned it."
  - t: "MIDI en entrée et en sortie"
    d: "Associez un bouton physique à n'importe quoi, ou envoyez des notes calées sur la phase vers votre logiciel de musique. Oui, le navigateur fait du MIDI. Non, on ne comprend pas tout à fait pourquoi non plus."
    t_en: "MIDI in & out"
    d_en: "Map a hardware knob to anything, or fire phase-locked notes into your DAW. Yes, the browser does MIDI. No, we don't fully understand why either."
  - t: "Assez précis pour danser"
    d: "Un planificateur qui compense la dérive regroupe les messages OSC sur l'horloge audio. Traduction : ça reste en rythme même quand votre portable chauffe en plein set."
    t_en: "Tight enough to dance to"
    d_en: "A drift-compensated scheduler bundles OSC against the audio clock. Translation: it stays in time even when your laptop is thermal-throttling mid-set."
  - t: "Bouton panique inclus"
    d: "Enregistrement direct en .webm, le kit d'échantillons par défaut en un clic, des thèmes selon l'humeur. Et Ctrl+; coupe tout à l'instant où tout part en vrille."
    t_en: "Panic button included"
    d_en: "Record straight to .webm, one-click the default sample kit, themes to match your mood. And Ctrl+; kills everything the instant it all goes wrong."
examples:
  - t: "Une basse qui respire"
    d: "Balayer le filtre avec un TimeVar exponentiel. Effet « je produis maintenant » immédiat."
    t_en: "A bassline that breathes"
    d_en: "Sweep the filter with an exponential TimeVar. Instant \"I produce now\" energy."
    code: |
      d1 >> dbass([0, 0, 3, 5], oct=3, dur=0.5,
                  cutoff=expvar([200, 5000], [16, 16]),
                  drive=0.4)
  - t: "Batterie euclidienne"
    d: "Des maths qui groovent, on ne sait pas comment. Ça bégaie tout seul toutes les 8 mesures, le temps de boire un coup."
    t_en: "Euclidean drums"
    d_en: "Maths that somehow grooves. Stutters itself every 8 bars so you can sip your drink."
    code: |
      b1 >> play("X-o-", sample=1)
      b2 >> play(PEuclid(8, 3), oct=6).every(8, "stutter", 4)
  - t: "Mélodie générative"
    d: "Une marche ivre en ré dorien. Elle trouvera des notes que vous n'auriez pas trouvées."
    t_en: "Generative melody"
    d_en: "A drunk walk through D dorian. It'll find notes you wouldn't have."
    code: |
      Scale.default = "dorian"
      m1 >> saw(PWalk(max=7, step=2), oct=5,
                reverb=0.4, sus=linvar([0.2, 1], 32))
  - t: "Envoyer des notes à votre logiciel de musique"
    d: "Sortie MIDI calée sur la phase, accords compris. Laissez Ableton s'en attribuer le mérite."
    t_en: "Send notes to your DAW"
    d_en: "Phase-locked MIDI out, chords and all. Let Ableton take the credit."
    code: |
      m1 >> midiout([0, (0, 4, 7), 5],
                    channel=1, oct=4, dur=1, amp=0.9)
words:
  - label: "Quelques synthés"
    label_en: "Some synths"
    list: [dbass, saw, sine, rsin, donk, ebass, faim, guit, lapin, acidbass, hoover, cs80, moogpluck, pads, blip, arpy]
  - label: "Quelques effets"
    label_en: "Some effects"
    list: [reverb, room, lpf, hpf, drive, tanh, echo, fold, vowel, lofi, crush, octclean, csweep, tube, feed, sbrk]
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
date: 2026-12-12
cover_image: "/images/lab/webfoxdot.webp"
---
