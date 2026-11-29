#!/usr/bin/env bash
# Put the site online: build check → show changes → commit → push to main.
# GitHub Actions then publishes https://livecodingstrasbourg.github.io (1–2 min).
#
#   ./publish.sh                       # asks for a short description
#   ./publish.sh "Agenda: 16 Dec theme"
#
# The sources/ folder (raw logo files, zips) is never included.
set -euo pipefail
cd "$(dirname "$0")"

REMOTE=livesite
BRANCH=main
EXCLUDE=(':!sources')

say()  { printf '\n\033[1;33m▶ %s\033[0m\n' "$*"; }
fail() { printf '\n\033[1;31m✖ %s\033[0m\n' "$*" >&2; exit 1; }

current=$(git branch --show-current)
[ "$current" = "$BRANCH" ] || fail "You are on branch '$current'. Switch first: git switch $BRANCH"

say "Changes that will go online"
if [ -z "$(git status --porcelain -- . "${EXCLUDE[@]}")" ] && \
   [ -z "$(git log --oneline "$REMOTE/$BRANCH..HEAD" 2>/dev/null)" ]; then
  echo "Nothing to publish."; exit 0
fi
git status --short -- . "${EXCLUDE[@]}"

say "Checking that the site builds"
npm run build --silent >/tmp/site-build.log 2>&1 || {
  tail -25 /tmp/site-build.log
  fail "The build failed (full log: /tmp/site-build.log). Nothing was published."
}
echo "Build OK."

msg=${1:-}
if [ -z "$msg" ]; then
  read -r -p $'\nShort description of the change: ' msg
fi
[ -n "$msg" ] || fail "A description is needed."

read -r -p $'\nPublish now? [y/N] ' ok
[[ "$ok" =~ ^[yYoO]$ ]] || fail "Cancelled. Nothing was published."

say "Committing"
git add -A -- . "${EXCLUDE[@]}"
if ! git diff --cached --quiet; then
  git commit -q -m "$msg"
  git log --oneline -1
else
  echo "(no new files to commit, pushing earlier commits)"
fi

say "Getting other people's changes first"
git pull --rebase -q "$REMOTE" "$BRANCH" || fail "Conflict with someone else's changes. Fix it (git status), then run ./publish.sh again."

say "Pushing"
git push -q "$REMOTE" "$BRANCH"

printf '\n\033[1;32m✔ Sent.\033[0m Online in 1–2 minutes: https://livecodingstrasbourg.github.io\n'
echo "  Build progress: https://github.com/liveCodingStrasbourg/livecodingstrasbourg.github.io/actions"
echo "  Old page still showing? Ctrl+Shift+R in the browser."
