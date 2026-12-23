#!/bin/bash
# Renderiza CARPETA/escena.js en 2 mitades en paralelo (576x1024), une, escala a 1080x1920 y pone CARPETA/audio.m4a.  bash tools/animado/render.sh CARPETA
set -e; C=$(realpath "$1"); cd "$(dirname "$0")/../.."
T=$(python3 -c "import json;print(json.load(open('$C/datos.json'))['T'])"); H=$(python3 -c "print(round(round($T/2*24)/24,4))"); R=$(python3 -c "print(round($T-$H,3))")
cp "$C/escena.js" "$C/a.js"; sed "s/const OFF = 0;/const OFF = $H;/" "$C/escena.js" > "$C/b.js"
python3 tools/tres_d.py grabar "$C/a.js" "$C/parte_a.mp4" $H 576 1024 todo > "$C/ra.log" 2>&1 &
python3 tools/tres_d.py grabar "$C/b.js" "$C/parte_b.mp4" $R 576 1024 todo > "$C/rb.log" 2>&1 &
wait
printf "file '%s'\nfile '%s'\n" "$C/parte_a.mp4" "$C/parte_b.mp4" > "$C/lista.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$C/lista.txt" -i "$C/audio.m4a" -map 0:v -map 1:a -vf "scale=1080:1920:flags=lanczos,format=yuv420p" -c:v libx264 -preset veryfast -crf 23 -c:a copy -shortest -movflags +faststart "$C/final.mp4"
echo "$C/final.mp4"
