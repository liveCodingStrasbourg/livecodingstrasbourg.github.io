#!/usr/bin/env bash
# Rebuild the on-site webFoxDot (solo, static) from the webFoxDot repo into public/lab/webfoxdot/.
#   ./scripts/webfoxdot.sh                  uses ~/webfoxDot
#   WFD=/path/to/webfoxDot ./scripts/webfoxdot.sh
# Needs scripts/build-pages.sh in that repo (branch pages-build). Then publish as usual.
set -euo pipefail
cd "$(dirname "$0")/.."
WFD="${WFD:-$HOME/webfoxDot}"
[ -x "$WFD/scripts/build-pages.sh" ] || { echo "no $WFD/scripts/build-pages.sh (switch that repo to its pages-build branch)" >&2; exit 1; }
# Samples come from the copy of the kit in public/lab/webfoxdot-kit/ (FoxDot bank, CC BY-SA 4.0).
WFD_KIT=/lab/webfoxdot-kit/ WFD_KIT_PACK="$(pwd)/public/lab/webfoxdot-kit/pack.json" \
  "$WFD/scripts/build-pages.sh" "$(pwd)/public/lab/webfoxdot"
echo "webFoxDot $(git -C "$WFD" rev-parse --short HEAD) → public/lab/webfoxdot — now ./publish.sh"
