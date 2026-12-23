"""Da tiempos aproximados a las palabras de un audio cuando ElevenLabs no los devuelve (segmentos largos).
Usa los silencios del audio para ubicar el final de cada oración y reparte las palabras por largo dentro de cada oración.
  python3 alinear.py audio.mp3 "texto completo"  -> imprime JSON [[a,b,palabra],...]"""
import json, re, subprocess, sys
import numpy as np
f, txt = sys.argv[1], sys.argv[2]
txt = re.sub(r'\[[^\]]*\]', ' ', txt)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
hop = 160; n = len(x) // hop
e = np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1)); dur = len(x) / 16000
thr = max(0.008, np.percentile(e, 20) * 2.5)
voz = e > thr
# silencios (inicio, fin) de >= 0.18 s
sil, i = [], 0
while i < n:
    if not voz[i]:
        j = i
        while j < n and not voz[j]: j += 1
        if (j - i) * 0.01 >= 0.18: sil.append((i * 0.01, j * 0.01))
        i = j
    else: i += 1
ini = sil[0][1] if sil and sil[0][0] == 0 else 0.0
fin = sil[-1][0] if sil and sil[-1][1] >= dur - 0.02 else dur
inter = [s for s in sil if s[0] > ini + 0.1 and s[1] < fin - 0.1]
oraciones = [o.strip() for o in re.split(r'(?<=[.?!…:])\s+', txt.strip()) if o.strip()]
pesos = [len(o) for o in oraciones]
# elegir para cada límite de oración el silencio más cercano a su posición esperada (en orden)
lim, t0, usados = [], ini, set()
tot = sum(pesos); acc = 0
for k in range(len(oraciones) - 1):
    acc += pesos[k]; esperado = ini + (fin - ini) * acc / tot
    cand = [(abs((s[0] + s[1]) / 2 - esperado), idx) for idx, s in enumerate(inter) if idx not in usados and (s[0] + s[1]) / 2 > (lim[-1][1] if lim else ini)]
    if cand and min(cand)[0] < 2.5:
        idx = min(cand)[1]; usados.add(idx); lim.append(inter[idx])
    else: lim.append((esperado, esperado))
words = []
tramos = [(ini if k == 0 else lim[k - 1][1], lim[k][0] if k < len(lim) else fin) for k in range(len(oraciones))]
for o, (a, b) in zip(oraciones, tramos):
    ws = o.split(); L = sum(len(w) + 1 for w in ws); t = a
    for w in ws:
        d = (b - a) * (len(w) + 1) / L; words.append([round(t, 3), round(t + d * 0.92, 3), w]); t += d
print(json.dumps(words, ensure_ascii=False))
