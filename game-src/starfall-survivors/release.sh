#!/bin/bash
cd "$(dirname "$0")"; O=../../embed/starfall-survivors; /home/claude/tdnm/.bin/esbuild scene.js --bundle --minify --alias:three=/home/claude/tdnm/three --outfile=$O/scene.js --log-level=warning || exit 1
for f in st.bin ao_st.webp nm_st.webp skin_a.webp hair_st.webp eye.webp; do [ -f $O/$f ] || cp ../../embed/spot-kick/$f $O/; done
V=$(sha1sum $O/scene.js | cut -c1-8); sed -i -E "s/scene\.js(\?v=[0-9a-f]+)?\"/scene.js?v=$V\"/" $O/index.html
printf 'STARFALL SURVIVORS - credits\nA game by Duskway. Creatures, crystals, land and effects are our own work.\nHero: body and clothes made with MakeHuman assets (CC0).\n3D library: three.js, MIT License, Copyright 2010-2023 three.js authors.\n' > $O/credits.txt; du -sh $O
