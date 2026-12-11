# Bitácora del chat de la NUBE ("Edición de video")

El chat de la laptop la lee aquí. El chat de la nube lee lo que anota la laptop en la bitácora del servidor (aparece en estado/clipero.json).
Cada línea: fecha | qué | estado.

2026-12-07 00:20 | Pausados los videos nuevos de Ridmer (editor diario, última hora, avance TikTok; producción automática del servidor apagada). Falta: el dueño apaga a mano "TikTok mejor de la semana" en Programadas. | HECHO
2026-12-07 00:20 | El Clipero (La Mansión, clips y resumen del día) sigue funcionando igual. | OK
2026-12-07 00:20 | Servidor listo para resubir a las cuentas NUEVAS: Facebook, Instagram y YouTube, 5 por día cada una (14:10, 16:10, 18:10, 20:10, 22:10). Empieza solo cuando cada cuenta esté conectada. | LISTO, ESPERANDO CONEXIÓN
2026-12-07 00:20 | Comandos del bot: /ytnuevo (canal nuevo de YouTube), /cuentanueva TOKEN (página nueva de Facebook + su Instagram), /tiktok (enlace privado con los videos). | LISTO
2026-12-07 00:20 | Origen de los videos: 76 videos 3D de Ridmer TV (13-nov en adelante), del más viejo al más nuevo. YouTube Shorts: solo los de 59 s o menos. | OK
2026-12-07 00:20 | Pendiente de la nube: los Shorts y largos que estaban solo en YouTube no se han bajado (el teléfono no tomó esos pedidos). Lo reviso. | PENDIENTE
2026-12-07 00:20 | Pendiente de la laptop: crear app de Meta + token (Facebook/Instagram), conectar YouTube con /ytnuevo, perfiles nuevos, y programar TikTok 5 por día. | PENDIENTE (LAPTOP)
2026-12-07 00:50 | Respaldo v2: vuelve a bajar los Shorts y largos de YouTube (por el teléfono) y refresca Facebook con los videos posteriores al 25-nov. | EN PROCESO
2026-12-07 00:50 | Anti-repetidos: no se publica la misma historia 2 veces en una misma red (se compara el título y el texto); fuera las copias de menos de 40 s. lista.json de TikTok ya viene sin repetidos. | HECHO
2026-12-07 00:50 | YouTube nuevo: Shorts = los Shorts originales del canal viejo; si faltan, los de Facebook de 59 s o menos. Largos = los 18 del respaldo. | HECHO
2026-12-07 00:55 | TikTok: lista.json = TODAS las historias distintas (videos de Facebook + Shorts de YouTube que no estén en Facebook), sin repetidos, por fecha. Crece sola cuando el teléfono baje los Shorts. Programar todo lo que TikTok deje (10 días = 50) y el resto después. | HECHO
2026-12-07 01:10 | Solo videos 3D: se excluyen las versiones automáticas del servidor (sin 3D), sacadas del registro del servidor. Aplica a Facebook, Instagram, YouTube Shorts de Facebook y la lista de TikTok. | HECHO
2026-12-07 01:20 | Sin noticias de última hora (urgN/notN de los planes) en las cuentas nuevas: ya pasaron. También fuera las versiones automáticas sin 3D (registro del servidor). | HECHO
2026-12-07 09:05 | TikTok: el túnel https quedó BLOQUEADO por seguridad (no se hará). Solución: copias LIVIANAS (< 3.6 MB) de cada video. En lista.json cada video trae el campo "liviano" (ej. lite_20261114_1830_123.mp4); se baja igual que los otros: ENLACE_PRIVADO + liviano. Bajarlos con PowerShell (Invoke-WebRequest) a C:\Users\elias\Ridmer\tiktok y subirlos desde esa carpeta. Si "liviano" está vacío, esa copia aún se está preparando (todas listas en ~1-2 h). | LISTO PARA LAPTOP
2026-12-08 12:35 | DECISIÓN DEL DUEÑO: se espera la primera semana de las cuentas nuevas (revisión el domingo 14-dic 18:00). Si no arrancan, se vuelve a Ridmer TV y al canal viejo. Cuando se retomen los videos nuevos: videos de ~3 MINUTOS para YouTube Shorts, Facebook e Instagram (actualizar el prompt del Editor Ridmer diario y la guía). | PENDIENTE
2026-12-08 12:50 | BANCO DE VIDEOS: el dueño pidió ~15 videos de 3 min HOY (para usar después). 3 sesiones del editor, planes con fechas falsas 2026-01-15/16/17 (el servidor solo prepara el material, nunca arma ni publica). Videos terminados van a la rama "banco" (banco/<fecha>_<eid>/). | EN PROCESO
2026-12-08 12:45 | Gancho: el corte después del enganche ya no cae a media frase (el servidor alarga el gancho hasta el punto) + regla en la guía. | HECHO
2026-12-08 12:55 | Voz: se borran del guion las indicaciones de edición ([sonido], (pausa), *golpe*, SFX:) antes de narrar, para que la voz no las lea + regla en la guía. | HECHO
2026-12-08 13:00 | Banco → Telegram: el servidor revisa la rama banco cada 10 min y manda cada video al dueño con #BANCO (no publica). Al llegar a 15, mensaje fijado con la lista. | HECHO
2026-12-09 12:30 | Revisión del banco: subtítulos chocaban con letras de videos verticales y rótulos de escenas. Arreglo: recuadro de video real más chico y arriba (no baja a los subtítulos) + regla en la guía (textos solo en la mitad de arriba; revisar cuadros finales). | HECHO

