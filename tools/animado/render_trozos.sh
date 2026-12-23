#!/bin/bash
# Igual que render.sh pero en trozos de 30 s que se guardan uno por uno: si la máquina se reinicia, al volver a
# correrlo sigue desde el último trozo terminado.  bash tools/animado/render_trozos.sh CARPETA
set -e; C=$(realpath "$1"); cd "$(dirname "$0")/../.."
T=$(python3 -c "import json;print(json.load(open('$C/datos.json'))['T'])"); mkdir -p "$C/trozos"
N=$(python3 -c "import math;print(math.ceil($T/30))")
hacer() { i=$1; f=$(printf "%s/trozos/t%02d.mp4" "$C" $i); [ -s "$f" ] && return 0
  off=$((i*30)); d=$(python3 -c "print(round(min(30,$T-$off),3))")
  sed "s/const OFF = 0;/const OFF = $off;/" "$C/escena.js" > "$C/trozos/e$i.js"
  python3 tools/tres_d.py grabar "$C/trozos/e$i.js" "$f.tmp.mp4" $d 576 1024 todo > "$C/trozos/l$i.log" 2>&1 && mv "$f.tmp.mp4" "$f"; }
i=0; while [ $i -lt $N ]; do hacer $i & if [ $((i+1)) -lt $N ]; then hacer $((i+1)) & fi; wait; i=$((i+2)); done
: > "$C/lista.txt"; for i in $(seq 0 $((N-1))); do printf "file '%s/trozos/t%02d.mp4'\n" "$C" $i >> "$C/lista.txt"; done
ffmpeg -v error -y -f concat -safe 0 -i "$C/lista.txt" -i "$C/audio.m4a" -map 0:v -map 1:a -vf "scale=1080:1920:flags=lanczos,format=yuv420p" -c:v libx264 -preset veryfast -crf 23 -c:a copy -shortest -movflags +faststart "$C/final.mp4"
echo "$C/final.mp4"
