"""8-dic: BANCO de videos de 3 minutos (pedido del dueño). Las sesiones del editor los guardan en la rama `banco`
(banco/<fecha>_<eid>/video.mp4 + meta.json). Aquí se bajan al servidor y se mandan a Telegram con #BANCO para que
el dueño los vea todos juntos (busca #BANCO en el chat). NO se publican: quedan guardados para después."""
import json, os, re, subprocess, time
import requests
import config as C, tg

D = os.path.join(C.DATA, 'banco')
EST = os.path.join(D, 'enviados.json')
API = 'https://api.github.com/repos/eliasmero638-del/promociones-bot/contents/banco?ref=banco'
RAW = 'https://raw.githubusercontent.com/eliasmero638-del/promociones-bot/banco/banco/'
TOTAL = 15


def log(*a):
    print(time.strftime('%H:%M:%S'), '[banco]', *a, flush=True)


def _leer():
    try:
        return json.load(open(EST))
    except Exception:
        return {'enviados': [], 'resumen': False}


def _reemplazar_publicado(nom, meta, nuevo):
    """11-dic: si llega una versión corregida de un video del banco que YA se publicó, las copias que esperan para
    Instagram y TikTok (laptop) se cambian por la corregida."""
    try:
        pub = json.load(open(PUB))
    except Exception:
        return
    if nom not in pub.get('usados', []):
        return
    import shutil, nuevas, respaldo as R
    tit = (meta.get('titulo') or '').strip()
    if not tit:
        return
    for archivo_lista in (nuevas.COLA_IG, nuevas.TK_NUEVOS):
        try:
            lista = json.load(open(archivo_lista))
        except Exception:
            continue
        for v in lista:
            if (v.get('titulo') or '').strip() == tit:
                ruta = v.get('ruta') or os.path.join(nuevas.DIR_TK, v.get('archivo', ''))
                if os.path.exists(ruta):
                    shutil.copy(nuevo, ruta)
                    lite = os.path.join(R.LITE, os.path.basename(ruta))
                    if os.path.exists(lite):
                        os.remove(lite)
                        R.liviano(ruta, lite)
                    log('cambiado por la versión corregida', os.path.basename(ruta))


