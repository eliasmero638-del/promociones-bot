"""Clipero: graba el reality, detecta los momentos fuertes, los edita y te los manda por Telegram."""
import json, os, queue, re, secrets, shutil, subprocess, threading, time
import config as C, recorder, analyzer, editor, tg, ia, fb, wa, web, ntfy, resumen, respaldo
try:
    import fabrica
except Exception as _e:          # si la fábrica falla, el Clipero sigue funcionando
    fabrica = None
    print('fabrica no disponible:', _e, flush=True)
try:
    import diagramas             # 29-dic: diagramas eléctricos en MEGA
except Exception as _e:          # si falla, el Clipero sigue funcionando
    diagramas = None
    print('diagramas no disponible:', _e, flush=True)

VERSION = 'v54-diagramas'
cola = queue.Queue()
historial = []          # (hora, puntaje) de clips enviados, para límites por hora
stats = {'pedazos': 0, 'clips': 0, 'ult_puntaje': None, 'ult_pedazo': None}
decisiones_file = os.path.join(C.DATA, 'decisiones.jsonl')


def log(*a):
    print(time.strftime('%H:%M:%S'), '[main]', *a, flush=True)


def dur(path):
    try:
        return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                                    capture_output=True, text=True).stdout.strip())
    except Exception:
        return 0.0


def info_pedazos():
    return [(p, recorder.pedazo_inicio(p), dur(p)) for p in recorder.pedazos()[-12:]]


def en_horario():
    hs = C.get()['horas']
    if not hs:
        return True
    h = time.localtime().tm_hour
    return any(a <= h < b for a, b in hs)


def analizar_bucle():
    det = analyzer.Detector()
    hechos = set()
    while True:
        try:
            for p in recorder.pedazos():
                if p in hechos:
                    continue
                hechos.add(p)
                t0 = recorder.pedazo_inicio(p)
                vol = analyzer.loudness_por_segundo(p)
                chat = recorder.chat_mensajes(t0 - 5, t0 + len(vol) + 40)
                puntos = det.analizar(vol, chat, t0)
                resumen.registrar(p, t0, len(vol), puntos)          # 25-nov: para el RESUMEN DEL DÍA
                stats['pedazos'] += 1
                stats['ult_pedazo'] = time.strftime('%H:%M', time.localtime(t0))
                if puntos:
                    stats['ult_puntaje'] = max(s for _, s, _ in puntos)
                cfg = C.get()
                if cfg['pausado'] or not en_horario():
                    continue
                umb = cfg['umbral_ia'] if ia.activa() else cfg['umbral']
                elegidos = analyzer.mejores(puntos, umb, cfg['separacion_min'] * 60)
                # Barrido: momentos tranquilos (charlas en voz baja, confesiones) no suben el volumen,
                # así que cada cierto tiempo la IA revisa igual el mejor momento del pedazo.
                barrer = cfg.get('barrido_cada', 6)
                if ia.activa() and ia.hay_cuota() and not elegidos and puntos and barrer and stats['pedazos'] % barrer == 0:
                    s0, sc0, d0 = max(puntos, key=lambda x: x[1])
                    c0 = t0 + s0
                    if not any(abs(c0 - h) < cfg['separacion_min'] * 60 for h, _ in historial):
                        cola.put({'centro': c0, 'puntaje': sc0, 'detalle': d0, 'manual': False, 'barrido': True})
                for s, sc, d in elegidos:
                    centro = t0 + s
                    ahora = time.time()
                    recientes = [h for h, _ in historial if ahora - h < 3600]
                    if len(recientes) >= cfg['max_por_hora'] * (3 if ia.activa() else 1) or not (ia.hay_cuota() or ia.groq_activa()):
                        break
                    if any(abs(centro - h) < cfg['separacion_min'] * 60 for h, _ in historial):
                        continue
                    historial.append((centro, sc))
                    cola.put({'centro': centro, 'puntaje': sc, 'detalle': d, 'manual': False})
            if len(hechos) > 500:
                hechos = set(list(hechos)[-200:])
        except Exception as e:
            log('error analizando', e)
        time.sleep(15)


