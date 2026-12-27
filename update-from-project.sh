#!/bin/sh
# Copies the app from the project folder into this repository, ready to commit.
# Usage: ./update-from-project.sh [/path/to/term-3-mixtape]
set -eu
src="${1:-/mnt/project-files/term-3-mixtape}"
cd "$(dirname "$0")"
for part in index.html app.js songs.js topics.js; do cp "$src/$part" "$part"; done
for part in play songs videos; do rm -rf "./$part"; cp -r "$src/$part" "$part"; done
# Ask search engines not to list the site.
for page in index.html play/*.html; do
  grep -q 'name="robots"' "$page" || sed -i '0,/<meta name="viewport"/s//<meta name="robots" content="noindex">\n&/' "$page"
done
grep -q 'rel="icon"' index.html || sed -i 's/<title>/<link rel="icon" href="favicon.svg">\n&/' index.html
git status --short
