# Terror carreteras con voces (T7 Blue Bell Hill, T8 Resurrection Mary) — 22-dic

Plan en `planes/2026-01-15.json` (eids T7 y T8). El 22-dic el material de voz NO llegó (la lista del 2026-01-15 quedó
"completa" solo con b1–b5 aunque se pidió T1/T2 y luego T7/T8 varias veces), así que los videos no se pudieron terminar.

Aquí quedan las escenas 3D ya probadas, una por segmento: `T7/esc_N.js` y `T8/esc_N.js` (N = número de segmento; el
segmento 4 de T7 y el 17 de T8 son la foto real). `lib3d.js` + `gen.py` las regeneran desde `specs.json`.
Para terminar cuando llegue `material/2026-01-15/T7|T8/info.json`:
1. Renderiza cada esc_N.js con la duración real del segmento (t0 siguiente − t0 + 0.4):
   `python3 tools/tres_d.py grabar esc_N.js seg_NN.mp4 DUR 1080 1920 cabecera` (~0,5 s por cuadro).
2. cambios.json: `"dibujo": {"N": {"mp4": ".../seg_NN.mp4"}}` para todos, "musica": "terror", "titulo_video": " ",
   y borra con "corregir" las palabras de la indicación de voz que a veces se cuela al inicio (p. ej. "vos baja y pausada.").
3. ElevenLabs no estuvo disponible en la sesión: si sigue sin estar, los diálogos quedan con la voz del narrador.
