"""Mezcla la voz + música propia (assets/musica) + golpes opcionales.  python3 tools/animado/audio.py CARPETA [tension|misterio|epico] [golpe1,golpe2,...]
Con voz.json (material del servidor) usa voz.flac entero; si no, cada segmento con su "archivo" de segs.json en su t0. Sale CARPETA/audio.m4a."""
import json, os, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); C = sys.argv[1]
mus = sys.argv[2] if len(sys.argv) > 2 else 'tension'
golpes = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 and sys.argv[3] else []
d = json.load(open(os.path.join(C, 'datos.json'))); T = d['T']
ins, flt, lab = [], [], []
if os.path.exists(os.path.join(C, 'voz.json')):
    v = json.load(open(os.path.join(C, 'voz.json'))); ms = int(v['inicio'] * 1000)
    ins += ['-i', os.path.join(C, v['voz_unica'])]; flt.append(f'[0:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms},volume=1.2[v0]'); lab.append('[v0]')
else:
    for i, s in enumerate(x for x in json.load(open(os.path.join(C, 'pistas.json'))) if x.get('archivo')):
        ms = int(s['t0'] * 1000); ins += ['-i', os.path.join(C, s['archivo'])]
        flt.append(f'[{i}:a]aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms},volume=1.25[v{i}]'); lab.append(f'[v{i}]')
n = len(lab)
ins += ['-stream_loop', '-1', '-i', os.path.join(AQUI, '..', '..', 'assets', 'musica', mus + '.mp3')]
flt.append(f'[{n}:a]atrim=0:{T},aresample=44100,aformat=channel_layouts=stereo,volume=0.22,afade=t=in:d=1.5,afade=t=out:st={T - 3}:d=3[mus]'); lab.append('[mus]')
k = n + 1
for j, tt in enumerate(golpes):
    ins += ['-f', 'lavfi', '-i', 'sine=frequency=65:duration=0.4']; ms = int(tt * 1000)
    flt.append(f'[{k}:a]volume=2.3,afade=t=out:st=0.02:d=0.35,aformat=channel_layouts=stereo,aresample=44100,adelay={ms}|{ms}[k{j}]'); lab.append(f'[k{j}]'); k += 1
flt.append(''.join(lab) + f'amix=inputs={len(lab)}:normalize=0,alimiter=limit=0.95,atrim=0:{T}[o]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(flt), '-map', '[o]', '-c:a', 'aac', '-b:a', '160k', os.path.join(C, 'audio.m4a')], check=True)
print('audio listo', T)
