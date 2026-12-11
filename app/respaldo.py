"""25-nov: RESPALDO de los videos para resubirlos en las cuentas nuevas (pedido del dueño).
- Facebook (Ridmer TV): todos los videos desde que empezó el 3D (13-nov 18:00) se bajan con la API de la página.
- YouTube: Shorts desde el 14-nov y TODOS los videos largos. YouTube bloquea al servidor, así que los baja el teléfono
  (pedidos_video/yt_<id>.txt con "URL todo todo") y los sube a videos_listos/; de ahí se mueven a respaldo/yt/.
- Lo que todavía está en el servidor (últimos 4 días) se copia tal cual, en su calidad original.
Cada video queda con su .json (título, texto, fecha) para programarlo después.
"""
import glob, json, os, re, shutil, threading, time
import requests
import config as C, fb, tg

D = os.path.join(C.DATA, 'respaldo')
INICIO_3D = time.mktime(time.strptime('2026-11-13 18:00', '%Y-%m-%d %H:%M'))
NO_LARGOS = ('irán se prepara',)          # noticia vieja


def log(*a):
    print(time.strftime('%H:%M:%S'), '[respaldo]', *a, flush=True)


def _bajar(url, dst):
    with requests.get(url, stream=True, timeout=600) as r:
        r.raise_for_status()
        with open(dst + '.part', 'wb') as f:
            for ch in r.iter_content(1 << 20):
                f.write(ch)
    os.replace(dst + '.part', dst)


def facebook():
    pid, tok, _ = fb.pagina('ridmer')
    if not (pid and tok):
        log('Ridmer TV no está conectada'); return 0
    out = os.path.join(D, 'fb'); os.makedirs(out, exist_ok=True)
    url = f'https://graph.facebook.com/v21.0/{pid}/videos'
    params = {'access_token': tok, 'limit': 50, 'fields': 'id,title,description,created_time,length,source,permalink_url'}
    n = 0
    while url:
        r = requests.get(url, params=params, timeout=60).json()
        params = None
        for v in r.get('data', []):
            t = time.mktime(time.strptime(v['created_time'][:19], '%Y-%m-%dT%H:%M:%S')) - time.timezone
            if t < INICIO_3D:
                return n
            base = os.path.join(out, time.strftime('%Y%m%d_%H%M', time.localtime(t)) + '_' + v['id'])
            json.dump({**{k: v.get(k) for k in ('id', 'title', 'description', 'created_time', 'length', 'permalink_url')},
                       'origen': 'facebook Ridmer TV'}, open(base + '.json', 'w'), ensure_ascii=False, indent=1)
            if not os.path.exists(base + '.mp4') and v.get('source'):
                try:
                    _bajar(v['source'], base + '.mp4'); n += 1
                except Exception as e:
                    log('no pude bajar', v['id'], e)
        url = (r.get('paging') or {}).get('next')
    return n


def _videos_youtube():
    import youtube as YT
    h = {'Authorization': 'Bearer ' + YT._acceso()}
    G = lambda u, **p: requests.get('https://www.googleapis.com/youtube/v3/' + u, params=p, headers=h, timeout=30).json()
    ch = (G('channels', part='contentDetails', mine='true').get('items') or [{}])[0]
    up = ch['contentDetails']['relatedPlaylists']['uploads']
    ids, tok = [], None
    while True:
        r = G('playlistItems', part='contentDetails', playlistId=up, maxResults=50, **({'pageToken': tok} if tok else {}))
        ids += [it['contentDetails']['videoId'] for it in r.get('items', [])]
        tok = r.get('nextPageToken')
        if not tok or len(ids) >= 400:
            break
    vids = []
    for i in range(0, len(ids), 50):
        for it in G('videos', part='snippet,contentDetails', id=','.join(ids[i:i + 50])).get('items', []):
            m = re.match(r'P(?:\d+D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?', it['contentDetails']['duration'])
            seg = sum(int(x or 0) * k for x, k in zip(m.groups(), (3600, 60, 1))) if m else 0
            t = time.mktime(time.strptime(it['snippet']['publishedAt'][:19], '%Y-%m-%dT%H:%M:%S')) - time.timezone
            vids.append({'id': it['id'], 'titulo': it['snippet']['title'], 'descripcion': it['snippet'].get('description', ''),
                         'tags': it['snippet'].get('tags', []), 'publicado': it['snippet']['publishedAt'], 't': t, 'seg': seg})
    return vids


