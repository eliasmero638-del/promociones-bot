"""Página web privada para ver cada clip y decidir (Publicar / No publicar) desde el link de WhatsApp."""
import html, json, os, re, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import config as C

_generando = False
_acciones = {}      # 'publicar' / 'no' -> función(cid) -> (ok, msg)
_buscar = None      # función(token) -> (cid, meta) o (None, None)
_ridmer = None      # {'buscar','publicar','no'}

CSS = """
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#120818;color:#f4eef8;
font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}main{max-width:520px;margin:0 auto;padding:16px}
.marca{font-size:13px;letter-spacing:.08em;color:#ff4f8b;font-weight:800}h1{font-size:22px;margin:6px 0 2px;line-height:1.2}
.sub{color:#cdbfd8;margin:0 0 12px}video{display:block;width:100%;aspect-ratio:9/16;max-height:72vh;object-fit:contain;border-radius:14px;background:#000;margin:0 auto}
.pts{display:inline-block;background:#ff2b6e;color:#fff;border-radius:99px;padding:3px 10px;font-weight:700;font-size:14px}
.box{background:#22142c;border-radius:12px;padding:12px;margin:12px 0;white-space:pre-wrap;font-size:15px}
.btns{display:flex;gap:10px;margin:14px 0}button{flex:1;border:0;border-radius:12px;padding:16px;font-size:17px;font-weight:700}
.pub{background:#22c55e;color:#04130a}.no{background:#3a2a46;color:#f4eef8}.aviso{background:#ffb02033;color:#ffd27a}
.estado{font-size:18px;font-weight:700;text-align:center;padding:14px;border-radius:12px;background:#22142c}
.copiar{background:#3a2a46;color:#fff;padding:10px;font-size:14px;margin-top:6px;width:100%}
"""


def _pagina(cid, m, token, msg=''):
    e = html.escape
    est = m.get('estado', 'pendiente')
    if est == 'pendiente':
        acciones = (f'<form method="post" class="btns"><button class="pub" name="a" value="publicar">📤 Publicar</button>'
                    f'<button class="no" name="a" value="no">🚫 No publicar</button></form>')
    else:
        txt = {'publicado': '✅ Ya está publicado en Facebook', 'publicando': '⏳ Publicando…',
               'descartado': '🚫 No se publica', 'guardado': '💾 Guardado sin publicar'}.get(est, est)
        acciones = f'<div class="estado">{txt}</div>'
    explic = '<div class="box aviso">⚠️ Contenido explícito: revisa antes de publicar.</div>' if m.get('explicito') else ''
    return f"""<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>{e(m.get('titulo', 'Clip'))}</title><style>{CSS}</style></head><body><main>
<div class="marca">{e(C.get()['marca'])}</div>
<h1>{e(m.get('titulo', ''))}</h1><p class="sub">{e(m.get('subtitulo', ''))}</p>
<span class="pts">{m.get('interes', 0)}/100 · {e(m.get('duracion_txt', ''))}</span>
{explic}{('<div class="estado">' + e(msg) + '</div>') if msg else ''}
{acciones}
<video src="/v/{token}.mp4" poster="/i/{token}.jpg" controls playsinline preload="none"></video>
<p style="text-align:center;margin:8px 0"><a style="color:#ff8fb3" href="/v/{token}.mp4">▶️ Si no se ve, toca aquí para abrir el video</a></p>
<div class="box" id="t">{e(m.get('texto_post', ''))}</div>
<button class="copiar" onclick="navigator.clipboard.writeText(document.getElementById('t').innerText);this.innerText='✅ Copiado'">📋 Copiar texto</button>
<div class="box">{e(m.get('descripcion', ''))}</div>
</main></body></html>"""