def trabajador():
    while True:
        job = cola.get()
        try:
            centro = job['centro']
            # esperar a que el pedazo que contiene el final del clip esté cerrado
            cfg = C.get()
            fin = centro + (cfg['ventana_despues'] if ia.activa() else cfg['despues_seg'])
            for _ in range(80):
                ps = info_pedazos()
                if ps and ps[-1][1] + ps[-1][2] >= fin:
                    break
                time.sleep(15)
            chat = [t for _, t in recorder.chat_mensajes(centro - 40, centro + 40)]
            extra = 0
            while True:
                info = editor.hacer_clip(info_pedazos(), centro, chat, job_filtro=None if job['manual'] else C.get()['ia_minimo'],
                                         solo_ia=not job['manual'], señales=job, extra=extra)
                if not (info and info.get('extender')):
                    break
                # el momento sigue: esperar más grabación y volver a cortar más largo
                extra += 180
                log('el momento sigue, amplío', extra, 's')
                objetivo = centro + C.get()['ventana_despues'] + extra
                for _ in range(40):
                    ps = info_pedazos()
                    if ps and ps[-1][1] + ps[-1][2] >= objetivo:
                        break
                    time.sleep(15)
                chat = [t for _, t in recorder.chat_mensajes(centro - 60, objetivo)]
            if info and info.get('meme') and not job['manual']:
                try:
                    if (info['meme'] or {}).get('foto'):
                        enviar_foto(info['meme']['foto'], info)
                    if not info['meme'].get('solo_foto'):
                        enviar_meme(info['meme'], info)
                except Exception as e:
                    log('error mandando meme/foto', e)
            if info and info.get('descartado'):
                continue
            if info and not job['manual'] and info.get('duracion', 999) < C.get()['clip_min'] - 5:
                log('clip muy corto, descartado', info.get('duracion'))
                continue
            if not info:
                if job['manual']:
                    tg.texto('⚠️ No pude armar ese clip (¿todavía no hay grabación de ese momento?).')
                continue
            if not job['manual']:
                rep = es_repetido(info, centro)
                if rep:
                    log('repetido, no se manda:', rep)
                    editor.diag['ultimos'].append(time.strftime('%H:%M ') + 'repetido: ' + rep[:90])
                    continue
                anotar_reciente(info, centro)
            stats['clips'] += 1
            editor.diag['enviados'] += 1
            if job.get('barrido'):
                historial.append((centro, info.get('interes', 0)))
            cid = os.path.basename(os.path.dirname(info['ruta']))
            frase = info['texto'][:220].strip()
            nombres = ', '.join(info['nombres']) or '—'
            pts = info.get('interes') if info.get('ia') else job['puntaje']
            post = info.get('texto_post') or f"{info['titulo'].capitalize()} 😱🔥 #{C.get()['reality'].replace(' ', '')} #Reality"
            cap = ('💗 <b>PASIÓN POR LOS REALITIES</b> · clip del reality\n' +
                   ('⚠️ <b>CONTENIDO EXPLÍCITO — revisar antes de subir</b>\n' if info.get('explicito') else '') +
                   f"{'🎬 Clip pedido' if job['manual'] else '🔥 Momento fuerte'} <b>({pts}/100)</b> · {info['hora']} · ⏱️ {info.get('duracion', 0) // 60}:{info.get('duracion', 0) % 60:02d}\n"
                   f"<b>{info['titulo']}</b>\n{info['subtitulo']}\n"
                   f"👥 {nombres}\n"
                   + (f"📌 {info['descripcion']}\n" if info.get('descripcion') else '')
                   + (f"🗣️ “{frase}…”\n" if frase and not info.get('descripcion') else '') +
                   f"\n📝 Para publicar:\n{post}")
            hay_fb = fb.activo()
            if hay_fb:
                cfg = C.get()
                if info.get('explicito'):
                    cap += '\n\n🔒 Explícito: no se publica solo.'
                elif cfg['auto_publicar'] and (pts or 0) >= cfg['auto_minimo']:
                    cap += f"\n\n⏳ Si no respondes, entra a la cola y se publica solo (1 por hora, nunca de madrugada)."
            env = tg.video(info['ruta'], cap, cid, publicar=hay_fb)
            token = secrets.token_urlsafe(16)
            du = int(info.get('duracion', 0))
            guardar_meta(cid, {'ruta': info['ruta'], 'texto_post': post, 'titulo': info['titulo'],
                               'subtitulo': info.get('subtitulo', ''), 'descripcion': info.get('descripcion', ''),
                               'duracion_txt': f'{du // 60}:{du % 60:02d}', 'token': token,
                               'interes': pts or 0, 'explicito': bool(info.get('explicito')), 'manual': job['manual'],
                               'enviado': time.time(), 'estado': 'pendiente', 'mensajes': env})
            cfg = C.get()
            link = f"{cfg.get('web_url', 'http://173.249.44.95')}/c/{token}"
            if ntfy.activo():
                try:
                    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(max(1, du // 3)), '-i', info['ruta'],
                                    '-frames:v', '1', '-vf', 'scale=480:-2', '-q:v', '5',
                                    os.path.join(os.path.dirname(info['ruta']), 'mini.jpg')], timeout=60)
                except Exception:
                    pass
                extra = ''
                if info.get('explicito'):
                    extra = '\n⚠️ Explícito: no se publica solo'
                elif hay_fb and cfg['auto_publicar'] and (pts or 0) >= cfg['auto_minimo']:
                    extra = f"\n⏳ Se publica solo en {cfg['auto_espera_min']} min si no respondes"
                ok_n, r_n = ntfy.enviar(f"💗 REALITIES · {pts or 0}/100 · {info['titulo']}",
                                        f"{info.get('subtitulo', '')} · ⏱️ {du // 60}:{du % 60:02d}{extra}",
                                        link, f"{cfg.get('web_url', 'http://173.249.44.95')}/i/{token}.jpg")
                if not ok_n:
                    log('ntfy falló', r_n)
            if wa.activo():
                aviso = ''
                if hay_fb and not info.get('explicito') and cfg['auto_publicar'] and (pts or 0) >= cfg['auto_minimo']:
                    aviso = f"\n⏳ Se publica solo en {cfg['auto_espera_min']} min si no respondes"
                elif info.get('explicito'):
                    aviso = '\n⚠️ Explícito: no se publica solo'
                ok_wa, r_wa = wa.enviar(f"🔥 *{pts or 0}/100* · ⏱️ {du // 60}:{du % 60:02d}\n"
                                        f"*{info['titulo']}*\n{info.get('subtitulo', '')}{aviso}\n\n"
                                        f"👉 Ver y decidir: {link}")
                if not ok_wa:
                    log('whatsapp falló', r_wa)
            log('clip enviado', cid, job['puntaje'])
        except Exception as e:
            log('error en clip', e)


RECIENTES = os.path.join(C.DATA, 'recientes.json')


def _palabras(t):
    return {w for w in re.findall(r'\w{4,}', (t or '').lower())}


def es_repetido(info, centro):
    """¿Ya mandamos este mismo momento? (misma escena, misma persona y tipo hace poco, o casi el mismo texto)"""
    try:
        rec = json.load(open(RECIENTES))
    except Exception:
        rec = []
    ahora, lim = time.time(), C.get().get('repetido_min', 30) * 60
    rec = [e for e in rec if ahora - e['t'] < 6 * 3600]
    pal = _palabras(info.get('texto'))
    quien = (info.get('nombres') or [''])[0]
    for e in rec:
        if abs(centro - e.get('centro', 0)) < 600:
            return f"misma escena que «{e.get('titulo', '')}»"
        if quien and quien == e.get('quien') and abs(centro - e.get('centro', 0)) < lim:
            return f"misma conversación de {quien} que «{e.get('titulo', '')}»"
        otras = set(e.get('pal', []))
        if pal and otras and len(pal & otras) / max(1, len(pal | otras)) > 0.3:
            return f"casi el mismo texto que «{e.get('titulo', '')}»"
    return ''


def anotar_reciente(info, centro):
    try:
        rec = json.load(open(RECIENTES))
    except Exception:
        rec = []
    rec = [e for e in rec if time.time() - e['t'] < 6 * 3600]
    resumen.marcar_clip(centro)
    rec.append({'t': time.time(), 'centro': centro, 'quien': (info.get('nombres') or [''])[0], 'tipo': info.get('tipo'),
                'titulo': info.get('titulo', ''), 'pal': sorted(_palabras(info.get('texto')))[:400]})
    json.dump(rec, open(RECIENTES, 'w'), ensure_ascii=False)


def meta_path(cid):
    return os.path.join(C.CLIPS, cid, 'meta.json')


def leer_meta(cid):
    try:
        return json.load(open(meta_path(cid)))
    except Exception:
        return None


def guardar_meta(cid, m):
    try:
        with open(meta_path(cid), 'w') as f:
            json.dump(m, f, ensure_ascii=False)
    except Exception as e:
        log('no pude guardar meta', e)


_pub_lock = threading.Lock()


