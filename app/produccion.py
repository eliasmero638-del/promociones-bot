"""Producción Ridmer con Claude como editor.
2:00  radar.preparar_dia()  → encargos (tema + texto fuente + fotos candidatas numeradas)
5:30  Claude (tarea programada) lee los encargos y escribe el PLAN de edición en la rama `planes` de GitHub
luego el servidor baja el plan, hace la voz (Algenib), arma Facebook / Short / largo con las decisiones de Claude
y los entrega a su hora: Facebook se avisa 20 min antes y se publica solo; YouTube se avisa para subir a mano."""
import json, os, re, secrets, shutil, subprocess, sys, threading, time
import requests
import config as C, montaje, editor, fb, tg, ntfy, radar
import fabrica as F

PLANES_URL = 'https://raw.githubusercontent.com/eliasmero638-del/promociones-bot/planes/planes/{fecha}.json'
HECHOS = os.path.join(F.DIR, 'planes_hechos.json')
ESTADO = os.path.join(F.DIR, 'produccion_estado.json')
_lock = threading.Lock()


def log(*a):
    print(time.strftime('%H:%M:%S'), '[produccion]', *a, flush=True)


def _epoch(fecha, hora):
    try:
        return time.mktime(time.strptime(f'{fecha} {hora}', '%Y-%m-%d %H:%M'))
    except Exception:
        return time.time()


# ---------------------------------------------------------------- escenas del plan → imágenes
def _escena_img(esc, carpeta_enc, carpeta, i, usados=None):
    t = (esc or {}).get('tipo', 'foto')
    foto = None
    usados = usados if usados is not None else set()
    if esc and esc.get('img'):
        p = os.path.join(carpeta_enc, f"c{int(esc['img']):02d}.jpg")
        foto = p if os.path.exists(p) else None
    if esc and not foto and esc.get('url'):          # foto exacta elegida por Claude (p. ej. Wikimedia)
        foto = F._bajar(esc['url'], carpeta, f'u_{i:02d}', usados)
        if foto and not _imagen_ok(foto):           # 10-nov: el link no era una imagen (página web) → buscar otra
            log('foto del link no es imagen, busco otra', esc['url'])
            foto = None
    if esc and not foto and esc.get('buscar'):       # o búsqueda en Wikimedia Commons
        for q in ([esc['buscar']] if isinstance(esc['buscar'], str) else esc['buscar']):
            foto = F._commons(q, carpeta, f'b_{i:02d}', usados)
            if foto:
                break
    out = os.path.join(carpeta, f'esc_{i:02d}.jpg')
    try:
        if t == 'ia' and esc.get('prompt'):                   # ilustración generada con Gemini (canal de terror)
            import imagen_ia
            desc = (esc.get('estilo', '') + ' ' + esc['prompt']).strip()
            ok, r = imagen_ia.generar(desc, out, esc.get('formato', '9:16'))
            log('imagen ia', i, ok, r)
            if ok:
                return out
        if t == 'ficha':
            return montaje.escena_ficha(esc.get('nombre', ''), esc.get('sub', ''), foto, out)
        if t == 'fecha':
            return montaje.escena_fecha(esc.get('texto', ''), esc.get('sub', ''), out)
        if t == 'cita':
            return montaje.escena_cita(esc.get('texto', ''), esc.get('autor', ''), out)
        if t == 'ruta' and esc.get('a') and esc.get('b'):      # mapa crudo que cubre A, B (y C); la animación la hace Claude
            pts = [esc['a'], esc['b']] + ([esc['c']] if esc.get('c') else [])
            la = [float(p_[0]) for p_ in pts]; lo = [float(p_[1]) for p_ in pts]
            centro = [(min(la) + max(la)) / 2, (min(lo) + max(lo)) / 2]
            km = max((max(la) - min(la)) / 2, (max(lo) - min(lo)) / 3.2) * 111 * 1.35 + 5
            esc['centro'], esc['km'] = centro, round(km, 2)
            return F._satelite(centro[0], centro[1], carpeta, f'sat_{i:02d}', km)
        if t == 'caida' and esc.get('lat') is not None:
            return F._satelite(esc['lat'], esc['lon'], carpeta, f'sat_{i:02d}', esc.get('km', 2))
        if t == 'mapa' and esc.get('lat') is not None:
            sat = F._satelite(esc['lat'], esc['lon'], carpeta, f'sat_{i:02d}', esc.get('km', 2.5))
            if sat:
                return montaje.escena_mapa(sat, esc.get('lugar', ''), out)
    except Exception as e:
        log('escena', t, e)
    return foto


def _parte_wav(texto, carpeta, k, voz=None, estilo='', solo_gemini=False, modelo=None, solo_edge=False):
    """Una parte de la narración → wav limpio (sin silencio al inicio ni al final) + 0.35 s de pausa."""
    mp3 = os.path.join(carpeta, f'voz_{k:02d}.mp3')
    ok, r = False, 'edge'
    for intento in range(0 if solo_edge else (3 if modelo else 4)):   # 10-nov: Gemini a veces falla por límite; reintentar antes de rendirse
        ok, r = F.voz.gemini(texto, mp3, voz=voz, estilo=estilo or '', modelo=modelo)   # voz/estilo propios
        if ok:
            _modelo_usado[0] = r
            break
        log('voz gemini falló, reintento', intento + 1, r)
        time.sleep(20)
    if not ok and (not solo_gemini or solo_edge):
        log('voz: uso Microsoft' if solo_edge else 'voz gemini falló, uso Microsoft:', r)
        ok, r = F.voz.edge(texto, mp3)
    if not ok:                               # con varias partes: NUNCA mezclar dos voces distintas (queja del dueño)
        raise RuntimeError('no se pudo hacer la voz de Gemini: ' + str(r))
    wav = os.path.join(carpeta, f'voz_{k:02d}.wav')
    lim = 'silenceremove=start_periods=1:start_threshold=-45dB'
    montaje.sh(['ffmpeg', '-y', '-v', 'error', '-i', mp3, '-af', f'{lim},areverse,{lim},areverse,apad=pad_dur=0.35',
                '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', wav])
    return wav


_modelo_usado = [None]
_en_curso = set()


def _timbre(wav):
    """Brillo medio de la voz (centroide espectral): sirve para notar si una parte salió con otra voz."""
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'],
                         capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(float)
    if len(x) < 16000:
        return 1.0
    S = np.abs(np.fft.rfft(x)); f = np.fft.rfftfreq(len(x), 1 / 16000)
    return float((S * f).sum() / (S.sum() + 1e-9))


def _narrar(segs, carpeta, g, voz=None, estilo=''):
    """13-nov: si Gemini se queda sin cupo a mitad, se rehace TODA la narración con otro modelo de Gemini, y si
    ninguno sirve, TODA con la voz de Microsoft (una sola voz en todo el video, nunca mezcladas). Así nunca falta el video."""
    try:
        return _narrar1(segs, carpeta, g, voz, estilo)
    except RuntimeError as e:
        log('narración falló:', e)
    # 13-nov: sin perder más tiempo (los videos tienen hora): TODA la narración con la voz de Microsoft
    log('Gemini sin cupo: TODA la narración con la voz de Microsoft')
    return _narrar1(segs, carpeta, g, voz, estilo, solo_edge=True)


_DIRECTIVA = r'(sonido|efecto|sfx|pausa|silencio|tono|voz|m[uú]sica|susurr|grit|lento|r[aá]pido|[eé]nfasis|enfatiz|alto|bajo|' \
             r'lee |leer|narra|dram[aá]tic|suspenso|redoble|golpe|whoosh|impacto|risa|aplauso)'


