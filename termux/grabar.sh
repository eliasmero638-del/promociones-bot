#!/data/data/com.termux/files/usr/bin/bash
# Graba el en vivo del reality desde el teléfono y lo sube al servidor. Se actualiza solo desde GitHub.
S=173.249.44.95; P=443; D=$HOME/clipero; C=$D/cookies.txt
# 24-nov: por ahora SOLO La Mansión VIP 2 (el dueño dejó La Casa de Alofoke 3 para después; su perfil ya está
# listo en config.py: para activarla, poner primero https://www.youtube.com/channel/UCvDvBAOuJIHKWK59duvM0JQ/streams).
# 29-dic: el dueño pidió cambiar a La Casa de Alofoke 3 (en vez de La Mansión).
CANALES="https://www.youtube.com/channel/UCvDvBAOuJIHKWK59duvM0JQ/streams"
PRIMERO=${CANALES%% *}
URL=https://raw.githubusercontent.com/eliasmero638-del/promociones-bot/clipero/termux/grabar.sh
SSH="ssh -p $P -o BatchMode=yes -o ServerAliveInterval=30 -o ConnectTimeout=20"
YT="yt-dlp --cookies $C --no-warnings --js-runtimes node"
log() { echo "$(date +%H:%M:%S) $*"; }
mkdir -p $D/rec $D/chat
# 13-nov: que Android no congele la grabación cuando la pantalla se apaga (pasó la noche del 12 a las 23:02)
termux-wake-lock 2>/dev/null

subir() {
  while true; do
    ls -1 $D/rec/*.ts 2>/dev/null | sort | head -n -1 | xargs -r -n1 basename > $D/listos.txt
    if [ -s $D/listos.txt ]; then
      rsync -a --remove-source-files -e "$SSH" --files-from=$D/listos.txt $D/rec/ root@$S:/var/lib/clipero/rec/ \
        && log "subidos $(wc -l < $D/listos.txt) pedazos" || log "error subiendo"
    fi
    rsync -a -e "$SSH" $D/chat/ root@$S:/var/lib/clipero/chat/ 2>/dev/null
    G=false; pgrep -f segment_time >/dev/null && G=true
    printf '{"video":"%s","titulo":"%s","canal":"%s","grabando":%s,"hora":%s}\n' "$(cat $D/vid.txt 2>/dev/null)" \
      "$(cat $D/tit.txt 2>/dev/null | tr -d '"\\')" "$(cat $D/canal.txt 2>/dev/null)" "$G" "$(date +%s)" > $D/estado.json
    rsync -e "$SSH" $D/estado.json root@$S:/var/lib/clipero/remoto.json 2>/dev/null
    { date; tail -n 15 $D/yt.log; tail -n 10 $D/ffmpeg.log; } > $D/tel.log 2>/dev/null; rsync -e "$SSH" $D/tel.log root@$S:/var/lib/clipero/telefono.log 2>/dev/null
    find $D/chat -mtime +1 -delete 2>/dev/null
    sleep 20
  done
}
subir &
SP=$!

# Videos que pide el servidor para la edición de Ridmer (YouTube bloquea al servidor; el teléfono sí puede bajarlos)
videos() {
  mkdir -p $D/vped $D/vlisto $D/vhecho
  rm -f $D/vhecho/*   # 29-dic: al arrancar se reintentan los pedidos que fallaron con la versión anterior
  while true; do
    rsync -a --delete -e "$SSH" root@$S:/var/lib/clipero/pedidos_video/ $D/vped/ 2>/dev/null
    for f in $D/vped/*.txt; do
      [ -e "$f" ] || continue
      ID=$(basename $f .txt)
      [ -e $D/vhecho/$ID ] && continue
      read U A B < $f
      log "bajando video pedido $ID ($A-$B s)"
      rm -f $D/vlisto/$ID.*
      if [ "$A" = "todo" ]; then   # 25-nov: video completo (respaldo para las cuentas nuevas), hasta 1080p
        timeout 2400 $YT -q --no-playlist -f "bv*[height<=1080]+ba/b[height<=1080]/b" \
          --merge-output-format mp4 -o "$D/vlisto/$ID.%(ext)s" "$U" 2>>$D/yt.log
      else
        # 29-dic: --download-sections fallaba (ffmpeg code 8) y con cookies YouTube no da formatos
        # ("Requested format is not available"). Se prueba con y sin cookies; si el corte falla, se baja entero y se corta aquí.
        FM="bv*[height<=720][ext=mp4]/bv*[height<=720]/b[height<=720]/bv*/b"
        for Y in "$YT" "yt-dlp --no-warnings --js-runtimes node" "yt-dlp --no-warnings"; do
          timeout 300 $Y -q --no-playlist --download-sections "*$A-$B" -f "$FM" -o "$D/vlisto/$ID.%(ext)s" "$U" 2>>$D/yt.log
          [ -n "$(ls $D/vlisto/$ID.* 2>/dev/null | grep -v part)" ] && break
          rm -f $D/vlisto/$ID.*
          timeout 900 $Y -q --no-playlist -f "$FM" -o "$D/vtmp_$ID.%(ext)s" "$U" 2>>$D/yt.log
          T=$(ls $D/vtmp_$ID.* 2>/dev/null | grep -v part | head -1)
          [ -n "$T" ] && ffmpeg -v error -y -ss "$A" -i "$T" -t "$(awk "BEGIN{print $B-$A}")" -c:v libx264 -preset veryfast \
            -crf 22 -an "$D/vlisto/$ID.mp4" 2>>$D/yt.log
          rm -f $D/vtmp_$ID.*
          [ -n "$(ls $D/vlisto/$ID.* 2>/dev/null | grep -v part)" ] && break
          rm -f $D/vlisto/$ID.*
        done
      fi
      F=$(ls $D/vlisto/$ID.* 2>/dev/null | head -1)
      if [ -n "$F" ]; then
        rsync -a -e "$SSH" "$F" root@$S:/var/lib/clipero/videos_listos/$ID.mp4 && log "video $ID subido"
      else
        echo falla > $D/vlisto/$ID.falla
        rsync -a -e "$SSH" $D/vlisto/$ID.falla root@$S:/var/lib/clipero/videos_listos/ 2>/dev/null; log "video $ID falló"
      fi
      touch $D/vhecho/$ID; rm -f $D/vlisto/$ID.*
    done
    find $D/vhecho -mtime +3 -delete 2>/dev/null
    sleep 30
  done
}
videos &
VP=$!

