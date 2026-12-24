#!/bin/sh
# Builds the page into dist/. Everything the page loads sits in a folder of its own version, v/<version>/, and index.html
# points there. Browsers keep a file for ten minutes, so without this a kept index.html could meet a newer main.js and break.
set -e
cd "$(dirname "$0")/.."
version=$(bun -p 'require("./package.json").version')
out=dist/v/$version
if [ -d dist ]; then rm -r dist; fi      # only built files
mkdir -p "$out/fonts"
bun build src/main.ts --outdir "$out" --minify --splitting
cp web/style.css web/city.json web/phone-booth-logo.png wasm/engine.wasm "$out/"
for s in thai latin; do for w in 400 500 600 700; do cp "node_modules/@fontsource/ibm-plex-sans-thai/files/ibm-plex-sans-thai-$s-$w-normal.woff2" "$out/fonts/"; done; done
sed "s#__V__#v/$version#g" web/index.html > dist/index.html