def youtube():
    out = os.path.join(D, 'yt'); os.makedirs(out, exist_ok=True)
    ped = os.path.join(C.DATA, 'pedidos_video'); lis = os.path.join(C.DATA, 'videos_listos')
    os.makedirs(ped, exist_ok=True); os.makedirs(lis, exist_ok=True)
    elegidos = []
    for v in _videos_youtube():
        largo = v['seg'] > 180
        if largo and not any(x in v['titulo'].lower() for x in NO_LARGOS) and v['t'] > time.time() - 120 * 86400:
            v['tipo'] = 'largo'
        elif not largo and v['t'] >= INICIO_3D:
            v['tipo'] = 'short'
        else:
            continue
        elegidos.append(v)
    pend = 0
    for v in elegidos:
        base = os.path.join(out, f"{v['tipo']}_{v['publicado'][:10]}_{v['id']}")
        json.dump(v, open(base + '.json', 'w'), ensure_ascii=False, indent=1)
        listo = os.path.join(lis, f"yr_{v['id']}.mp4")
        if os.path.exists(base + '.mp4'):
            continue
        if os.path.exists(listo) and time.time() - os.path.getmtime(listo) > 10:
            shutil.move(listo, base + '.mp4')
            try:
                os.remove(os.path.join(ped, f"yr_{v['id']}.txt"))
            except Exception:
                pass
            continue
        if not os.path.exists(os.path.join(lis, f"yr_{v['id']}.falla")):
            open(os.path.join(ped, f"yr_{v['id']}.txt"), 'w').write(f"https://www.youtube.com/watch?v={v['id']} todo todo\n")
            pend += 1
    return len(elegidos), pend


def servidor():
    """Lo que el servidor todavía tiene (últimos 4 días) en su calidad original."""
    import fabrica as F
    out = os.path.join(D, 'servidor'); os.makedirs(out, exist_ok=True)
    n = 0
    for jid in os.listdir(F.DIR):
        m = F._leer(os.path.join(F.DIR, jid, 'meta.json'), None)
        if not m or not (m.get('archivos') or {}).get('video'):
            continue
        src = os.path.join(F.DIR, jid, m['archivos']['video'])
        if os.path.exists(src) and not os.path.exists(os.path.join(out, jid + '.mp4')):
            shutil.copy2(src, os.path.join(out, jid + '.mp4'))
            json.dump(m, open(os.path.join(out, jid + '.json'), 'w'), ensure_ascii=False, indent=1, default=str)
            n += 1
    return n


def resumen_txt():
    c = lambda pat: len(glob.glob(os.path.join(D, pat)))
    return (f"Facebook {c('fb/*.mp4')} · Shorts {c('yt/short_*.mp4')}/{c('yt/short_*.json')} · "
            f"Largos {c('yt/largo_*.mp4')}/{c('yt/largo_*.json')} · del servidor {c('servidor/*.mp4')}")


def no_3d():
    """7-dic: videos de Facebook que NO son 3D (las versiones automáticas del servidor, jid con "_auto").
    Se sacan del registro del servidor (journalctl). Devuelve un set de ids de video de Facebook."""
    f = os.path.join(D, 'no_3d_v2.json')
    try:
        d = json.load(open(f))
        if time.time() - d.get('t', 0) < 6 * 3600:
            return set(d['ids'])
    except Exception:
        pass
    ids = set()
    try:
        import subprocess
        out = subprocess.run(['journalctl', '-u', 'clipero', '--since', '2026-11-13', '--no-pager', '-o', 'cat'],
                             capture_output=True, text=True, timeout=120).stdout
        for l in out.splitlines():
            m = re.search(r'\[ridmer\] publicar (\S*(?:_auto|_urg\d|_not\d)\S*) True (\d{8,})', l)   # auto sin 3D y noticias
            if m:
                ids.add(m.group(2))
    except Exception as e:
        log('no pude leer el registro', e)
    json.dump({'t': time.time(), 'ids': sorted(ids)}, open(f, 'w'))
    return ids


def noticias():
    """7-dic: textos de las noticias de última hora (urgN / notN) de los planes, para no resubirlas (ya pasaron)."""
    f = os.path.join(D, 'noticias.json')
    try:
        d = json.load(open(f))
        if time.time() - d.get('t', 0) < 6 * 3600:
            return d['textos']
    except Exception:
        pass
    textos = []
    dia = INICIO_3D - 86400
    while dia < time.time() + 86400:
        fecha = time.strftime('%Y-%m-%d', time.localtime(dia)); dia += 86400
        try:
            p = requests.get('https://raw.githubusercontent.com/eliasmero638-del/promociones-bot/planes/planes/'
                             f'{fecha}.json', timeout=30).json()
        except Exception:
            continue
        for v in p.get('videos', []):
            if re.match(r'(urg|not)\d', v.get('eid', '')) or v.get('urgente'):
                segs = [s.get('texto', '') for s in v.get('segmentos', []) if isinstance(s, dict)]
                t = ' '.join(x for x in [v.get('titulo_video', ''), v.get('articulo', ''), ' '.join(segs[:2])] if x)
                t += ' ' + ' '.join(v.get('titulos_opciones') or [])[:300]
                if t.strip():
                    textos.append(t[:400])
    json.dump({'t': time.time(), 'textos': textos}, open(f, 'w'), ensure_ascii=False)
    return textos