def _pagina_ridmer(m, token, msg=''):
    e = html.escape
    est = m.get('estado', 'pendiente')
    if est == 'pendiente':
        acciones = ('<form method="post" class="btns"><button class="pub" name="a" value="publicar">📤 Publicar en Ridmer TV'
                    '</button><button class="no" name="a" value="no">🚫 No publicar</button></form>')
    else:
        acciones = '<div class="estado">' + {'publicado': '✅ Publicado en Ridmer TV', 'publicando': '⏳ Publicando…',
                                               'descartado': '🚫 No se publica en Facebook'}.get(est, est) + '</div>'
    v = m['archivos']['video']
    horiz = v.startswith('largo')
    du = m.get('duracion', 0)

    def copiar(idx, titulo, texto):
        return (f'<div class="box"><b>{titulo}</b><div id="c{idx}" style="margin-top:6px">{e(texto)}</div>'
                f'<button class="copiar" onclick="navigator.clipboard.writeText(document.getElementById(\'c{idx}\')'
                f'.innerText);this.innerText=\'✅ Copiado\'">📋 Copiar</button></div>')
    return f"""<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>{e(m.get('titulo', 'Ridmer'))}</title><style>{CSS}
.dl{{display:block;text-align:center;background:#e01818;color:#fff;text-decoration:none;font-weight:800;border-radius:12px;padding:14px;margin:10px 0}}
</style></head><body><main>
<div class="marca" style="color:#ff3b3b">RIDMER · {'VIDEO LARGO' if horiz else 'SHORT'}</div>
<h1>{e(m.get('titulo_youtube', ''))}</h1>
<span class="pts" style="background:#e01818">⏱️ {du // 60}:{du % 60:02d}</span>
{('<div class="estado">' + e(msg) + '</div>') if msg else ''}
{acciones}
<video src="/r/{token}/{v}" poster="/r/{token}/miniatura.jpg" controls playsinline preload="none"
 style="aspect-ratio:{'16/9' if horiz else '9/16'}"></video>
<a class="dl" href="/r/{token}/{v}?d=1">⬇️ Descargar video para YouTube</a>
<a class="dl" style="background:#3a2a46" href="/r/{token}/miniatura.jpg?d=1">🖼️ Descargar miniatura</a>
{copiar(1, 'Título para YouTube', m.get('titulo_youtube', ''))}
{copiar(2, 'Descripción', m.get('descripcion_youtube', ''))}
{copiar(3, 'Etiquetas', ', '.join(m.get('etiquetas', [])))}
{copiar(4, 'Texto para Facebook', m.get('texto_facebook', ''))}
<details class="box"><summary>📜 Guion</summary>{e(m.get('guion', ''))}</details>
</main></body></html>"""


