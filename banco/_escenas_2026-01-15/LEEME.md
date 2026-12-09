# Escenas 3D listas del banco 2026-01-15 (supervivencia, b1–b5)
El material (voz) del servidor no llegó el 8-dic, así que los videos no se armaron. Para retomarlos:
1. `cp banco/_escenas_2026-01-15/bN/sup_bN.js <clon clipero>/app/tres_d/` (los esc_*.js importan `./sup_bN.js`).
2. Copia la carpeta bN como carpeta de salida (tiene `cambios.json` con dibujo/sfx/musica) y corre
   `python3 tools/editar.py material/2026-01-15/bN planes/2026-01-15.json bN <salida>/bN <salida>/bN/cambios.json`.