def limpiar_para_voz(t):
    """8-dic: quita del guion las indicaciones de edición para que la voz NO las lea en voz alta
    ("[sonido alto]", "(pausa dramática)", "*golpe*", "SFX: ...", "Efecto de sonido: ...")."""
    t = str(t or '')
    t = re.sub(r'\[[^\]]*\]|\{[^}]*\}|\*[^*]{1,80}\*', ' ', t)
    t = re.sub(r'\(([^)]{1,80})\)', lambda m: ' ' if re.search(_DIRECTIVA, m.group(1), re.I) else m.group(0), t)
    t = re.sub(r'(?i)\b(sfx|efecto(s)? de sonido|sonido|m[uú]sica|nota|indicaci[oó]n|acotaci[oó]n)\s*:[^.!?\n]*[.!?]?', ' ', t)
    t = re.sub(r'\s{2,}', ' ', t).strip()
    t = re.sub(r'(?i)(^|[.!?]\s+)(pausa|silencio)( dram[aá]tica| larga| corta)?[.!?]', r'\1', t)
    return re.sub(r'\s{2,}', ' ', t).strip()


def _narrar1(segs, carpeta, g, voz=None, estilo='', forzar=None, solo_edge=False):
    """El gancho se narra aparte: así sabemos al milisegundo dónde termina y la intro nunca corta una palabra."""
    textos = [limpiar_para_voz(s['texto']) for s in segs]
    bloques, actual = [' '.join(textos[:g])], ''
    for t in textos[g:]:
        if actual and len(actual) + len(t) > 1800:     # 11-nov: partes más grandes = menos uniones de voz
            bloques.append(actual); actual = ''
        actual = (actual + ' ' + t).strip()
    if actual:
        bloques.append(actual)
    partes, ref, fijo = [], None, None
    _modelo_usado[0] = None
    for k, b in enumerate(bloques):
        if forzar:
            fijo = forzar
        elif k == 1:
            fijo = _modelo_usado[0]          # 11-nov: TODA la narración con el mismo modelo de Gemini (si no, cambia la voz)
        # 10-nov: el dueño notó "dos voces" en el largo de Klarer (partes que sonaban distinto). Cada parte se compara
        # con la primera (timbre); si suena distinta se vuelve a pedir, hasta 3 veces, y se queda la más parecida.
        mejor = None
        for intento in range(1 if (solo_edge or not k) else 3):
            w = _parte_wav(b, carpeta, k, voz, estilo, solo_gemini=len(bloques) > 1, modelo=fijo, solo_edge=solo_edge)
            w2 = w.replace('.wav', f'_i{intento}.wav'); os.replace(w, w2)
            dif = abs(_timbre(w2) - ref) / ref if ref else 0
            log('voz parte', k, 'intento', intento + 1, 'diferencia de timbre', round(dif, 2))
            if mejor is None or dif < mejor[1]:
                mejor = (w2, dif)
            if dif < 0.15:
                break
            time.sleep(8)
        if ref is None:
            ref = _timbre(mejor[0])
        partes.append(mejor[0])
        time.sleep(4)
    lista = os.path.join(carpeta, 'voz.txt')
    with open(lista, 'w') as f:
        for p in partes:
            f.write(f"file '{os.path.abspath(p)}'\n")
    wav = os.path.join(carpeta, 'voz.wav')
    montaje.sh(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-c:a', 'pcm_s16le', wav])
    return wav, montaje.dur(partes[0])


def _tiempos(segs, palabras, hook_fin, g):
    """Inicio de cada segmento, siempre en una pausa de la voz (nunca a mitad de palabra)."""
    nw = len(palabras)
    n = [len(s['texto'].split()) for s in segs]
    pal_hook = [k for k, w in enumerate(palabras) if w[0] < hook_fin]
    nh = len(pal_hook)
    tot_h, tot_r = sum(n[:g]) or 1, sum(n[g:]) or 1
    acum, prev = 0, 0
    segs[0]['t0'] = 0.0
    for i in range(1, len(segs)):
        acum += n[i - 1]
        if i == g:
            segs[i]['t0'] = hook_fin; prev = nh; continue
        if i < g:
            est = int(round(acum * nh / tot_h)); lo, hi = 1, max(1, nh - 1)
        else:
            est = nh + int(round((acum - sum(n[:g])) * (nw - nh) / tot_r)); lo, hi = nh + 1, nw - 1
        mejor, puntos = None, -1
        for j in range(max(lo, prev + 1, est - 5), min(hi, est + 5) + 1):
            hueco = palabras[j][0] - palabras[j - 1][1]
            p = hueco + (0.6 if re.search(r'[.?!…]$', palabras[j - 1][2]) else 0) - abs(j - est) * 0.03
            if p > puntos:
                mejor, puntos = j, p
        if mejor is None:
            segs[i]['t0'] = segs[i - 1]['t0'] + 0.8; continue
        prev = mejor
        segs[i]['t0'] = max(palabras[mejor - 1][1] + 0.02, palabras[mejor][0] - 0.25)
    for i in range(1, len(segs)):
        segs[i]['t0'] = max(segs[i]['t0'], segs[i - 1]['t0'] + 0.8)
    return segs


def _cortar_audio(wav, rangos, salida):
    partes = ''.join(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,"
                     f"afade=t=out:st={max(0, b - a - 0.05):.3f}:d=0.05[a{k}];" for k, (a, b) in enumerate(rangos))
    fc = partes + ''.join(f'[a{k}]' for k in range(len(rangos))) + f'concat=n={len(rangos)}:v=0:a=1[o]'
    montaje.sh(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-filter_complex', fc, '-map', '[o]', '-ar', '48000', salida])


def armar(carpeta, wav, palabras, segs, g, hook, v, foto_mini):
    """Render de un video ya decidido: segs con t0/img/rotulo/short. Devuelve ([(tipo, mp4)], miniatura)."""
    D = montaje.dur(wav)
    rend = montaje.render_pro if v.get('pro') else montaje.render
    sin_intro = {'intro': False}      # 1-dic: la intro de Ridmer SOLO en los largos (horizontal); nunca en Facebook, Shorts ni TikTok
    if v.get('pro'):
        sin_intro['musica'] = v.get('musica')
        sin_intro['subtitulos'] = v.get('subtitulos', True)
    extra = ('tipo', 'mov', 'trans', 'sfx', 'latido')
    escenas = [dict({'t0': s['t0'], 'img': s['img'], 'rotulo': s.get('rotulo', '')},
                    **{k: (s.get('escena') or {}).get('tipo', 'foto') if k == 'tipo' else s.get(k)
                       for k in extra if (k == 'tipo' or s.get(k) is not None)}) for s in segs]
    titulo = v.get('titulo_video') or v.get('titulo_youtube', '')
    salidas = []
    if v['tipo'] == 'short':                      # Short con guion propio: historia completa y final claro, < 60 s
        maximo = 58.5 - (montaje.dur(montaje.INTRO) if not v.get('pro') else 0) - 1.8
        if D > maximo:
            f_ = min(D / maximo, 1.3)
            rap = os.path.join(carpeta, 'voz_rapida.wav')
            montaje.sh(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-af', f'atempo={f_:.3f}', rap])
            wav, D, hook = rap, montaje.dur(rap), hook / f_
            palabras = [(x / f_, y / f_, w) for x, y, w in palabras]
            escenas = [dict(e, t0=e['t0'] / f_) for e in escenas]
        out = os.path.join(carpeta, 'short.mp4')
        rend(carpeta, wav, palabras, escenas, 'vertical', titulo, hook, out, cola=1.8, **sin_intro)
        if montaje.dur(out) > 59.5:
            tmp = os.path.join(carpeta, 'short_c.mp4')
            montaje.sh(['ffmpeg', '-y', '-v', 'error', '-i', out, '-t', '59.4', '-c:v', 'libx264', '-preset',
                        'veryfast', '-crf', '21', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tmp])
            os.replace(tmp, out)
        salidas.append(('short', out))
    elif v['tipo'] == 'largo':
        out = os.path.join(carpeta, 'largo.mp4')
        rend(carpeta, wav, palabras, escenas, 'horizontal', titulo, hook, out,
             **({'musica': v.get('musica'), 'subtitulos': v.get('subtitulos', True)} if v.get('pro') else {}))
        salidas.append(('largo', out))
    elif v['tipo'] == 'tiktok':                   # 10-nov: avance de 1:30-2:00 del largo para TikTok (no va a Facebook)
        out = os.path.join(carpeta, 'tiktok.mp4')
        rend(carpeta, wav, palabras, escenas, 'vertical', titulo, hook, out, cola=1.5, **sin_intro)
        salidas.append(('tiktok', out))
    else:
        out = os.path.join(carpeta, 'fb.mp4')
        rend(carpeta, wav, palabras, escenas, 'vertical', titulo, hook, out, **sin_intro)
        salidas.append(('fb', out))
        idx = [k for k, s in enumerate(segs) if s.get('short')]
        if idx:
            idx = sorted(set(list(range(g)) + idx))
            rangos, pal_s, esc_s, t = [], [], [], 0.0
            for k in idx:
                a = segs[k]['t0']
                b = segs[k + 1]['t0'] if k + 1 < len(segs) else D
                rangos.append((a, b))
                esc_s.append(dict(escenas[k], t0=t))
                pal_s += [(x - a + t, y - a + t, w) for x, y, w in palabras if a <= x < b]
                t += b - a
            wav_s = os.path.join(carpeta, 'voz_short.wav')
            _cortar_audio(wav, rangos, wav_s)
            maximo = 58.8 - montaje.dur(montaje.INTRO) - 0.6
            if t > maximo:                                   # Short siempre < 60 s
                f_ = t / maximo
                rap = os.path.join(carpeta, 'voz_short_r.wav')
                montaje.sh(['ffmpeg', '-y', '-v', 'error', '-i', wav_s, '-af', f'atempo={min(f_, 1.4):.3f}', rap])
                os.replace(rap, wav_s)
                pal_s = [(x / f_, y / f_, w) for x, y, w in pal_s]
                esc_s = [dict(e, t0=e['t0'] / f_) for e in esc_s]
            hook_s = esc_s[g]['t0'] if len(esc_s) > g else 4.0
            out_s = os.path.join(carpeta, 'short.mp4')
            rend(carpeta, wav_s, pal_s, esc_s, 'vertical', titulo, hook_s, out_s, **sin_intro)
            if montaje.dur(out_s) > 59.5:
                tmp = os.path.join(carpeta, 'short_c.mp4')
                montaje.sh(['ffmpeg', '-y', '-v', 'error', '-i', out_s, '-t', '59.4', '-c:v', 'libx264', '-preset',
                            'veryfast', '-crf', '22', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tmp])
                os.replace(tmp, out_s)
            salidas.append(('short', out_s))
    mini = os.path.join(carpeta, 'miniatura.jpg')
    po = v.get('portada') or {}
    hecho = False
    if v['tipo'] == 'largo' and po.get('fondo') and po.get('lineas'):     # 11-nov: portada aprobada por el dueño
        try:
            import portada
            portada.hacer(po['fondo'], mini, po['lineas'], po.get('etiqueta', ''), po.get('foto'), po.get('recorte'))
            hecho = True
        except Exception as e:
            log('portada nueva falló, uso la simple:', e)
    if not hecho:
        montaje.miniatura(foto_mini, (v.get('miniatura') or {}).get('texto') or titulo, mini)
    return salidas, mini


# ---------------------------------------------------------------- armar un video del plan
def producir(fecha, v):
    eid = v['eid']
    carpeta_enc = os.path.join(radar.DIR, fecha, v.get('encargo') or eid)
    jid = f'{fecha.replace("-", "")}_{eid}'
    carpeta = os.path.join(F.DIR, jid)
    os.makedirs(carpeta, exist_ok=True)
    segs = [dict(s) for s in v['segmentos'] if str(s.get('texto', '')).strip()]
    # 1-dic: las "copias" del plan (solo para bajar material) no son videos: no armar nada con un guion incompleto
    largo_txt = len(' '.join(str(s['texto']) for s in segs))
    minimo = {'fb': 450, 'short': 250, 'largo': 3000, 'tiktok': 600}.get(v.get('tipo'), 0)
    if largo_txt < minimo or any('fragmento de video' in str(s['texto']).lower() for s in segs):
        log('guion incompleto, no armo', eid, largo_txt, 'caracteres')
        shutil.rmtree(carpeta, ignore_errors=True)
        return False
    reales, usados = [], set()
    for i, s in enumerate(segs):
        s['img'] = _escena_img(s.get('escena'), carpeta_enc, carpeta, i, usados)
        if s['img'] and (s.get('escena') or {}).get('tipo', 'foto') == 'foto':
            reales.append(s['img'])
    for i, s in enumerate(segs):            # escenas sin imagen: repetir una foto real cercana
        if not s['img']:
            s['img'] = reales[min(i, len(reales) - 1)] if reales else montaje.tarjeta(v.get('titulo_video', 'Ridmer'),
                                                                                       os.path.join(carpeta, 'tj.jpg'))
    g = max(1, min(int(v.get('gancho', 1)), len(segs) - 1))
    # 8-dic: el gancho NUNCA termina a media frase ("En 1998 un agricultor… ¡pum!"): si el último segmento
    # del gancho no cierra la oración, se suman los siguientes hasta el punto.
    while g < len(segs) - 1 and not re.search(r'[.!?…»"”]\s*$', str(segs[g - 1]['texto']).strip()):
        g += 1
    estilo_v = v.get('estilo_voz', C.get().get('estilo_voz_ridmer', ''))
    wav, hook = _narrar(segs, carpeta, g, v.get('voz'), estilo_v)                # voz Algenib (sin acelerar)
    palabras = editor.transcribir(wav)
    palabras, hook = _sin_instruccion(wav, palabras, estilo_v, hook)
    if not palabras:
        todas = ' '.join(s['texto'] for s in segs).split()
        d = montaje.dur(wav)
        palabras = [(k * d / len(todas), (k + 1) * d / len(todas), w) for k, w in enumerate(todas)]
    segs = _tiempos(segs, palabras, hook, g)
    D = montaje.dur(wav)
    mi = (v.get('miniatura') or {})
    foto_m = os.path.join(carpeta_enc, f"c{int(mi.get('img', 0) or 0):02d}.jpg")
    if not os.path.exists(foto_m) and mi.get('seg') is not None and 0 <= int(mi['seg']) < len(segs):
        foto_m = segs[int(mi['seg'])]['img']
    if not os.path.exists(foto_m):
        foto_m = reales[0] if reales else segs[0]['img']
    salidas, mini = armar(carpeta, wav, palabras, segs, g, hook, v, foto_m)
    for f_ in os.listdir(carpeta):
        if f_.startswith(('voz_', 'cuerpo_', 'mezcla', 'esc_', 'e_')) and f_.endswith(('.mp3', '.wav', '.txt')):
            os.remove(os.path.join(carpeta, f_))
    _programar(fecha, v, jid, salidas, mini, ' '.join(s['texto'] for s in segs), auto=True)
    shutil.rmtree(carpeta, ignore_errors=True)
    log('listo', jid, [t for t, _ in salidas])


def _programar(fecha, v, jid, salidas, mini, guion, auto=False):
    """Deja cada video (fb / short / largo) listo para entregarse a su hora."""
    titulo = v.get('titulo_video') or v.get('titulo_youtube', '')
    desc = v.get('descripcion_youtube', '')
    if v.get('fuente'):
        desc += '\n\nFuente: ' + v['fuente']
    for tipo, path in salidas:
        sub = os.path.join(F.DIR, f'{jid}_{tipo}')
        os.makedirs(sub, exist_ok=True)
        shutil.move(path, os.path.join(sub, os.path.basename(path)))
        shutil.copy(mini, os.path.join(sub, 'miniatura.jpg'))
        hora = {'fb': v.get('hora_fb', '12:30'), 'foto': v.get('hora_foto') or v.get('hora_fb', '15:00'),
                'short': v.get('hora_youtube') if v['tipo'] == 'short' else v.get('hora_short', '13:00'),
                'largo': v.get('hora_youtube', '18:00'),
                'tiktok': v.get('hora_youtube', '18:00')}[tipo] or '12:00'
        desde = C.get().get('desde_hora_dia', {}).get(fecha) or C.get().get('desde_hora')   # 10-nov: nada antes de las 14:00
        if desde and hora != 'ya' and hora.zfill(5) < desde:
            hora = desde
        if hora == 'ya':                     # urgente / prueba: avisar ahora (Facebook se publica a los 20 min)
            cuando = time.time() + (20 * 60 if tipo in ('fb', 'foto') else 60)
        else:
            cuando = _epoch(fecha, hora)
        aviso = cuando - (20 * 60 if tipo in ('fb', 'foto') else 0)
        if tipo not in ('fb', 'foto') and hora != 'ya':    # YouTube: todo junto en el paquete de la mañana
            aviso = min(aviso, _epoch(fecha, max(desde or '00:00', C.get().get('paquete_hora', '09:00'))))
        if auto:
            sub_ = sub + '_auto'
            if os.path.isdir(sub_):
                shutil.rmtree(sub_)
            os.replace(sub, sub_); sub = sub_
        meta = {'id': os.path.basename(sub), 'auto': auto, 'formato': 'largo' if tipo == 'largo' else 'short', 'motivo': 'claude',
                'entrega': tipo, 'titulo': titulo, 'titulo_youtube': _titulo_yt(v, titulo),
                'descripcion_youtube': desc, 'etiquetas': v.get('etiquetas', []),
                'texto_facebook': (v.get('texto_foto') or v.get('texto_facebook', '')) if tipo == 'foto' else v.get('texto_facebook', ''),
                'guion': guion,
                'titulos': v.get('titulos_opciones', []),
                'texto_tiktok': v.get('texto_tiktok', ''),
                'archivos': ({'foto': 'foto.jpg', 'miniatura': 'miniatura.jpg'} if tipo == 'foto' else
                             {'video': os.path.basename(path), 'miniatura': 'miniatura.jpg'}),
                'token': secrets.token_urlsafe(16), 'estado': 'programado', 'hora': hora,
                'aviso_en': aviso, 'publicar_en': cuando,
                'duracion': 0 if tipo == 'foto' else int(montaje.dur(os.path.join(sub, os.path.basename(path))))}
        F._guardar(os.path.join(sub, 'meta.json'), meta)
        _sin_duplicar(sub, auto)
    h = F._leer(F.HIST, [])
    h.append({'fecha': time.strftime('%Y-%m-%d %H:%M'), 'titulo': v.get('articulo', '') + ' · ' + titulo, 'formato': v['tipo']})
    F._guardar(F.HIST, h[-400:])


def _sin_duplicar(sub, auto):
    """13-nov: si llega la versión editada por Claude, la automática (sin 3D) ya no se publica; y al revés,
    si Claude ya entregó, la automática se descarta."""
    try:
        if auto:
            otra, esta = sub[:-len('_auto')], sub
        else:
            otra, esta = sub, sub + '_auto'
        mo, me = F._leer(os.path.join(otra, 'meta.json'), None), F._leer(os.path.join(esta, 'meta.json'), None)
        if mo and me and me.get('estado') in ('programado', 'pendiente'):
            me['estado'] = 'reemplazado'
            F._guardar(os.path.join(esta, 'meta.json'), me)
            log('versión automática reemplazada por la de Claude', os.path.basename(esta))
        elif mo and me and mo.get('estado') == 'programado' and me.get('estado') not in ('reemplazado', 'omitido', 'vencido'):
            mo['estado'] = 'ya_salio_automatico'          # la automática ya se publicó: no publicar dos veces
            F._guardar(os.path.join(otra, 'meta.json'), mo)
            log('la automática ya salió; no se publica otra vez', os.path.basename(otra))
    except Exception as e:
        log('sin_duplicar falló', sub, e)


# ---------------------------------------------------------------- modo "Claude edita el 100 %"
# 1) Claude escribe el plan con "modo": "claude".  2) El servidor SOLO prepara el material (voz Algenib, tiempos de
# cada palabra, fotos y escenas) en DATA/material/FECHA, servido en /material/… y subido a GitHub por un workflow.
# 3) Claude arma y revisa cada video él mismo y los sube a la rama `entregas`.  4) El servidor los baja y entrega.
MAT = os.path.join(C.DATA, 'material')
ENTREGAS_URL = 'https://raw.githubusercontent.com/eliasmero638-del/promociones-bot/entregas/entregas/{fecha}/{f}'


def _imagen_ok(path):
    try:
        from PIL import Image
        with Image.open(path) as im:
            im.verify()
        return True
    except Exception:
        return False


def _jpg(src, dst, maximo=1600):
    from PIL import Image
    im = Image.open(src).convert('RGB')
    im.thumbnail((maximo, maximo))
    im.save(dst, quality=90)


_videos_bajados = {}


def _telefono_vivo():
    try:
        return time.time() - json.load(open(os.path.join(C.DATA, 'remoto.json'))).get('hora', 0) < 300
    except Exception:
        return False


def _por_telefono(url, desde, dur, espera=900):
    """YouTube bloquea al servidor: el teléfono (Infinix) baja el pedazo y lo sube a videos_listos/."""
    import hashlib
    ped, lis = os.path.join(C.DATA, 'pedidos_video'), os.path.join(C.DATA, 'videos_listos')
    os.makedirs(ped, exist_ok=True); os.makedirs(lis, exist_ok=True)
    vid = hashlib.sha1(f'{url}|{desde:.1f}|{dur:.1f}'.encode()).hexdigest()[:12]
    listo = os.path.join(lis, vid + '.mp4')
    if os.path.exists(listo):
        return listo
    if not _telefono_vivo():
        log('fragmento: el teléfono no está conectado', url)
        return None
    a, b = max(0.0, desde - 1.0), desde + dur + 1.0
    try:   # 29-dic: una falla vieja no debe bloquear el pedido para siempre
        os.remove(os.path.join(lis, vid + '.falla'))
    except Exception:
        pass
    with open(os.path.join(ped, vid + '.txt'), 'w') as f:
        f.write(f'{url} {a:.1f} {b:.1f}\n')
    log('fragmento pedido al teléfono', vid, url)
    t0 = time.time()
    try:
        while time.time() - t0 < espera:
            if os.path.exists(listo) and time.time() - os.path.getmtime(listo) > 5:
                return listo
            if os.path.exists(os.path.join(lis, vid + '.falla')):
                return None
            time.sleep(10)
    finally:
        try:
            os.remove(os.path.join(ped, vid + '.txt'))
        except Exception:
            pass
    return None


def _video_commons(q, carpeta, i):
    """Video libre de Wikimedia Commons (sin derechos) que coincida con la búsqueda."""
    import requests
    try:
        r = requests.get('https://commons.wikimedia.org/w/api.php', headers=F.UA if hasattr(F, 'UA') else None, timeout=40, params={
            'action': 'query', 'format': 'json', 'generator': 'search', 'gsrsearch': f'filetype:video {q}',
            'gsrnamespace': 6, 'gsrlimit': 8, 'prop': 'imageinfo', 'iiprop': 'url|size|mime'}).json()
        for pg in sorted((r.get('query') or {}).get('pages', {}).values(), key=lambda x: x.get('index', 0)):
            ii = (pg.get('imageinfo') or [{}])[0]
            if not ii.get('url') or ii.get('size', 0) > 150e6:
                continue
            dst = os.path.join(carpeta, f'cv_{i:02d}' + os.path.splitext(ii['url'])[1])
            with requests.get(ii['url'], stream=True, timeout=300, headers={'User-Agent': 'RidmerVideos/1.0'}) as rr:
                if rr.status_code != 200:
                    continue
                with open(dst, 'wb') as f:
                    for blk in rr.iter_content(1 << 20):
                        f.write(blk)
            log('video de Commons', q, pg.get('title'))
            return dst
    except Exception as e:
        log('Commons video falló', q, e)
    return None


def _fragmento(esc, carpeta, i):
    """Fragmento corto de un video real: desde `desde` s, máx. `dur` s (≤ 7), sin audio, 720 p.
    Orden: url con yt-dlp en el servidor (TikTok, X, Facebook…) → si es YouTube o falla, lo baja el teléfono →
    si no hay url o todo falla, `buscar_video` en Wikimedia Commons (videos libres)."""
    import subprocess, glob
    url = esc.get('url') or ''
    d = min(float(esc.get('dur', 6)), 7.0)
    desde = float(esc.get('desde', 0))
    src, ss = None, desde
    try:
        if url:
            src = _videos_bajados.get(url)
            yt = re.search(r'(youtube\.com|youtu\.be)', url)
            if not (src and os.path.exists(src)) and not yt:
                base = os.path.join(carpeta, f'src_{len(_videos_bajados):02d}')
                ck = ['--cookies', C.COOKIES] if os.path.exists(C.COOKIES) else []
                try:
                    subprocess.run([sys.executable, '-m', 'yt_dlp', '-q', '--no-playlist'] + ck + ['-f', 'bv*[height<=1080]+ba/b[height<=1080]/b',
                                    '--merge-output-format', 'mp4', '-o', base + '.%(ext)s', url], timeout=300, check=True)
                    src = (glob.glob(base + '.*') or [None])[0]
                    _videos_bajados[url] = src
                except Exception as e:
                    log('yt-dlp en el servidor falló, lo pido al teléfono', url, e)
            if not (src and os.path.exists(src)):
                src = _por_telefono(url, desde, d)
                ss = 1.0 if src else desde
        if not src and esc.get('buscar_video'):
            for q in ([esc['buscar_video']] if isinstance(esc['buscar_video'], str) else esc['buscar_video']):
                src = _video_commons(q, carpeta, i)
                if src:
                    ss = float(esc.get('desde', 0))
                    break
        if not src:
            return None
        out = f'v_{i:02d}.mp4'
        montaje.sh(['ffmpeg', '-y', '-v', 'error', '-ss', f'{ss:.2f}', '-i', src, '-t', f'{d:.2f}',
                    '-an', '-vf', 'scale=-2:720,fps=30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20',
                    os.path.join(carpeta, out)])
        if montaje.dur(os.path.join(carpeta, out)) < 1.0:
            return None
        montaje.sh(['ffmpeg', '-y', '-v', 'error', '-ss', '1', '-i', os.path.join(carpeta, out), '-frames:v', '1',
                    os.path.join(carpeta, f'vf_{i:02d}.jpg')])
        return out
    except Exception as e:
        log('fragmento de video falló', url or esc.get('buscar_video'), e)
        return None


def _sin_instruccion(wav, palabras, estilo, hook):
    """Gemini a veces lee en voz alta la instrucción de tono ("narra como un documental…"). Si aparece en la
    transcripción, se recorta ese pedazo del audio y se corren los tiempos. Devuelve (palabras, hook)."""
    if not estilo or not palabras:
        return palabras, hook
    norm = lambda w: re.sub(r'[^a-záéíóúñü0-9]', '', w.lower())
    inst = [norm(w) for w in estilo.split('"')[0].split() if norm(w)]
    ws = [norm(p[2]) for p in palabras]
    # 13-nov: whisper oye "Nara" en vez de "Narra": se busca por varias palabras de la instrucción, no solo las 3 primeras
    def parecido(a, b):
        return a == b or (len(a) > 3 and len(b) > 3 and (a[:4] == b[:4] or a in b or b in a))
    cortes, i, n = [], 0, len(inst)
    while i < len(ws):
        aciertos, j, k = 0, i, 0
        while j < len(ws) and k < n and j - i < n + 4:
            if parecido(ws[j], inst[k]):
                aciertos += 1; k += 1; j += 1
            elif k + 1 < n and parecido(ws[j], inst[k + 1]):
                k += 2; aciertos += 1; j += 1
            elif j + 1 < len(ws) and parecido(ws[j + 1], inst[k]):
                j += 1
            else:
                break
        if aciertos >= max(4, int(n * 0.6)):
            j -= 1
            if i > 0 and ws[i - 1][:2] == inst[0][:2] and palabras[i][0] - palabras[i - 1][0] < 1.2 and \
                    (not cortes or cortes[-1][3] < i - 1):
                i -= 1                                   # "Nara" = "Narra"
            a = max(0.0, palabras[i][0] - 0.05)
            b = palabras[j + 1][0] - 0.08 if j + 1 < len(palabras) else palabras[j][1]
            cortes.append((a, b, i, j))
            i = j + 1
        else:
            i += 1
    if not cortes:
        return palabras, hook
    filtro = '+'.join(f'between(t,{a:.3f},{b:.3f})' for a, b, _, _ in cortes)
    tmp = wav + '.tmp.wav'
    montaje.sh(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-af', f"aselect='not({filtro})',asetpts=N/SR/TB", tmp])
    os.replace(tmp, wav)
    nuevas, quitar = [], set()
    for _, _, i, j in cortes:
        quitar.update(range(i, j + 1))

    def mover(t):
        return t - sum(min(b, t) - a for a, b, _, _ in cortes if t > a)
    for k, (x, y, w) in enumerate(palabras):
        if k not in quitar:
            nuevas.append((mover(x), mover(y), w))
    log('instrucción de tono recortada', len(cortes), 'vez/veces')
    return nuevas, mover(hook)


def preparar_material(fecha, v):
    eid = v['eid']
    carpeta_enc = os.path.join(radar.DIR, fecha, v.get('encargo') or eid)
    out = os.path.join(MAT, fecha, eid)
    tmp = out + '_tmp'
    shutil.rmtree(tmp, ignore_errors=True)
    os.makedirs(tmp, exist_ok=True)
    segs = [dict(s) for s in v['segmentos'] if str(s.get('texto', '')).strip()]
    usados = set()
    if _telefono_vivo():                      # pedir de una vez todos los pedazos de YouTube al teléfono (en paralelo)
        os.makedirs(os.path.join(C.DATA, 'pedidos_video'), exist_ok=True)
        import hashlib
        for s in segs:
            esc = s.get('escena') or {}
            u = esc.get('url') or ''
            if esc.get('tipo') == 'video' and re.search(r'(youtube\.com|youtu\.be)', u):
                dd, de = min(float(esc.get('dur', 6)), 7.0), float(esc.get('desde', 0))
                vid = hashlib.sha1(f'{u}|{de:.1f}|{dd:.1f}'.encode()).hexdigest()[:12]
                with open(os.path.join(C.DATA, 'pedidos_video', vid + '.txt'), 'w') as f:
                    f.write(f'{u} {max(0.0, de - 1.0):.1f} {de + dd + 1.0:.1f}\n')
    for i, s in enumerate(segs):
        esc = s.get('escena') or {}
        if esc.get('tipo') == 'video' and (esc.get('url') or esc.get('buscar_video')):
            frag = _fragmento(esc, tmp, i)
            if frag:
                s['img'] = frag
                continue
        img = _escena_img(esc, carpeta_enc, tmp, i, usados)
        if img:
            try:
                _jpg(img, os.path.join(tmp, f'esc_{i:02d}.jpg'), 2000)
            except Exception as e:                     # una imagen dañada ya no tumba todo el video
                log('imagen dañada, la salto', img, e); img = None
        s['img'] = f'esc_{i:02d}.jpg' if img else None
    if os.path.isdir(carpeta_enc):                       # todas las fotos candidatas, por si Claude cambia alguna
        for f_ in sorted(os.listdir(carpeta_enc)):
            if re.match(r'c\d\d\.jpg$', f_):
                try:
                    _jpg(os.path.join(carpeta_enc, f_), os.path.join(tmp, f_))
                except Exception:
                    pass
    g = max(1, min(int(v.get('gancho', 1)), len(segs) - 1))
    estilo_v = v.get('estilo_voz', C.get().get('estilo_voz_ridmer', ''))
    wav, hook = _narrar(segs, tmp, g, v.get('voz'), estilo_v)
    palabras = editor.transcribir(wav)
    palabras, hook = _sin_instruccion(wav, palabras, estilo_v, hook)
    if not palabras:
        todas = ' '.join(s['texto'] for s in segs).split()
        d = montaje.dur(wav)
        palabras = [(k * d / len(todas), (k + 1) * d / len(todas), w) for k, w in enumerate(todas)]
    segs = _tiempos(segs, palabras, hook, g)
    montaje.sh(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-c:a', 'flac', os.path.join(tmp, 'voz.flac')])
    info = {'eid': eid, 'hook_fin': round(hook, 3), 'duracion_voz': round(montaje.dur(wav), 3),
            'segmentos': [{'texto': s['texto'], 't0': round(s.get('t0', 0), 3), 'img': s['img'],
                           'escena': s.get('escena'), 'short': bool(s.get('short')), 'rotulo': s.get('rotulo', '')}
                          for s in segs],
            'palabras': [[round(a, 3), round(b, 3), w] for a, b, w in palabras]}
    F._guardar(os.path.join(tmp, 'info.json'), info)
    for f_ in os.listdir(tmp):
        if not (f_.endswith('.jpg') or f_ in ('voz.flac', 'info.json') or re.match(r'v_\d\d\.mp4$', f_)):
            os.remove(os.path.join(tmp, f_))
    shutil.rmtree(out, ignore_errors=True)
    os.replace(tmp, out)
    _videos_bajados.clear()
    log('material listo', fecha, eid)


def _lista_material(fecha, plan):
    base = os.path.join(MAT, fecha)
    eids = [v['eid'] for v in plan.get('videos', []) if not v.get('omitir')]
    listos = [e for e in eids if os.path.exists(os.path.join(base, e, 'info.json'))]
    archivos = [f'{e}/{f_}' for e in listos for f_ in sorted(os.listdir(os.path.join(base, e)))]
    F._guardar(os.path.join(base, 'lista.json'), {'fecha': fecha, 'completo': len(listos) == len(eids),
                                                 'listos': listos, 'archivos': archivos})


def _bajar(url, dst):
    r = requests.get(url, params={'t': int(time.time())}, timeout=300, stream=True)
    if r.status_code != 200:
        return False
    with open(dst, 'wb') as f:
        for b in r.iter_content(1 << 20):
            f.write(b)
    return True


def importar_entregas(fecha, plan):
    """Baja los videos que Claude editó (rama `entregas`) y los programa."""
    try:
        r = requests.get(ENTREGAS_URL.format(fecha=fecha, f='manifest.json'), params={'t': int(time.time())}, timeout=30)
        if r.status_code != 200:
            return
        man = r.json()
    except Exception:
        return
    hechos = F._leer(HECHOS, [])
    planes = {v['eid']: v for v in plan.get('videos', [])}
    for e in man.get('videos', []):
        clave = f"{fecha}:{e.get('eid')}:claude"
        if clave in hechos or e.get('eid') not in planes:      # lo de Claude entra aunque ya se haya armado el respaldo
            continue
        v = dict(planes[e['eid']], **(e.get('cambios') or {}))
        jid = f'{fecha.replace("-", "")}_{e["eid"]}'
        carpeta = os.path.join(F.DIR, jid)
        os.makedirs(carpeta, exist_ok=True)
        try:
            salidas = []
            for tipo, partes in (e.get('archivos') or {}).items():
                dst = os.path.join(carpeta, 'foto.jpg' if tipo == 'foto' else f'{tipo}.mp4')
                with open(dst, 'wb') as out:
                    for p in partes:                          # videos grandes van en partes de < 95 MB
                        pp = dst + '.parte'
                        if not _bajar(ENTREGAS_URL.format(fecha=fecha, f=p), pp):
                            raise RuntimeError('no pude bajar ' + p)
                        with open(pp, 'rb') as f:
                            shutil.copyfileobj(f, out)
                        os.remove(pp)
                if tipo == 'foto':
                    if os.path.getsize(dst) < 5000:
                        raise RuntimeError('foto.jpg llegó dañada')
                elif montaje.dur(dst) < 5:
                    raise RuntimeError(f'{tipo}.mp4 llegó dañado')
                salidas.append((tipo, dst))
            mini = os.path.join(carpeta, 'miniatura.jpg')
            if not _bajar(ENTREGAS_URL.format(fecha=fecha, f=e.get('miniatura', '')), mini):
                raise RuntimeError('no pude bajar la miniatura')
            _programar(fecha, v, jid, salidas, mini, e.get('guion', ''))
            hechos.append(clave); hechos.append(f"{fecha}:{e['eid']}"); F._guardar(HECHOS, hechos)
            log('entrega de Claude programada', jid, [t for t, _ in salidas])
        except Exception as ex:
            log('error importando', jid, ex)
        finally:
            shutil.rmtree(carpeta, ignore_errors=True)


def _vistas_previas(fecha, plan):
    """13-nov: si el plan trae "enviar_telegram": ["fb2", ...], manda YA al Telegram del dueño una vista previa de esos
    videos (los editados por Claude), con su hora y el texto para TikTok. Cada uno se manda una sola vez."""
    pide = plan.get('enviar_telegram') or []
    if not pide:
        return
    est = F._leer(ESTADO, {}); hechas = est.get('previas', [])
    for eid in pide:
        clave = f'{fecha}:{eid}'
        if clave in hechas:
            continue
        base = f'{fecha.replace("-", "")}_{eid}_'
        jobs = sorted(j for j in os.listdir(F.DIR) if j.startswith(base) and not j.endswith('_auto'))
        if not jobs:
            continue
        for jid in jobs:
            m = F.leer_meta(jid)
            if not m or not (m.get('archivos') or {}).get('video'):
                continue
            v = os.path.join(F.DIR, jid, m['archivos']['video'])
            if os.path.getsize(v) >= 48 * 1024 * 1024:
                prev = os.path.join(F.DIR, jid, 'vista_previa.mp4')
                if not os.path.exists(prev):
                    montaje.sh(['ffmpeg', '-y', '-v', 'error', '-i', v, '-vf', 'scale=-2:854', '-c:v', 'libx264', '-preset',
                                'veryfast', '-b:v', '1800k', '-maxrate', '2M', '-bufsize', '4M', '-c:a', 'aac', '-b:a', '128k',
                                '-movflags', '+faststart', prev])
                v = prev
            cuando = time.strftime('%I:%M %p', time.localtime(m.get('publicar_en', time.time()))).lstrip('0')
            dest = 'Facebook Ridmer TV' if m.get('entrega') == 'fb' else 'YouTube'
            cap = (f"👀 <b>VISTA PREVIA · HECHO EN 3D</b>\n<b>{m.get('titulo_youtube', '')}</b>\n"
                   f"📅 Se publica solo en {dest} a las <b>{cuando}</b> (reemplaza al automático).")
            for c in C.get()['chat_ids']:
                with open(v, 'rb') as f:
                    r = tg._api('sendVideo', files={'video': f}, chat_id=c, caption=cap[:1000], parse_mode='HTML',
                                supports_streaming='true')
                if not (r and r.get('ok')):
                    tg._api('sendMessage', chat_id=c, text=cap, parse_mode='HTML')
                tt = (m.get('texto_tiktok') or '').strip()
                if tt:
                    import html as _h
                    tg._api('sendMessage', chat_id=c, text='📲 <b>TEXTO PARA TIKTOK</b> (toca para copiar):\n\n<code>'
                            + _h.escape(tt[:2100]) + '</code>', parse_mode='HTML')
        log('vista previa enviada a Telegram', clave)
        est = F._leer(ESTADO, {}); est.setdefault('previas', []).append(clave); F._guardar(ESTADO, est)


def modo_claude(fecha, plan):
    """Material para Claude, videos editados por Claude y, si Claude no entregó a tiempo, armado automático."""
    hechos = F._leer(HECHOS, [])
    for v in plan.get('videos', []):
        clave = f"{fecha}:{v.get('eid')}:material"
        if clave in hechos or v.get('omitir'):
            continue
        with _lock:
            try:
                preparar_material(fecha, v)
            except Exception as e:
                log('error material', clave, e)
                for c in C.get()['chat_ids']:
                    tg._api('sendMessage', chat_id=c, text=f"⚠️ Ridmer: no pude preparar el material de {v.get('eid')}: {str(e)[:300]}")
        hechos = F._leer(HECHOS, [])          # se marca al TERMINAR (si el servidor se reinicia a medias, se rehace)
        hechos.append(clave); F._guardar(HECHOS, hechos)
    _lista_material(fecha, plan)
    importar_entregas(fecha, plan)
    try:
        _vistas_previas(fecha, plan)
    except Exception as e:
        log('vista previa falló', e)
    limite = C.get().get('claude_limite', '10:30')         # respaldo: si Claude no entregó, se arma automático
    if time.strftime('%H:%M') >= limite:
        hechos = F._leer(HECHOS, [])
        for v in plan.get('videos', []):
            clave = f"{fecha}:{v.get('eid')}"
            if clave in hechos or v.get('omitir') or v.get('urgente') or 'ya' in (v.get('hora_fb'), v.get('hora_youtube'),
                                                                                   v.get('hora_short')):
                continue
            if clave in _en_curso:
                continue
            _en_curso.add(clave)                 # 13-nov: se marca como hecho solo AL TERMINAR (un reinicio ya no lo pierde)
            with _lock:
                try:
                    hizo = producir(fecha, v)
                    hechos = F._leer(HECHOS, []); hechos.append(clave); F._guardar(HECHOS, hechos)
                    for c in (C.get()['chat_ids'] if hizo is not False else []):
                        tg._api('sendMessage', chat_id=c, text=f"ℹ️ Ridmer: Claude no entregó {v.get('eid')} a tiempo; lo armé automático.")
                except Exception as e:
                    log('error produciendo', clave, e)
                    hechos = F._leer(HECHOS, []); hechos.append(clave); F._guardar(HECHOS, hechos)
                finally:
                    _en_curso.discard(clave)


# ---------------------------------------------------------------- entregas a su hora
def _opciones(meta):
    """10-nov: varios títulos clickbait para que el dueño elija el mejor."""
    t = [x for x in meta.get('titulos') or [] if x]
    if not t:
        return ''
    return '🔥 <b>TÍTULOS PARA ELEGIR</b> (toca y copia el que más te guste):\n' + '\n'.join(
        f'{i}. <code>{x}</code>' for i, x in enumerate(t, 1)) + '\n\n'


def _avisar_youtube(meta):
    link = f"{C.get().get('web_url', 'http://173.249.44.95')}/r/{meta['token']}"
    largo = meta['entrega'] == 'largo'
    tiktok = meta['entrega'] == 'tiktok'
    du = meta.get('duracion', 0)
    cuando = time.strftime('%I:%M %p', time.localtime(meta.get('publicar_en', time.time()))).lstrip('0')
    hora_txt = ('\n' if tiktok else f"⏰ <b>Prográmalo para las {cuando}</b>\n\n" if meta.get('publicar_en', 0) - time.time() > 600
                else "⏰ Es buena hora: <b>súbelo ahora</b>.\n\n")
    cap = ((f"🎵 <b>TIKTOK · AVANCE DEL VIDEO LARGO</b> · ⏱️ {du // 60}:{du % 60:02d}\n"
            "🤖 Se publica SOLO en TikTok (Metricool) apenas el largo esté público en YouTube. Te lo mando solo para que lo veas.\n") if tiktok else
           f"📺 <b>YOUTUBE · {'VIDEO LARGO' if largo else 'SHORT'}</b> · ⏱️ {du // 60}:{du % 60:02d}\n") + (
           ('🤖 <i>Versión automática de respaldo</i>\n' if meta.get('auto') else '✍️ <i>Editado por Claude</i>\n') + hora_txt +
           f"<b>{meta['titulo_youtube']}</b>\n\n👉 Video en calidad completa, miniatura y textos: {link}")
    texto = (_opciones(meta) + f"📝 <b>Título:</b>\n{meta['titulo_youtube']}\n\n<b>Descripción:</b>\n{meta['descripcion_youtube']}\n\n"
             f"<b>Etiquetas:</b>\n{', '.join(meta.get('etiquetas', []))}")
    v = os.path.join(F.DIR, meta['id'], meta['archivos']['video'])
    for c in C.get()['chat_ids']:
        if os.path.getsize(v) < 48 * 1024 * 1024:
            with open(v, 'rb') as f:
                tg._api('sendVideo', files={'video': f}, chat_id=c, caption=cap[:1000], parse_mode='HTML',
                        supports_streaming='true')
        else:
            tg._api('sendMessage', chat_id=c, text=cap + '\n(El archivo pesa más de 50 MB: descárgalo del link)',
                    parse_mode='HTML')
        if largo:
            with open(os.path.join(F.DIR, meta['id'], 'miniatura.jpg'), 'rb') as f:
                tg._api('sendPhoto', files={'photo': f}, chat_id=c, caption='🖼️ Miniatura')
        if not tiktok:
            tg._api('sendMessage', chat_id=c, text=texto[:4000], parse_mode='HTML')
    if ntfy.activo() and not tiktok:
        ntfy.enviar(f"{'🎵 TikTok' if tiktok else '📺 YouTube · ' + ('largo' if largo else 'Short')} para subir", meta['titulo_youtube'], link)


_omit_cache = {}


def _omitido(jid):
    """13-nov: si el plan marca el video con "omitir" (aunque ya esté armado), no se publica."""
    try:
        f, eid = jid.split('_')[0], jid.split('_')[1]
        fecha = f'{f[:4]}-{f[4:6]}-{f[6:8]}'
    except Exception:
        return False
    c = _omit_cache.get(fecha)
    if not c or time.time() - c[0] > 120:
        plan = _bajar_plan(fecha)
        if plan is None and c:
            return eid in c[1]
        c = (time.time(), {v.get('eid') for v in (plan or {}).get('videos', []) if v.get('omitir')})
        _omit_cache[fecha] = c
    return eid in c[1]


def entregas():
    ahora = time.time()
    yt = []
    for jid in sorted(os.listdir(F.DIR)):
        m = F.leer_meta(jid) if os.path.isdir(os.path.join(F.DIR, jid)) else None
        if not m or m.get('estado') != 'programado' or ahora < m.get('aviso_en', 0):
            continue
        if _omitido(jid):
            m['estado'] = 'omitido'; F._guardar(os.path.join(F.DIR, jid, 'meta.json'), m)
            log('omitido por el plan, no se publica', jid); continue
        if ahora - m.get('publicar_en', ahora) > 6 * 3600:       # muy atrasado: no publicar viejo
            m['estado'] = 'vencido'; F._guardar(os.path.join(F.DIR, jid, 'meta.json'), m); continue
        if m['entrega'] in ('fb', 'foto'):
            m['estado'] = 'pendiente'
            m['creado'] = ahora           # el publicador automático lo sube a los 20 min si no respondes
            m['destino'] = 'Facebook Ridmer TV (se publica solo)'
            F._guardar(os.path.join(F.DIR, jid, 'meta.json'), m)
            F.avisar(m)
        else:
            yt.append((jid, m))
    if not yt:
        return
    yt.sort(key=lambda x: x[1].get('publicar_en', 0))
    if len(yt) > 1:
        lineas = [f"• <b>{time.strftime('%I:%M %p', time.localtime(m['publicar_en'])).lstrip('0')}</b> — "
                  f"{'🎬 Largo' if m['entrega'] == 'largo' else '🎵 TikTok' if m['entrega'] == 'tiktok' else '▶️ Short'}: "
                  f"{m['titulo_youtube'][:70]}" for _, m in yt]
        txt = ('📦 <b>PAQUETE DE YOUTUBE DE HOY</b>\nTe mando cada video con sus textos. Súbelos y '
               '<b>prográmalos a estas horas</b>:\n\n' + '\n'.join(lineas))
        for c in C.get()['chat_ids']:
            tg._api('sendMessage', chat_id=c, text=txt, parse_mode='HTML')
    for jid, m in yt:
        m['estado'] = 'avisado_youtube'
        F._guardar(os.path.join(F.DIR, jid, 'meta.json'), m)
        if m['entrega'] in ('short', 'largo') and C.get().get('yt_auto', True) and _yt_conectado():
            threading.Thread(target=_subir_youtube, args=(jid, m), daemon=True).start()
        else:
            _avisar_youtube(m)


def _yt_conectado():
    try:
        import youtube as YT
        return YT.conectado()
    except Exception:
        return False


def _titulo_yt(v, titulo=''):
    """25-nov: el título de YouTube nunca vacío (el editor pone titulo_video=' ' para no repetirlo en pantalla)."""
    for t in [v.get('titulo_youtube')] + list(v.get('titulos_opciones') or v.get('titulos') or []) + [titulo, v.get('articulo')]:
        t = ' '.join(str(t or '').replace('<', '').replace('>', '').split())
        if t:
            return t[:100]
    return 'Ridmer #shorts'


def _subir_youtube(jid, m):
    """11-nov: sube el Short/largo a YouTube con la API y lo deja programado a su hora."""
    import youtube as YT
    carpeta = os.path.join(F.DIR, jid)
    if _omitido(jid) or 0 < (m.get('duracion') or 0) < {'short': 25, 'largo': 240}.get(m.get('entrega'), 0):
        m['estado'] = 'omitido'; F._guardar(os.path.join(carpeta, 'meta.json'), m)
        log('NO se sube a YouTube (omitido o muy corto)', jid, m.get('duracion')); return
    if not (m.get('titulo_youtube') or '').strip():
        m['titulo_youtube'] = _titulo_yt(m)
    try:
        vid = YT.subir(os.path.join(carpeta, m['archivos']['video']), m['titulo_youtube'], m['descripcion_youtube'],
                       m.get('etiquetas', []), m.get('publicar_en'),
                       os.path.join(carpeta, 'miniatura.jpg') if m['entrega'] == 'largo' else None)
    except Exception as e:
        log('subida a YouTube falló', jid, ' '.join(str(e).split())[:400])
        tg.texto(f'⚠️ No pude subir a YouTube automáticamente ({str(e)[:200]}). Te lo mando para que lo subas tú:')
        return _avisar_youtube(m)
    m['youtube_id'] = vid
    m['estado'] = 'subido_youtube'
    F._guardar(os.path.join(carpeta, 'meta.json'), m)
    cuando = time.strftime('%I:%M %p', time.localtime(m.get('publicar_en') or time.time())).lstrip('0')
    aud = C.get().get('yt_auditado')
    txt = (f"✅ <b>SUBIDO A YOUTUBE</b> · {'🎬 Largo' if m['entrega'] == 'largo' else '▶️ Short'}\n"
           f"<b>{m['titulo_youtube']}</b>\n"
           + (f"⏰ Programado para las <b>{cuando}</b>.\n" if (m.get('publicar_en') or 0) - time.time() > 900 else '🌐 Ya está público.\n')
           + ('' if aud else '⚠️ Mientras Google aprueba la revisión de la app, YouTube lo deja en <b>privado</b>: '
                               'ábrelo en YouTube Studio y ponlo en Público.\n')
           + f"✏️ Cambiar título o miniatura: https://studio.youtube.com/video/{vid}/edit")
    tg.texto(txt[:4000], botones=[[{'text': '🖼️ Cambiar portada', 'callback_data': f'yport:{vid}'}]]
             if m['entrega'] == 'largo' else None)

# ---------------------------------------------------------------- bucle
def _bajar_plan(fecha):
    try:
        r = requests.get(PLANES_URL.format(fecha=fecha), params={'t': int(time.time())}, timeout=30)
        return r.json() if r.status_code == 200 else None
    except Exception:
        return None


def _reintentar_yt_hoy():
    try:
        _reintentar_yt_hoy1()
    except Exception as e:
        log('reintento yt falló', e)


def _reintentar_yt_hoy1():
    """25-nov: los Shorts de hoy fallaron al subir (400). Un reintento por video, ya público, para ver el motivo exacto."""
    hoy = time.strftime('%Y%m%d')
    for jid in sorted(os.listdir(F.DIR)):
        if not jid.startswith(hoy) or not jid.endswith('_short'):
            continue
        m = F._leer(os.path.join(F.DIR, jid, 'meta.json'), None)
        if not m or m.get('estado') != 'avisado_youtube' or m.get('reintento_yt3'):
            continue
        m['reintento_yt3'] = time.time()
        if (m.get('publicar_en') or 0) < time.time():
            m['publicar_en'] = 0                         # su hora ya pasó: público al instante
        F._guardar(os.path.join(F.DIR, jid, 'meta.json'), m)
        log('reintento subir a YouTube', jid)
        _subir_youtube(jid, m)


def bucle():
    try:
        threading.Thread(target=lambda: (time.sleep(90), _reintentar_yt_hoy()), daemon=True).start()
    except Exception as e:
        log('reintento yt', e)
    while True:
        try:
            est = F._leer(ESTADO, {})
            hoy = time.strftime('%Y-%m-%d')
            hora = time.localtime().tm_hour
            # 8-dic: BANCO de videos (el dueño pidió hacer videos de 3 min para después): solo se prepara el
            # MATERIAL de esos planes (fechas de enero 2026 que no existen), nunca se arman ni se publican solos.
            for fb_ in ('2026-01-15', '2026-01-16', '2026-01-17'):
                try:
                    plan_b = _bajar_plan(fb_)
                    if plan_b:
                        hechos = F._leer(HECHOS, [])
                        for v in plan_b.get('videos', []):
                            clave = f"{fb_}:{v.get('eid')}:mat"
                            if clave in hechos:
                                continue
                            with _lock:
                                try:
                                    preparar_material(fb_, v)
                                except Exception as e:
                                    log('error material banco', clave, e)
                            hechos = F._leer(HECHOS, []); hechos.append(clave); F._guardar(HECHOS, hechos)
                        _lista_material(fb_, plan_b)
                except Exception as e:
                    log('banco', fb_, e)
            if C.get().get('produccion_activa', True):
                if hora >= C.get().get('radar_hora', 2) and est.get('radar') != hoy:
                    est['radar'] = hoy; F._guardar(ESTADO, est)
                    try:
                        radar.preparar_dia(hoy)
                    except Exception as e:
                        log('radar falló', e)
                if 6 <= hora <= 23 and time.time() - est.get('vigilado', 0) > C.get().get('vigilar_min', 20) * 60:
                    est['vigilado'] = time.time(); F._guardar(ESTADO, est)
                    try:
                        radar.vigilar(hoy)
                    except Exception as e:
                        log('vigilar falló', e)
                plan = _bajar_plan(hoy)
                if plan and plan.get('modo') == 'claude':
                    modo_claude(hoy, plan)
                elif plan:
                    hechos = F._leer(HECHOS, [])
                    for v in plan.get('videos', []):
                        clave = f"{hoy}:{v.get('eid')}"
                        if clave in hechos or v.get('omitir'):
                            continue
                        hechos.append(clave); F._guardar(HECHOS, hechos)
                        with _lock:
                            try:
                                producir(hoy, v)
                            except Exception as e:
                                log('error produciendo', clave, e)
                                for c in C.get()['chat_ids']:
                                    tg._api('sendMessage', chat_id=c,
                                            text=f"⚠️ Ridmer: no pude armar el video {v.get('eid')}: {str(e)[:300]}")
        except Exception as e:
            log('error bucle', e)
        time.sleep(120)


def bucle_entregas():
    while True:
        try:
            entregas()
        except Exception as e:
            log('error entregas', e)
        time.sleep(60)


def iniciar():
    threading.Thread(target=bucle, daemon=True).start()
    threading.Thread(target=bucle_entregas, daemon=True).start()


def estado_youtube():
    """11-nov: videos subidos a YouTube en los últimos 3 días y si ya están públicos (para la tarea de TikTok)."""
    import youtube as YT
    lista = []
    for jid in sorted(os.listdir(F.DIR))[-80:]:
        m = F.leer_meta(jid) if os.path.isdir(os.path.join(F.DIR, jid)) else None
        if m and m.get('youtube_id') and time.time() - m.get('publicar_en', 0) < 3 * 86400:
            lista.append(m)
    est = YT.estados([m['youtube_id'] for m in lista]) if lista else {}
    return {'hora': time.strftime('%Y-%m-%d %H:%M'), 'videos': [
        {'entrega': m['entrega'], 'titulo': m['titulo_youtube'], 'youtube_id': m['youtube_id'],
         'fecha': time.strftime('%Y-%m-%d', time.localtime(m.get('publicar_en', 0))),
         'publico': (est.get(m['youtube_id']) or {}).get('privacidad') == 'public'} for m in lista]}
