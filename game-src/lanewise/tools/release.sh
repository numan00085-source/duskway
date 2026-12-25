set -e; cd /home/claude/drive; node node_modules/vite/bin/vite.js build 2>&1 | tail -3
D=/home/claude/duskway/embed/lanewise; rm -rf $D; mkdir -p $D; cp -r dist/* $D/; S=/home/claude/duskway/game-src/lanewise; rm -rf $S; mkdir -p $S; cp -r src tools index.html vite.config.js package.json $S/; rm -f $S/tools/dev.py; cd /home/claude/duskway; python3 build.py | tail -4; du -sh $D