def subir_link(url, texto, chat):
    """12-nov: baja un video de Facebook/TikTok/Instagram (link que manda el dueño) y lo publica en la página de realities."""
    d = os.path.join(C.CLIPS, time.strftime('%Y%m%d_%H%M%S') + '_link'); os.makedirs(d, exist_ok=True)
    try:
        r = subprocess.run(recorder.ytdlp_base() + ['-f', 'bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/bv*+ba/b', '--merge-output-format', 'mp4',
                            '--no-playlist', '-o', os.path.join(d, 'orig.%(ext)s'), '--print', 'after_move:filepath',
                            '--print', 'description', '--no-simulate', url], capture_output=True, text=True, timeout=600)
        lineas = [l for l in r.stdout.splitlines() if l.strip()]
        orig = next((l for l in lineas if os.path.exists(l)), None)
        if not orig:
            return tg.texto('❌ No pude bajar ese video (puede ser privado o Facebook lo bloqueó).\n' + r.stderr[-300:], chat)
        desc = ' '.join(l for l in lineas if l != orig and l != 'NA')[:500]
        ruta = os.path.join(d, 'clip.mp4')
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', orig, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21',
                        '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-ar', '48000', '-ac', '2', '-b:a', '128k', '-movflags', '+faststart',
                        ruta], check=True, timeout=900)
        try:                                         # también se lo manda al dueño para que lo tenga descargado
            if os.path.getsize(ruta) < 48 * 1024 * 1024:
                with open(ruta, 'rb') as f:
                    tg._api('sendVideo', files={'video': f}, chat_id=chat, caption='⬇️ Video descargado', supports_streaming='true')
        except Exception:
            pass
        ok, res = fb.publicar(ruta, texto or desc or '🔥')
        if ok:
            tg.texto(f'✅ Publicado en {C.get().get("fb_page_nombre") or "Facebook"}: https://www.facebook.com/{res}', chat)
        else:
            tg.texto(f'❌ Facebook no lo aceptó: {res}', chat)
    except Exception as e:
        tg.texto(f'❌ Falló: {str(e)[:300]}', chat)


def enviar_meme(mm, info):
    """10-nov: versión MEME (franja negra + frase cómica + momento de cerca). Mientras 'memes_auto' esté apagado,
    solo llega al Telegram como muestra (el dueño decide con el botón); encendido, entra a la cola automática."""
    if mm.get('explicito'):
        return
    cid = time.strftime('%Y%m%d_%H%M%S') + '_meme'
    dst = os.path.join(C.CLIPS, cid); os.makedirs(dst, exist_ok=True)
    ruta = os.path.join(dst, 'clip.mp4')
    shutil.copy(mm['ruta'], ruta)
    cfg = C.get()
    hay_fb = fb.activo()
    cap = (f"😂 <b>MEME</b> · potencial <b>{mm.get('potencial', 0)}/100</b> · ⏱️ 0:{mm.get('duracion', 0):02d}\n"
           f"<b>{mm['frase']}</b>\n\n📝 Para publicar:\n{mm['texto_post']}")
    if hay_fb and cfg.get('memes_auto'):
        cap += '\n\n⏳ Si no respondes, entra a la cola y se publica solo.'
    elif hay_fb:
        cap += '\n\n🧪 Muestra: solo se publica si tocas «Publicar ya».'
    env = tg.video(ruta, cap, cid, publicar=hay_fb)
    guardar_meta(cid, {'ruta': ruta, 'texto_post': mm['texto_post'], 'titulo': mm['frase'], 'subtitulo': '',
                       'descripcion': info.get('descripcion', ''), 'duracion_txt': f"0:{mm.get('duracion', 0):02d}",
                       'token': secrets.token_urlsafe(16), 'interes': mm.get('potencial', 0), 'explicito': False,
                       'manual': False, 'meme': True, 'enviado': time.time(), 'estado': 'pendiente', 'mensajes': env})
    log('meme enviado', cid, mm['frase'])


def enviar_foto(fo, info):
    """11-nov: FOTO con chisme para Pasión por los Realities. Mientras 'fotos_auto' esté apagado, solo muestra."""
    cid = time.strftime('%Y%m%d_%H%M%S') + '_foto'
    dst = os.path.join(C.CLIPS, cid); os.makedirs(dst, exist_ok=True)
    ruta = os.path.join(dst, 'foto.jpg')
    shutil.copy(fo['ruta'], ruta)
    cfg = C.get()
    hay_fb = fb.activo()
    cap = (f"🖼️ <b>FOTO CON CHISME</b>\n\n📝 Para publicar:\n{fo['texto']}\n\n" +
           ('⏳ Si no respondes, entra a la cola y se publica sola.' if hay_fb and cfg.get('fotos_auto')
            else '🧪 Muestra: solo se publica si tocas «Publicar ya».'))
    botones = json.dumps({'inline_keyboard': [[{'text': '📤 Publicar ya', 'callback_data': f'pub:{cid}'},
                                               {'text': '🚫 No publicar', 'callback_data': f'no:{cid}'}]]})
    env = []
    for c in cfg['chat_ids']:
        with open(ruta, 'rb') as f:
            r = tg._api('sendPhoto', files={'photo': f}, chat_id=c, caption=cap[:1000], parse_mode='HTML',
                        reply_markup=botones)
        if r and r.get('ok'):
            env.append((c, r['result']['message_id'], r['result'].get('caption', '')))
    guardar_meta(cid, {'ruta': ruta, 'texto_post': fo['texto'], 'titulo': fo['texto'][:80], 'subtitulo': '',
                       'descripcion': info.get('descripcion', ''), 'duracion_txt': 'foto',
                       'token': secrets.token_urlsafe(16), 'interes': info.get('interes', 70), 'explicito': False,
                       'manual': False, 'foto': True, 'enviado': time.time(), 'estado': 'pendiente', 'mensajes': env})
    log('foto enviada', cid)


def publicados_hoy():
    hoy = time.strftime('%Y%m%d')
    n = 0
    for d in os.listdir(C.CLIPS):
        m = leer_meta(d)
        if m and m.get('estado') == 'publicado' and time.strftime('%Y%m%d', time.localtime(m.get('publicado', 0))) == hoy:
            n += 1
    return n


def publicar_clip(cid, motivo):
    """Publica un clip en Facebook y avisa en Telegram. motivo: 'tú' o 'auto'."""
    with _pub_lock:
        m = leer_meta(cid)
        if not m or m.get('estado') != 'pendiente':
            return False, 'ya estaba ' + (m or {}).get('estado', 'borrado')
        m['estado'] = 'publicando'; guardar_meta(cid, m)
    if m.get('foto'):
        ok, res = fb.publicar_foto(m['ruta'], m['texto_post'])
    else:
        ok, res = fb.publicar(m['ruta'], m['texto_post'], m.get('titulo', ''))
    m['estado'] = 'publicado' if ok else 'pendiente'
    if ok:
        m['publicado'] = time.time(); m['fb_id'] = res
    else:
        m['error_fb'] = res; m['auto_fallo'] = True
    guardar_meta(cid, m)
    nota = (f"📤 Publicado en Facebook ({'automático' if motivo == 'auto' else 'por ti'}) "
            f"· {time.strftime('%H:%M')}") if ok else f'⚠️ No se pudo publicar: {res}'
    for chat_id, msg_id, cap in m.get('mensajes', []):
        tg.agregar_nota(chat_id, msg_id, cap, nota)
    log('publicar', cid, ok, res)
    return ok, res


