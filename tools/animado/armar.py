"""Arma la escena animada (estilo caricatura, aprobado por el dueño 22-dic) de UN video.
  python3 tools/animado/armar.py CARPETA
CARPETA debe tener:
  segs.json   lista de segmentos de voz en orden: {"spk": "N" (narrador) o una letra por personaje, "dur": s, "words": [[a,b,"palabra"],...],
              opcional "t0" (si no viene se encadenan con pausas) y "archivo" (mp3/flac de ese segmento)}
  tomas.py    def tomas(S, at, T): devuelve la lista de tomas [{"t": seg, "n": "nombre_de_toma", "hora": "9:30 PM", "cab": ["LUGAR","FECHA"], ...}]
              S = segmentos con t0 absoluto; at(i, "palabra") = segundo en que se dice esa palabra en el segmento i.
  escena.part el JavaScript propio de la historia: personajes, decorados extra y el switch de tomas (copiar de ejemplo_vallecas.part).
  nota.txt    (opcional) texto del papel/declaración que muestra notaHTML.
Sale: CARPETA/escena.js (const OFF = 0) y CARPETA/datos.json. Las tomas largas se parten solas en cortes de ~5 s (sh.v = variante de cámara)."""
import json, os, re, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
C = sys.argv[1]
S = json.load(open(os.path.join(C, 'segs.json')))
if isinstance(S, dict): S = [S[k] for k in sorted(S, key=int)]
def limpia(ws):
    out, dentro = [], False
    for a, b, w in ws:
        if w.startswith('['): dentro = True
        if dentro:
            if w.endswith(']'): dentro = False
            continue
        out.append([a, b, w])
    return out
t = 0.3
for i, s in enumerate(S):
    s['words'] = limpia(s['words'])
    if 't0' not in s: s['t0'] = round(t, 3)
    t = max(t, s['t0'] + s['dur'] + (0.6 if i == 0 else 0.35))
T = round(max(s['t0'] + s['dur'] for s in S) + 1.5, 2)
def at(i, frag):
    for a, b, w in S[i]['words']:
        if w.lower().strip('¿¡.,:;!?…"').startswith(frag.lower()): return round(S[i]['t0'] + a - 0.05, 3)
    raise SystemExit(f'no hallé "{frag}" en el segmento {i}')
ns = {}
exec(open(os.path.join(C, 'tomas.py')).read(), ns)
shots = sorted(ns['tomas'](S, at, T), key=lambda s: s['t'])
for j, s in enumerate(shots): s['dur'] = round((shots[j + 1]['t'] if j + 1 < len(shots) else T) - s['t'], 3)
nuevos = []
for s in shots:
    n = max(1, round(s['dur'] / 5.0))
    for q in range(n):
        c = dict(s); c['t'] = round(s['t'] + s['dur'] * q / n, 3); c['v'] = q; c['t_ini'] = s['t']; c['dur_tot'] = s['dur']
        if q: c.pop('cab', None)
        nuevos.append(c)
subs = []
for si, s in enumerate(S):
    dlg = s['spk'] != 'N'; grupo = []; primero = [True]
    def vacia():
        if not grupo: return
        txt = ' '.join(w for _, _, w in grupo).replace('...', '…')
        if dlg and primero[0]: txt = '—' + txt
        primero[0] = False
        pal = [re.sub(r'[^\wáéíóúñÁÉÍÓÚÑ]', '', w) for _, _, w in grupo]
        key = max(pal, key=len); key = key if len(key) >= 5 else ''
        subs.append(dict(t0=round(s['t0'] + grupo[0][0], 3), t1=round(s['t0'] + grupo[-1][1] + 0.15, 3), txt=txt.upper(), key=key.upper()))
        grupo.clear()
    for w in s['words']:
        grupo.append(w)
        if len(grupo) >= 3 or re.search(r'[.,:;?!…]$', w[2]): vacia()
    vacia()
subs.sort(key=lambda x: x['t0'])
for j in range(len(subs) - 1):
    subs[j]['t1'] = min(subs[j]['t1'], subs[j + 1]['t0'])
    if subs[j + 1]['t0'] - subs[j]['t1'] < 0.4: subs[j]['t1'] = subs[j + 1]['t0']
nota = open(os.path.join(C, 'nota.txt')).read().strip() if os.path.exists(os.path.join(C, 'nota.txt')) else ''
datos = dict(T=T, segs=[dict(spk=s['spk'], t0=s['t0'], dur=s['dur'], words=[[a, b] for a, b, _ in s['words']]) for s in S], shots=nuevos, subs=subs, nota=nota)
json.dump(datos, open(os.path.join(C, 'datos.json'), 'w'), ensure_ascii=False)
json.dump([dict(spk=s['spk'], t0=s['t0'], dur=s['dur'], archivo=s.get('archivo')) for s in S], open(os.path.join(C, 'pistas.json'), 'w'))
rd = lambda f: open(os.path.join(AQUI, f)).read()
js = ('// Ridmer · terror estilo animado\n' + rd('cabecera.part') + '  const DATOS = ' + json.dumps(datos, ensure_ascii=False) + ';\n  const OFF = 0;\n'
      + rd('personaje.part') + rd('cuarto.part') + rd('sets.part') + open(os.path.join(C, 'escena.part')).read())
open(os.path.join(C, 'escena.js'), 'w').write(js)
print('listo: T =', T, 's ·', len(nuevos), 'cortes ·', len(subs), 'subtítulos')
