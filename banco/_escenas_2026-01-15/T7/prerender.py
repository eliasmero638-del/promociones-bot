"""prerender.py EID [durs.json] → renderiza cada esc del EID a pre_EID/seg_NN.mp4. Con durs.json usa las duraciones reales."""
import json, os, subprocess, sys, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from guiones import T1, T2
eid = sys.argv[1]; g = {'T1': T1, 'T2': T2}[eid]
durs = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else None
out = f'/home/claude/trabajo/pre_{eid}'; os.makedirs(out, exist_ok=True)
for i, txt in enumerate(g):
    js = f'/home/claude/trabajo/esc_{eid}/esc_{i}.js'
    if not os.path.exists(js): continue
    d = durs[str(i)] if durs else len(txt.split()) / 2.15 + 0.6
    sal = f'{out}/seg_{i:02d}.mp4'; meta = sal + '.dur'
    if os.path.exists(sal) and os.path.exists(meta) and abs(float(open(meta).read()) - d) < 0.05 and os.path.getmtime(sal) > os.path.getmtime(js):
        continue
    r = subprocess.run([sys.executable, '/home/claude/cod/tools/tres_d.py', 'grabar', js, sal, f'{d:.2f}', '1080', '1920', 'cabecera'], capture_output=True, text=True)
    if r.returncode: print('FALLO', i, r.stdout[-500:], r.stderr[-500:], flush=True); continue
    open(meta, 'w').write(f'{d:.3f}'); print('ok', eid, i, round(d, 1), flush=True)
print('FIN', eid, flush=True)
