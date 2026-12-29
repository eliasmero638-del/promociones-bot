"""29-dic: carpetas de MEGA con diagramas eléctricos del dueño, desde el mismo bot de Telegram.
Enlace de MEGA → lista. Texto («kia rio 2004») → busca. Número → abre la carpeta o manda ESE archivo.
No baja nada más, y corre en su propio hilo para no frenar el Clipero."""
import html, json, os, re, shutil, tempfile, threading
import config as C, mega, tg

ARCHIVO = os.path.join(C.SECRETS, 'mega.json')     # el enlace lleva la clave: nunca a GitHub
MAX_LISTA = 40
MAX_MB = 49                                        # límite de Telegram para bots
LIBRE_GB = 2                                       # espacio que siempre se le deja al Clipero
_candado = threading.Lock()
_e = {'url': None, 'carpeta': None, 'opciones': []}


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
        _e.update(carpeta=mega.abrir(url), url=url)
    return _e['carpeta']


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
    _e.update(url=None, carpeta=None, opciones=[])
    if os.path.exists(ARCHIVO):
        os.remove(ARCHIVO)
    tg.texto('📚 Carpeta de MEGA cerrada.', chat)


def _texto(texto, chat):
    carpeta = _cargar(enlace_guardado())
    if re.fullmatch(r'\d{1,2}', texto):
        ops = _e['opciones']
        if not 1 <= int(texto) <= len(ops):
            return tg.texto('No tengo ese número en la lista. Escribe el carro otra vez (ej.: kia rio 2004).', chat)
        nodo = ops[int(texto) - 1]
        if nodo.es_carpeta:
            return _mostrar(carpeta.contenido(nodo.id), '📁 ' + nodo.ruta, chat)
        return _bajar(carpeta, nodo, chat)
    nodos, sin_anio = carpeta.buscar(texto)
    if not nodos:
        return tg.texto(f'No encontré «{html.escape(texto[:60])}» en los diagramas. Prueba solo con la marca o el '
                        'modelo. (/mega salir para cerrar la carpeta)', chat)
    _mostrar(nodos, f'🔎 {len(nodos)} encontrados'
             + (' (ninguno dice ese año; te muestro todos)' if sin_anio else ''), chat)


def _mostrar(nodos, titulo, chat):
    _e['opciones'] = nodos[:MAX_LISTA]
    lineas = [titulo[:200], '']
    for i, n in enumerate(_e['opciones'], 1):
        ruta = n.ruta if len(n.ruta) <= 75 else '…' + n.ruta[-74:]
        lineas.append(f'{i}. 📁 {ruta}' if n.es_carpeta else f'{i}. {ruta} ({n.tam / 1048576:.1f} MB)')
    if len(nodos) > MAX_LISTA:
        lineas.append(f'\n…y {len(nodos) - MAX_LISTA} más. Escribe más palabras para afinar.')
    lineas.append('\n👉 Manda el número para abrir o bajar, o escribe el carro (ej.: kia rio 2004).')
    tg.texto(html.escape('\n'.join(lineas), quote=False), chat)


def _bajar(carpeta, nodo, chat):
    nombre = re.sub(r'[\\/\x00-\x1f]', '_', nodo.nombre)
    if nodo.tam > MAX_MB * 1048576:
        return tg.texto(f'❌ {html.escape(nombre)} pesa {nodo.tam / 1048576:.0f} MB y Telegram solo me deja mandarte '
                        f'hasta {MAX_MB}. Ese bájalo con la app de MEGA.', chat)
    if shutil.disk_usage(C.DATA).free < LIBRE_GB * 1024 ** 3:
        return tg.texto('❌ El servidor tiene poco espacio; no bajo nada para no frenar el Clipero.', chat)
    tg.texto(f'⏳ Bajando {html.escape(nombre)} ({nodo.tam / 1048576:.1f} MB)…', chat)
    tmp = tempfile.mkdtemp(prefix='mega_', dir=C.DATA)
    try:
        ruta = carpeta.bajar(nodo, os.path.join(tmp, 'archivo'))
        with open(ruta, 'rb') as f:
            r = tg._api('sendDocument', files={'document': (nombre, f)}, chat_id=chat, caption=('📎 ' + nodo.ruta)[:1000])
        if not (r and r.get('ok')):
            tg.texto('❌ Lo bajé, pero Telegram no me dejó mandártelo. Manda el número otra vez.', chat)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
