"""cambios.py EID MATDIR SALIDA_JSON → cambios.json con las animaciones 3D pre-renderizadas; avisa cuáles quedan cortas."""
import json, sys, subprocess, os
eid, mat, out = sys.argv[1:4]
k = 't5' if eid.lower().startswith('t5') else 't6'
info = json.load(open(os.path.join(mat, 'info.json')))
segs = info['segmentos']; D = info['duracion_voz']
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout or 0)
SFX = {'t5': {0: 'boom', 1: 'grillos', 3: 'estatica', 4: 'golpe', 5: 'susurro', 6: 'whoosh', 7: 'terror', 8: 'corazon', 9: 'riser', 10: 'golpe', 11: 'impacto', 12: 'estatica', 13: 'drama', 14: 'sordo', 15: 'susurro', 16: 'corazon', 17: 'reloj', 18: 'aire', 19: 'viento', 20: 'cuervo', 21: 'transicion', 22: 'corazon', 23: 'terror'},
       't6': {0: 'estatica', 1: 'viento', 2: 'campana', 3: 'aire', 4: 'corazon', 5: 'transicion', 6: 'grillos', 7: 'estatica', 8: 'tictac', 9: 'whoosh', 10: 'susurro', 11: 'estatica', 12: 'sordo', 13: 'transicion', 14: 'terror', 15: 'grillos', 16: 'golpe', 17: 'campana', 18: 'susurro', 19: 'corazon', 20: 'terror'}}[k]
c = {"titulo_video": " ", "intro": False, "musica": "terror", "dibujo": {}, "sfx": {}, "latido": {}, "trans": {}, "corregir": {}}
cortos = []
for i, s in enumerate(segs):
    t1 = segs[i + 1]['t0'] if i + 1 < len(segs) else D + 0.6
    dd = max(2.5, t1 - s['t0'] + 0.4)
    f = f'/home/claude/trab/{k}/r/anim_{i}.mp4'
    if os.path.exists(f):
        c['dibujo'][str(i)] = {"mp4": f}
        if dur(f) < dd - 0.05: cortos.append((i, round(dd, 2), round(dur(f), 2)))
    c['sfx'][str(i)] = SFX.get(i, '')
    if i in (8, 16, 22) and k == 't5' or i in (4, 9, 14) and k == 't6': c['latido'][str(i)] = True
    c['trans'][str(i)] = 'fadeblack' if i in ((11, 17, 23) if k == 't5' else (3, 16, 20)) else 'fade'
json.dump(c, open(out, 'w'), ensure_ascii=False, indent=1)
print('cortos (seg, necesita, tiene):', cortos)
for i, s in enumerate(segs):
    t1 = segs[i + 1]['t0'] if i + 1 < len(segs) else D + 0.6
    print(i, round(s['t0'], 1), round(t1 - s['t0'] + 0.4, 1))