def ciclo():
    os.makedirs(D, exist_ok=True)
    e = _leer()
    r = requests.get(API, timeout=30)
    if r.status_code != 200:
        return
    # 16-dic: también los VIDEOS LARGOS del banco (_L1.._L5). Solo se mandan a Telegram; publicar_dia sigue solo con _bN.
    carpetas = sorted(x['name'] for x in r.json() if x.get('type') == 'dir' and re.match(r'\d{4}-\d{2}-\d{2}_[bLT]\d+$', x['name']))
    for nom in carpetas:
        try:
            meta = requests.get(RAW + nom + '/meta.json', timeout=30).json()
        except Exception:
            continue                                   # todavía subiendo
        ver = int(meta.get('version') or 1)            # 9-dic: versión corregida → se vuelve a mandar
        clave = nom if ver == 1 else f'{nom}_v{ver}'
        if clave in e['enviados'] or (ver == 1 and nom in e['enviados']):
            continue
        dst = os.path.join(D, clave + '.mp4')
        if not os.path.exists(dst):
            with requests.get(RAW + nom + '/video.mp4', stream=True, timeout=600) as v:
                if v.status_code != 200:
                    continue
                with open(dst + '.part', 'wb') as f:
                    for ch in v.iter_content(1 << 20):
                        f.write(ch)
            os.replace(dst + '.part', dst)
        if ver > 1:
            _reemplazar_publicado(nom, meta, dst)
        envio = dst
        if os.path.getsize(dst) >= 48 * 1024 * 1024:  # Telegram: máximo 50 MB para bots
            envio = dst[:-4] + '_tg.mp4'
            if not os.path.exists(envio):
                try:
                    w0, h0, d0 = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                                 'stream=width,height:format=duration', '-of', 'csv=p=0:s=,', dst],
                                                capture_output=True, text=True).stdout.replace('\n', ',').strip(',').split(',')[:3]
                    horiz, dur0 = int(w0) > int(h0), float(d0)
                except Exception:
                    horiz, dur0 = False, 180.0
                kb = max(450, min(1600, int(46 * 8 * 1024 / dur0) - 128))     # que quepa en 46 MB
                subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', dst, '-vf', 'scale=-2:720' if horiz else 'scale=-2:1280',
                                '-c:v', 'libx264', '-preset', 'veryfast', '-b:v', f'{kb}k', '-maxrate', f'{int(kb * 1.2)}k',
                                '-bufsize', f'{kb * 2}k', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', envio],
                               timeout=2400)
        if '_L' in nom or '_T' in nom:
            tipo_ = '🎬 VIDEO LARGO' if '_L' in nom else '👻 TERROR (testimonio)'
            cap = ((f"📁 <b>#BANCO</b> · {tipo_} {nom.split('_')[-1]} · guardado, NO publicado\n" if ver == 1 else
                    f"📁 <b>#BANCO</b> · 🎬 VIDEO LARGO · ✅ VERSIÓN CORREGIDA · NO publicado\n") +
                   f"<b>{meta.get('titulo', '')}</b>\n⏱ {meta.get('duracion') or ''} s · {meta.get('tema', '')}\n\n"
                   f"{(meta.get('texto') or '')[:600]}")
        n = len([x for x in e['enviados'] if '_v' not in x and '_L' not in x and '_T' not in x]) + (1 if ver == 1 else 0)
        dur = meta.get('duracion') or ''
        if '_L' not in nom and '_T' not in nom:
          cap = ((f"📁 <b>#BANCO</b> · video {n} de {TOTAL} · guardado, NO publicado\n" if ver == 1 else
                f"📁 <b>#BANCO</b> · ✅ VERSIÓN CORREGIDA (reemplaza a la anterior) · NO publicado\n") +
                 f"<b>{meta.get('titulo', '')}</b>\n⏱ {dur} s · {meta.get('tema', '')}\n\n{(meta.get('texto') or '')[:600]}")
        ok = False
        for c in C.get()['chat_ids']:
            try:                                  # 9-dic: sin medidas, Telegram lo mostraba cuadrado/chico
                w_, h_, d_ = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                             'stream=width,height:format=duration', '-of', 'csv=p=0:s=,', envio],
                                            capture_output=True, text=True).stdout.replace('\n', ',').strip(',').split(',')[:3]
                medidas = {'width': int(w_), 'height': int(h_), 'duration': int(float(d_))}
            except Exception:
                medidas = {'width': 1080, 'height': 1920}
            with open(envio, 'rb') as f:
                res = tg._api('sendVideo', files={'video': f}, chat_id=c, caption=cap[:1000], parse_mode='HTML',
                              supports_streaming='true', **medidas)
            ok = ok or bool(res and res.get('ok'))
        if ok:
            e['enviados'].append(clave)
            e.setdefault('titulos', {})[nom] = meta.get('titulo', '')
            json.dump(e, open(EST, 'w'), ensure_ascii=False, indent=1)
            log('enviado a Telegram', nom)
    if len([x for x in e['enviados'] if '_v' not in x and '_L' not in x and '_T' not in x]) >= TOTAL and not e.get('resumen'):
        lista = '\n'.join(f"{i + 1}. {e.get('titulos', {}).get(n_, n_)}" for i, n_ in enumerate(x for x in e['enviados'] if '_v' not in x))
        for c in C.get()['chat_ids']:
            res = tg._api('sendMessage', chat_id=c, parse_mode='HTML',
                          text=f"📁 <b>BANCO COMPLETO: {len(e['enviados'])} videos de 3 min</b> (guardados, sin publicar). "
                               f"Para verlos, busca <b>#BANCO</b> en este chat.\n\n{lista}")
            try:
                tg._api('pinChatMessage', chat_id=c, message_id=res['result']['message_id'], disable_notification='true')
            except Exception:
                pass
        e['resumen'] = True
        json.dump(e, open(EST, 'w'), ensure_ascii=False, indent=1)


HORAS_PUB = ['14:00', '18:30', '21:00']      # 11-dic: 3 videos del banco por día en Ridmer TV + Short en el canal viejo
PUB = os.path.join(D, 'publicados.json')


