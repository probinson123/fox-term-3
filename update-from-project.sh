#!/bin/sh
# Copies the app from the project folder into this repository, ready to commit.
# Usage: ./update-from-project.sh [/path/to/term-3-mixtape]
set -eu
src="${1:-/mnt/project-files/term-3-mixtape}"
cd "$(dirname "$0")"
for part in index.html app.js songs.js topics.js terms.js carddata.js cardpics.js cards.js maths.js; do cp "$src/$part" "$part"; done
for part in play songs videos; do rm -rf "./$part"; cp -r "$src/$part" "$part"; done
# Ask search engines not to list the site.
for page in index.html play/*.html; do
  grep -q 'name="robots"' "$page" || sed -i '0,/<meta name="viewport"/s//<meta name="robots" content="noindex">\n&/' "$page"
done
grep -q 'rel="icon"' index.html || sed -i 's/<title>/<link rel="icon" href="favicon.svg">\n&/' index.html
# Browsers keep old copies of files for a while. Stamp the scripts with a version,
# and have the page reload itself once if a newer version is out.
v=$(cat index.html ./*.js play/*.html | sha256sum | cut -c1-10)
echo "$v" > version.txt
sed -i -E "s/<script src=\"([a-z]+\.js)\">/<script src=\"\1?v=$v\">/g" index.html
cat > .check.tmp <<END
<script>fetch('version.txt',{cache:'no-store'}).then(r=>r.ok?r.text():'').then(v=>{v=v.trim();if(v&&v!=='$v'&&sessionStorage.getItem(location.pathname+'v')!==v){sessionStorage.setItem(location.pathname+'v',v);location.reload()}}).catch(()=>{})</script>
END
sed -i '/<title>/{
r .check.tmp
}' index.html
rm .check.tmp
git status --short