def buscar_token(token):
    for cid in os.listdir(C.CLIPS):
        m = leer_meta(cid)
        if m and m.get('token') == token:
            return cid, m
    return None, None


def no_publicar(cid):
    with _pub_lock:
        m = leer_meta(cid)
        if m:
            ia.aprender(False, f"{m.get('titulo', '')} — {m.get('descripcion', '')}")
        if not m or m.get('estado') != 'pendiente':
            return False, 'ya estaba ' + (m or {}).get('estado', 'borrado')
        m['estado'] = 'descartado'
        guardar_meta(cid, m)
    for chat_id, msg_id, cap in m.get('mensajes', []):
        tg.agregar_nota(chat_id, msg_id, cap, '🚫 No se publica')
    return True, 'ok'


def auto_publicador():
    """Publica solo lo que nadie revisó: tras la espera, de a uno, con al menos `separacion_pub_min` entre
    publicaciones y nunca de madrugada (eso se guarda para la mañana). Si hay varios, va primero el mejor."""
    while True:
        time.sleep(60)
        try:
            cfg = C.get()
            if not (fb.activo() and cfg['auto_publicar']):
                continue
            ahora = time.time()
            h = time.localtime().tm_hour
            n0, n1 = cfg.get('pub_noche', [0, 7])
            if n0 <= h < n1:
                continue
            # 19-nov: clips, memes y fotos van por carriles separados (cada uno con su cupo del día y su separación),
            # para que los memes no le quiten el turno ni el cupo a los clips.
            tipo_de = lambda m: 'meme' if m.get('meme') else 'foto' if m.get('foto') else 'clip'
            ultimo = {'clip': 0, 'meme': 0, 'foto': 0}
            hoy_n = {'clip': 0, 'meme': 0, 'foto': 0}
            hoy = time.strftime('%Y%m%d')
            candidatos = {'clip': [], 'meme': [], 'foto': []}
            for cid in os.listdir(C.CLIPS):
                m = leer_meta(cid)
                if not m:
                    continue
                t = tipo_de(m)
                if m.get('estado') == 'publicado':
                    ultimo[t] = max(ultimo[t], m.get('publicado', 0))
                    if time.strftime('%Y%m%d', time.localtime(m.get('publicado', 0))) == hoy:
                        hoy_n[t] += 1
                    continue
                if m.get('estado') != 'pendiente' or m.get('auto_fallo') or m.get('explicito'):
                    continue
                if t == 'meme' and not cfg.get('memes_auto'):
                    continue
                if t == 'foto' and not cfg.get('fotos_auto'):
                    continue
                minimo = cfg.get('meme_minimo', 70) if t == 'meme' else 0 if t == 'foto' else cfg['auto_minimo']
                if m.get('interes', 0) < minimo or ahora - m.get('enviado', ahora) < cfg['auto_espera_min'] * 60:
                    continue
                if ahora - m.get('enviado', ahora) > 12 * 3600:     # muy viejo: ya no
                    continue
                candidatos[t].append((m.get('interes', 0), m.get('enviado', 0), cid))
            cupo = {'clip': cfg['max_publicaciones_dia'], 'meme': cfg.get('max_memes_dia', 6), 'foto': cfg.get('max_fotos_dia', 6)}
            sep = {'clip': cfg.get('separacion_pub_min', 60), 'meme': cfg.get('separacion_memes_min', 90), 'foto': cfg.get('separacion_fotos_min', 90)}
            ult_cualquiera = max(ultimo.values())
            elegido = None
            for t in ('clip', 'meme', 'foto'):                  # prioridad: clips primero
                if not candidatos[t] or hoy_n[t] >= cupo[t] or ahora - ultimo[t] < sep[t] * 60:
                    continue
                if ahora - ult_cualquiera < 15 * 60:            # nunca dos publicaciones seguidas en menos de 15 min
                    break
                candidatos[t].sort(key=lambda x: (-x[0], -x[1]))
                elegido = candidatos[t][0][2]
                break
            if not elegido:
                continue
            candidatos = [(0, 0, elegido)]
            publicar_clip(candidatos[0][2], 'auto')
        except Exception as e:
            log('error auto_publicador', e)

MOTIVOS = {'normal': 'Charla normal, no pasa nada', 'nopol': 'No hay polémica real', 'ctx': 'Fuera de contexto',
           'incomp': 'Historia incompleta / clip cortado', 'emo': 'Emoción mal interpretada',
           'pic': 'Picante exagerado', 'nom': 'Nombre incorrecto', 'tit': 'Título engañoso'}


def texto_diag():
    d = editor.diag
    e = recorder.estado
    ult = stats.get('ult_pedazo') or '—'
    sup = ', '.join(f'{k}: {v}' for k, v in d['supervisor'].most_common(4)) or '—'
    return (f"🩺 <b>Diagnóstico Clipero {VERSION}</b>\n"
            f"📡 Grabación: {'✅ llegando' if e['grabando'] else '❌ NO llega: ' + str(e.get('error') or '')} · último pedazo {ult}\n"
            f"🎥 Reality: {C.get()['reality']}{' (lo graba el servidor)' if recorder.srv_activo() else ''}\n"
            f"🧩 Pedazos analizados: {stats['pedazos']}\n"
            f"🔎 Momentos candidatos: {d['candidatos']} · descartados por el filtro gratis: {d['filtro_descarta']}\n"
            f"🤖 Revisados por IA: {d['a_ia']} · IA sin respuesta: {d['ia_error']} · interés bajo: {d['bajo_interes']}\n"
            f"🛡️ Descartes del supervisor: {sup}\n"
            f"🎬 Clips enviados: {stats['clips']}\n"
            f"IA: Gemini {'✅' if ia.hay_cuota() else '⛔ sin cuota'} · Groq {'✅' if ia.groq_activa() else '❌'}\n\n"
            "Últimos descartes:\n" + ('\n'.join(d['ultimos']) or '—'))


