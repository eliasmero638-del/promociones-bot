"""7-dic: RESUBIDA a las CUENTAS NUEVAS (pedido del dueño). Toma los videos del respaldo (los de Ridmer TV en 3D,
del más viejo al más nuevo) y los publica solos:
- Facebook (página nueva) y su Instagram: hasta 5 por día.
- YouTube (canal nuevo): Shorts (solo videos de 59 s o menos) y videos largos del respaldo.
7-dic: el dueño pidió 5 por día en cada red desde el primer día (sin arranque suave).
Nada antes de las 14:00. Cada cuenta empieza recién cuando está conectada (/cuentanueva, /ytnuevo).
"""
import glob, json, os, re, subprocess, threading, time
import requests
import config as C, fb, tg

D = os.path.join(C.DATA, 'respaldo')
EST = os.path.join(D, 'nuevas_estado.json')
HORAS = ['14:10', '16:10', '18:10', '20:10', '22:10']           # turnos del día (hora de Ecuador)
TOPE = {'fb': 5, 'ig': 10, 'yt_short': 4, 'yt_largo': 1}
BITA = os.path.join(D, 'bitacora.md')


def log(*a):
    print(time.strftime('%H:%M:%S'), '[nuevas]', *a, flush=True)


def _leer():
    try:
        return json.load(open(EST))
    except Exception:
        return {'hechos': {}, 'inicio': {}, 'hoy': {}}


def _guardar(e):
    json.dump(e, open(EST + '.tmp', 'w'), ensure_ascii=False, indent=1)
    os.replace(EST + '.tmp', EST)


def _videos_fb():
    out = []
    for f in sorted(glob.glob(os.path.join(D, 'fb', '*.mp4'))):
        try:
            inf = json.load(open(f[:-4] + '.json'))
        except Exception:
            inf = {}
        out.append({'clave': os.path.basename(f), 'ruta': f, 'titulo': inf.get('title') or '',
                    'texto': inf.get('description') or inf.get('title') or '', 'seg': float(inf.get('length') or 0)})
    # 7-dic: fuera los muy cortos (copias de 20 s) y las historias repetidas
    import respaldo as R
    out = [v for v in out if (v['seg'] == 0 or v['seg'] >= 40) and R.es_3d(v['clave'])           # solo los 3D
           and not R.es_noticia(v['titulo'] + ' ' + v['texto'][:200])]                            # sin noticias viejas
    return R.sin_repetidos(out, lambda v: v['titulo'] + ' ' + v['texto'][:120])


COLA_IG = os.path.join(D, 'ig_cola.json')
DIR_IG = os.path.join(D, 'ig_nuevos')


def encolar_ig(path, titulo, texto):
    """11-dic: cada video nuevo que sale en Facebook Ridmer TV también va al Instagram nuevo (dentro de sus 5 por día)."""
    try:
        import shutil
        os.makedirs(DIR_IG, exist_ok=True)
        clave = 'nuevo_' + time.strftime('%Y%m%d_%H%M%S') + '.mp4'
        dst = os.path.join(DIR_IG, clave)
        shutil.copy(path, dst)
        try:
            cola = json.load(open(COLA_IG))
        except Exception:
            cola = []
        cola.append({'clave': clave, 'ruta': dst, 'titulo': titulo or '', 'texto': texto or titulo or '', 'seg': fb._dur(dst)})
        json.dump(cola, open(COLA_IG, 'w'), ensure_ascii=False, indent=1)
        log('a la cola de Instagram', clave, (titulo or '')[:60])
    except Exception as ex:
        log('no pude encolar para Instagram', ex)


TK_NUEVOS = os.path.join(D, 'tk_nuevos.json')
DIR_TK = os.path.join(D, 'tk_nuevos')


