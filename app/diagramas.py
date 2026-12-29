"""29-dic: carpetas de MEGA con diagramas eléctricos del dueño, desde el mismo bot de Telegram.
Enlace de MEGA → lista. Texto («kia rio 2004») → busca. Número → abre la carpeta o manda ESE archivo.
Cada lista trae casillas para marcar varios y bajarlos juntos, uno detrás de otro.
No baja nada que no esté marcado, y corre en su propio hilo para no frenar el Clipero."""
import html, itertools, json, os, re, shutil, tempfile, threading, time
import config as C, mega, tg
try:
    import pypdf                                   # para partir los PDF pesados
except Exception as _x:
    pypdf = None
    print('sin pypdf: los PDF pesados van enteros', _x, flush=True)

ARCHIVO = os.path.join(C.SECRETS, 'mega.json')     # el enlace lleva la clave: nunca a GitHub
MARCAS = os.path.join(C.SECRETS, 'mega_marcas.json')   # para no perder las marcas si el bot se reinicia
POR_PAGINA = 8
AVISO_CADA = 100                                   # Telegram deja seleccionar 100 a la vez: ahí va un separador
PAUSA = 3                                          # segundos entre envíos (límite de Telegram)
MAX_MB = 49                                        # límite de Telegram para bots
PARTE_MB = 9                                       # PDF más pesados se parten (Drive solo deja leer hasta 10)
PDF_MAX_MB = 150                                   # más que esto no se parte (memoria del servidor)
GRUPO = 10                                         # Telegram manda hasta 10 archivos juntos
GRUPO_MB = 45
LIBRE_GB = 2                                       # espacio que siempre se le deja al Clipero
_candado = threading.Lock()
_e = {'url': None, 'carpeta': None, 'opciones': []}
_vistas = {}                                       # cada lista enviada: {'nodos', 'titulo', 'pag', 'padre'}
_marcados = {}                                     # id → Nodo (se conservan al cambiar de lista)
_num_vista = itertools.count(int(time.time()))     # así los botones de antes de un reinicio no se confunden
_bajando = threading.Lock()
_parar = threading.Event()
_otra = threading.Event()                          # tocó Descargar mientras ya bajaba: al terminar, sigue con lo marcado
GENERICAS = set('and with the for diagram diagrams diagrama diagramas schematic schematics routing wiring electrical '
                'electrico electricos electrica manual manuales system systems service repair pdf con para del los las '
                'pindata motor engine'.split())


def enlace_guardado():
    try:
        with open(ARCHIVO) as f:
            return json.load(f).get('url')
    except (OSError, ValueError):
        return None


def atender(dato, chat):
    """True si el mensaje era para los diagramas (y ya se está atendiendo)."""
    dato = (dato or '').strip()
    if not dato:
        return False
    cmd = dato.split()[0].lower().split('@')[0]
    if mega.es_enlace(dato):
        tarea = (_abrir, mega.ENLACE_RE.search(dato).group(0), chat)
    elif cmd == '/mega':
        if dato.lower().split()[1:2] in (['salir'], ['cerrar']):
            tarea = (_cerrar, None, chat)
        elif enlace_guardado():
            tarea = (_abrir, enlace_guardado(), chat)
        else:
            tg.texto('📚 Mándame el enlace de una carpeta de MEGA y te muestro la lista.', chat)
            return True
    elif dato.startswith('/') or re.search(r'https?://', dato) or not enlace_guardado():
        return False
    else:
        tarea = (_texto, dato, chat)
    threading.Thread(target=_correr, args=tarea, daemon=True).start()
    return True


def _correr(funcion, dato, chat):
    with _candado:
        try:
            funcion(dato, chat)
        except mega.MegaError as e:
            tg.texto('❌ ' + html.escape(str(e)), chat)
        except Exception as e:
            print('diagramas error', type(e).__name__, e, flush=True)
            tg.texto(f'❌ Error inesperado con MEGA: {type(e).__name__}', chat)


def _cargar(url):
    if _e['url'] != url or _e['carpeta'] is None:
        _e.update(url=None, carpeta=None, opciones=[])
        _vistas.clear()
        if _e.get('ultimo') != url:                # otra carpeta: las marcas de antes ya no valen
            _marcados.clear()
        _e.update(carpeta=mega.abrir(url), url=url, ultimo=url)
        if not _marcados:
            try:
                with open(MARCAS) as f:
                    g = json.load(f)
                if g.get('url') == url:
                    _marcados.update({i: _e['carpeta'].nodos[i] for i in g['ids'] if i in _e['carpeta'].nodos})
            except (OSError, ValueError, KeyError):
                pass
    return _e['carpeta']


