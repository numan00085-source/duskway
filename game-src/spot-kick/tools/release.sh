#!/bin/bash
# builds the football game and puts it into the website folder
cd "$(dirname "$0")/.." && node_modules/.bin/esbuild src/game.js --bundle --minify --outfile=public/game.js --log-level=warning && O=/home/claude/duskway/embed/spot-kick && mkdir -p $O && V=$(sha1sum public/game.js | cut -c1-8) && cp public/*.webp public/gk.bin public/st.bin public/credits.txt public/game.js $O/ && sed "s/game.js/game.js?v=$V/" public/index.html > $O/index.html && du -sh $O