def encolar_tiktok(path, titulo, texto_tiktok, texto_fb=''):
    """11-dic: cada video nuevo YA publicado en Facebook Ridmer TV queda listo para que el Claude de la laptop lo suba a
    TikTok (lista /tk/<clave>/nuevos.json + copia liviana + línea en la bitácora)."""
    def _hacer():
        try:
            import shutil, respaldo as R
            os.makedirs(DIR_TK, exist_ok=True)
            arch = 'tknuevo_' + time.strftime('%Y%m%d_%H%M') + '.mp4'
            dst = os.path.join(DIR_TK, arch)
            shutil.copy(path, dst)
            os.makedirs(R.LITE, exist_ok=True)
            lite = R.liviano(dst, os.path.join(R.LITE, arch))
            try:
                lista = json.load(open(TK_NUEVOS))
            except Exception:
                lista = []
            txt = texto_tiktok or texto_fb or titulo
            lista.append({'archivo': arch, 'liviano': ('lite_' + arch) if lite else '', 'titulo': titulo,
                          'texto_tiktok': txt, 'publicado_facebook': time.strftime('%F %H:%M'),
                          'seg': round(fb._dur(dst))})
            json.dump(lista, open(TK_NUEVOS, 'w'), ensure_ascii=False, indent=1)
            bitacora(f"TIKTOK PENDIENTE | {arch} | {titulo[:90]} | texto: {' '.join(txt.split())[:400]}")
            log('listo para TikTok (laptop)', arch)
        except Exception as ex:
            log('no pude preparar TikTok', ex)
    threading.Thread(target=_hacer, daemon=True).start()


def _cola_ig():
    try:
        return [v for v in json.load(open(COLA_IG)) if os.path.exists(v['ruta'])]
    except Exception:
        return []


def _shorts_yt():
    """Shorts originales del canal viejo (del respaldo); si no hay, los de Facebook de 59 s o menos."""
    import respaldo as R
    out = []
    for f in sorted(glob.glob(os.path.join(D, 'yt', 'short_*.mp4'))):
        try:
            inf = json.load(open(f[:-4] + '.json'))
        except Exception:
            continue
        out.append({'clave': os.path.basename(f), 'ruta': f, 'titulo': inf.get('titulo', ''),
                    'texto': inf.get('descripcion', ''), 'tags': inf.get('tags', []), 'seg': inf.get('seg', 0)})
    out = [v for v in out if not R.es_noticia(v['titulo'] + ' ' + v['texto'][:200])]
    out += [v for v in _videos_fb() if 0 < v['seg'] <= 59]
    return R.sin_repetidos(out, lambda v: v['titulo'] + ' ' + v['texto'][:120])


def _largos_yt():
    out = []
    for f in sorted(glob.glob(os.path.join(D, 'yt', 'largo_*.mp4'))):
        try:
            inf = json.load(open(f[:-4] + '.json'))
        except Exception:
            continue
        out.append({'clave': os.path.basename(f), 'ruta': f, 'titulo': inf.get('titulo', ''),
                    'texto': inf.get('descripcion', ''), 'tags': inf.get('tags', [])})
    return out


def _cupo(e, red, hay_largo=True):
    """5 por día en cada red; en YouTube 4 Shorts + 1 largo (si no quedan largos, 5 Shorts)."""
    e['inicio'].setdefault(red, time.strftime('%F'))
    if red == 'yt_short':
        return 4 if hay_largo else 5
    return TOPE[red]


def bitacora(linea):
    """Diario de todo lo que se publica en las cuentas nuevas (lo lee también el chat de la laptop)."""
    try:
        with open(BITA, 'a') as f:
            f.write(time.strftime('%Y-%m-%d %H:%M') + ' | ' + linea + '\n')
    except Exception:
        pass


def _turno_actual():
    hm = time.strftime('%H:%M')
    return sum(1 for h in HORAS if hm >= h)        # cuántos turnos ya pasaron hoy


