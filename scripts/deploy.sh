#!/usr/bin/env bash
# Build the static site and publish it to the gh-pages branch (GitHub Pages source).
set -euo pipefail
cd "$(dirname "$0")/.."

BASE_PATH="${BASE_PATH:-/BlueThink}" npm run build
touch out/.nojekyll

remote="$(git remote get-url origin)"
tmp="$(mktemp -d)"
cp -r out/. "$tmp"
cd "$tmp"
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -f "$remote" gh-pages
rm -rf "$tmp"
echo "Deployed → https://lumasia07.github.io/BlueThink/"
