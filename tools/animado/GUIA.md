# TERROR REAL EN ESTILO ANIMADO (aprobado por el dueño el 22-dic)

El dueño aprobó este formato para las historias de terror REALES (testimonios publicados): personajes animados tipo
caricatura (cabezota, ojos grandes con brillo, cejas que expresan miedo, parpadeo, **la boca se mueve cuando el
personaje habla**), escenas de noche con luz de luna, **reloj/fecha en rojo arriba**, **subtítulos grandes** blancos con
borde negro y la palabra clave en amarillo, cortes cada ~5 s. Vertical 1080x1920, 4–5 min, música SOLO la nuestra.
Ejemplos terminados: rama `banco`, carpetas `banco/2026-01-16_T3` (Enfield) y `banco/2026-01-16_T4` (Vallecas)
(su `escenas/*.js` es el código final).

## Reglas de contenido (del dueño)
- Historias REALES y documentadas (prensa, informes policiales, entrevistas, libros) con nombres, fecha y lugar.
  Verifica en 2–3 fuentes con WebSearch. Cuéntalo como testimonio ("según contó…", "en su declaración…"), nunca afirmes
  lo sobrenatural como hecho; al final menciona la explicación escéptica si existe.
- Nada de asesinatos, sangre, violencia ni crímenes. Miedo por suspenso. Respeto a las personas reales.
- Guion de 600–700 palabras, gancho brutal en la primera frase, diálogos cortos ("—¿Usted vio eso? —Lo vi."),
  final "Síguenos para más historias reales de terror". NUNCA indicaciones de edición dentro del guion.
- 6–8 títulos clickbait verdaderos. Nunca publiques nada: solo se guarda en `banco` (el servidor lo manda al dueño por Telegram).

## Herramientas (carpeta tools/animado, desde la raíz del repo clipero)
- `personaje.part`: `personaje({adulto, piel, pelo, ojos, ropa, peinado: 'coletas'|'mono'|'corto'|'largo', gorra, lentes, bigote, liso})`
  devuelve `{g, cab, brazos, abrir(a), parpado(a), miedo(a), enojo(a), mirar(x,y), R}`.
- `cuarto.part` + `sets.part`: decorados ya hechos: cuarto de noche con ventana y luna (grupo `dorm`: 2 camas, cómoda,
  mesa de noche con reloj rojo, juguetes), `sala` (sofá, mesita, tele, silla `silla`), puerta con luz cálida
  (`luzPasillo`), exterior de casa de ladrillo de noche con farola y patrullero (`ext`, `ext.userData.auto`).
- `ejemplo_vallecas.part` / `ejemplo_enfield.part`: el JavaScript propio de cada historia (personajes, decorados
  extra como colegio/comisaría/lluvia/armario, y el `switch (sh.n)` con cada toma). **Copia `ejemplo_vallecas.part`
  como `escena.part` y adáptalo** (cambia personajes, decorados y tomas). Funciones útiles ahí: `expre(p, t, 0, {miedo, mirar, spk})`
  (spk = letra del personaje → mueve la boca con la voz), `caraCam(p, dist, dx, fov)` (primer plano; usa dist ≈ 1.85 para
  adultos y 2.2 para niños), `pon(p,x,y,z,ry)`, `mostrar(...)`, `salaModo('dorm'|'sala'|'x')`, `notaHTML`, `golpe('¡PUM!')`.
  Alturas de `pon`: adulto de pie y = 1.62, niño de pie/en cama y = 1.22, sentado ≈ 1.0.
- `armar.py CARPETA`: junta todo → `CARPETA/escena.js` + `datos.json` (subtítulos y cortes automáticos).
  Necesita en CARPETA: `segs.json`, `tomas.py` (función `tomas(S, at, T)`), `escena.part`, opcional `nota.txt`.
- `desde_material.py MATERIAL/<fecha>/<eid> CARPETA dialogos.json`: crea `segs.json` y copia `voz.flac` desde el
  material del servidor; `dialogos.json` = `[["J","mamá la cómoda se está moviendo"], ...]` (frases exactas del guion que
  dice cada personaje, para que se le mueva la boca a él).
- `audio.py CARPETA tension|misterio|epico [t1,t2,...]` (t = segundos de golpes) → `CARPETA/audio.m4a`.
- `render_trozos.sh CARPETA` (recomendado: en trozos de 30 s, si la máquina se reinicia se vuelve a correr y sigue). `render.sh CARPETA` → `CARPETA/final.mp4` (tarda 45–70 min; corre en 2 mitades en paralelo). Lánzalo con
  `nohup bash tools/animado/render.sh CARPETA > CARPETA/render.log 2>&1 &` y vigila con `ls /tmp/t3dc_*/ | wc -l` cada pocos
  minutos (en foreground, con sleep); no termines tu sesión mientras renderiza.

