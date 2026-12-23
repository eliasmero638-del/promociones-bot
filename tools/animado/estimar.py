"""segs.json con tiempos ESTIMADOS (sin voz todavía): 2.6 palabras/s, pausas en puntos.
  python3 tools/animado/estimar.py guion.txt dialogos.json CARPETA
dialogos.json = [["J","frase exacta"], ...] como en desde_material.py. Así el video se puede armar y renderizar sin voz."""
import json, os, re, sys, unicodedata
G, D, C = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(C, exist_ok=True)
norm = lambda w: re.sub(r'[^a-z0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
words, t = [], 0.0
for w in open(G).read().replace('—', ' ').split():
    d = max(0.22, 0.12 + 0.055 * len(w)); words.append([round(t, 3), round(t + d, 3), w]); t += d + 0.06
    if re.search(r'[.?!…]$', w): t += 0.35
    elif re.search(r'[,;:]$', w): t += 0.15
info = {'palabras': words, 'duracion_voz': t}
tmp = os.path.join(C, '_est'); os.makedirs(tmp, exist_ok=True)
json.dump(info, open(os.path.join(tmp, 'info.json'), 'w'), ensure_ascii=False)
open(os.path.join(tmp, 'voz.flac'), 'wb').close()
import subprocess
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'desde_material.py'), tmp, C, D], check=True)
os.remove(os.path.join(C, 'voz.flac')); os.remove(os.path.join(C, 'voz.json'))
for f in os.listdir(tmp): os.remove(os.path.join(tmp, f))
os.rmdir(tmp)
print('segs.json estimado:', round(t, 1), 's')
