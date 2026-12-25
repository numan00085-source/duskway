#!/bin/bash
# bundles the runner for embed/rooftop-rush (uses the page's own three.min.js)
cd "$(dirname "$0")"; ES=/home/claude/kick/node_modules/.bin/esbuild; O=../../embed/rooftop-rush
$ES runner.js --bundle --minify --format=iife --alias:three=./three-shim.js --outfile=$O/runner.js
for f in st.bin ao_st.webp nm_st.webp skin_a.webp hair_st.webp eye.webp; do cp -n ../../embed/spot-kick/$f $O/; done