def _guardar_marcas():
    with open(MARCAS, 'w') as f:
        json.dump({'url': _e.get('ultimo'), 'ids': list(_marcados)}, f)


def _se_puede(n):
    """Telegram no deja mandar más de MAX_MB, salvo que sea un PDF que se pueda partir."""
    return n.tam <= MAX_MB * 1048576 or (pypdf is not None and n.nombre.lower().endswith('.pdf')
                                         and n.tam <= PDF_MAX_MB * 1048576)


def _abrir(url, chat):
    tg.texto('⏳ Leyendo la lista de MEGA (no bajo nada todavía)…', chat)
    _e['url'] = None                               # si vuelve a mandarlo, se lee de nuevo
    carpeta = _cargar(url)
    with open(ARCHIVO, 'w') as f:
        json.dump({'url': url}, f)
    os.chmod(ARCHIVO, 0o600)
    archivos = carpeta.archivos()
    _mostrar(carpeta.contenido(), f'📚 {len(archivos)} archivos, '
             f'{sum(n.tam for n in archivos) / 1024 ** 3:.1f} GB', chat)


def _cerrar(_, chat):
    _parar.set()
    _e.update(url=None, carpeta=None, opciones=[])
    _vistas.clear(); _marcados.clear(); _guardar_marcas()
    if os.path.exists(ARCHIVO):
        os.remove(ARCHIVO)
    tg.texto('📚 Carpeta de MEGA cerrada.', chat)


def _texto(texto, chat):
    carpeta = _cargar(enlace_guardado())
    if re.fullmatch(r'\d{1,3}', texto):
        ops = _e['opciones']
        if not 1 <= int(texto) <= len(ops):
            return tg.texto('No tengo ese número en la lista. Escribe el carro otra vez (ej.: kia rio 2004).', chat)
        nodo = ops[int(texto) - 1]
        if nodo.es_carpeta:
            return _mostrar(carpeta.contenido(nodo.id), '📁 ' + nodo.ruta, chat, nodo.id)
        threading.Thread(target=_tanda, args=(carpeta, [nodo], chat), daemon=True).start()
        return
    nodos, sin_anio = carpeta.buscar(texto)
    if not nodos:
        return tg.texto(f'No encontré «{html.escape(texto[:60])}» en los diagramas. Prueba solo con la marca o el '
                        'modelo. (/mega salir para cerrar la carpeta)', chat)
    _mostrar(nodos, f'🔎 {len(nodos)} encontrados'
             + (' (ninguno dice ese año; te muestro todos)' if sin_anio else ''), chat)


def _mostrar(nodos, titulo, chat, carpeta_id=None):
    v = next(_num_vista)
    _vistas[v] = {'nodos': nodos, 'titulo': titulo[:200], 'pag': 0, 'carpeta': carpeta_id}
    for viejo in sorted(_vistas)[:-30]:
        del _vistas[viejo]
    _e['opciones'] = nodos
    texto, botones = _pintar(v)
    tg.texto(texto, chat, botones)


def _mb(b):
    return f'{b / 1048576:.1f} MB' if b < 1024 ** 3 else f'{b / 1024 ** 3:.1f} GB'


