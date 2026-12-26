cd /home/claude/horror/game; E=/home/claude/tdnm/.bin/esbuild; A="--bundle --alias:three=/home/claude/tdnm/three/build/three.module.js --log-level=warning"
if [ "$1" = test ]; then $E src/test.js $A --outfile=test.bundle.js; else $E src/game.js $A ${MIN---minify} --outfile=public/game.js && $E src/worker.js $A --minify --outfile=public/worker.js && ls -la public/*.js; fi
