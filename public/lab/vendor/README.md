# Vendored libraries

Copies served by the site itself, so the interactive works (cadavre exquis,
Fantômes, live/scene) don't depend on a CDN and don't send visitors' IPs to one.
Unmodified except the two ES-module bundles (made with esbuild from the npm package) and jibniz (patched, see below).

| File | Package | Licence | Source |
|---|---|---|---|
| `strudel-web-1.3.0/` | @strudel/web 1.3.0 (`dist/index.js` + `dist/assets/`) | AGPL-3.0-or-later | https://codeberg.org/uzu/strudel |
| `strudel-soundfonts-1.3.0.mjs` | @strudel/soundfonts 1.3.0 | AGPL-3.0-or-later | https://codeberg.org/uzu/strudel |
| `hydra-synth-1.4.0.js` | hydra-synth 1.4.0 (`dist/hydra-synth.js`) | AGPL-3.0 | https://github.com/hydra-synth/hydra-synth |
| `trystero-0.26.0.mjs` | trystero 0.26.0, `esbuild --bundle --format=esm --minify dist/index.mjs` | MIT | https://github.com/dmotz/trystero |
| `jibniz-009c312/jibniz.js` | jibniz, git commit 009c312 (no npm release). **Patched**: canvas bug, inlined audio worklet, muted start, loop budget; each change is marked `TOPLAP` in the file | MIT | https://github.com/flupe/jibniz |
| `qrcode-generator-2.0.4.mjs` | qrcode-generator 2.0.4, same esbuild command on `dist/qrcode.mjs` | MIT | https://github.com/kazuhikoarase/qrcode-generator |

Licence texts: `licenses/`.

To update one: `npm i <package>@<version>` in a temporary folder, copy or bundle
as above, rename with the new version, and change the import in the page
(`public/lab/cadavre-app.html`, `public/lab/fantomes.js`, `src/components/IbnizPlayer.astro`,
`src/components/CadavrePage.astro`, `src/pages/lab/live.astro`, `src/pages/lab/scene.astro`).

Still fetched from outside at play time (data, not code): Strudel's sound
samples (GitHub), Fantômes' Nostr relays and STUN servers.