# ---------- Instagram (subida reanudable desde el archivo, sin URL pública) ----------
def _ig(path, texto, ig_id, tok):
    v = fb._v()
    r = requests.post(f'https://graph.facebook.com/{v}/{ig_id}/media', data={
        'media_type': 'REELS', 'upload_type': 'resumable', 'caption': texto[:2100], 'share_to_feed': 'true',
        'access_token': tok}, timeout=60).json()
    if 'id' not in r:
        raise RuntimeError(r.get('error', {}).get('message', str(r)))
    cid, uri = r['id'], r.get('uri') or f'https://rupload.facebook.com/ig-api-upload/{v}/{r["id"]}'
    with open(path, 'rb') as f:
        u = requests.post(uri, data=f, timeout=900, headers={
            'Authorization': f'OAuth {tok}', 'offset': '0', 'file_size': str(os.path.getsize(path))}).json()
    log('ig subida', os.path.basename(path), round(os.path.getsize(path) / 1e6, 1), 'MB', str(u)[:200])
    if 'debug_info' in u or ('error' in u and not u.get('success')):
        # 17-dic: la subida directa falla con los de 3 min (ProcessingFailedError): plan B, que Instagram lo baje de aquí
        import shutil
        os.makedirs(DIR_IG, exist_ok=True)
        nom = os.path.basename(path)
        if not re.match(r'^nuevo_[0-9]{8}_[0-9]{6}\.mp4$', nom):
            nom = f'ig_{int(time.time())}.mp4'
            shutil.copy(path, os.path.join(DIR_IG, nom))
        url = f"{C.get().get('web_url', 'http://173.249.44.95')}/igv/{C.get().get('tk_clave')}/{nom}"
        r = requests.post(f'https://graph.facebook.com/{v}/{ig_id}/media', data={
            'media_type': 'REELS', 'video_url': url, 'caption': texto[:2100], 'share_to_feed': 'true',
            'access_token': tok}, timeout=60).json()
        log('ig plan B (video_url)', nom, str(r)[:200])
        if 'id' not in r:
            raise RuntimeError('plan B: ' + r.get('error', {}).get('message', str(r)))
        cid = r['id']
    s = {}
    for _ in range(150):                                  # 17-dic: hasta 25 min procesando (los de 3 min tardan más)
        s = requests.get(f'https://graph.facebook.com/{v}/{cid}', params={'fields': 'status_code,status',
                                                                         'access_token': tok}, timeout=30).json()
        if s.get('status_code') == 'FINISHED':
            break
        if s.get('status_code') == 'ERROR':
            raise RuntimeError('Instagram no procesó el video: ' + str(s.get('status')))
        time.sleep(10)
    else:
        raise RuntimeError('Instagram sigue procesando tras 25 min: ' + str(s)[:200])
    p = requests.post(f'https://graph.facebook.com/{v}/{ig_id}/media_publish',
                      data={'creation_id': cid, 'access_token': tok}, timeout=60).json()
    if 'id' not in p:
        raise RuntimeError(p.get('error', {}).get('message', str(p)))
    return p['id']


def _fb_nueva(path, texto, titulo, pid, tok):
    if fb._dur(path) <= 90:
        return fb._reel(path, texto, pid, tok)
    return fb._video(path, texto, titulo, pid, tok)


def _yt(path, titulo, texto, tags, short):
    import youtube as YT
    if short and '#shorts' not in titulo.lower():
        titulo = (titulo[:90] + ' #shorts').strip()
    return YT.subir(path, titulo[:100] or 'Ridmer', texto[:4900], tags or ['historias', 'misterio', 'ridmer'],
                    cuenta='nuevo')


