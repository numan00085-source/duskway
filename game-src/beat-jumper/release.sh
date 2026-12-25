#!/bin/bash
cd "$(dirname "$0")"; O=../../embed/beat-jumper; /home/claude/tdnm/.bin/esbuild scene.js --bundle --minify --alias:three=/home/claude/tdnm/three --outfile=$O/scene.js --log-level=warning || exit 1
V=$(sha1sum $O/scene.js | cut -c1-8); sed -i -E "s/scene\.js(\?v=[0-9a-f]+)?\"/scene.js?v=$V\"/" $O/index.html
printf 'BEAT JUMPER - credits\nA game by Duskway. City, road, cubes, light and music are our own work.\n3D library: three.js, MIT License, Copyright 2010-2023 three.js authors.\n' > $O/credits.txt; du -sh $O
