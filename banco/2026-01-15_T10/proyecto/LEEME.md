# T10 · Resurrection Mary (animado) — proyecto para rehacer con voz
Hecho SIN VOZ (la voz del servidor no llegó en 45 min). Para rehacerlo con voz:
1. Con material del servidor: `python3 tools/animado/desde_material.py MATERIAL/2026-01-15/T10 CARPETA dialogos.json`
   (o con ElevenLabs: un mp3 por segmento y `segs.json` con "archivo").
2. Copiar `escena.part`, `tomas.py`, `nota.txt` a CARPETA y `python3 tools/animado/armar.py CARPETA`.
3. Golpes: recalcular con los tiempos nuevos (inicio de tomas `desaparece`+2.0 s, `asiento_vacio`, `manos_metal`):
   `python3 tools/animado/audio.py CARPETA misterio t1,t2,t3` y `bash tools/animado/render.sh CARPETA`.
Personajes con boca: J=Jerry, M=Mary, T=taxista del bar, B=encargado del bar, R=Ralph.