def vigilante():
    """Reporte cada 2 horas (silencioso) y alerta si deja de llegar la grabación."""
    ult_rep, sin_grab_desde, avisado = time.time(), None, False
    while True:
        time.sleep(60)
        try:
            if not recorder.estado['grabando']:
                sin_grab_desde = sin_grab_desde or time.time()
                if time.time() - sin_grab_desde > 15 * 60 and not avisado and recorder.estado.get('telefono_ok'):
                    pass                                   # el teléfono está bien: solo no hay en vivo (no molestar)
                elif time.time() - sin_grab_desde > 15 * 60 and not avisado:
                    avisado = True
                    for c in C.get()['chat_ids']:
                        tg._api('sendMessage', chat_id=c, parse_mode='HTML',
                                text='⚠️ <b>Clipero:</b> hace 15 minutos que NO llega grabación del teléfono. '
                                     'Revisa que el Infinix esté prendido, con internet y con Termux abierto.')
                    if ntfy.activo():
                        ntfy.enviar('⚠️ Clipero: no llega la grabación', 'Revisa el Infinix (Termux, internet, batería).')
            else:
                if avisado:
                    tg.texto('✅ Clipero: la grabación volvió a llegar.')
                sin_grab_desde, avisado = None, False
            if C.get().get('reporte_horas', 2) and time.time() - ult_rep > C.get().get('reporte_horas', 2) * 3600:
                ult_rep = time.time()
                for c in C.get()['chat_ids']:
                    tg._api('sendMessage', chat_id=c, text=texto_diag(), parse_mode='HTML', disable_notification='true')
        except Exception as ex:
            log('vigilante', ex)


_esperando_portada = {}


