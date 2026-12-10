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


def ciclo():
    os.makedirs(D, exist_ok=True)
    e = _leer()
    r = requests.get(API, timeout=30)
    if r.status_code != 200:
        return
    carpetas = sorted(x['name'] for x in r.json() if x.get('type') == 'dir' and re.match(r'\d{4}-\d{2}-\d{2}_b\d+$', x['name']))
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
        envio = dst
        if os.path.getsize(dst) >= 48 * 1024 * 1024:  # Telegram: máximo 50 MB para bots
            envio = dst[:-4] + '_tg.mp4'
            if not os.path.exists(envio):
                subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', dst, '-vf', 'scale=-2:1280', '-c:v', 'libx264',
                                '-preset', 'veryfast', '-b:v', '1600k', '-maxrate', '2M', '-bufsize', '4M', '-c:a', 'aac',
                                '-b:a', '128k', '-movflags', '+faststart', envio], timeout=1200)
        n = len([x for x in e['enviados'] if '_v' not in x]) + (1 if ver == 1 else 0)
        dur = meta.get('duracion') or ''
        cap = ((f"📁 <b>#BANCO</b> · video {n} de {TOTAL} · guardado, NO publicado\n" if ver == 1 else
                f"📁 <b>#BANCO</b> · ✅ VERSIÓN CORREGIDA (reemplaza a la anterior) · NO publicado\n") +"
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
    if len([x for x in e['enviados'] if '_v' not in x]) >= TOTAL and not e.get('resumen'):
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
        if n % 36 == 0:                                # cada 6 horas
            try:
                musica_sync()
            except Exception as ex:
                log('error música', ex)
        n += 1
        time.sleep(600)