en_vivo() {
  F='.'; case "$1" in *UCvDvBAOuJIHKWK59duvM0JQ*) F='ALOFOKE';; esac
  $YT --flat-playlist --playlist-end 8 --print "%(id)s|%(live_status)s|%(title)s" "$1" 2>>$D/yt.log | grep '|is_live|' | grep -i "$F" | head -1
}

actualizar() {
  N=$(curl -sL "$URL")
  if echo "$N" | grep -q segment_time && [ "$N" != "$(cat $D/grabar.sh 2>/dev/null)" ]; then
    echo "$N" > $D/grabar.sh; log "grabador actualizado, reinicio"
    kill $SP $VP 2>/dev/null; exec bash $D/grabar.sh
  fi
}

while true; do
  actualizar
  L=""
  for CANAL in $CANALES; do
    L=$(en_vivo "$CANAL")
    [ -n "$L" ] && break
  done
  VID=${L%%|*}; TIT=${L##*|}
  if [ -z "$VID" ]; then log "no hay en vivo ahora, reviso en 2 min"; sleep 120; continue; fi
  echo "$VID" > $D/vid.txt; echo "$TIT" > $D/tit.txt; case "$CANAL" in *UCvDvBAOuJIHKWK59duvM0JQ*) echo alofoke > $D/canal.txt;; *) echo "${CANAL##*@}" > $D/canal.txt;; esac
  log "grabando $VID $TIT"
  $YT --skip-download --write-subs --sub-langs live_chat -o "$D/chat/$VID" "https://www.youtube.com/watch?v=$VID" >/dev/null 2>>$D/yt.log &
  CH=$!
  # 11-nov: primero el formato con video y audio JUNTOS (si vienen separados, el audio se adelantaba al video)
  U=$($YT -f "b[height<=480]/b[height<=720]/bv*[height<=480]+ba/bv*+ba/b" -g "https://www.youtube.com/watch?v=$VID" 2>>$D/yt.log)
  V=$(echo "$U" | sed -n 1p); A=$(echo "$U" | sed -n 2p)
  if [ -z "$V" ]; then log "no pude obtener el video, reintento en 1 min"; tail -n 2 $D/yt.log; kill $CH 2>/dev/null; sleep 60; continue; fi
  # con video y audio separados, -copyts mantiene sus tiempos originales (los dos van en la misma línea de tiempo)
  if [ -n "$A" ]; then IN="-copyts -i $V -i $A -map 0:v:0 -map 1:a:0"; else IN="-i $V -map 0:v:0? -map 0:a:0?"; fi
  log "grabando video+audio"
  TZ=UTC ffmpeg -v error -reconnect 1 -reconnect_streamed 1 -reconnect_delay_max 10 $IN -c copy -f segment -segment_time 120 \
    -segment_format mpegts -reset_timestamps 1 -strftime 1 "$D/rec/%Y%m%d_%H%M%S.ts" 2>>$D/ffmpeg.log &
  FF=$!
  n=0
  while kill -0 $FF 2>/dev/null; do
    sleep 20; n=$((n + 1))
    # 13-nov: si ffmpeg sigue "vivo" pero no escribe nada en 4 min (el en vivo se colgó), se reconecta
    if [ $n -ge 12 ] && [ -z "$(find $D/rec -name '*.ts' -mmin -4 2>/dev/null | head -1)" ]; then
      log "sin video nuevo en 4 min, reconecto"; kill $FF 2>/dev/null; sleep 3; kill -9 $FF 2>/dev/null
    fi
    if [ $((n % 15)) -eq 0 ]; then                      # cada 5 min
      if [ "$CANAL" != "$PRIMERO" ] && [ -n "$(en_vivo "$PRIMERO")" ]; then
        log "empezó el en vivo principal, cambio de canal"; kill $FF 2>/dev/null
      fi
      [ $((n % 90)) -eq 0 ] && N=$(curl -sL "$URL") && echo "$N" | grep -q segment_time && [ "$N" != "$(cat $D/grabar.sh)" ] && kill $FF 2>/dev/null
    fi
  done
  wait $FF 2>/dev/null
  kill $CH 2>/dev/null
  log "la grabación se detuvo; vuelvo a conectar"
  tail -n 2 $D/ffmpeg.log
  sleep 15
done
