"""Convierte el material del servidor (voz.flac + info.json de material/<fecha>/<eid>) en segs.json para armar.py.
  python3 tools/animado/desde_material.py MATERIAL/<fecha>/<eid> CARPETA dialogos.json
dialogos.json = [["L", "mamá la cómoda se está moviendo"], ["P", "simplemente no podía creerlo"], ...]
  (letra del personaje + la frase EXACTA del guion que dice ese personaje; el narrador la lee, pero en el video la boca
  que se mueve es la del personaje). Todo lo demás queda como narrador "N". Copia voz.flac a CARPETA."""
import json, os, re, shutil, sys, unicodedata
M, C, D = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(C, exist_ok=True)
info = json.load(open(os.path.join(M, 'info.json')))
pal = info['palabras']
norm = lambda w: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
P = [norm(w) for _, _, w in pal]
marcas = ['N'] * len(pal)
for spk, frase in json.load(open(D)):
    f = [norm(x) for x in frase.split() if norm(x)]
    hecho = False
    for i in range(len(P) - len(f) + 1):
        if P[i:i + len(f)] == f:
            for j in range(i, i + len(f)): marcas[j] = spk
            hecho = True; break
    if not hecho:                                    # búsqueda tolerante: 70 % de coincidencia
        mejor, pos = 0, -1
        for i in range(len(P) - len(f) + 1):
            c = sum(1 for a, b in zip(P[i:i + len(f)], f) if a == b)
            if c > mejor: mejor, pos = c, i
        if mejor >= 0.7 * len(f):
            for j in range(pos, pos + len(f)): marcas[j] = spk
        else: print('OJO: no encontré el diálogo:', frase)
segs = []
for (a, b, w), spk in zip(pal, marcas):
    if not segs or segs[-1]['spk'] != spk: segs.append({'spk': spk, 'ini': a, 'words': []})
    segs[-1]['words'].append([a, b, w])
OFF0 = 0.3
out = []
for s in segs:
    a0 = s['ini']; fin = s['words'][-1][1]
    out.append({'spk': s['spk'], 't0': round(OFF0 + a0, 3), 'dur': round(fin - a0, 3), 'words': [[round(a - a0, 3), round(b - a0, 3), w] for a, b, w in s['words']]})
json.dump(out, open(os.path.join(C, 'segs.json'), 'w'), ensure_ascii=False)
shutil.copy(os.path.join(M, 'voz.flac'), os.path.join(C, 'voz.flac'))
json.dump({'voz_unica': 'voz.flac', 'inicio': OFF0}, open(os.path.join(C, 'voz.json'), 'w'))
print(len(out), 'segmentos ·', sum(1 for s in out if s['spk'] != 'N'), 'de personajes')