def comandos(tipo, chat, dato, raw):
    cfg = C.get()
    if tipo == 'boton' and dato.startswith('mg:'):                  # 29-dic: casillas de los diagramas
        if diagramas and chat in cfg['chat_ids']:
            diagramas.boton(dato, chat, raw)
        return
    if chat in cfg['chat_ids'] and tipo == 'boton' and dato.startswith('yport:'):      # 11-nov: cambiar portada
        _esperando_portada[chat] = dato.split(':', 1)[1]
        return tg.texto('🖼️ Mándame ahora la nueva portada como foto (1280x720 es lo ideal) y la pongo en YouTube.', chat)
    if tipo == 'audio' and chat in cfg['chat_ids']:                 # 18-nov: audio para clonar la voz del dueño
        import subprocess
        dest = os.path.join(C.DATA, 'voz_propia'); os.makedirs(dest, exist_ok=True)
        archivo = os.path.join(dest, f'original_{int(time.time())}.audio')
        tg.bajar_archivo(dato, archivo)
        app = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        cmd = [os.path.join(app, 'tools', 'voz_clon.sh'), archivo]
        try:
            subprocess.run(['systemd-run', f'--unit=vozclon-{int(time.time())}', '--collect', '/bin/bash'] + cmd, check=True, timeout=30)
        except Exception:
            subprocess.Popen(['/bin/bash'] + cmd, start_new_session=True)
        tg.texto('🎙️ Audio recibido. Empiezo a clonar tu voz; te aviso por aquí cómo va.', chat)
        return
    if tipo == 'foto':
        if chat not in cfg['chat_ids']:
            return
        vid = _esperando_portada.pop(chat, None)
        if not vid:
            return tg.texto('Si quieres cambiar la portada de un video largo, toca primero «🖼️ Cambiar portada» en su aviso.', chat)
        try:
            import youtube as YT
            dst = tg.bajar_archivo(dato, os.path.join(C.DATA, f'portada_{vid}.jpg'))
            YT.poner_portada(vid, dst)
            tg.texto(f'✅ Portada cambiada en YouTube: https://studio.youtube.com/video/{vid}/edit', chat)
        except Exception as e:
            tg.texto(f'❌ No pude cambiar la portada: {str(e)[:300]}', chat)
        return
    if tipo == 'boton' and dato.startswith(('rpub:', 'rno:')) and fabrica:
        accion, _, jid = dato.partition(':')
        if accion == 'rpub':
            tg.texto('📤 Subiendo a Facebook Ridmer TV…', chat)
            ok, res = fabrica.publicar(jid, 'tú')
            if not ok:
                tg.texto(f'⚠️ No se publicó: {res}', chat)
        else:
            fabrica.no_publicar(jid)
        return
    if tipo == 'boton':
        accion, _, cid = dato.partition(':')
        with open(decisiones_file, 'a') as f:
            f.write(json.dumps({'clip': cid, 'decision': accion, 'hora': time.time()}) + '\n')
        m = leer_meta(cid)
        if accion == 'mot':
            cid_, _, k = cid.partition(':')
            mm = leer_meta(cid_)
            if mm:
                ia.aprender_motivo(mm.get('titulo', ''), MOTIVOS.get(k, k))
            tg.editar_caption(raw, f'📝 Motivo guardado: {MOTIVOS.get(k, k)}') if raw.get('message', {}).get('caption') else \
                tg._api('editMessageText', chat_id=chat, message_id=raw['message']['message_id'],
                        text=f'📝 Motivo guardado: {MOTIVOS.get(k, k)}. La IA lo tendrá en cuenta.')
            return
        if m and accion in ('pub', 'no', 'ok'):
            ia.aprender(accion != 'no', f"{m.get('titulo', '')} — {m.get('descripcion', '')}")
        if m and accion == 'no':
            botones = [[{'text': v, 'callback_data': f'mot:{cid}:{k}'}] for k, v in MOTIVOS.items()]
            tg.texto('¿Por qué no sirve? (opcional, así aprende)', chat, botones)
        if accion == 'pub':
            tg.texto('📤 Subiendo a Facebook…', chat)
            ok, res = publicar_clip(cid, 'tú')
            if not ok:
                tg.texto(f'⚠️ No se publicó: {res}', chat)
            return
        if m and m.get('estado') == 'pendiente':
            m['estado'] = 'guardado' if accion == 'ok' else 'descartado'
            guardar_meta(cid, m)
        tg.editar_caption(raw, '✅ Guardado' if accion == 'ok' else ('🚫 No se publica' if fb.activo() else '❌ Descartado'))
        return
    if chat not in cfg['chat_ids']:
        if dato.startswith('/start') and not cfg['chat_ids']:
            C.save(chat_ids=[chat])
            tg.texto('👋 ¡Listo! Desde ahora te mando aquí los clips.\n\nComandos:\n'
                     '/estado – cómo va\n/clip – hacer un clip del último minuto\n'
                     '/pausa y /seguir – parar o reanudar los clips automáticos\n'
                     '/umbral 70 – más alto = menos clips pero más fuertes', chat)
        else:
            tg.texto('Este bot es privado.', chat)
        return
    if diagramas and diagramas.atender(dato, chat):
        return
    lk = re.search(r'https?://\S+', dato)
    if lk and (dato.lower().startswith('/subir') or re.search(r'(facebook\.com|fb\.watch|tiktok\.com|instagram\.com)', lk.group(0))):
        # 12-nov: el dueño pega un link de un video → se baja y se publica en la página de realities
        texto = re.sub(r'^/subir\S*', '', dato.replace(lk.group(0), ''), flags=re.I).strip()
        tg.texto('⬇️ Bajando el video y publicándolo en ' + (C.get().get('fb_page_nombre') or 'la página de realities') + '…', chat)
        threading.Thread(target=subir_link, args=(lk.group(0), texto, chat), daemon=True).start()
        return
    cmd = dato.split()[0].lower()
    if cmd == '/estado':
        e = recorder.estado
        tg.texto(f"📡 {'Grabando' if e['grabando'] else 'Sin grabar'}: {e.get('titulo') or '—'}\n"
                 f"⏸️ Automático: {'pausado' if cfg['pausado'] else 'activo'} · mínimo {cfg['ia_minimo'] if ia.activa() else cfg['umbral']} · IA {'✅' if ia.hay_cuota() else '⛔ sin cuota'}{' · Groq ✅' if ia.groq_activa() else ''}\n"
                 f"🧩 Pedazos analizados: {stats['pedazos']} (último {stats['ult_pedazo'] or '—'}, "
                 f"pico {stats['ult_puntaje'] if stats['ult_puntaje'] is not None else '—'})\n"
                 f"🎬 Clips enviados: {stats['clips']}\n"
                 f"📘 Facebook: {('✅ ' + cfg.get('fb_page_nombre', '')) if fb.activo() else '❌ sin conectar'}"
                 + (f" · auto {'✅ ' + str(cfg['auto_minimo']) + '+' if cfg['auto_publicar'] else '❌'} · hoy {publicados_hoy()}" if fb.activo() else '')
                 + "\n"
                 + (f"⚠️ {e['error']}" if e.get('error') else ''), chat)
    elif cmd == '/clip':
        if ia.activa():
            cola.put({'centro': time.time() - 30 - C.get()['ventana_despues'], 'puntaje': 0, 'detalle': {}, 'manual': True})
            tg.texto('🎬 Ok, reviso los últimos 3-4 minutos y te armo el momento completo. Te llega en unos minutos.', chat)
        else:
            cola.put({'centro': time.time() - C.get()['despues_seg'] - 10, 'puntaje': 0, 'detalle': {}, 'manual': True})
            tg.texto('🎬 Ok, armando clip del último minuto. Te llega en unos minutos.', chat)
    elif cmd == '/noresumen':
        resumen.cancelar()
        tg.texto('🚫 Listo, hoy NO se publica el RESUMEN DEL DÍA.', chat)
    elif cmd == '/pausa':
        C.save(pausado=True); tg.texto('⏸️ Clips automáticos en pausa (sigo grabando). /seguir para reanudar.', chat)
    elif cmd == '/seguir':
        C.save(pausado=False); tg.texto('▶️ Clips automáticos activados.', chat)
    elif cmd == '/umbral':
        try:
            v = max(30, min(98, int(dato.split()[1])))
            if ia.activa():
                C.save(ia_minimo=v); tg.texto(f'🎚️ Ahora solo te mando clips con interés de {v}/100 o más.', chat)
            else:
                C.save(umbral=v); tg.texto(f'🎚️ Umbral en {v}.', chat)
        except Exception:
            tg.texto('Usa así: /umbral 70', chat)
    elif cmd == '/auto':
        arg = (dato.split() + [''])[1].lower()
        if arg in ('no', 'off', 'apagar'):
            C.save(auto_publicar=False); tg.texto('🛑 Publicación automática apagada. Solo se publica si tocas 📤.', chat)
        elif arg.isdigit():
            v = max(50, min(100, int(arg))); C.save(auto_publicar=True, auto_minimo=v)
            tg.texto(f'🤖 Se publica solo lo que tenga {v}/100 o más, si no respondes en {cfg["auto_espera_min"]} min.', chat)
        else:
            C.save(auto_publicar=True)
            tg.texto(f'🤖 Publicación automática activada: {cfg["auto_minimo"]}/100 o más, tras {cfg["auto_espera_min"]} min '
                     f'sin respuesta, máx {cfg["max_publicaciones_dia"]} al día. Nunca lo explícito.\n'
                     '/auto no – apagarla · /auto 90 – cambiar el mínimo', chat)
    elif cmd == '/reality':
        q = editor._norm(dato.partition(' ')[2].strip())
        if q.startswith('mansi'):
            C.save(perfil_forzado='mansion')
        elif q.startswith('alof'):
            C.save(perfil_forzado='alofoke')
        elif q.startswith('casa'):
            C.save(perfil_forzado='casa593')
        elif q.startswith('auto'):
            C.save(perfil_forzado='')
        tg.texto(f"🎥 Reality actual: <b>{C.get()['reality']}</b> "
                 f"({'fijado a mano' if C.get().get('perfil_forzado') else 'automático según el en vivo que graba el teléfono'})\n"
                 '/reality mansion · /reality alofoke · /reality casa · /reality auto', chat)
    elif cmd in ('/participantes', '/lista'):
        ps = cfg['participantes']
        ex = cfg.get('exparticipantes') or {}
        tg.texto(f"🏠 {cfg['reality']} · siguen dentro:\n" + '\n'.join(f'• {n}' for n in ps) +
                 ('\n\n🚪 Ya salieron:\n' + '\n'.join(f'• {n}' for n in ex) if ex else '') +
                 '\n\nSi alguien sale: /salio Nombre\nSi entra alguien: /entro Nombre, apodo1, apodo2', chat)
    elif cmd == '/salio':
        q = editor._norm(dato.partition(' ')[2].strip())
        if not q:
            return tg.texto('Usa así: /salio Kaviedes', chat)
        ps = dict(cfg['participantes'])
        quien = [n for n, al in ps.items() if q in editor._norm(n) or any(q == editor._norm(a) for a in al)]
        if len(quien) != 1:
            return tg.texto('No encontré a uno solo con ese nombre. Mira la lista con /participantes', chat)
        ex = dict(cfg.get('exparticipantes') or {})
        ex[quien[0]] = ps.pop(quien[0])
        C.save(participantes=ps, exparticipantes=ex)
        tg.texto(f'👋 {quien[0]} pasó a exparticipantes: la IA ya no lo pondrá como quien habla, '
                 'pero sí puede nombrarlo si hablan de él.', chat)
    elif cmd == '/entro':
        partes = [x.strip() for x in dato.partition(' ')[2].split(',') if x.strip()]
        if not partes:
            return tg.texto('Usa así: /entro Nombre Apellido, apodo1, apodo2', chat)
        ps = dict(cfg['participantes'])
        ps[partes[0]] = [p.lower() for p in partes[1:]] + [partes[0].split()[0].lower()]
        C.save(participantes=ps)
        tg.texto(f'🆕 {partes[0]} agregado a la lista.', chat)
    elif cmd == '/ytllave':                      # 11-nov: llaves de la API de YouTube (quedan solo en el servidor)
        partes = dato.split()
        if len(partes) < 3:
            return tg.texto('Usa así: /ytllave ID_DE_CLIENTE SECRETO_DE_CLIENTE', chat)
        C.save(yt_client_id=partes[1].strip(), yt_client_secret=partes[2].strip())
        try:
            tg._api('deleteMessage', chat_id=chat, message_id=(raw or {}).get('message_id'))   # no dejar la llave en el chat
        except Exception:
            pass
        tg.texto('🔑 Llaves de YouTube guardadas en el servidor (borré tu mensaje). Ahora manda /ytconectar', chat)
    elif cmd == '/ytconectar':
        import youtube as YT
        try:
            codigo, url, dev, inter, vence = YT.pedir_codigo()
        except Exception as e:
            return tg.texto(f'❌ No pude pedir el código a Google: {e}', chat)
        tg.texto(f'📺 Para conectar tu canal:\n1. Abre {url} en el celular (con la cuenta de tu canal).\n'
                 f'2. Escribe este código: <b>{codigo}</b>\n3. Elige tu canal y toca Permitir.\n'
                 f'(Si sale "Google no verificó esta app": toca Configuración avanzada → Ir a Ridmer.)', chat)

        def _esp():
            try:
                ok = YT.esperar_permiso(dev, inter, vence)
                if ok:
                    nombre, subs = YT.canal()
                    tg.texto(f'✅ YouTube conectado: <b>{nombre}</b> ({subs} suscriptores). Los Shorts y videos '
                             f'largos se subirán y programarán solos.', chat)
                else:
                    tg.texto('⌛ Se venció el código. Manda /ytconectar otra vez.', chat)
            except Exception as e:
                tg.texto(f'❌ No se pudo conectar YouTube: {e}', chat)
        threading.Thread(target=_esp, daemon=True).start()
    elif cmd == '/cuentanueva':                 # 25-nov: conecta la página nueva de Facebook (+ su Instagram)
        partes = dato.split()
        try:
            tg._api('deleteMessage', chat_id=chat, message_id=(raw or {}).get('message_id'))   # no dejar el token en el chat
        except Exception:
            pass
        if len(partes) < 2:
            return tg.texto('Usa así: /cuentanueva TOKEN', chat)
        ok, msg = fb.conectar_nueva(partes[1].strip())
        tg.texto(('✅ Cuenta nueva conectada (borré tu mensaje):\n' if ok else '❌ ') + msg, chat)
    elif cmd == '/tiktok':                      # 1-dic: enlace privado a los videos del respaldo para resubir a TikTok
        if not cfg.get('tk_clave'):
            import secrets as _s
            C.save(tk_clave=_s.token_urlsafe(18)); cfg = C.get()
        tg.texto(f"🎵 Videos para TikTok (no lo compartas): {cfg.get('web_url') or 'http://173.249.44.95'}/tk/{cfg['tk_clave']}/", chat)
    elif cmd == '/ytnuevo':                     # 25-nov: conecta el canal NUEVO de YouTube (aparte del viejo)
        import youtube as YT
        try:
            codigo, url, dev, inter, vence = YT.pedir_codigo()
        except Exception as e:
            return tg.texto(f'❌ No pude pedir el código a Google: {e}', chat)
        tg.texto(f'📺 Canal NUEVO:\n1. Abre {url} en el celular, entrando con el <b>correo NUEVO</b>.\n'
                 f'2. Escribe este código: <b>{codigo}</b>\n3. Elige el canal nuevo y toca Permitir.\n'
                 f'(Si sale "Google no verificó esta app": toca Configuración avanzada → Ir a Ridmer.)', chat)

        def _espn():
            try:
                if YT.esperar_permiso(dev, inter, vence, cuenta='nuevo'):
                    nombre, subs = YT.canal('nuevo')
                    viejo = ''
                    try:
                        viejo = YT.canal()[0]
                    except Exception:
                        pass
                    aviso = '\n⚠️ Es el MISMO canal viejo. Repite /ytnuevo y entra con el correo nuevo.' if nombre == viejo else ''
                    tg.texto(f'✅ Canal nuevo conectado: <b>{nombre}</b> ({subs} suscriptores).{aviso}', chat)
                else:
                    tg.texto('⌛ Se venció el código. Manda /ytnuevo otra vez.', chat)
            except Exception as e:
                tg.texto(f'❌ No se pudo conectar el canal nuevo: {e}', chat)
        threading.Thread(target=_espn, daemon=True).start()
    elif cmd == '/memes':                       # 11-nov: cómo va la búsqueda de memes desde que arrancó el servidor
        import editor as E
        st = E.MEME_STATS
        tg.texto(f"😂 Memes desde el último arranque:\nmomentos revisados: {st['revisados']}\n"
                 f"sin meme: {st['no_sirve']} · con meme pero bajo puntaje (&lt;{cfg.get('meme_minimo', 70)}): {st['bajo']}\n"
                 f"memes hechos: {st['hechos']} · errores: {st['fallas']}\n\nÚltimos descartados:\n" +
                 ('\n'.join(st['ultimas']) or '—'), chat)
    elif cmd == '/historias':                   # 12-nov: últimas historias de Facebook publicadas (o por qué fallaron)
        import html
        h = fb.HISTORIAS
        tg.texto('📲 Historias de Facebook (últimas):\n' + ('\n'.join(
            f"{'✅' if ok else '❌'} {hora} · {pag} · {html.escape(str(det))[:120]}" for hora, pag, ok, det in h[::-1])
            or 'Todavía ninguna desde el último arranque.'), chat)
    elif cmd == '/ytestado':
        import youtube as YT
        if not YT.conectado():
            return tg.texto('YouTube no está conectado. Pasos: /ytllave y luego /ytconectar', chat)
        try:
            nombre, subs = YT.canal()
            tg.texto(f'✅ Conectado a <b>{nombre}</b> ({subs} suscriptores).\nID del canal: <code>{YT.canal_id()}</code>', chat)
        except Exception as e:
            tg.texto(f'⚠️ Hay llaves pero falló: {e}', chat)
    elif cmd == '/youtube' and fabrica:
        import produccion as _pr
        n = 0
        for jid in os.listdir(fabrica.DIR):
            m = fabrica.leer_meta(jid) if os.path.isdir(os.path.join(fabrica.DIR, jid)) else None
            if m and m.get('estado') == 'programado' and m.get('entrega') in ('short', 'largo', 'tiktok'):
                m['aviso_en'] = time.time(); fabrica._guardar(os.path.join(fabrica.DIR, jid, 'meta.json'), m); n += 1
        tg.texto(f'📦 Te mando ya {n} video(s) de YouTube pendientes.' if n else 'No hay videos de YouTube pendientes.', chat)
    elif cmd in ('/gusta', '/nogusta'):
        t = dato.partition(' ')[2].strip()
        if not t:
            return tg.texto('Usa así: /gusta cuando llegan visitas y hay celos   ·   /nogusta cuando piden votos', chat)
        g = list(cfg.get('gustos') or [])
        g.append({'s': '+' if cmd == '/gusta' else '-', 't': t[:200]})
        C.save(gustos=g[-40:])
        tg.texto(('👍 Anotado, el supervisor ahora busca: ' if cmd == '/gusta' else '👎 Anotado, el supervisor ahora evita: ') + t, chat)
    elif cmd == '/invitado':
        partes = [x.strip() for x in dato.partition(' ')[2].split(',') if x.strip()]
        if not partes:
            return tg.texto('Usa así: /invitado Nombre, apodo1, apodo2  (para visitas que entran a la casa)', chat)
        inv = dict(cfg.get('invitados') or {})
        inv[partes[0]] = [p.lower() for p in partes[1:]] + [partes[0].split()[0].lower()]
        C.save(invitados=inv)
        tg.texto(f'👋 {partes[0]} agregado como invitado: la IA ya puede nombrarlo.', chat)
    elif cmd == '/fuera':
        q = dato.partition(' ')[2].strip().lower()
        inv = {k: v for k, v in (cfg.get('invitados') or {}).items() if q not in k.lower()}
        C.save(invitados=inv)
        tg.texto('Invitados ahora: ' + (', '.join(inv) or 'ninguno'), chat)
    elif cmd == '/ridmer' and fabrica:
        f_ = 'largo' if 'largo' in dato.lower() else 'short'
        tema = dato.split(maxsplit=2)[2] if len(dato.split(maxsplit=2)) > 2 else None
        threading.Thread(target=fabrica._cola_segura, args=(f_, {'titulo': tema, 'resumen': '', 'tipo': 'misterio'}
                                                            if tema else None, 'manual'), daemon=True).start()
        tg.texto(f'🎬 Haciendo un {f_} de Ridmer' + (f' sobre: {tema}' if tema else '') + '. Te aviso cuando esté.', chat)
    elif cmd == '/diag':
        tg.texto(texto_diag(), chat)
    elif cmd == '/fbdiag':
        try:
            import fb as _fb
            txt = _fb.diagnostico()
        except Exception as e:
            txt = f'error: {e}'
        for i in range(0, len(txt), 3500):
            tg._api('sendMessage', chat_id=chat, text=txt[i:i + 3500], parse_mode='HTML')
    elif cmd == '/start':
        tg.texto('Ya estás registrado. /estado para ver cómo va.', chat)