## SI LA VOZ NO LLEGA (orden del dueño 22-dic, 23:05)
"Haz todos los videos, que es lo que más cuesta; si la voz no alcanza, hazlos igual y mañana se les pone la voz."
- NO te quedes esperando la voz del servidor más de 45 minutos. Si a los 45 min de pedirla no hay `info.json`, haz el video
  SIN VOZ: arma `segs.json` con tiempos estimados (`python3 tools/animado/estimar.py guion.txt dialogos.json CARPETA`),
  luego `armar.py`, `audio.py` (sale solo con música y golpes) y `render.sh`. En meta.json pon `"sin_voz": true` y el
  título SIN el prefijo de borrador.
- Guarda SIEMPRE el proyecto completo en `banco/<fecha>_<eid>/proyecto/` (guion.txt, dialogos.json, escena.part, tomas.py,
  segs.json, nota.txt) para que mañana se genere la voz (ElevenLabs) y se vuelva a armar y renderizar solo.
- Si la voz llega después de que ya guardaste el video sin voz y todavía estás en tu sesión, rehazlo con la voz.

## Pasos
1. `python3 tools/tres_d.py preparar`. Lee este archivo, `ejemplo_vallecas.part` y `personaje.part`.
2. Investiga y escribe el guion. Agrégalo al plan de tu fecha (`planes/<fecha>.json`, tipo "fb", tu eid, `guion`,
   `segmentos` = párrafos del guion con `texto` y sin foto, `titulos_opciones`, `titulo_youtube`, `texto_facebook`,
   `texto_tiktok`, `intro`: false). CONSERVA lo que hay. Push (si choca: `git pull --rebase` y repite).
   El servidor prepara solo la voz del narrador de las fechas 2026-01-15/16/17 (puede tardar 1–3 h si hay cola).
3. Pide el material: `pedir/<fecha>-material.txt` en la rama `encargos` (1.ª línea la fecha, 2.ª tu eid). Cada 2 min
   `git fetch origin material` hasta ver `material/<fecha>/<eid>/info.json`; si en 40 min no aparece, vuelve a pedirlo.
   MIENTRAS ESPERAS haz `escena.part` y prueba tomas con `python3 tools/tres_d.py foto CARPETA/escena.js x.jpg SEG 576 1024 todo 300`
   (para probar antes de tener la voz, arma un `segs.json` provisional con duraciones estimadas: 2.5 palabras/s).
4. Con el material: `desde_material.py`, escribe `tomas.py` (usa `at(i,"palabra")` para que cada toma empiece cuando se
   dice esa palabra), `armar.py`, revisa 8–10 fotos de tomas distintas con Read (personajes dentro del cuadro, caras
   visibles, nada tapando, subtítulo legible) y corrige. Luego `audio.py` y `render.sh`.
5. Revisa 6 cuadros del `final.mp4` y que tenga voz (`ffmpeg -i final.mp4 -af volumedetect -f null -`).
6. Guarda en la rama `banco`: `banco/<fecha>_<eid>/video.mp4` (< 90 MB), `guion.txt`, `meta.json`
   {fecha, eid, tipo: "terror", estilo: "animado", titulo, titulos_opciones, texto, tema, fuentes, duracion} y
   `escenas/escena.js`; línea en `banco/INDICE.md` (sección "## Terror (22-dic)"). Push.

## Voces de ElevenLabs (solo si hay créditos)
Si el conector ElevenLabs funciona y `account_get_usage` muestra ≥ 5000 créditos libres, puedes hacer TODA la voz con
ElevenLabs (narrador "Lautaro - Strong Host" 9ntP1t8nQlNzqDRvAwtk; niña "Betty" iV6xDQ4wcM3ZcXDx30GB; señora
"Guadalupe" 4SvoAvHFF1wAZU7uCg9D; mujer seria "Luisa" 7EdtzVfCPxiJppwfll1f; hombre maduro "Berni" H9PuY3AusdlQdsZahmpv;
hombre joven "Dylan Arony" 1liNZqzlKTDkmMmX49Je; anciano ronco "Abuelo Ramon" sRJO39TFBL0JSuZYwaTn), modelo eleven_v4,
1 generación por segmento, un flow por video; las palabras con tiempos vienen en `creative_get_flow_run_status`
(`media[].words`; si un segmento largo viene sin palabras usa `python3 tools/animado/alinear.py audio.mp3 "texto"`); baja los mp3 con curl desde `media[].url` y arma `segs.json` con `archivo` por segmento (no hace falta
pedir material al servidor). Si no hay créditos o pide permiso, usa la voz del servidor (pasos 2–4).
