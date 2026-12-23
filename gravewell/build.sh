#!/bin/bash
# Gera gravewell/game.js a partir de src/. Precisa de three e esbuild em $NM (node_modules).
cd "$(dirname "$0")"; NM=${NM:-/tmp/claude-0/s/485358111247/scratchpad/hg/build/node_modules}
NODE_PATH=$NM $NM/.bin/esbuild src/${1:-main}.js --bundle --minify --format=iife --outfile=${2:-game.js} --log-level=warning && H=$(md5sum ${2:-game.js} | cut -c1-8) && [ -z "$1" ] && sed -i "s/game.js?v=[a-z0-9]*/game.js?v=$H/" index.html; ls -la ${2:-game.js} | awk '{print $5}'
