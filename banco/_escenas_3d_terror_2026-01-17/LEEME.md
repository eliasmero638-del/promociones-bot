Escenas 3D terminadas para los videos de TERROR T5 y T6 (banco 2026-01-17, plan en planes/2026-01-17.json). El material de voz del servidor no llegó en la sesión del 22-dic.
El servidor marcó T5/T6 como "listos", pero el workflow "Traer material" no pudo bajar ningún archivo de T5/ ni de T6/. También está la copia del plan en minúsculas t5v/t6v, por si el problema son las mayúsculas.

- T5 "La bruja de Guadalupe" (policía Leonardo Samaniego, Guadalupe N.L., 16-ene-2004): 24 segmentos → T5/esc_N.js + T5/mp4/anim_N.mp4
- T6 "Los guardias del antiguo Hospital Militar de Quito" (CAC, barrio San Juan): 21 segmentos → T6/esc_N.js + T6/mp4/anim_N.mp4
- Los mp4 ya están renderizados (1080x1920, 24 fps) con una duración estimada para cada segmento (2,3 palabras/s).
  Para terminar el video cuando llegue el material:
  python3 cambios.py T5 <material/2026-01-17/T5> cambios.json (antes cambia las rutas /home/claude/trab/t5/r por esta carpeta mp4).
  Así arma "dibujo": {"N": {"mp4": ...}}, sfx y música "terror", y avisa qué segmentos quedan más cortos que la voz.
  Esos segmentos se vuelven a renderizar con tools/tres_d.py grabar T5/esc_N.js anim_N.mp4 <seg> 1080 1920 cabecera.
  Después: tools/editar.py <material> planes/2026-01-17.json T5 salida/T5 cambios.json
- guiones.py tiene los guiones con las escenas; _lib.js/_base.js y _gen.py regeneran los esc_N.js.
