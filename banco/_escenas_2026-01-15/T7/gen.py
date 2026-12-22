"""Genera esc_<eid>_<n>.js a partir de specs: python3 gen.py specs.json carpeta"""
import json, os, sys
LIB = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'lib3d.js')).read()
def escribir(spec, ruta):
    plano = spec['plano']; op = {k: v for k, v in spec.items() if k != 'plano'}
    open(ruta, 'w').write(f"const PLANO = {json.dumps(plano)}; const OP = {json.dumps(op, ensure_ascii=False)};\n" + LIB)
if __name__ == '__main__':
    specs = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
    for k, sp in specs.items():
        escribir(sp, os.path.join(out, f'esc_{k}.js'))
    print(len(specs), 'escenas')
