#!/bin/bash
# sources: src/, model/ (Blender module bpy), tex/, snd/. The MakeHuman base mesh (CC0) is read from /home/claude/horror/mh
set -e
G=/home/claude/horror/game; S=/home/claude/duskway/game-src/hollowduct; O=/home/claude/duskway/embed/hollowduct
bash $G/build.sh; mkdir -p $O $S/src $S/model $S/tex $S/snd; rm -rf $O; cp -r $G/public $O; cp $G/src/*.js $G/src/*.json $S/src/; rm -f $S/src/test.js; cp $G/build.sh $S/; cp /home/claude/horror/model/*.py $S/model/; cp /home/claude/horror/tex/*.py $S/tex/; cp /home/claude/horror/snd/*.py $S/snd/
V=$(cat $O/game.js $O/worker.js $O/*.bin $O/*.webp $O/s/*.mp3 | sha1sum | cut -c1-8)
sed -i "s#<script src=\"game.js\"></script>#<script>window.HDV='$V'</script><script src=\"game.js?v=$V\"></script>#" $O/index.html
cat > $O/credits.txt <<'T'
HOLLOWDUCT - credits
A game by Duskway. The ducts, rooms, objects, textures, light, creature design, hair, animation, story, music and sound effects are our own work.
Human base mesh: MakeHuman (CC0), reshaped and repainted by us.
Radio voice: made with the Kokoro speech model (Apache License 2.0).
Fonts: Big Shoulders Stencil, Big Shoulders, Chivo Mono (SIL Open Font License).
3D library: three.js, MIT License, Copyright 2010-2023 three.js authors.
T
du -sh $O
