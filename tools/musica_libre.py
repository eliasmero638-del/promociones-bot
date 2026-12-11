"""8-dic: baja MÚSICA SIN COPYRIGHT (dominio público / CC0, sin obligación de dar crédito) de Openverse por categoría.
Uso: python3 tools/musica_libre.py <carpeta_destino> [por_categoria]
Deja <destino>/<categoria>/<id>.mp3 (normalizada) y <destino>/creditos.json (de dónde salió cada pista).
Solo licencias cc0 y pdm: se pueden usar en videos monetizados sin pedir permiso ni poner créditos."""
import json, os, subprocess, sys, time
import urllib.parse, urllib.request

CATEGORIAS = {
    'misterio': ['mystery', 'dark ambient', 'mysterious'],
    'suspenso': ['suspense', 'tension', 'thriller'],
    'epico': ['epic cinematic', 'epic orchestral', 'heroic'],
    'triste': ['sad piano', 'emotional', 'melancholic'],
    'terror': ['horror', 'creepy', 'scary ambient'],
    'accion': ['action cinematic', 'intense drums', 'adventure'],
}
API = 'https://api.openverse.org/v1/audio/'


def _get(url, timeout=60):
    req = urllib.request.Request(url, headers={'User-Agent': 'ridmer-musica/1.0'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def buscar(q, pagina=1):
    """Prueba varias combinaciones de filtros (Openverse a veces no devuelve nada con 'category')."""
    for p in ({'q': q, 'license': 'cc0,pdm', 'category': 'music'},
              {'q': q + ' music', 'license': 'cc0,pdm'},
              {'q': q, 'license': 'cc0,pdm'}):
        p.update({'page_size': 20, 'page': pagina})
        try:
            d = json.loads(_get(API + '?' + urllib.parse.urlencode(p)))
            print('búsqueda', p, '->', d.get('result_count'), 'resultados', flush=True)
            if d.get('results'):
                return d['results']
        except Exception as e:
            print('búsqueda falló', p, str(e)[:200], flush=True)
    return []


def main(dest, por_cat=12):
    os.makedirs(dest, exist_ok=True)
    cred_f = os.path.join(dest, 'creditos.json')
    try:
        creditos = json.load(open(cred_f))
    except Exception:
        creditos = {}
    for cat, consultas in CATEGORIAS.items():
        d = os.path.join(dest, cat); os.makedirs(d, exist_ok=True)
        tengo = len([f for f in os.listdir(d) if f.endswith('.mp3')])
        for q in consultas:
            for pag in (1, 2):
                if tengo >= por_cat:
                    break
                for r in buscar(q, pag):
                    if tengo >= por_cat:
                        break
                    dur = (r.get('duration') or 0) / 1000
                    if not r.get('url') or (dur and not (60 <= dur <= 600)) or r.get('id') in creditos:
                        continue
                    if (r.get('license') or '').lower() not in ('cc0', 'pdm'):
                        continue
                    # 11-dic: fuera las muestras de un solo instrumento metálico (pitido molesto, no es música)
                    if any(w in (r.get('title') or '').lower() for w in ('bow', 'crotal', 'vibraphone', 'metalic', 'metallic',
                                                                         'bell', 'campana', 'sine', 'tone', 'beep', 'tinnitus')):
                        continue
                    crudo = os.path.join(d, r['id'] + '.orig')
                    final = os.path.join(d, r['id'] + '.mp3')
                    try:
                        open(crudo, 'wb').write(_get(r['url'], 180))
                        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', crudo, '-t', '420', '-af',
                                        'loudnorm=I=-18:TP=-2:LRA=11', '-ar', '44100', '-ac', '2', '-b:a', '160k', final],
                                       check=True, timeout=300)
                        real = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                                     '-of', 'csv=p=0', final], capture_output=True, text=True).stdout or 0)
                        if real < 60:
                            raise ValueError(f'muy corta ({real:.0f} s)')
                        dur = real
                    except Exception as e:
                        print('no pude bajar', r.get('title'), e, flush=True)
                        for f in (crudo, final):
                            if os.path.exists(f):
                                os.remove(f)
                        continue
                    finally:
                        if os.path.exists(crudo):
                            os.remove(crudo)
                    creditos[r['id']] = {'categoria': cat, 'titulo': r.get('title'), 'autor': r.get('creator'),
                                         'licencia': r.get('license'), 'fuente': r.get('foreign_landing_url') or r.get('url'),
                                         'segundos': round(dur)}
                    tengo += 1
                    print(cat, tengo, r.get('title'), flush=True)
                    time.sleep(1)
        json.dump(creditos, open(cred_f, 'w'), ensure_ascii=False, indent=1)
    print('listo:', {c: len([f for f in os.listdir(os.path.join(dest, c)) if f.endswith('.mp3')]) for c in CATEGORIAS})


if __name__ == '__main__':
    main(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 12)