def _corto(nombre, n):
    return nombre if len(nombre) <= n else nombre[:n // 2 - 1] + '…' + nombre[-(n // 2):]


def _pintar(v):
    """Texto y botones de una lista."""
    vista = _vistas[v]
    nodos, pag = vista['nodos'], vista['pag']
    paginas = max(1, -(-len(nodos) // POR_PAGINA))
    ini = pag * POR_PAGINA
    lineas = [vista['titulo'] + (f' · página {pag + 1} de {paginas}' if paginas > 1 else ''), '']
    botones = []
    for i, n in enumerate(nodos[ini:ini + POR_PAGINA], ini + 1):
        ruta = n.ruta if len(n.ruta) <= 90 else '…' + n.ruta[-89:]
        if n.es_carpeta:
            lineas.append(f'{i}. 📁 {ruta}')
            botones.append([{'text': f'📁 {i}. {_corto(n.nombre, 40)}', 'callback_data': f'mg:{v}:o:{n.id}'}])
        else:
            grande = not _se_puede(n)
            lineas.append(f'{i}. {ruta} ({_mb(n.tam)})' + (' ⚠️ muy pesado para Telegram' if grande else ''))
            casilla = '⚠️' if grande else '✅' if n.id in _marcados else '⬜'
            botones.append([{'text': f'{casilla} {i}. {_corto(n.nombre, 40)}', 'callback_data': f'mg:{v}:t:{n.id}'}])
    if paginas > 1:
        botones.append([{'text': '◀️ Atrás', 'callback_data': f'mg:{v}:p:{(pag - 1) % paginas}'},
                        {'text': 'Más ▶️', 'callback_data': f'mg:{v}:p:{(pag + 1) % paginas}'}])
    if any(not n.es_carpeta for n in nodos) or vista['carpeta']:
        botones.append([{'text': '☑️ Marcar todo', 'callback_data': f'mg:{v}:a:'},
                        {'text': '🧹 Quitar marcas', 'callback_data': f'mg:{v}:l:'}])
    if _marcados:
        total = sum(n.tam for n in _marcados.values())
        lineas.append(f'\n✅ Marcados: {len(_marcados)} ({_mb(total)})')
        botones.append([{'text': f'⬇️ Descargar {len(_marcados)} ({_mb(total)})', 'callback_data': f'mg:{v}:d:'}])
    lineas.append('\n👉 Toca para marcar o abrir. También puedes escribir otro carro: las marcas se guardan.')
    return html.escape('\n'.join(lineas), quote=False), botones


def _dentro(carpeta, ident):
    """Todos los archivos de una carpeta, incluidas sus subcarpetas."""
    salida, pendientes = [], [ident]
    while pendientes:
        for n in carpeta.contenido(pendientes.pop()):
            pendientes.append(n.id) if n.es_carpeta else salida.append(n)
    return salida


def boton(dato, chat, raw):
    """Toques en los botones de las listas."""
    threading.Thread(target=_correr, args=(lambda d, c: _toque(d, c, raw), dato, chat), daemon=True).start()


def _toque(dato, chat, raw):
    _, v, accion, valor = dato.split(':', 3)
    if accion == 'x':
        _parar.set()
        return tg.texto('🛑 Paro cuando termine el archivo que está bajando. Los que faltan quedan marcados.', chat)
    vista, carpeta = _vistas.get(int(v)), _e['carpeta']
    if not vista or carpeta is None:
        return tg.texto('Esa lista ya es vieja. Escribe el carro otra vez (ej.: kia rio 2004).', chat)
    if accion == 'o':
        nodo = carpeta.nodos[valor]
        return _mostrar(carpeta.contenido(valor), '📁 ' + nodo.ruta, chat, valor)
    if accion == 'd':
        if not _marcados:
            return tg.texto('No hay nada marcado.', chat)
        threading.Thread(target=_tanda, args=(carpeta, list(_marcados.values()), chat, v), daemon=True).start()
        return
    if accion == 't':
        nodo = carpeta.nodos[valor]
        if not _se_puede(nodo):
            return tg.texto(f'⚠️ {html.escape(nodo.nombre)} pesa {_mb(nodo.tam)} y Telegram solo me deja mandarte hasta '
                            f'{MAX_MB} MB. Ese bájalo con la app de MEGA.', chat)
        if _marcados.pop(nodo.id, None) is None:
            _marcados[nodo.id] = nodo
    elif accion == 'p':
        vista['pag'] = int(valor)
    elif accion == 'l':
        _marcados.clear()
    elif accion == 'a':
        lista = _dentro(carpeta, vista['carpeta']) if vista['carpeta'] else [n for n in vista['nodos'] if not n.es_carpeta]
        for n in lista:
            if _se_puede(n):
                _marcados[n.id] = n
    _guardar_marcas()
    texto, botones = _pintar(int(v))
    m = raw['message']
    tg._api('editMessageText', chat_id=m['chat']['id'], message_id=m['message_id'], text=texto, parse_mode='HTML',
            reply_markup=json.dumps({'inline_keyboard': botones}))


def _tanda(carpeta, nodos, chat, v=0):
    """Baja los archivos uno por uno y los manda en grupos de 10, para marcarlos de un toque en Telegram.
    Lo que no salga queda marcado para reintentar."""
    if not _bajando.acquire(blocking=False):
        for n in nodos:
            _marcados[n.id] = n
        _guardar_marcas()
        _otra.set()
        return tg.texto('👍 Anotado. Ya estoy bajando otros; cuando termine sigo solo con estos.', chat)
    tmp = tempfile.mkdtemp(prefix='mega_', dir=C.DATA)
    try:
        _parar.clear(); _otra.clear()
        varios, tanda, avisado = len(nodos) > 1, nodos, 0
        tg.texto(f'⏳ Bajando {len(tanda)} archivos ({_mb(sum(n.tam for n in tanda))}). Te llegan en grupos de {GRUPO} '
                 'y sigo solo hasta terminar todos.' if varios else
                 f'⏳ Bajando {html.escape(tanda[0].nombre)} ({_mb(tanda[0].tam)})…', chat,
                 [[{'text': '🛑 Parar', 'callback_data': f'mg:{v}:x:'}]])
        r = {'listos': 0, 'fallas': [], 'grupo': []}     # grupo: [(nodo, [(ruta, nombre), …])]
        seguidas, corte = 0, ''
        for i, n in enumerate(tanda):
            if _parar.is_set():
                corte = 'Paré porque me lo pediste.'
                break
            if shutil.disk_usage(C.DATA).free < LIBRE_GB * 1024 ** 3:
                corte = 'El servidor tiene poco espacio; paro para no frenar el Clipero.'
                break
            try:
                partes = _preparar(carpeta, n, os.path.join(tmp, str(i)))
            except mega.MegaError as e:
                if 'límite' in str(e):                   # MEGA pide esperar: no se insiste
                    corte = str(e)
                    break
                r['fallas'].append((n, str(e))); seguidas += 1
            except Exception as e:
                print('diagramas error', type(e).__name__, e, flush=True)
                r['fallas'].append((n, f'error {type(e).__name__}')); seguidas += 1
            else:
                seguidas = 0
                cuantos = sum(len(p) for _, p in r['grupo'])
                peso = sum(os.path.getsize(a) for _, p in r['grupo'] for a, _ in p)
                nuevo = sum(os.path.getsize(a) for a, _ in partes)
                if r['grupo'] and (cuantos + len(partes) > GRUPO or peso + nuevo > GRUPO_MB * 1048576):
                    _mandar_grupo(r, chat)
                    if r['listos'] // AVISO_CADA > avisado:
                        avisado = r['listos'] // AVISO_CADA
                        tg.texto(f'📦 Van {r["listos"]} de {len(tanda)}. Sigo con los demás…', chat)
                r['grupo'].append((n, partes))
            if seguidas >= 3:
                corte = 'Fallaron 3 seguidos, así que paré.'
                break
        _mandar_grupo(r, chat)
        listos, fallas = r['listos'], r['fallas']
        texto = f'✅ Listo: te mandé {listos} de {len(tanda)}.'
        if corte:
            texto = f'⏸️ {corte}\nTe mandé {listos} de {len(tanda)}.'
        for n, motivo in fallas[:10]:
            texto += f'\n❌ {n.nombre}: {motivo}'
        if varios and listos:
            texto += ('\n\n📂 Para guardarlos en Drive: deja presionado un grupo → Seleccionar → toca los demás grupos '
                      '→ Compartir → Drive → Diagramas.')
        if _marcados:
            texto += f'\n\nQuedan {len(_marcados)} marcados. Manda /mega y toca Descargar para seguir.'
        if varios or corte or fallas:
            tg.texto(html.escape(texto[:3900], quote=False), chat)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
        _bajando.release()
    if _otra.is_set() and not corte and _marcados and _e['carpeta'] is carpeta:
        _tanda(carpeta, [n for n in _marcados.values() if n.id not in {f.id for f, _ in fallas}], chat, v)


def _nombre(nodo):
    """Nombre del archivo; si no dice de qué carpeta es, se le pone delante (en Drive quedan todos juntos)."""
    nombre = nodo.nombre
    carpetas = nodo.ruta.split('/')[:-1]
    dice = set(mega._plano(nombre).split())
    for c in reversed(carpetas):
        claves = {w for w in mega._plano(c).split() if len(w) > 2 and w.isalpha() and w not in GENERICAS}
        if claves:                                 # la primera carpeta que diga algo (marca o modelo)
            if not claves & dice:
                nombre = f'{c} - {nombre}'
            break
    return re.sub(r'[\\/\x00-\x1f]', '_', nombre)


def _preparar(carpeta, nodo, base):
    """Baja un archivo y, si es un PDF pesado, lo parte. Devuelve [(ruta, nombre)]."""
    if not _se_puede(nodo):
        raise mega.MegaError(f'pesa {_mb(nodo.tam)} y Telegram solo deja {MAX_MB} MB; bájalo con la app de MEGA')
    os.makedirs(base, exist_ok=True)
    ruta, nombre = carpeta.bajar(nodo, os.path.join(base, 'archivo')), _nombre(nodo)
    if nodo.tam > PARTE_MB * 1048576 and nombre.lower().endswith('.pdf') and pypdf is not None:
        try:
            trozos = _partir(ruta, base)
        except Exception as e:
            print('no pude partir', type(e).__name__, e, flush=True)
            trozos = []
        if len(trozos) > 1:
            os.remove(ruta)
            raiz = nombre[:-4]
            return [(t, f'{raiz} (parte {i} de {len(trozos)}).pdf') for i, t in enumerate(trozos, 1)]
    if nodo.tam > MAX_MB * 1048576:
        raise mega.MegaError(f'pesa {_mb(nodo.tam)} y no lo pude partir; bájalo con la app de MEGA')
    return [(ruta, nombre)]


def _partir(ruta, base):
    lector = pypdf.PdfReader(ruta)
    salida, pendientes = [], [(0, len(lector.pages))]
    while pendientes:
        a, b = pendientes.pop()
        w = pypdf.PdfWriter()
        for i in range(a, b):
            w.add_page(lector.pages[i])
        destino = os.path.join(base, f'p{a:05}.pdf')
        w.write(destino)
        if os.path.getsize(destino) > PARTE_MB * 1048576 and b - a > 1:
            os.remove(destino)
            medio = (a + b) // 2
            pendientes += [(medio, b), (a, medio)]
        else:
            salida.append(destino)
    if any(os.path.getsize(x) > MAX_MB * 1048576 for x in salida):
        raise ValueError('una sola página pesa demasiado')
    return salida


def _mandar_grupo(r, chat):
    """Manda lo acumulado. Si un archivo quedó en más de 10 partes, salen varios grupos."""
    grupo, r['grupo'] = r['grupo'], []
    archivos = [(n, a, nom) for n, partes in grupo for a, nom in partes]
    malos = set()
    while archivos:
        lote, peso = [], 0
        while archivos and len(lote) < GRUPO:
            peso += os.path.getsize(archivos[0][1])
            if lote and peso > GRUPO_MB * 1048576:
                break
            lote.append(archivos.pop(0))
        if not _enviar([(a, nom) for _, a, nom in lote], chat):
            malos |= {n.id for n, _, _ in lote}
        time.sleep(PAUSA)
    for n, partes in grupo:
        if n.id in malos:
            r['fallas'].append((n, 'lo bajé, pero Telegram no me dejó mandártelo'))
        else:
            r['listos'] += 1
            _marcados.pop(n.id, None)
        for a, _ in partes:
            if os.path.exists(a):
                os.remove(a)
    _guardar_marcas()


def _enviar(lote, chat):
    """Un archivo suelto o un grupo de hasta 10. Sin texto al pie: al compartir, cada texto creaba un .txt en Drive."""
    for _ in range(4):
        abiertos = [open(a, 'rb') for a, _ in lote]
        try:
            if len(lote) == 1:
                r = tg._api('sendDocument', files={'document': (lote[0][1], abiertos[0])}, chat_id=chat)
            else:
                r = tg._api('sendMediaGroup', chat_id=chat,
                            files={f'd{i}': (nom, f) for i, ((_, nom), f) in enumerate(zip(lote, abiertos))},
                            media=json.dumps([{'type': 'document', 'media': f'attach://d{i}'} for i in range(len(lote))]))
        finally:
            for f in abiertos:
                f.close()
        if r and r.get('ok'):
            return True
        espera = ((r or {}).get('parameters') or {}).get('retry_after')
        if not espera:
            print('telegram no aceptó el grupo', (r or {}).get('description'), flush=True)
            return False
        time.sleep(min(int(espera) + 1, 120))
    return False
