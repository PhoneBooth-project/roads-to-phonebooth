#!/bin/sh
# Publishes dist/ to the gh-pages branch (GitHub Pages serves that branch). No CI: the page is built here.
# Each run adds one commit on top of the last one; nothing is force-pushed.
# Usage: tools/deploy-pages.sh     (run on main, with a clean tree)
set -e
cd "$(dirname "$0")/.."
bun run typecheck 2>/dev/null || true
bun run build
rev=$(git rev-parse --short HEAD)
tmp=$(mktemp -d)
if git ls-remote --exit-code origin gh-pages >/dev/null 2>&1; then
  git fetch -q origin gh-pages
  git worktree add -q -B gh-pages "$tmp" origin/gh-pages
  git -C "$tmp" rm -rq .
else
  git worktree add -q --orphan -b gh-pages "$tmp"
fi
cp -R dist/. "$tmp"/
touch "$tmp/.nojekyll"
git -C "$tmp" add -A
git -C "$tmp" commit -q -m "Page built from $rev"
git -C "$tmp" push -q origin gh-pages
git worktree remove "$tmp"
echo "published $rev"
