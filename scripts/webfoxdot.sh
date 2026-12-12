#!/usr/bin/env bash
# Rebuild the on-site webFoxDot (solo, static) from the webFoxDot repo into public/lab/webfoxdot/.
#   ./scripts/webfoxdot.sh                  uses ~/webfoxDot
#   WFD=/path/to/webfoxDot ./scripts/webfoxdot.sh
# Needs scripts/build-pages.sh in that repo (branch pages-build). Then publish as usual.
set -euo pipefail
cd "$(dirname "$0")/.."
WFD="${WFD:-$HOME/webfoxDot}"
[ -x "$WFD/scripts/build-pages.sh" ] || { echo "no $WFD/scripts/build-pages.sh (switch that repo to its pages-build branch)" >&2; exit 1; }
"$WFD/scripts/build-pages.sh" "$(pwd)/public/lab/webfoxdot"
echo "webFoxDot $(git -C "$WFD" rev-parse --short HEAD) → public/lab/webfoxdot — now ./publish.sh"