def es_noticia(texto):
    return any(parecidos(texto, n) for n in noticias())


def es_3d(archivo):
    """archivo de respaldo/fb: <fecha>_<hora>_<id>.mp4"""
    m = re.search(r'_(\d{8,})\.mp4$', archivo)
    return not (m and m.group(1) in no_3d())


def _palabras(t):
    t = re.sub(r'#\w+', ' ', (t or '').lower())
    t = re.sub(r'[^a-záéíóúñü0-9 ]', ' ', t)
    return {w for w in t.split() if len(w) > 3 and w not in ('este', 'esta', 'como', 'para', 'pero', 'cuando', 'nadie',
                                                              'todo', 'sigue', 'ridmer', 'historia', 'shorts')}


def parecidos(a, b):
    """7-dic: ¿son la misma historia? (comparando las palabras del título y el comienzo del texto)"""
    A, B = _palabras(a), _palabras(b)
    if not A or not B:
        return False
    return len(A & B) / min(len(A), len(B)) >= 0.6


def sin_repetidos(vids, texto=lambda v: v.get('titulo', '')):
    """Quita los repetidos (misma historia subida dos veces); se queda con el primero (el más viejo)."""
    out = []
    for v in vids:
        if not any(parecidos(texto(v), texto(o)) for o in out):
            out.append(v)
    return out


def bucle():
    """7-dic (v2): la 1.ª versión se cerró antes de que el teléfono bajara los de YouTube. Ahora se repite:
    refresca Facebook (también los videos posteriores al 25-nov) y vuelve a pedir los de YouTube."""
    marca = os.path.join(D, 'listo_avisado_v2')
    os.makedirs(D, exist_ok=True)
    if os.path.exists(marca):
        return
    for f in glob.glob(os.path.join(C.DATA, 'videos_listos', 'yr_*.falla')):
        os.remove(f)
    try:
        log('servidor', servidor())
        log('facebook', facebook())
    except Exception as e:
        log('error', e)
    vueltas = 0
    while True:
        try:
            total, pend = youtube()
            vueltas += 1
            log('youtube', total, 'pendientes', pend, '|', resumen_txt())
            if pend == 0 and total:
                tg.texto('📦 RESPALDO COMPLETO para las cuentas nuevas: ' + resumen_txt())
                open(marca, 'w').write(time.strftime('%F %T'))
                return
            if vueltas == 72:                               # 6 horas: avisar lo que falte
                tg.texto('⏳ Respaldo de YouTube: faltan ' + str(pend) + ' videos por bajar (los baja el teléfono). ' + resumen_txt())
        except Exception as e:
            log('error youtube', e)
        time.sleep(300)


LITE = os.path.join(D, 'tk_lite')


def liviano(src, dst, limite=3.6e6):
    """7-dic: copia liviana (< 3.6 MB) para subir a TikTok desde el navegador de la laptop (límite ~3.8 MB)."""
    import subprocess
    try:
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src],
                                   capture_output=True, text=True, timeout=60).stdout.strip() or 0)
    except Exception:
        dur = 0
    if not dur:
        return False
    if os.path.getsize(src) <= limite:
        shutil.copy2(src, dst); return True
    largo = dur > 90                       # 11-dic: los de 3 min necesitan menos resolución y audio para caber
    aud = 48 if largo else 64
    for factor in (0.92, 0.8, 0.68):
        kbps = max(60 if largo else 250, int(limite * 8 * factor / dur / 1000) - aud)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-vf', "scale='min(%d,iw)':-2" % (540 if largo else 720),
                        '-c:v', 'libx264', '-preset', 'slow' if largo else 'medium', '-b:v', f'{kbps}k',
                        '-maxrate', f'{int(kbps * 1.3)}k', '-bufsize', f'{kbps * 2}k',
                        '-c:a', 'aac', '-b:a', f'{aud}k', '-movflags', '+faststart', dst + '.tmp.mp4'], timeout=1800)
        if os.path.exists(dst + '.tmp.mp4') and os.path.getsize(dst + '.tmp.mp4') <= limite:
            os.replace(dst + '.tmp.mp4', dst); return True
    return False


def livianos_bucle():
    """Prepara la copia liviana de cada video de la lista de TikTok (Facebook + Shorts de YouTube)."""
    time.sleep(60)
    while True:
        try:
            os.makedirs(LITE, exist_ok=True)
            hechos = 0
            for carpeta, patron in (('fb', '*.mp4'), ('yt', 'short_*.mp4')):
                for src in sorted(glob.glob(os.path.join(D, carpeta, patron))):
                    dst = os.path.join(LITE, os.path.basename(src))
                    if not os.path.exists(dst) and liviano(src, dst):
                        hechos += 1
            if hechos:
                log('livianos para TikTok', hechos, 'nuevos; total', len(glob.glob(os.path.join(LITE, '*.mp4'))))
        except Exception as e:
            log('error livianos', e)
        time.sleep(1800)
