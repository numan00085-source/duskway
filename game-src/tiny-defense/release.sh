#!/bin/bash
cd "$(dirname "$0")"; O=../../embed/tiny-defense; /home/claude/tdnm/.bin/esbuild scene.js --bundle --minify --alias:three=/home/claude/tdnm/three --outfile=$O/scene.js --log-level=warning || exit 1
V=$(sha1sum $O/scene.js | cut -c1-8); sed -i -E "s/scene\.js(\?v=[0-9a-f]+)?\"/scene.js?v=$V\"/" $O/index.html
printf 'TINY DEFENSE - credits\nA game by Duskway. Vehicles, guns, land, trees and effects are our own work.\n3D library: three.js, MIT License, Copyright 2010-2023 three.js authors.\n' > $O/credits.txt; ls -la $O