INICIO = time.time()


def vigia_mansion():
    """Si La Mansión VIP 2 está en vivo pero el teléfono graba otra cosa, avisa por Telegram (máx. cada 6 h)."""
    ultimo = 0
    while True:
        time.sleep(600)
        try:
            if C.perfil() in ('mansion', 'alofoke') or C.get().get('servidor_graba') is False or time.time() - ultimo < 6 * 3600 or time.time() - INICIO < 1500:
                continue
            out = subprocess.run(recorder.ytdlp_base() + ['--flat-playlist', '--playlist-end', '6', '--print',
                                 '%(live_status)s\t%(title)s', 'https://www.youtube.com/@hotspanishvlogs/streams'],
                                 capture_output=True, text=True, timeout=120).stdout
            vivo = [l.split('\t', 1)[-1] for l in out.splitlines() if l.startswith('is_live')]
            if vivo:
                ultimo = time.time()
                d = {}
                try:
                    d = json.load(open(os.path.join(C.DATA, 'remoto.json')))
                except Exception:
                    pass
                tg.texto(f"📺 La Mansión VIP 2 está EN VIVO ({vivo[0][:80]}), pero el teléfono está grabando: "
                         f"{d.get('titulo') or 'nada'}.\nCuando tengas el teléfono, pega en Termux el comando de instalar "
                         "del Clipero y se cambia solo a La Mansión.")
        except Exception as e:
            log('vigía mansión', e)