def ciclo():
    c = C.get()
    e = _leer()
    hoy = time.strftime('%F')
    if e.get('dia') != hoy:
        e['dia'], e['hoy'] = hoy, {}
    turno = _turno_actual()
    if not turno:
        return
    fbv = _videos_fb()
    pid, tok, nombre, ig_id = fb.nueva()
    redes = []
    if pid:
        redes.append('fb')
        if ig_id:
            redes.append('ig')
    if c.get('yt_refresh_nuevo'):
        redes += ['yt_short', 'yt_largo']
    solo = c.get('nuevas_redes')                 # 11-dic: el dueño volvió a las cuentas viejas; de las nuevas solo Instagram
    if solo is not None:
        redes = [r for r in redes if r in solo]
    for red in redes:
        hechos = e['hechos'].setdefault(red, {})
        n_hoy = e['hoy'].get(red, 0)
        hay_largo = any(v['clave'] not in e['hechos'].get('yt_largo', {}) for v in _largos_yt())
        cupo = _cupo(e, red, hay_largo)
        # se reparten en los turnos: con cupo 2 → turnos 1 y 3, etc.
        permitidos = min(cupo, -(-turno * cupo // len(HORAS)))
        fresco = []
        if red == 'ig':      # 18-dic: lo que salió HOY en Ridmer TV va a Instagram enseguida (las noticias caducan)
            hoy_ = 'nuevo_' + time.strftime('%Y%m%d')
            fresco = [v for v in _cola_ig() if v['clave'].startswith(hoy_) and v['clave'] not in hechos
                      and e.setdefault('fallos', {}).setdefault('ig', {}).get(v['clave'], 0) < 2]
        if (n_hoy >= permitidos and not fresco) or e['hoy'].get(red + '_falla', 0) >= 10:
            continue
        if red == 'yt_largo':
            lista = _largos_yt()
        elif red == 'yt_short':
            lista = _shorts_yt()
        elif red == 'ig':
            cola = _cola_ig()
            lista = fresco + [v for v in cola if v not in fresco] + fbv   # hoy primero, luego banco/nuevos, luego resubida
        else:
            lista = fbv
        import respaldo as R
        ya = [h.get('titulo', '') for h in hechos.values()]
        malos = e.setdefault('fallos', {}).setdefault(red, {})      # 16-dic: un video que falla 2 veces se salta
        if red == 'ig':
            malos.setdefault('nuevo_20261211_140113.mp4', 2)       # el que trabó Instagram del 11 al 16-dic
        pend = [v for v in lista if v['clave'] not in hechos and malos.get(v['clave'], 0) < 2
                and not any(R.parecidos(v['titulo'] + ' ' + v['texto'][:120], t) for t in ya)]   # nunca la misma historia 2 veces
        if not pend:
            continue
        v = pend[0]
        try:
            if red == 'fb':
                rid = _fb_nueva(v['ruta'], v['texto'], v['titulo'], pid, tok)
            elif red == 'ig':
                rid = _ig(v['ruta'], v['texto'], ig_id, tok)
            else:
                rid = _yt(v['ruta'], v['titulo'] or v['texto'][:90], v['texto'], v.get('tags'), red == 'yt_short')
            hechos[v['clave']] = {'id': str(rid), 'cuando': time.strftime('%F %T'),
                                  'titulo': v['titulo'] + ' ' + v['texto'][:120]}
            e['hoy'][red] = n_hoy + 1
            log('publicado', red, v['clave'], rid)
            bitacora(f"{ {'fb': 'Facebook', 'ig': 'Instagram', 'yt_short': 'YouTube Short', 'yt_largo': 'YouTube largo'}[red] } | {v['clave']} | {(v['titulo'] or v['texto'])[:70]} | OK")
        except Exception as ex:
            e['hoy'][red + '_falla'] = e['hoy'].get(red + '_falla', 0) + 1
            malos[v['clave']] = malos.get(v['clave'], 0) + 1   # 16-dic: Instagram se trabó 5 días en el mismo video
            log('falló', red, v['clave'], str(ex)[:200])
            bitacora(f"{red} | {v['clave']} | FALLÓ: {str(ex)[:120]}")
            if e['hoy'][red + '_falla'] == 3:
                try:
                    tg.texto(f'⚠️ Cuentas nuevas: {red} falló 3 veces hoy: {str(ex)[:200]}')
                except Exception:
                    pass
        _guardar(e)


def conteo_txt():
    """7-dic: cuántas historias distintas hay para cada cuenta nueva."""
    try:
        fbv = _videos_fb(); sh = _shorts_yt(); lg = _largos_yt()
        import respaldo as R
        crudo = len(glob.glob(os.path.join(D, 'fb', '*.mp4')))
        e = _leer(); h = e.get('hechos', {}).get('ig', {}); m = e.get('fallos', {}).get('ig', {})
        cola = _cola_ig()
        pc = len([v for v in cola if v['clave'] not in h and m.get(v['clave'], 0) < 2])
        pr = len([v for v in fbv if v['clave'] not in h and m.get(v['clave'], 0) < 2])
        return (f"Facebook/Instagram/TikTok {len(fbv)} (de {crudo} bajados, {len(R.no_3d())} automáticos sin 3D fuera) · YouTube Shorts {len(sh)} · "
                f"YouTube largos {len(lg)} · INSTAGRAM: publicados {len(h)}, faltan {pc} nuevos/banco + {pr} de la resubida (antes de quitar repetidos)")
    except Exception as ex:
        return 'error ' + str(ex)[:80]


def resumen_txt():
    e = _leer()
    return ' · '.join(f"{k} {len(v)}" for k, v in e.get('hechos', {}).items()) or 'sin publicar todavía'


INSTR_LAPTOP = """
==================== INSTRUCCIONES PARA CLAUDE DE LA LAPTOP (11-dic, pedido de Ricardo) ====================
CAMBIO: las cuentas nuevas no arrancaron. Desde el 11-dic se volvió a Facebook Ridmer TV y al canal de YouTube viejo.
De las cuentas nuevas SOLO sigue el Instagram (lo maneja el servidor solo). Facebook nuevo y YouTube nuevo: apagados.

TU TRABAJO: subir a TikTok, desde esta computadora, los videos NUEVOS de Ridmer TV, con título y texto completos.
- Lista: <link /tk de Ricardo>/nuevos.json  -> cada video: archivo, liviano, titulo, texto_tiktok, publicado_facebook, seg.
  Solo aparecen videos que YA se publicaron en Facebook (regla de Ricardo: TikTok siempre después de Facebook).
- Archivo completo: <link>/<archivo>?d=1   ·   Copia liviana (< 3.6 MB, para el límite del navegador): <link>/<liviano>?d=1
  Usa el archivo completo si puedes subirlo desde el disco; si solo funciona la subida del navegador, usa la liviana.
- En TikTok: descripción = texto_tiktok COMPLETO (título clickbait + gancho + hashtags), público para todos,
  sin música automática. Si TikTok pide un título aparte, usa "titulo".
- Ritmo: 3 por día (llegan a las 14:00, 18:30 y 21:00). Puedes subirlos apenas aparezcan o programarlos 30-60 min después.
- Nunca subas dos veces el mismo archivo: revisa esta bitácora (líneas "LAPTOP | TikTok subido").
- Al terminar cada uno, anótalo con POST a <link>/bitacora : "LAPTOP | TikTok subido | <archivo> | <hora programada>".
- Las líneas "TIKTOK PENDIENTE | ..." de abajo son los videos que esperan subida.
- La resubida vieja de las cuentas nuevas (lista.json) ya NO es prioridad: primero los nuevos.
- No inicies sesión tú: si TikTok pide contraseña o código, avísale a Ricardo y espera.
=============================================================================================================
"""


PAUSA_TK = """
==================== AVISO PARA CLAUDE DE LA LAPTOP (18-dic, pedido de Ricardo) ====================
PAUSA EN TIKTOK: la cuenta nueva de TikTok quedó frenada (máx. 2 vistas) por subir ~50 videos en pocos días y en baja calidad.
- NO subas nada a TikTok hasta el 22-dic.
- Desde el 22-dic: máximo 2 videos por día, separados por varias horas, SOLO el archivo completo (nunca la copia liviana).
  Si el navegador no deja subir el completo, no lo subas: anótalo en la bitácora y avísale a Ricardo.
- No borres los videos que ya están subidos.
=====================================================================================================
"""


CAR_HECHOS = os.path.join(D, 'carruseles2.json')   # 19-dic: el 1.º falló por /igv sin .jpg


def carruseles():
    """19-dic: carruseles de Instagram. El editor deja en la rama `carrusel` carpetas carruseles/<fecha>_<n>/ con
    slide_01.jpg… (1080x1350), caption.txt y meta.json {"hora": "14:30"}. Se publican desde la hora indicada."""
    c = C.get()
    _, tok, _, ig_id = fb.nueva()
    if not (tok and ig_id and c.get('tk_clave')):
        return
    try:
        hechos = json.load(open(CAR_HECHOS))
    except Exception:
        hechos = {}
    api = 'https://api.github.com/repos/eliasmero638-del/promociones-bot/contents/carruseles?ref=carrusel'
    r = requests.get(api, timeout=30)
    if r.status_code != 200:
        return
    hoy, ahora = time.strftime('%Y-%m-%d'), time.strftime('%H:%M')
    raw = 'https://raw.githubusercontent.com/eliasmero638-del/promociones-bot/carrusel/carruseles/'
    for x in sorted(r.json(), key=lambda x: x['name']):
        nom = x['name']
        if x.get('type') != 'dir' or nom in hechos or not re.match(r'^\d{4}-\d{2}-\d{2}_[A-Za-z0-9_-]+$', nom):
            continue
        if nom[:10] > hoy:
            continue
        try:
            meta = requests.get(raw + nom + '/meta.json', timeout=30).json()
        except Exception:
            continue                                     # sin meta no se sabe la hora: se reintenta luego
        if nom[:10] == hoy and meta.get('hora', '23:59') > ahora:
            continue
        v = fb._v()
        try:
            cap = requests.get(raw + nom + '/caption.txt', timeout=30).text.strip()
            os.makedirs(DIR_IG, exist_ok=True)
            hijos = []
            for i in range(1, 11):
                rr = requests.get(raw + f'{nom}/slide_{i:02d}.jpg', timeout=60)
                if rr.status_code != 200:
                    break
                f_ = f'car_{nom}_{i:02d}.jpg'
                open(os.path.join(DIR_IG, f_), 'wb').write(rr.content)
                url = f"{c.get('web_url', 'http://173.249.44.95')}/igv/{c['tk_clave']}/{f_}"
                h = requests.post(f'https://graph.facebook.com/{v}/{ig_id}/media', data={
                    'image_url': url, 'is_carousel_item': 'true', 'access_token': tok}, timeout=60).json()
                if 'id' not in h:
                    raise RuntimeError(f'imagen {i}: ' + h.get('error', {}).get('message', str(h)))
                hijos.append(h['id'])
            if len(hijos) < 2:
                raise RuntimeError('menos de 2 imágenes')
            cont = requests.post(f'https://graph.facebook.com/{v}/{ig_id}/media', data={
                'media_type': 'CAROUSEL', 'children': ','.join(hijos), 'caption': cap[:2100],
                'access_token': tok}, timeout=60).json()
            if 'id' not in cont:
                raise RuntimeError('carrusel: ' + cont.get('error', {}).get('message', str(cont)))
            for _ in range(60):
                s_ = requests.get(f'https://graph.facebook.com/{v}/{cont["id"]}', params={
                    'fields': 'status_code', 'access_token': tok}, timeout=30).json()
                if s_.get('status_code') in ('FINISHED', 'ERROR'):
                    break
                time.sleep(5)
            pub = requests.post(f'https://graph.facebook.com/{v}/{ig_id}/media_publish', data={
                'creation_id': cont['id'], 'access_token': tok}, timeout=60).json()
            if 'id' not in pub:
                raise RuntimeError('publicar: ' + pub.get('error', {}).get('message', str(pub)))
            hechos[nom] = {'id': pub['id'], 'hora': time.strftime('%F %H:%M'), 'imagenes': len(hijos)}
            log('carrusel publicado', nom, pub['id'], len(hijos), 'imágenes')
            bitacora(f'Instagram carrusel publicado | {nom} | {len(hijos)} imágenes')
            tg.texto(f'🖼 Carrusel publicado en Instagram: {cap.splitlines()[0][:120] if cap else nom}')
        except Exception as ex:
            hechos.setdefault('_fallos', {})[nom] = hechos.get('_fallos', {}).get(nom, 0) + 1
            log('carrusel FALLÓ', nom, ex)
            if hechos['_fallos'][nom] >= 3:
                hechos[nom] = {'error': str(ex)[:300]}
                tg.texto(f'⚠️ Carrusel de Instagram {nom} falló 3 veces: {str(ex)[:200]}')
        json.dump(hechos, open(CAR_HECHOS, 'w'), ensure_ascii=False, indent=1)
        break                                            # uno por vuelta


def bucle():
    try:
        if 'AVISO PARA CLAUDE DE LA LAPTOP (18-dic' not in (open(BITA).read() if os.path.exists(BITA) else ''):
            with open(BITA, 'a') as f:
                f.write(PAUSA_TK)
    except Exception as ex:
        log('aviso bitácora', ex)
    try:
        if 'INSTRUCCIONES PARA CLAUDE DE LA LAPTOP (11-dic' not in (open(BITA).read() if os.path.exists(BITA) else ''):
            with open(BITA, 'a') as f:
                f.write(INSTR_LAPTOP)
    except Exception as ex:
        log('instrucciones bitácora', ex)
    time.sleep(120)
    while True:
        try:
            ciclo()
            try:
                carruseles()
            except Exception as ex:
                log('carruseles', ex)
        except Exception as ex:
            log('error', ex)
        time.sleep(300)
