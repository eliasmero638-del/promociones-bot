"""29-dic: carpetas de MEGA con diagramas eléctricos del dueño, desde el mismo bot de Telegram.
Enlace de MEGA → lista. Texto («kia rio 2004») → busca. Número → abre la carpeta o manda ESE archivo.
Cada lista trae casillas para marcar varios y bajarlos juntos, uno detrás de otro.
No baja nada que no esté marcado, y corre en su propio hilo para no frenar el Clipero."""
import html, itertools, json, os, re, shutil, tempfile, threading, time
import config as C, mega, tg

ARCHIVO = os.path.join(C.SECRETS, 'mega.json')     # el enlace lleva la clave: nunca a GitHub
POR_PAGINA = 8
MAX_TANDA = 100                                    # archivos por tanda; el resto queda marcado
PAUSA = 3                                          # segundos entre envíos (límite de Telegram)
MAX_MB = 49                                        # límite de Telegram para bots
LIBRE_GB = 2                                       # espacio que siempre se le deja al Clipero
_candado = threading.Lock()
_e = {'url': None, 'carpeta': None, 'opciones': []}
_vistas = {}                                       # cada lista enviada: {'nodos', 'titulo', 'pag', 'padre'}
_marcados = {}                                     # id → Nodo (se conservan al cambiar de lista)
_num_vista = itertools.count(int(time.time()))     # así los botones de antes de un reinicio no se confunden
_bajando = threading.Lock()
_parar = threading.Event()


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
    _parar.set()
    _e.update(url=None, carpeta=None, opciones=[])
    _vistas.clear(); _marcados.clear()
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
            grande = n.tam > MAX_MB * 1048576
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
        if nodo.tam > MAX_MB * 1048576:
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
            if n.tam <= MAX_MB * 1048576:
                _marcados[n.id] = n
    texto, botones = _pintar(int(v))
    m = raw['message']
    tg._api('editMessageText', chat_id=m['chat']['id'], message_id=m['message_id'], text=texto, parse_mode='HTML',
            reply_markup=json.dumps({'inline_keyboard': botones}))


def _tanda(carpeta, nodos, chat, v=0):
    """Baja y manda los archivos uno por uno. Lo que no salga queda marcado para reintentar."""
    if not _bajando.acquire(blocking=False):
        return tg.texto('⏳ Ya estoy bajando otros. Cuando termine te aviso y sigues con estos (quedan marcados).', chat)
    try:
        _parar.clear()
        varios, tanda = len(nodos) > 1, nodos[:MAX_TANDA]
        if varios:
            tg.texto(f'⏳ Bajando {len(tanda)} archivos ({_mb(sum(n.tam for n in tanda))}), uno por uno…'
                     + (f'\nLos otros {len(nodos) - MAX_TANDA} quedan marcados para la siguiente tanda.'
                        if len(nodos) > MAX_TANDA else ''), chat,
                     [[{'text': '🛑 Parar', 'callback_data': f'mg:{v}:x:'}]])
        listos, fallas, seguidas, corte = 0, [], 0, ''
        for i, n in enumerate(tanda):
            if _parar.is_set():
                corte = 'Paré porque me lo pediste.'
                break
            if i:
                time.sleep(PAUSA)
            try:
                _bajar(carpeta, n, chat, avisar=not varios)
            except _SinEspacio as e:
                corte = str(e)
                break
            except mega.MegaError as e:
                if 'límite' in str(e):             # MEGA pide esperar: no se insiste
                    corte = str(e)
                    break
                fallas.append((n, str(e))); seguidas += 1
            except Exception as e:
                print('diagramas error', type(e).__name__, e, flush=True)
                fallas.append((n, f'error {type(e).__name__}')); seguidas += 1
            else:
                listos += 1; seguidas = 0
                _marcados.pop(n.id, None)
            if seguidas >= 3:
                corte = 'Fallaron 3 seguidos, así que paré.'
                break
        texto = f'✅ Listo: te mandé {listos} de {len(tanda)}.'
        if corte:
            texto = f'⏸️ {corte}\nTe mandé {listos} de {len(tanda)}.'
        for n, motivo in fallas[:10]:
            texto += f'\n❌ {n.nombre}: {motivo}'
        if _marcados:
            texto += f'\n\nQuedan {len(_marcados)} marcados. Escribe un carro o /mega y toca Descargar para seguir.'
        if varios or corte or fallas:
            tg.texto(html.escape(texto[:3900], quote=False), chat)
    finally:
        _bajando.release()


class _SinEspacio(Exception):
    pass


def _bajar(carpeta, nodo, chat, avisar=True):
    nombre = re.sub(r'[\\/\x00-\x1f]', '_', nodo.nombre)
    if nodo.tam > MAX_MB * 1048576:
        raise mega.MegaError(f'pesa {_mb(nodo.tam)} y Telegram solo deja {MAX_MB} MB; bájalo con la app de MEGA')
    if shutil.disk_usage(C.DATA).free < LIBRE_GB * 1024 ** 3:
        raise _SinEspacio('El servidor tiene poco espacio; paro para no frenar el Clipero.')
    if avisar:
        tg.texto(f'⏳ Bajando {html.escape(nombre)} ({_mb(nodo.tam)})…', chat)
    tmp = tempfile.mkdtemp(prefix='mega_', dir=C.DATA)
    try:
        ruta = carpeta.bajar(nodo, os.path.join(tmp, 'archivo'))
        for intento in range(3):
            with open(ruta, 'rb') as f:
                r = tg._api('sendDocument', files={'document': (nombre, f)}, chat_id=chat,
                            caption=('📎 ' + nodo.ruta)[:1000])
            if r and r.get('ok'):
                return
            espera = ((r or {}).get('parameters') or {}).get('retry_after')
            if not espera:
                break
            time.sleep(min(int(espera) + 1, 120))
        raise mega.MegaError('lo bajé, pero Telegram no me dejó mandártelo')
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