class H(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'      # iPhone (Safari) necesita 1.1 para reproducir video por partes

    def log_message(self, *a):
        pass

    def do_HEAD(self):
        self._solo_cabecera = True
        try:
            self.do_GET()
        finally:
            self._solo_cabecera = False

    def _send(self, code, body, ctype='text/html; charset=utf-8'):
        b = body.encode() if isinstance(body, str) else body
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(b)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        if not getattr(self, '_solo_cabecera', False):
            self.wfile.write(b)

    def _clip(self):
        m_ = re.match(r'^/(c|v|i)/([A-Za-z0-9_-]{16,64})(\.mp4|\.jpg)?$', self.path.split('?')[0])
        if not m_:
            return None, None, None, None
        cid, meta = _buscar(m_.group(2))
        return m_.group(1), m_.group(2), cid, meta

    def _muestras(self):
        d = os.path.join(C.DATA, 'muestras')
        if self.path.startswith('/m/'):
            n = os.path.basename(self.path.split('?')[0])
            p_ = os.path.join(d, n)
            if not (n.endswith('.mp3') and os.path.exists(p_)):
                return self._send(404, 'No')
            return self._send(200, open(p_, 'rb').read(), 'audio/mpeg')
        global _generando
        if 'hacer=1' in self.path and not _generando:
            def gen():
                global _generando
                _generando = True
                try:
                    import voz
                    voz.muestras()
                except Exception as e:
                    print('voces error', e, flush=True)
                finally:
                    _generando = False
            threading.Thread(target=gen, daemon=True).start()
            _generando = True
        fs = sorted(os.listdir(d)) if os.path.isdir(d) else []
        filas = ''.join(f'<div class="box"><b>{"🎙️ Gemini" if f.startswith("gemini") else "🪟 Microsoft"} · '
                        f'{html.escape(f.split("_", 1)[1][:-4])}</b><br><audio controls preload="none" '
                        f'style="width:100%;margin-top:8px" src="/m/{html.escape(f)}"></audio></div>' for f in fs)
        return self._send(200, f'<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" '
                          f'content="width=device-width,initial-scale=1"><title>Voces</title><style>{CSS}</style></head>'
                          f'<body><main><div class="marca">RIDMER</div><h1>Muestras de voces</h1>'
                          + ('<meta http-equiv="refresh" content="20;url=/voces"><div class="estado">⏳ Creando las voces… la página se '
                             'actualiza sola, tarda 2-3 minutos.</div>' if _generando else
                             '<form action="/voces"><input type="hidden" name="hacer" value="1">'
                             '<button class="pub" style="width:100%;margin:10px 0">🎙️ Crear muestras de voces</button></form>')
                          + f'{filas or "<p>Todavía no hay muestras.</p>"}</main></body></html>')

    def _ridmer(self, post=False):
        m_ = re.match(r'^/r/([A-Za-z0-9_-]{16,64})(?:/([a-z_]+\.(?:mp4|jpg)))?$', self.path.split('?')[0])
        if not m_ or not _ridmer:
            return self._send(404, 'No encontrado')
        carpeta, m = _ridmer['buscar'](m_.group(1))
        if not m:
            return self._send(404, 'No encontrado')
        if m_.group(2):
            if m_.group(2) not in m['archivos'].values():
                return self._send(404, 'No')
            p_ = os.path.join(carpeta, m_.group(2))
            nombre = re.sub(r'[^A-Za-z0-9_-]+', '_', m.get('titulo', 'ridmer'))[:50] + '_' + m_.group(2)
            return self._archivo(p_, 'video/mp4' if p_.endswith('.mp4') else 'image/jpeg',
                                 nombre if 'd=1' in self.path else None)
        msg = ''
        if post:
            n = int(self.headers.get('Content-Length', 0) or 0)
            datos = self.rfile.read(min(n, 1000)).decode(errors='ignore')
            if 'a=publicar' in datos:
                ok, res = _ridmer['publicar'](m['id'])
                msg = '✅ Publicado en Ridmer TV' if ok else f'⚠️ No se pudo publicar: {res}'
            elif 'a=no' in datos:
                _ridmer['no'](m['id'])
            carpeta, m = _ridmer['buscar'](m_.group(1))
        return self._send(200, _pagina_ridmer(m, m_.group(1), msg))

    def _encargos(self):
        m_ = re.match(r'^/encargos/(\d{4}-\d{2}-\d{2})/(encargos\.json|[a-z]+\d/(?:hoja|c\d\d)\.jpg)$', self.path.split('?')[0])
        if not m_:
            return self._send(404, 'No')
        p_ = os.path.join(C.DATA, 'encargos', m_.group(1), m_.group(2))
        if not os.path.exists(p_):
            return self._send(404, 'No')
        return self._send(200, open(p_, 'rb').read(), 'application/json' if p_.endswith('.json') else 'image/jpeg')

    def _material(self):
        m_ = re.match(r'^/material/(\d{4}-\d{2}-\d{2})/(lista\.json|[a-z]+\d+[a-z]?/(?:info\.json|voz\.flac|[a-z]+_?\d\d\.jpg|c\d\d\.jpg|v_\d\d\.mp4))$',
                      self.path.split('?')[0])
        if not m_:
            return self._send(404, 'No')
        p_ = os.path.join(C.DATA, 'material', m_.group(1), m_.group(2))
        if not os.path.exists(p_):
            return self._send(404, 'No')
        tipo = {'.json': 'application/json', '.flac': 'audio/flac', '.mp4': 'video/mp4'}.get(os.path.splitext(p_)[1], 'image/jpeg')
        return self._send(200, open(p_, 'rb').read(), tipo)

    def do_GET(self):
        if self.path.split('?')[0] == '/estado/yt.json':        # 11-nov: qué videos de YouTube ya están públicos
            try:
                import produccion
                return self._send(200, json.dumps(produccion.estado_youtube(), ensure_ascii=False), 'application/json')
            except Exception as e:
                return self._send(500, json.dumps({'error': str(e)[:200]}), 'application/json')
        if self.path.split('?')[0] == '/estado/ytstats.json':   # 13-nov: vistas del canal (diagnóstico de alcance)
            try:
                import youtube as _yt
                return self._send(200, json.dumps(_yt.estadisticas(), ensure_ascii=False, default=str), 'application/json')
            except Exception as e:
                return self._send(500, json.dumps({'error': str(e)[:200]}), 'application/json')
        if self.path.split('?')[0] == '/estado/clipero.json':   # 12-nov: diagnóstico del Clipero (sin claves)
            try:
                import re as _re, subprocess as _sp, sys as _sys, time, recorder as _rec
                mm = _sys.modules.get('__main__')
                j = _sp.run(['journalctl', '-u', 'clipero', '-n', '3000', '--no-pager', '-o', 'cat'],
                            capture_output=True, text=True, timeout=30).stdout.splitlines()
                prod = [l for l in j if '[produccion]' in l or '[ridmer]' in l or '[fabrica]' in l][-45:]
                j = [l for l in j if not l.startswith(('[produccion]', 'telegram error')) and '[produccion]' not in l][-40:] + ['--- producción ---'] + prod
                try:
                    j += ['--- teléfono ---'] + open(os.path.join(C.DATA, 'telefono.log'), errors='replace').read().splitlines()[-26:]
                except Exception:
                    pass
                try:
                    import respaldo as _rs
                    j += ['--- respaldo --- ' + _rs.resumen_txt()]
                    import nuevas as _nv
                    j += ['--- nuevas --- ' + _nv.resumen_txt()]
                    j += ['--- conteo --- ' + _nv.conteo_txt()]
                    _b = os.path.join(C.DATA, 'respaldo', 'bitacora.md')
                    if os.path.exists(_b):
                        j += ['--- bitácora ---'] + open(_b).read().splitlines()[-40:]
                except Exception:
                    pass
                try:
                    j += ['--- voz ---'] + [l for l in open(os.path.join(C.DATA, 'voz_propia', 'log.txt'), errors='replace').read().splitlines()
                                            if l.strip() and '%|' not in l][-20:]
                except Exception:
                    pass
                limpio = [_re.sub(r'[A-Za-z0-9_\-]{30,}', '***', _re.sub(r'\?\S+', '?…', l))[:220] for l in j]
                d = {'hora': time.strftime('%Y-%m-%d %H:%M'), 'grabador': {k: v for k, v in getattr(_rec, 'estado', {}).items()
                                                                     if isinstance(v, (str, int, float, bool, type(None)))},
                     'stats': getattr(mm, 'stats', None),
                     'rec': (lambda r: {'archivos': len(r), 'ultimo': max(r, key=os.path.getmtime)[-30:] if r else None,
                                        'hace_seg': int(time.time() - max(map(os.path.getmtime, r))) if r else None})(
                         [os.path.join(C.DATA, 'rec', f) for f in os.listdir(os.path.join(C.DATA, 'rec'))]
                         if os.path.isdir(os.path.join(C.DATA, 'rec')) else []),
                     'remoto': (lambda p: open(p).read()[:300] if os.path.exists(p) else None)(os.path.join(C.DATA, 'remoto.json')), 'pausado': C.get().get('pausado'), 'perfil': C.perfil(),
                     'log': limpio}
                return self._send(200, json.dumps(d, ensure_ascii=False, default=str), 'application/json')
            except Exception as e:
                return self._send(500, json.dumps({'error': str(e)[:200]}), 'application/json')
        if self.path.startswith('/igv/'):                 # 17-dic: Instagram baja el video desde aquí (plan B)
            m_ = re.match(r'^/igv/([A-Za-z0-9_-]{16,64})/(nuevo_[0-9]{8}_[0-9]{6}\.mp4|ig_[0-9]+\.mp4|car_[A-Za-z0-9_-]+\.jpg)$', self.path.split('?')[0])
            if not m_ or m_.group(1) != C.get().get('tk_clave'):
                return self._send(404, 'No')
            p_ = os.path.join(C.DATA, 'respaldo', 'ig_nuevos', m_.group(2))
            if not os.path.exists(p_):
                return self._send(404, 'No')
            return self._archivo(p_, 'image/jpeg' if p_.endswith('.jpg') else 'video/mp4')
        if self.path.startswith('/tk/'):
            return self._tiktok()
        if self.path.startswith('/encargos/'):
            return self._encargos()
        if self.path.startswith('/material/'):
            return self._material()
        if self.path.startswith('/r/'):
            return self._ridmer()
        if self.path.startswith('/voces') or self.path.startswith('/m/'):
            return self._muestras()
        tipo, token, cid, m = self._clip()
        if not cid:
            return self._send(404, 'No encontrado')
        if tipo == 'c':
            return self._send(200, _pagina(cid, m, token))
        if tipo == 'i':
            p_ = os.path.join(os.path.dirname(m.get('ruta', '')), 'mini.jpg')
            if not os.path.exists(p_):
                return self._send(404, 'Sin imagen')
            return self._send(200, open(p_, 'rb').read(), 'image/jpeg')
        path = m.get('ruta', '')
        if not os.path.exists(path):
            return self._send(404, 'Video borrado')
        return self._archivo(path, 'video/mp4')

    def _tiktok(self):
        """1-dic: videos del respaldo (los de Facebook en 3D) para resubirlos a TikTok desde la computadora del dueño.
        Protegido con una clave que solo está en el servidor (el enlace llega por Telegram con /tiktok)."""
        import html as _h, json as _j
        clave = C.get().get('tk_clave')
        m_ = re.match(r'^/tk/([A-Za-z0-9_-]{16,64})/?(lista\.json|nuevos\.json|bitacora\.md|(?:lite_)?tknuevo_[0-9]{8}_[0-9]{4}\.mp4|(?:lite_)?[0-9]{8}_[0-9]{4}_[0-9]+\.mp4|(?:lite_)?short_[0-9-]{10}_[A-Za-z0-9_-]{6,20}\.mp4)?$', self.path.split('?')[0])
        if not clave or not m_ or m_.group(1) != clave:
            return self._send(404, 'No encontrado')
        d = os.path.join(C.DATA, 'respaldo', 'fb')
        vids = []
        for f in sorted(os.listdir(d)) if os.path.isdir(d) else []:
            if f.endswith('.mp4'):
                try:
                    inf = _j.load(open(os.path.join(d, f[:-4] + '.json')))
                except Exception:
                    inf = {}
                vids.append({'archivo': f, 'titulo': inf.get('title') or '', 'texto': inf.get('description') or '',
                             'fecha': inf.get('created_time', '')[:10], 'seg': inf.get('length')})
        dy = os.path.join(C.DATA, 'respaldo', 'yt')          # 7-dic: + los Shorts de YouTube (historias que no estén en Facebook)
        for f in sorted(os.listdir(dy)) if os.path.isdir(dy) else []:
            if f.startswith('short_') and f.endswith('.mp4'):
                try:
                    inf = _j.load(open(os.path.join(dy, f[:-4] + '.json')))
                except Exception:
                    continue
                vids.append({'archivo': f, 'titulo': inf.get('titulo') or '', 'texto': inf.get('descripcion') or '',
                             'fecha': inf.get('publicado', '')[:10], 'seg': inf.get('seg')})
        if m_.group(2) == 'nuevos.json':          # 11-dic: videos NUEVOS ya publicados en Ridmer TV, para TikTok
            t_ = os.path.join(C.DATA, 'respaldo', 'tk_nuevos.json')
            return self._send(200, open(t_).read() if os.path.exists(t_) else '[]', 'application/json; charset=utf-8')
        if m_.group(2) and m_.group(2).startswith('tknuevo_'):
            p_ = os.path.join(C.DATA, 'respaldo', 'tk_nuevos', m_.group(2))
            if not os.path.exists(p_):
                return self._send(404, 'No')
            return self._archivo(p_, 'video/mp4', m_.group(2) if 'd=1' in self.path else None)
        if m_.group(2) == 'bitacora.md':
            b = os.path.join(C.DATA, 'respaldo', 'bitacora.md')
            return self._send(200, open(b).read() if os.path.exists(b) else '(vacía)', 'text/plain; charset=utf-8')
        try:                                     # 7-dic: sin repetidos ni copias cortas (lo mismo que usa el servidor)
            import respaldo as _rs
            vids = _rs.sin_repetidos([v for v in vids if (not v['seg'] or float(v['seg']) >= 40) and _rs.es_3d(v['archivo'])
                                      and not _rs.es_noticia(v['titulo'] + ' ' + v['texto'][:200])],
                                     lambda v: v['titulo'] + ' ' + v['texto'][:120])
        except Exception:
            pass
        for v in vids:                            # 7-dic: nombre de la copia liviana (si ya está hecha)
            v['liviano'] = ('lite_' + v['archivo']) if os.path.exists(
                os.path.join(C.DATA, 'respaldo', 'tk_lite', v['archivo'])) else ''
        if m_.group(2) == 'lista.json':
            return self._send(200, _j.dumps(vids, ensure_ascii=False), 'application/json; charset=utf-8')
        if m_.group(2) and m_.group(2).startswith('lite_'):     # 7-dic: copia liviana (< 3.6 MB) para TikTok
            p_ = os.path.join(C.DATA, 'respaldo', 'tk_lite', m_.group(2)[5:])
            if not os.path.exists(p_):
                return self._send(404, 'Todavía no está la versión liviana')
            return self._archivo(p_, 'video/mp4', m_.group(2) if 'd=1' in self.path else None)
        if m_.group(2):
            p_ = os.path.join(dy if m_.group(2).startswith('short_') else d, m_.group(2))
            if not os.path.exists(p_):
                return self._send(404, 'No')
            return self._archivo(p_, 'video/mp4', m_.group(2) if 'd=1' in self.path else None)
        filas = ''.join(f'<li>{v["fecha"]} · {int(v["seg"] or 0)} s · <a href="{v["archivo"]}?d=1">{v["archivo"]}</a><br>'
                        f'<b>{_h.escape(v["titulo"])}</b> {_h.escape(v["texto"][:200])}</li>' for v in vids)
        return self._send(200, f'<html><head><meta charset="utf-8"><title>Videos para TikTok</title></head><body>'
                               f'<h2>{len(vids)} videos para TikTok</h2><ol>{filas}</ol></body></html>')

    def _archivo(self, path, ctype, descarga=None):
        size = os.path.getsize(path)
        rng = self.headers.get('Range')
        a, b = 0, size - 1
        if rng:
            mr = re.match(r'bytes=(\d*)-(\d*)', rng.strip())
            if mr and (mr.group(1) or mr.group(2)):
                if mr.group(1):
                    a = int(mr.group(1))
                    if mr.group(2):
                        b = min(int(mr.group(2)), size - 1)
                else:
                    a = max(0, size - int(mr.group(2)))
            else:
                rng = None
            if rng and a >= size:
                self.send_response(416)
                self.send_header('Content-Range', f'bytes */{size}')
                self.send_header('Content-Length', '0')
                self.end_headers()
                return
        self.send_response(206 if rng else 200)
        self.send_header('Content-Type', ctype)
        if descarga:
            self.send_header('Content-Disposition', f'attachment; filename="{descarga}"')
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Length', str(b - a + 1))
        if rng:
            self.send_header('Content-Range', f'bytes {a}-{b}/{size}')
        self.end_headers()
        if getattr(self, '_solo_cabecera', False):
            return
        try:
            with open(path, 'rb') as f:
                f.seek(a)
                falta = b - a + 1
                while falta > 0:
                    chunk = f.read(min(256 * 1024, falta))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    falta -= len(chunk)
        except (BrokenPipeError, ConnectionResetError):
            pass


    def do_POST(self):
        if self.path.startswith('/r/'):
            return self._ridmer(post=True)
        m_ = re.match(r'^/tk/([A-Za-z0-9_-]{16,64})/bitacora$', self.path.split('?')[0])
        if m_:                                   # 7-dic: el chat de la laptop anota en la bitácora compartida
            if m_.group(1) != C.get().get('tk_clave'):
                return self._send(404, 'No encontrado')
            n = int(self.headers.get('Content-Length', 0) or 0)
            txt = self.rfile.read(min(n, 4000)).decode(errors='ignore').replace('\r', '').strip()
            if txt:
                import time as _t
                with open(os.path.join(C.DATA, 'respaldo', 'bitacora.md'), 'a') as f:
                    for l in txt.splitlines()[:40]:
                        f.write(_t.strftime('%Y-%m-%d %H:%M') + ' | LAPTOP | ' + l[:300] + '\n')
            return self._send(200, 'anotado', 'text/plain; charset=utf-8')
        tipo, token, cid, m = self._clip()
        if not cid or tipo != 'c':
            return self._send(404, 'No encontrado')
        n = int(self.headers.get('Content-Length', 0) or 0)
        datos = self.rfile.read(min(n, 1000)).decode(errors='ignore')
        accion = 'publicar' if 'a=publicar' in datos else ('no' if 'a=no' in datos else '')
        msg = ''
        if accion in _acciones:
            ok, res = _acciones[accion](cid)
            if accion == 'publicar':
                msg = '✅ Publicado en Facebook' if ok else f'⚠️ No se pudo publicar: {res}'
        _, m = _buscar(token)
        self._send(200, _pagina(cid, m, token, msg))


class Servidor(ThreadingHTTPServer):
    daemon_threads = True

    def handle_error(self, request, client_address):
        pass        # el celular cortó la conexión (normal al adelantar el video)


def iniciar(buscar, publicar, no_publicar, ridmer=None):
    global _buscar, _ridmer
    _buscar = buscar
    _ridmer = ridmer
    _acciones['publicar'] = publicar
    _acciones['no'] = no_publicar
    puerto = int(C.get().get('web_puerto', 80))

    def correr():
        try:
            Servidor(('0.0.0.0', puerto), H).serve_forever()
        except Exception as e:
            print('web error', e, flush=True)
    threading.Thread(target=correr, daemon=True).start()