def publicar_dia():
    """11-dic: el dueño volvió a Ridmer TV y al canal viejo. Mientras queden videos en el banco, cada día salen 3
    (Facebook Ridmer TV a su hora + el mismo video como Short de 3 min en YouTube + texto para TikTok + Instagram nuevo)."""
    if not (C.get().get('banco_publicar') and C.get().get('produccion_activa', True)):
        return
    hoy = time.strftime('%F')
    try:
        pub = json.load(open(PUB))
    except Exception:
        pub = {'usados': [], 'dias': {}}
    if hoy in pub['dias'] or time.strftime('%H:%M') >= '20:30':
        return
    r = requests.get(API, timeout=30)
    if r.status_code != 200:
        return
    carpetas = sorted(x['name'] for x in r.json() if x.get('type') == 'dir' and re.match(r'\d{4}-\d{2}-\d{2}_b\d+$', x['name']))
    libres = [n for n in carpetas if n not in pub['usados']]
    if not libres:
        return
    import produccion as P
    planes = {}
    hechos = []
    ahora = time.strftime('%H:%M')
    horas = [h for h in HORAS_PUB if h > ahora] or HORAS_PUB[-1:]
    for hora, nom in zip(horas, libres):
        fecha_b, eid = nom.split('_')
        if fecha_b not in planes:
            planes[fecha_b] = requests.get('https://raw.githubusercontent.com/eliasmero638-del/promociones-bot/planes/planes/'
                                           f'{fecha_b}.json', timeout=30).json()
        v = next((dict(x) for x in planes[fecha_b].get('videos', []) if x.get('eid') == eid), None)
        meta = requests.get(RAW + nom + '/meta.json', timeout=30).json()
        if not v:
            v = {'titulo_youtube': meta.get('titulo', ''), 'texto_facebook': meta.get('texto', '')}
        guion = requests.get(RAW + nom + '/guion.txt', timeout=30).text
        ver = int(meta.get('version') or 1)
        src = os.path.join(D, (nom if ver == 1 else f'{nom}_v{ver}') + '.mp4')
        if not os.path.exists(src):
            with requests.get(RAW + nom + '/video.mp4', stream=True, timeout=600) as rv:
                if rv.status_code != 200:
                    continue
                with open(src + '.part', 'wb') as f:
                    for ch in rv.iter_content(1 << 20):
                        f.write(ch)
            os.replace(src + '.part', src)
        tmp = os.path.join(D, 'pub_' + nom)
        os.makedirs(tmp, exist_ok=True)
        import shutil
        fbp, shp, mini = os.path.join(tmp, 'fb.mp4'), os.path.join(tmp, 'short.mp4'), os.path.join(tmp, 'miniatura.jpg')
        shutil.copy(src, fbp); shutil.copy(src, shp)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', '3', '-i', src, '-frames:v', '1', mini], timeout=120)
        tit = v.get('titulo_youtube') or meta.get('titulo', '')
        v.update({'tipo': 'fb', 'eid': 'banco' + str(len(pub['usados']) + 1), 'titulo_video': tit,
                  'hora_fb': hora, 'hora_short': hora})
        if not v.get('texto_tiktok'):
            v['texto_tiktok'] = (v.get('texto_facebook') or tit)[:300]
        jid = time.strftime('%Y%m%d') + '_' + v['eid']
        P._programar(hoy, v, jid, [('fb', fbp), ('short', shp)], mini, guion)
        shutil.rmtree(tmp, ignore_errors=True)
        pub['usados'].append(nom); hechos.append(f"{hora} · {tit}")
        log('banco programado', nom, hora)
    if hechos:
        pub['dias'][hoy] = hechos
        json.dump(pub, open(PUB, 'w'), ensure_ascii=False, indent=1)
        quedan = len(libres) - len(hechos)
        tg.texto("📁 <b>BANCO → PUBLICACIÓN DE HOY</b> (Facebook Ridmer TV + Short de 3 min en YouTube + Instagram nuevo):\n"
                 + '\n'.join('• ' + h for h in hechos) + f"\n\nQuedan {quedan} en el banco.")


def musica_sync():
    """Trae al servidor la música sin copyright de la rama `musica` (/var/lib/clipero/musica/<categoría>/)."""
    base = os.path.join(C.DATA, 'musica')
    r = requests.get('https://api.github.com/repos/eliasmero638-del/promociones-bot/git/trees/musica?recursive=1', timeout=60)
    if r.status_code != 200:
        return
    nuevos = 0
    for it in r.json().get('tree', []):
        p = it.get('path', '')
        if it.get('type') == 'blob' and p.startswith('musica/') and p.endswith('.mp3'):
            dst = os.path.join(base, p[len('musica/'):])
            if os.path.exists(dst):
                continue
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            v = requests.get('https://raw.githubusercontent.com/eliasmero638-del/promociones-bot/musica/' + p, timeout=300)
            if v.status_code == 200:
                open(dst, 'wb').write(v.content); nuevos += 1
    if nuevos:
        log('música nueva sin copyright:', nuevos)


def bucle():
    time.sleep(90)
    n = 0
    while True:
        try:
            ciclo()
        except Exception as ex:
            log('error', ex)
        try:
            publicar_dia()
        except Exception as ex:
            log('error publicar', ex)
        if n % 36 == 0:                                # cada 6 horas
            try:
                musica_sync()
            except Exception as ex:
                log('error música', ex)
        n += 1
        time.sleep(600)