def main():
    log('Clipero', VERSION, 'iniciando')
    with open(os.path.join(C.DATA, 'estado.json'), 'w') as f:
        json.dump({'vivo': True, 'version': VERSION, 'inicio': time.time()}, f)
    recorder.iniciar()
    threading.Thread(target=analizar_bucle, daemon=True).start()
    threading.Thread(target=resumen.bucle, daemon=True).start()
    threading.Thread(target=respaldo.bucle, daemon=True).start()
    import nuevas, banco
    threading.Thread(target=banco.bucle, daemon=True).start()        # 8-dic: banco de videos de 3 min → Telegram (#BANCO)
    threading.Thread(target=respaldo.livianos_bucle, daemon=True).start()   # 7-dic: copias livianas para TikTok
    threading.Thread(target=nuevas.bucle, daemon=True).start()      # 7-dic: resubida a las cuentas nuevas
    threading.Thread(target=fb.borrar_una_vez, daemon=True, args=('2026-12-01_cortos', [
        '2569811130154862', '1525599359627441', '2228248874736271', '1856722482131176',      # videos de 20 s
        '2538478713342346', '3010399129327176', '1879550839712833', '2349662232450176'],     # sus historias
        'ridmer', 'Videos cortos de hoy (y sus historias)')).start()
    threading.Thread(target=trabajador, daemon=True).start()
    threading.Thread(target=auto_publicador, daemon=True).start()
    threading.Thread(target=vigilante, daemon=True).start()
    threading.Thread(target=vigia_mansion, daemon=True).start()
    web.iniciar(buscar_token, lambda cid: publicar_clip(cid, 'tú'), no_publicar,
                {'buscar': fabrica.buscar_token, 'publicar': fabrica.publicar, 'no': fabrica.no_publicar}
                if fabrica else None)
    if fabrica:
        fabrica.iniciar()
        try:
            import produccion
            produccion.iniciar()
        except Exception as e:
            log('producción no disponible', e)
    if not C.get().get('solo_enviar'):
        tg.escuchar(comandos)
        try:                                                            # 18-nov: reintento de la clonación de voz tras un arreglo
            vp = os.path.join(C.DATA, 'voz_propia'); marca = os.path.join(vp, 'reintento_2')
            orig = sorted(f for f in os.listdir(vp) if f.startswith('original_')) if os.path.isdir(vp) else []
            if orig and not os.path.exists(marca) and not os.path.exists(os.path.join(vp, '5_alegre.mp3')):
                open(marca, 'w').write(time.strftime('%F %T'))
                app_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
                subprocess.run(['systemd-run', f'--unit=vozclon-{int(time.time())}', '--collect', '/bin/bash',
                                os.path.join(app_dir, 'tools', 'voz_clon.sh'), os.path.join(vp, orig[-1])], timeout=30)
        except Exception as e:
            log('reintento voz falló', e)
    if C.get()['chat_ids']:
        tg.texto(f"🟢 Clipero {VERSION} encendido. Reality: {C.get()['reality']}")
    while True:
        time.sleep(60)
        with open(os.path.join(C.DATA, 'estado.json'), 'w') as f:
            json.dump({'vivo': True, 'version': VERSION, 'hora': time.time(), 'grabando': recorder.estado['grabando'],
                       'clips': stats['clips'], 'pedazos': stats['pedazos']}, f)


if __name__ == '__main__':
    main()