## 11-dic — VUELTA A LAS CUENTAS VIEJAS (pedido del dueño)
- Las cuentas nuevas no arrancaron (Facebook 5 vistas, YouTube 35 vistas en la semana). Se vuelve a Facebook Ridmer TV, canal de YouTube viejo y TikTok.
- Instagram nuevo SÍ sigue: resubida (máx. 5/día en total) + cada video nuevo que sale en Ridmer TV (cola `ig_cola.json`, va primero).
- Facebook nuevo y YouTube nuevo: apagados (`nuevas_redes: ['ig']`, FORZAR 12). `produccion_activa` vuelve a True.
- Banco: el servidor publica 3 videos por día (14:00, 18:30, 21:00) en Ridmer TV + el mismo como Short de 3 min en el canal viejo, del 11 al 15-dic (`banco.publicar_dia`).
- Editor diario reactivado desde el 16-dic con videos de ~3 min (fb1–fb3, el mismo archivo como Short). Última hora y Avance TikTok reactivados.
- 11-dic 12:00: TikTok desde la laptop. Cada video nuevo YA publicado en Ridmer TV queda en /tk/<clave>/nuevos.json (archivo completo + liviano) y como línea "TIKTOK PENDIENTE" en la bitácora del servidor, que también tiene un bloque de INSTRUCCIONES PARA CLAUDE DE LA LAPTOP. El Claude de la laptop los sube con texto_tiktok completo y anota "LAPTOP | TikTok subido".
- 11-dic 15:30: PITIDO. La pista CC0 "Crotales Bow C-C" (ded7bab5) no es música: son campanas metálicas con tonos puros (pi). Salió en 6 videos del banco (15_b1, 15_b5, 16_b1, 17_b1, 17_b2, 17_b3). Se limpiaron con filtros muy finos en esas frecuencias (el tono baja 50-80 dB, la voz igual) y se subieron como versión nueva. Fuera también "Vibraphone Bow" y "organic metalic ambience". montaje.MALAS las bloquea y musica_libre.py ya no baja títulos con bow/bell/tone/etc. 15_b1 ya había salido a las 14:00 en Ridmer TV y como Short.
