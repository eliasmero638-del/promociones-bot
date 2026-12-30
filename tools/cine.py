"""EDICIÓN DE CINE (aprobada por el dueño el 28/29-dic: "la edición está perfecta, no vamos a cambiar nada más").

  python3 tools/cine.py MATERIAL_EID_DIR PLAN.json EID SALIDA_DIR [CINE.json]

Estilo: letras finas con serifa (Cinzel / Cormorant / Playfair), negro y gris con acento ROJO, título que entra
desenfocado con barrido de luz roja ("EL CASO · <TÍTULO> · UNA HISTORIA REAL"), fotos reales EN SU COLOR ORIGINAL con
movimiento, fragmentos de VIDEO REAL, subtítulos en TIRAS DE PAPEL con la palabra clave en rojo, transiciones de
"clic" (glitch), desvanecimiento con desenfoque, barrido de luz y fundido a negro, grano de película y cierre
"GRACIAS POR VER · No olvides suscribirte y darle like" (sin mandar a otro video).

Deja en SALIDA_DIR: fb.mp4 + short.mp4 (tipo fb) | largo.mp4 (tipo largo, horizontal, sin subtítulos, con la intro de
Ridmer después del gancho) | tiktok.mp4 (tipo tiktok), miniatura.jpg, guion.txt y revision_NNN.jpg (un cuadro cada 4 s).

CINE.json (todo opcional; claves de segmento como texto "3"):
 {"caso": "EL CASO",                         # línea pequeña de arriba del título
  "titulo": ["LOS MARES QUE", "NO SE MEZCLAN"],   # 1 a 3 líneas; la ÚLTIMA sale en rojo (por defecto: "titulo_cine" del plan)
  "sub": "UNA HISTORIA REAL",
  "musica": "misterio",                      # tension | epico | misterio | suspenso | triste | terror | accion (música PROPIA)
  "subtitulos": true,
  "img": {"3": "v_04.mp4", "5": "esc_07.jpg"},        # cambiar la foto o el video de un segmento
  "encuadre": {"3": [0.5, 0.4, 1.2]},                # [x 0-1, y 0-1, zoom] del recorte
  "texto": {"2": "¿PACÍFICO VS. ATLÁNTICO?"},         # rótulo grande de cine sobre la escena
  "fecha": {"0": "13 DE ABRIL DE 1970"},              # fecha/lugar arriba (cabecera)
  "tarjeta": {"3": ["LA VERDAD", "FALSO", "y lo real es más interesante"]},   # palabra grande roja
  "contador": {"13": [6, "KM", "uno al lado del otro"]},                     # cifra que sube
  "ficha": {"14": ["RÍO NEGRO", [["TEMPERATURA", "28 °C"], ["VELOCIDAD", "≈ 2 km/h"]]]},
  "mapa": {"4": [59.5, -145.5, "GOLFO DE ALASKA", "océano Pacífico"]},       # globo que baja hasta el lugar
  "polaroid": [6, 9],                        # esas fotos van como foto impresa con borde (más "documental")
  "escena": {"7": "agua.py"},                # animación A MEDIDA: archivo .py con def escena(t, d, K) -> imagen HxWx3
                                             #   (t = segundos dentro de la escena, d = duración, K = este módulo:
                                             #    K.W, K.H, K.RED, K.WHITE, K.GREY, K.CIN, K.SER, K.ITA, K.PF, K.ease,
                                             #    K.text_layer, K.comp, K.fog, K.sweep, K.media(i, t), K.np, K.cv2, K.Image)
  "trans": {"4": "glitch"},                  # al ENTRAR al segmento: glitch | fade | sweep | black | corte
  "corregir": {"Rhythmert": "Ridmer"},       # palabras mal oídas en los subtítulos
  "portada": {...}}                          # solo largos: igual que en editar.py (fotos reales, franja roja, amarillo)
Las escenas del plan "fecha", "ficha" y "cita" salen solas en este estilo (sobre su foto real)."""
import glob, json, math, multiprocessing as mp, os, random, re, shutil, subprocess, sys

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..'))
APP = os.path.join(RAIZ, 'app')
FONTS = os.path.join(RAIZ, 'assets', 'fonts_cine')
LAND_P = os.path.join(RAIZ, 'assets', 'land50.geojson')
sys.path.insert(0, APP)

RED = (200, 30, 36); WHITE = (238, 236, 232); GREY = (170, 168, 165)
FPS = 24
W, H = 1080, 1920
S = 1.0            # escala de letras (1 en vertical)
L0 = 4.0           # duración del título inicial
OUTRO = 3.6

_fc = {}
def fnt(name, size, wght=None):
    k = (name, int(size), wght)
    if k not in _fc:
        f = ImageFont.truetype(os.path.join(FONTS, name), max(8, int(size)))
        if wght:
            try: f.set_variation_by_axes([wght])
            except Exception: pass
        _fc[k] = f
    return _fc[k]
CIN = lambda s, w=600: fnt('Cinzel.ttf', s * S, w)
SER = lambda s, w=500: fnt('CormorantGaramond.ttf', s * S, w)
ITA = lambda s, w=500: fnt('CormorantGaramond-Italic.ttf', s * S, w)
PF = lambda s, w=500: fnt('PlayfairDisplay-Italic.ttf', s * S, w)
def fit(ff, size, txt, maxw, wght=700, sp=0):
    """Baja el tamaño hasta que el texto entre en maxw píxeles."""
    d = ImageDraw.Draw(Image.new('L', (1, 1)))
    while size > 20:
        f = ff(size, wght)
        if d.textlength(txt, font=f) + len(txt) * sp * S <= maxw: return f
        size -= 6
    return ff(size, wght)
def ease(t): t = max(0., min(1., t)); return t * t * (3 - 2 * t)
def Y(f): return int(H * f)


# ------------------------------------------------------------------ piezas de estilo
FOG = None
def _init_fog():
    global FOG
    r = np.random.default_rng(1)
    FOG = cv2.GaussianBlur(cv2.resize(r.random((24, 14)).astype(np.float32), (W + 400, H)), (0, 0), 60)
def fog(a, t, amt=10):
    off = int(t * 30) % 400
    return a + FOG[:, off:off + W, None] * amt

def text_layer(items, blur=0):
    """items: (x | 'c', y, texto, fuente, color, alpha, espaciado)"""
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    for (x, y, txt, f, col, al, sp) in items:
        if al <= 0 or not txt: continue
        sp = sp * S
        if sp:
            ws = [d.textlength(ch, font=f) + sp for ch in txt]; tw = sum(ws) - sp
            xx = (W - tw) / 2 if x == 'c' else x
            for ch, w_ in zip(txt, ws):
                d.text((xx, y), ch, font=f, fill=col + (int(255 * al),)); xx += w_
        else:
            tw = d.textlength(txt, font=f); xx = (W - tw) / 2 if x == 'c' else x
            d.text((xx, y), txt, font=f, fill=col + (int(255 * al),))
    if blur > .3: L = L.filter(ImageFilter.GaussianBlur(blur))
    return L

def comp(base, layer):
    im = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert('RGBA'); im.alpha_composite(layer)
    return np.asarray(im.convert('RGB')).astype(np.float32)

def sweep(a, t0, t, y, width=None):
    """Barrido de luz roja bajo un título."""
    width = width or int(W * .7)
    p = ease((t - t0) / .9)
    if p <= 0: return a
    L = np.zeros((H, W), np.float32)
    x1 = int(W / 2 - width / 2 + width * p)
    cv2.line(L, (int(W / 2 - width / 2), y), (x1, y), 1.0, 3, cv2.LINE_AA)
    glow = cv2.GaussianBlur(L, (0, 0), 6) * 2
    flare = np.zeros_like(L); cv2.circle(flare, (x1, y), 3, 1.0, -1)
    flare = cv2.GaussianBlur(flare, (0, 0), 25) * 60 * (1 - abs(p - .5))
    return a + L[..., None] * np.array([230, 40, 40]) + glow[..., None] * np.array([200, 30, 30]) + flare[..., None] * np.array([255, 220, 210])

def glitch(a, k):
    r = np.random.default_rng(k); g = a.copy()
    for _ in range(14):
        y0 = int(r.uniform(0, H - 80)); hh = int(r.uniform(8, 70) * S); g[y0:y0 + hh] = np.roll(g[y0:y0 + hh], int(r.uniform(-160, 160)), axis=1)
    return np.dstack([np.roll(g[..., 0], 10, 1), g[..., 1], np.roll(g[..., 2], -10, 1)]) + r.normal(0, 18, (H, W, 1))

def vignette(a, amt=.45):
    Yg, Xg = np.ogrid[:H, :W]
    v = 1 - amt * (((Xg - W / 2) / (W / 2)) ** 2 * .5 + ((Yg - H / 2) / (H / 2)) ** 2 * .6)
    return a * np.clip(v, 0, 1)[..., None]

def dark(): return np.zeros((H, W, 3), np.float32) + 12

_ps = {}
def paper_strip(txt, key, size=66):
    k = (txt, key, size)
    if k in _ps: return _ps[k]
    r = np.random.default_rng(abs(hash(txt)) % 2 ** 32)
    f = ITA(size, 600); fk = ITA(size, 700); d0 = ImageDraw.Draw(Image.new('L', (1, 1)))
    tw = d0.textlength(txt, font=f) + 20 * S; w, h = int(tw + 110 * S), int(size * S * 1.7)
    a = np.zeros((h, w, 3), np.float32) + np.array([224, 220, 212])
    a += (cv2.resize(r.random((h // 6 + 1, w // 6 + 1)).astype(np.float32), (w, h)) - .5)[..., None] * 28
    img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert('RGBA')
    m = Image.new('L', (w, h), 0); dm = ImageDraw.Draw(m)
    pts = [(14 + r.uniform(-8, 8), y) for y in range(0, h + 1, 8)]
    pts2 = [(w - 14 + r.uniform(-8, 8), y) for y in range(h, -1, -8)]
    dm.polygon(pts + pts2, fill=255); img.putalpha(m)
    d = ImageDraw.Draw(img); x = 55 * S; y = (h - size * S) / 2 - size * S * .12
    words = txt.split(' ')
    for j, wd in enumerate(words):
        es = key and wd == key
        d.text((x, y), wd, font=fk if es else f, fill=RED if es else (30, 28, 26))
        x += d.textlength(wd + (' ' if j < len(words) - 1 else ''), font=fk if es else f)
    img = img.rotate(-1.2, expand=True, resample=Image.BICUBIC)
    _ps[k] = img
    return img

def polaroid(im, w, h, ang=3):
    s = max(w / im.width, h / im.height); im = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    im = im.crop(((im.width - w) // 2, (im.height - h) // 2, (im.width - w) // 2 + w, (im.height - h) // 2 + h))
    pad = int(26 * S)
    P = Image.new('RGB', (w + pad * 2, h + pad * 3), (232, 228, 218)); P.paste(im, (pad, pad))
    P = P.convert('RGBA')
    return P.rotate(ang, expand=True, resample=Image.BICUBIC)


# ------------------------------------------------------------------ material real
MAT = OUT = None
SEGS = []; T0 = []; CFG = {}; V = {}; TIPO = 'fb'
_frames = {}
def clip_frames(name):
    """Fragmento de video real → cuadros ya recortados al tamaño del video (una sola vez, en disco)."""
    if name in _frames: return _frames[name]
    src = os.path.join(MAT, name); dst = os.path.join(OUT, '_clips', os.path.splitext(name)[0]); os.makedirs(dst, exist_ok=True)
    if not glob.glob(os.path.join(dst, '*.jpg')):
        Wz, Hz = int(W * 1.12) // 2 * 2, int(H * 1.12) // 2 * 2
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf',
                        f'fps={FPS},scale={Wz}:{Hz}:force_original_aspect_ratio=increase,crop={Wz}:{Hz}',
                        '-q:v', '3', os.path.join(dst, '%04d.jpg')], check=False)
    _frames[name] = sorted(glob.glob(os.path.join(dst, '*.jpg')))
    return _frames[name]

def IMG(i):
    return (CFG.get('img') or {}).get(str(i)) or SEGS[i].get('img') or ''

def has_media(i):
    p = IMG(i); return bool(p) and os.path.exists(os.path.join(MAT, p))

_im = {}
def _open(p):
    if p not in _im:
        _im[p] = Image.open(p).convert('RGB')
        if len(_im) > 12: _im.pop(next(iter(_im)))
    return _im[p]

def media(i, t, z0=None, dz=.025, bright=.95):
    """Foto (color original, con movimiento) o video real del segmento i. None si no hay."""
    name = IMG(i); p = os.path.join(MAT, name)
    if not name or not os.path.exists(p): return None
    e = list((CFG.get('encuadre') or {}).get(str(i)) or [.5, .5]) + [None, None, None]
    fx, fy, zz = float(e[0]), float(e[1]), (float(e[2]) if e[2] else None)
    if name.endswith('.mp4'):
        fr = clip_frames(name)
        if not fr: return None
        n = len(fr); k = int(t * FPS); k = k % (2 * n - 2) if n > 1 else 0
        im = _open(fr[k if k < n else 2 * n - 2 - k])
        z = (zz or 1.0) * (1 + .01 * t)
    else:
        im = _open(p)
        dirn = 1 if i % 2 == 0 else -1
        z = (zz or z0 or 1.08) + dz * t * dirn + (dz * 6 if dirn < 0 else 0)
    s = max(W / im.width, H / im.height) * z
    im2 = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.BILINEAR)
    x = int((im2.width - W) * fx); y = int((im2.height - H) * fy)
    a = np.asarray(im2.crop((x, y, x + W, y + H))).astype(np.float32)
    return fog(vignette(a * bright, .42), t, 8)

def label_real(a, i):
    name = IMG(i)
    if not name: return a
    return comp(a, text_layer([(int(60 * S), H - int(90 * S), 'VIDEO REAL' if name.endswith('.mp4') else 'FOTO REAL', ITA(36), GREY, 1, 0)]))


# ------------------------------------------------------------------ escenas
LAND = None
def globe_scene(t, d, lat, lon, label1, label2, start=None):
    global LAND
    if LAND is None:
        LAND = json.load(open(LAND_P))
    start = start or (lat * .3 + 10, lon - 60)
    p = ease(t / (d * .8))
    R = min(W, H) * .31 * (1 + 22 * p ** 2.2)
    lat0 = start[0] + (lat - start[0]) * ease(t / (d * .6)); lon0 = start[1] + (lon - start[1]) * ease(t / (d * .6))
    cx, cy = W / 2, H * .47
    def O(lo, la):
        lo, la, l0, p0 = map(math.radians, (lo, la, lon0, lat0))
        cosc = math.sin(p0) * math.sin(la) + math.cos(p0) * math.cos(la) * math.cos(lo - l0)
        if cosc < 0: return None
        return cx + R * math.cos(la) * math.sin(lo - l0), cy - R * (math.cos(p0) * math.sin(la) - math.sin(p0) * math.cos(la) * math.cos(lo - l0))
    im = Image.new('RGB', (W, H), (10, 10, 12)); d_ = ImageDraw.Draw(im)
    if R < 4000: d_.ellipse((cx - R, cy - R, cx + R, cy + R), outline=(90, 90, 95), width=2)
    for lat_ in range(-80, 81, 20):
        pts = [O(lo_, lat_) for lo_ in range(-180, 181, 5)]
        for a_, b_ in zip(pts, pts[1:]):
            if a_ and b_: d_.line((a_, b_), fill=(45, 45, 50), width=1)
    for f in LAND['features']:
        g = f['geometry']; cs = g['coordinates']
        if g['type'] == 'Polygon': cs = [cs]
        for poly in cs:
            ring = poly[0]; step = 1 if R > 1500 else 3
            pts = [O(lo_, la_) for lo_, la_ in ring[::step]]
            for a_, b_ in zip(pts, pts[1:]):
                if a_ and b_ and abs(a_[0] - b_[0]) < 400 and -50 < a_[0] < W + 50 and -50 < a_[1] < H + 50:
                    d_.line((a_, b_), fill=(225, 223, 220), width=2)
    pnt = O(lon, lat)
    a = np.asarray(im).astype(np.float32)
    a = a + cv2.GaussianBlur(a, (0, 0), 6) * .6
    if pnt:
        pl = ease((t - d * .55) / .6); px, py = pnt
        L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dl = ImageDraw.Draw(L)
        rr = 14 + 40 * ((t * 1.2) % 1)
        dl.ellipse((px - 12, py - 12, px + 12, py + 12), fill=RED + (int(255 * pl),))
        dl.ellipse((px - rr, py - rr, px + rr, py + rr), outline=RED + (int(200 * pl * (1 - (t * 1.2) % 1)),), width=3)
        a = comp(a, L)
        a = comp(a, text_layer([('c', int(py) + int(70 * S), label1, CIN(64, 600), WHITE, pl, 4),
                                ('c', int(py) + int(160 * S), label2, ITA(48), GREY, pl, 0)]))
    return fog(a, t, 18)

def word_card(t, d, small, big, sub, base=None):
    a = base * .45 if base is not None else fog(dark(), t, 40)
    b = max(0, 12 * (1 - ease((t - .3) / .9)))
    L = text_layer([('c', Y(.31), small, SER(44, 500), GREY, ease(t / .6), 16)])
    L.alpha_composite(text_layer([('c', Y(.355), big, fit(CIN, 150, big, W * .88, 700, 6), RED, ease((t - .3) / .8), 6)], b))
    a = comp(a, L)
    a = sweep(a, 1.0, t, Y(.47), int(W * .52))
    return comp(a, text_layer([('c', Y(.49), sub, ITA(54), WHITE, ease((t - 1.6) / .7), 0)]))

def counter_card(t, d, n, unidad, sub, base=None):
    a = base * .55 if base is not None else fog(dark(), t, 40)
    v = n * ease((t - .3) / max(.5, d * .7))
    txt = f'{int(round(v)):,}'.replace(',', '.') if float(n).is_integer() else f'{v:.1f}'.replace('.', ',')
    lab = f'{txt} {unidad}'.strip()
    return comp(a, text_layer([('c', Y(.33), lab, fit(CIN, 150, f'{n:,.0f} {unidad}'.strip() if float(n).is_integer() else lab, W * .88, 700, 4), WHITE, ease(t / .5), 4),
                               ('c', Y(.45), sub, ITA(56), GREY, ease((t - .8) / .6), 0)]))

def ficha_card(t, d, titulo, filas, base=None):
    a = base * .45 if base is not None else fog(dark(), t, 40)
    L = text_layer([('c', Y(.29), titulo, fit(CIN, 90, titulo, W * .9, 700, 6), WHITE, ease(t / .6), 6)], max(0, 10 * (1 - ease(t / .8))))
    y = .38
    for k, (et, val) in enumerate(filas[:3]):
        t0 = .6 + k * 1.0
        L.alpha_composite(text_layer([('c', Y(y), et, SER(40), GREY, ease((t - t0) / .5), 14),
                                      ('c', Y(y + .027), val, fit(CIN, 96, val, W * .9, 600, 4), RED if k == 0 else WHITE, ease((t - t0 - .2) / .6), 4)]))
        y += .125
    return comp(a, L)

def cita_card(t, d, texto, autor, base=None):
    a = base * .4 if base is not None else fog(dark(), t, 40)
    lines = wrap(texto, 22 if W < H else 40)
    items = [('c', Y(.30) - int(40 * S), '“', PF(150, 700), RED, ease(t / .5), 0)]
    for k, ln in enumerate(lines[:5]):
        items.append(('c', Y(.36) + int(k * 84 * S), ln, PF(62, 500), WHITE, ease((t - .3 - k * .25) / .6), 0))
    items.append(('c', Y(.36) + int(len(lines[:5]) * 84 * S + 40 * S), ('— ' + autor) if autor else '', ITA(46), GREY, ease((t - 1.4) / .6), 0))
    return comp(a, text_layer(items))

def wrap(txt, n):
    out, cur = [], ''
    for w in str(txt).split():
        if len(cur) + len(w) + 1 > n and cur: out.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    if cur: out.append(cur)
    return out

def limpia(txt):
    for a_, b_ in (('→', '–'), ('➜', '–'), ('—', '–'), ('“', '"'), ('”', '"')):
        txt = txt.replace(a_, b_)
    return txt

def header(a, txt, t):
    """Fecha o lugar arriba, fino, con dos rayas rojas."""
    if not txt: return a
    txt = limpia(txt)
    al = ease((t - .2) / .6)
    L = text_layer([('c', int(120 * S), txt, CIN(44, 600), WHITE, al, 8)])
    d = ImageDraw.Draw(L); tw = d.textlength(txt, font=CIN(44, 600)) + len(txt) * 8 * S
    y = int(148 * S)
    d.line(((W - tw) / 2 - 90 * S, y, (W - tw) / 2 - 24 * S, y), fill=RED + (int(255 * al),), width=3)
    d.line(((W + tw) / 2 + 24 * S, y, (W + tw) / 2 + 90 * S, y), fill=RED + (int(255 * al),), width=3)
    return comp(a, L)

def big_text(a, txt, t):
    lines = wrap(txt, 18 if W < H else 32)
    b = max(0, 10 * (1 - ease((t - .2) / .9)))
    items = [('c', Y(.36) + int(k * 86 * S), ln, fit(CIN, 66, ln, W * .9, 700, 3), WHITE, ease((t - .3) / .7), 3) for k, ln in enumerate(lines[:3])]
    a = comp(a, text_layer(items, b))
    return sweep(a, .9, t, Y(.36) + int(len(lines[:3]) * 86 * S + 20 * S), int(W * .5))

def photo_polaroid(i, t):
    name = IMG(i); im = _open(os.path.join(MAT, name))
    bg = media(i, t, 1.35, .02, .35)
    bg = cv2.GaussianBlur(bg, (0, 0), 18)
    w = int(W * (.78 if W < H else .5)); h = int(w * .72)
    pa = ease(t / .6)
    pol = polaroid(im, w, h, 3 if i % 2 else -3)
    pol.putalpha(pol.getchannel('A').point(lambda v: int(v * pa)))
    base = Image.fromarray(np.clip(bg, 0, 255).astype(np.uint8)).convert('RGBA')
    base.alpha_composite(pol, (int(W / 2 - pol.width / 2), int(H * .40 - pol.height / 2 + 30 * (1 - pa))))
    return np.asarray(base.convert('RGB')).astype(np.float32)

def title_scene(t):
    base = media(0, t, 1.2, .04, .55) if has_media(0) else fog(dark(), t, 40)
    caso = CFG.get('caso', 'EL CASO'); sub = CFG.get('sub', 'UNA HISTORIA REAL')
    lines = CFG.get('titulo') or V.get('titulo_cine') or wrap(V.get('tema') or V.get('eid', ''), 14)
    if isinstance(lines, str): lines = wrap(lines.upper(), 14 if W < H else 26)
    lines = [str(x).upper() for x in lines][:3]
    bl = max(0, 14 * (1 - ease((t - .2) / 1.2))); al = ease((t - .2) / 1.0)
    big = 150 if max(len(x) for x in lines) <= 9 else (112 if max(len(x) for x in lines) <= 12 else 92)
    if W > H: big = int(big * .9)
    y0 = Y(.36) if W < H else Y(.30)
    L = text_layer([('c', y0, caso, CIN(80, 500), WHITE, al, 10)], bl)
    y = y0 + int(100 * S)
    for k, ln in enumerate(lines):
        L.alpha_composite(text_layer([('c', y, ln, fit(CIN, big, ln, W * .9, 700, 5), RED if k == len(lines) - 1 else WHITE, al, 5)], bl))
        y += int(big * S * 1.12)
    a = comp(base, L)
    a = sweep(a, 1.2, t, y + int(30 * S))
    return comp(a, text_layer([('c', y + int(70 * S), sub, SER(46, 500), GREY, ease((t - 1.8) / .8), 22)]))

def outro_scene(t):
    a = fog(dark() - 2, t, 45)
    b = max(0, 10 * (1 - ease(t / 1.0)))
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    f = PF(92, 700)
    w1 = d.textlength('GRACIAS POR ', font=f); w2 = d.textlength('VER', font=f); x = (W - w1 - w2) / 2
    al = int(255 * ease(t / .8)); y = Y(.43)
    d.text((x, y), 'GRACIAS POR ', font=f, fill=WHITE + (al,)); d.text((x + w1, y), 'VER', font=f, fill=RED + (al,))
    if b > .3: L = L.filter(ImageFilter.GaussianBlur(b))
    a = comp(a, L)
    a2 = ease((t - .8) / .6)
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    s = 'No olvides suscribirte y darle like'; f2 = ITA(56, 600); tw = d.textlength(s, font=f2); y2 = y + int(190 * S)
    d.text(((W - tw) / 2, y2), s, font=f2, fill=WHITE + (int(255 * a2),))
    d.line(((W - tw) / 2 - 90 * S, y2 + 36 * S, (W - tw) / 2 - 20 * S, y2 + 36 * S), fill=RED + (int(255 * a2),), width=3)
    d.line(((W + tw) / 2 + 20 * S, y2 + 36 * S, (W + tw) / 2 + 90 * S, y2 + 36 * S), fill=RED + (int(255 * a2),), width=3)
    return comp(a, L)


# ------------------------------------------------------------------ armado
_custom = {}
def _escena_propia(i):
    f = (CFG.get('escena') or {}).get(str(i))
    if not f: return None
    if f not in _custom:
        p = f if os.path.isabs(f) else os.path.join(CFG.get('_dir', '.'), f)
        ns = {}
        exec(compile(open(p).read(), p, 'exec'), ns)
        _custom[f] = ns['escena']
    return _custom[f]

def render_seg(i, t, d):
    c = lambda k: (CFG.get(k) or {}).get(str(i))
    esc = SEGS[i].get('escena') or {}
    fn = _escena_propia(i)
    if fn is not None:
        a = np.asarray(fn(t, d, sys.modules[__name__]), np.float32)
    elif c('mapa'):
        m = c('mapa'); a = globe_scene(t, d, float(m[0]), float(m[1]), m[2] if len(m) > 2 else '', m[3] if len(m) > 3 else '')
    elif c('tarjeta'):
        m = c('tarjeta'); a = word_card(t, d, m[0], m[1], m[2] if len(m) > 2 else '', media(i, t))
    elif c('contador'):
        m = c('contador'); a = counter_card(t, d, float(m[0]), m[1] if len(m) > 1 else '', m[2] if len(m) > 2 else '', media(i, t))
    elif c('ficha'):
        m = c('ficha'); a = ficha_card(t, d, m[0], m[1], media(i, t))
    elif esc.get('tipo') == 'cita':
        a = cita_card(t, d, esc.get('texto', ''), esc.get('autor', ''), media(i, t))
    elif esc.get('tipo') == 'ficha':
        a = ficha_card(t, d, str(esc.get('nombre', '')).upper(), [[esc.get('sub', ''), '']] if esc.get('sub') else [], media(i, t))
    elif has_media(i) and not IMG(i).endswith('.mp4') and int(i) in [int(x) for x in CFG.get('polaroid', [])]:
        a = label_real(photo_polaroid(i, t), i)
    else:
        a = media(i, t)
        a = label_real(a, i) if a is not None else fog(dark(), t, 40)
    if c('texto'):
        a = big_text(a, c('texto'), t)
    hd = c('fecha') or (str(esc.get('texto', '')).upper() if esc.get('tipo') == 'fecha' else '') or \
        (str(esc.get('lugar', '')).upper() if esc.get('tipo') == 'mapa' and not c('mapa') else '')
    if esc.get('tipo') == 'fecha' and esc.get('sub') and not c('fecha'):
        hd = f"{hd} · {str(esc['sub']).upper()}" if len(hd) + len(str(esc['sub'])) < (26 if W < H else 50) else hd
    return header(a, hd, t)

TRK = ['glitch', 'fade', 'fade', 'sweep', 'glitch', 'fade', 'black', 'fade', 'glitch', 'fade', 'sweep', 'fade']
def trans_of(k):
    t = (CFG.get('trans') or {}).get(str(k))
    if t: return t
    if k == 0: return 'glitch'
    return TRK[k % len(TRK)]

GR = []
def _subs(palabras):
    corr = CFG.get('corregir') or {}
    raw = [(a, b, corr.get(w.strip(',.;:!?¿¡…'), w) if corr.get(w.strip(',.;:!?¿¡…'), None) is not None else w) for a, b, w in palabras]
    WORDS = []
    for k, sg in enumerate(SEGS):           # palabras del guion (bien escritas) sobre los tiempos de Whisper
        ws = [x for x in raw if T0[k] <= x[0] < T0[k + 1]]; sw = str(sg.get('texto', '')).split()
        if not ws or not sw: continue
        for j, w in enumerate(sw):
            i0 = min(len(ws) - 1, int(j * len(ws) / len(sw))); i1 = min(len(ws) - 1, int((j + 1) * len(ws) / len(sw) - 1e-6))
            WORDS.append((ws[i0][0], max(ws[i0][0] + .05, ws[i1][1]), corr.get(w.strip(',.;:!?¿¡…'), w) or w))
    cur = []
    for a_, b_, w in WORDS:
        cur.append((a_, b_, w))
        if len(cur) >= (4 if W < H else 6) or w.endswith(('.', ',', ':', '?', '…', '!')): GR.append(cur); cur = []
    if cur: GR.append(cur)

def subtitle(a, tv):
    for k, g in enumerate(GR):
        nxt = GR[k + 1][0][0] if k + 1 < len(GR) else g[-1][1] + .5
        if g[0][0] <= tv < min(nxt, g[-1][1] + .6):
            ws = [w for _, _, w in g]; txt = ' '.join(ws)
            key = max(ws, key=lambda w: len(w.strip(',.:;?¿¡!…')))
            st = paper_strip(txt, key if len(key.strip(',.:;?¿¡!…')) >= 5 else '', 66)
            al = ease((tv - g[0][0]) / .12)
            im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert('RGBA')
            s2 = st.copy(); s2.putalpha(s2.getchannel('A').point(lambda v: int(v * al)))
            im.alpha_composite(s2, (int(W / 2 - st.width / 2), Y(.80)))
            return np.asarray(im.convert('RGB')).astype(np.float32)
    return a

def seg_at(tv):
    for k in range(len(SEGS)):
        if T0[k] <= tv < T0[k + 1]: return k
    return len(SEGS) - 1
def render_v(k, tv): return render_seg(k, tv - T0[k], T0[k + 1] - T0[k])

END = 0
SUBS = True
def frame(i):
    t = i / FPS
    if t < L0:
        img = title_scene(t)
    elif t >= L0 + T0[-1]:
        to = t - L0 - T0[-1]
        img = outro_scene(to)
        if to < .8:
            p = ease(to / .8); img = cv2.GaussianBlur(render_v(len(SEGS) - 1, T0[-1] - .01), (0, 0), 1 + 14 * p) * (1 - p) + img * p
    else:
        tv = t - L0; k = seg_at(tv); img = render_v(k, tv); dt = tv - T0[k]
        kind = trans_of(k)
        prev = (lambda: render_v(k - 1, T0[k] - .01)) if k > 0 else (lambda: title_scene(L0 - .01))
        if kind == 'glitch' and dt < .25: img = glitch(prev() if dt < .12 else img, i)
        elif kind == 'fade' and dt < .7:
            p = ease(dt / .7); img = cv2.GaussianBlur(prev(), (0, 0), 1 + 14 * p) * (1 - p) + img * p
        elif kind == 'black' and dt < .8:
            p = dt / .8; img = prev() * max(0, 1 - p * 2) if p < .5 else img * (p - .5) * 2
        elif kind == 'sweep' and dt < .6:
            p = ease(dt / .6); x = int(W * p); pr = prev(); img = img.copy(); img[:, x:] = pr[:, x:]
            band = np.zeros((H, W), np.float32); band[:, max(0, x - 6):x + 6] = 1
            img = img + (cv2.GaussianBlur(band, (0, 0), 40) * 3)[..., None] * np.array([255, 120, 110])
        if SUBS: img = subtitle(img, tv)
    img = img + np.random.default_rng(i).normal(0, 6, (H, W, 1)).astype(np.float32)
    if t < .5: img *= ease(t / .5)
    if t > END - .8: img *= ease((END - t) / .8)
    cv2.imwrite(os.path.join(OUT, '_f', f'f{i:05d}.jpg'), np.clip(img, 0, 255).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 90])

def _worker(rng_):
    for i in rng_:
        if not os.path.exists(os.path.join(OUT, '_f', f'f{i:05d}.jpg')):
            frame(i)

def sh(cmd):
    subprocess.run(cmd, check=True)

def dur(p):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True)
    return float(r.stdout.strip() or 0)

def main():
    global MAT, OUT, SEGS, T0, CFG, V, TIPO, W, H, S, END, SUBS
    a = sys.argv[1:]
    if len(a) < 4:
        print(__doc__); sys.exit(1)
    MAT, plan_p, eid, OUT = a[0], a[1], a[2], a[3]
    os.makedirs(os.path.join(OUT, '_f'), exist_ok=True)
    CFG = json.load(open(a[4])) if len(a) > 4 and os.path.exists(a[4]) else {}
    CFG['_dir'] = os.path.dirname(os.path.abspath(a[4])) if len(a) > 4 else '.'
    plan = json.load(open(plan_p))
    V = next((x for x in plan.get('videos', []) if x.get('eid') == eid), {}) or {}
    TIPO = V.get('tipo', 'fb')
    if TIPO == 'largo':
        W, H = 1920, 1080
    S = min(W, H) / 1080 * (1.0 if W < H else .92)
    _init_fog()
    info = json.load(open(os.path.join(MAT, 'info.json')))
    SEGS = [dict(s) for s in info['segmentos']]
    T0 = [s['t0'] for s in SEGS] + [info['duracion_voz'] + .4]
    if os.environ.get('CINE_PRUEBA'):          # prueba rápida: solo los primeros N segmentos
        n_ = int(os.environ['CINE_PRUEBA']); SEGS = SEGS[:n_]; T0 = T0[:n_] + [T0[n_]]
    # segmentos sin foto (el video no se pudo bajar): otra foto real del material que no esté repetida al lado
    # las escenas "fecha", "ficha", "cita" y "mapa" el servidor las trae YA DIBUJADAS en el estilo viejo (esc_NN.jpg):
    # aquí se usa su foto real (b_NN.jpg, o sat_NN.jpg en los mapas) y el texto se dibuja en el estilo de cine
    tarjetas = set()
    for i, sg in enumerate(SEGS):
        tp = (sg.get('escena') or {}).get('tipo')
        if tp in ('fecha', 'ficha', 'cita', 'mapa') and str(sg.get('img') or '').startswith('esc_'):
            tarjetas.add(sg['img'])
            alt = [f'sat_{i:02d}.jpg'] if tp == 'mapa' else []
            alt += [f'b_{i:02d}.jpg']
            sg['img'] = next((x for x in alt if os.path.exists(os.path.join(MAT, x))), None)
    pool = sorted(set(glob.glob(os.path.join(MAT, 'esc_*.jpg')) + glob.glob(os.path.join(MAT, 'b_*.jpg')) +
                      glob.glob(os.path.join(MAT, 'c*.jpg'))))
    pool = [os.path.basename(p) for p in pool if os.path.basename(p) not in tarjetas]
    usados = {IMG(i) for i in range(len(SEGS))}
    libres = [p for p in pool if p not in usados] or pool
    for i in range(len(SEGS)):
        if not has_media(i) and libres:
            SEGS[i]['img'] = libres[i % len(libres)]
    SUBS = bool(CFG.get('subtitulos', TIPO != 'largo'))
    _subs(info.get('palabras') or [])
    END = L0 + T0[-1] + OUTRO
    N = int(END * FPS)
    # cuadros en paralelo
    for i in range(len(SEGS)):
        if IMG(i).endswith('.mp4') and has_media(i): clip_frames(IMG(i))
    n = max(1, min(8, (os.cpu_count() or 2)))
    partes = [range(k, N, n) for k in range(n)]
    ctx = mp.get_context('fork')
    with ctx.Pool(n) as pool_:
        pool_.map(_worker, partes)
    # video + audio (voz + música propia que baja bajo la voz)
    import montaje
    mus = montaje.musica_ruta(CFG.get('musica') or V.get('musica') or 'misterio')
    vid = os.path.join(OUT, '_video.mp4')
    sh(['ffmpeg', '-y', '-v', 'error', '-framerate', str(FPS), '-i', os.path.join(OUT, '_f', 'f%05d.jpg'), '-c:v', 'libx264',
        '-b:v', '4500k' if W < H else '6000k', '-maxrate', '7000k', '-bufsize', '9000k', '-preset', 'veryfast',
        '-pix_fmt', 'yuv420p', '-an', vid])
    D = N / FPS
    voz = os.path.join(MAT, 'voz.flac')
    ms = int(L0 * 1000)
    fc = (f"[1:a]aresample=48000,adelay={ms}|{ms},apad,atrim=0:{D:.2f}[n];"
          f"[2:a]aresample=48000,atrim=0:{D:.2f},asetpts=PTS-STARTPTS,volume='if(lt(t,{L0}),0.5,0.17)':eval=frame,"
          f"afade=t=out:st={D - 2.5:.2f}:d=2.5[m];[n][m]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]")
    final = os.path.join(OUT, '_final.mp4')
    sh(['ffmpeg', '-y', '-v', 'error', '-i', vid, '-i', voz, '-stream_loop', '-1', '-i', mus, '-filter_complex', fc,
        '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-t', f'{D:.2f}', '-movflags', '+faststart', final])
    nombre = {'largo': 'largo.mp4', 'tiktok': 'tiktok.mp4'}.get(TIPO, 'fb.mp4')
    dst = os.path.join(OUT, nombre)
    intro = getattr(montaje, 'INTRO', '')
    if TIPO == 'largo' and V.get('intro', True) is not False and intro and os.path.exists(intro):
        # intro de Ridmer JUSTO DESPUÉS DEL GANCHO (nunca a media frase: se corta en el fin del segmento del gancho)
        hk = L0 + float(info.get('hook_fin') or (T0[1] if len(T0) > 2 else 6))
        sh(['ffmpeg', '-y', '-v', 'error', '-i', final, '-i', intro, '-filter_complex',
            f"[0:v]trim=0:{hk:.2f},setpts=PTS-STARTPTS[v0];[0:a]atrim=0:{hk:.2f},asetpts=PTS-STARTPTS[a0];"
            f"[1:v]scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2,fps={FPS},setsar=1,format=yuv420p[v1];"
            f"[1:a]aresample=48000[a1];"
            f"[0:v]trim={hk:.2f},setpts=PTS-STARTPTS[v2];[0:a]atrim={hk:.2f},asetpts=PTS-STARTPTS[a2];"
            f"[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[v][a]", '-map', '[v]', '-map', '[a]', '-c:v', 'libx264',
            '-b:v', '6000k', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', dst])
    else:
        shutil.move(final, dst)
    if TIPO == 'fb':
        shutil.copy(dst, os.path.join(OUT, 'short.mp4'))
    # miniatura / portada
    mini = os.path.join(OUT, 'miniatura.jpg')
    po = CFG.get('portada') or {}
    hecho = False
    if TIPO == 'largo' and po.get('fondo') and po.get('lineas'):
        try:
            import portada
            fx = lambda k: (po[k] if os.path.isabs(po[k]) else os.path.join(MAT, po[k])) if po.get(k) else None
            portada.hacer(fx('fondo'), mini, po['lineas'], po.get('etiqueta', ''), fx('foto'), fx('recorte'))
            hecho = True
        except Exception as e:
            print('portada falló:', e)
    if not hecho:
        shutil.copy(os.path.join(OUT, '_f', f'f{int(3.2 * FPS):05d}.jpg'), mini)
    # cuadros para revisar
    for k, i in enumerate(range(int(2 * FPS), N, int(4 * FPS))):
        im = Image.open(os.path.join(OUT, '_f', f'f{i:05d}.jpg')); im.thumbnail((540, 540)); im.save(os.path.join(OUT, f'revision_{k:03d}.jpg'))
    with open(os.path.join(OUT, 'guion.txt'), 'w') as f:
        f.write('\n'.join(str(s.get('texto', '')) for s in SEGS))
    for x in ('_video.mp4', '_final.mp4'):
        try: os.remove(os.path.join(OUT, x))
        except Exception: pass
    shutil.rmtree(os.path.join(OUT, '_f'), ignore_errors=True)
    shutil.rmtree(os.path.join(OUT, '_clips'), ignore_errors=True)
    print('listo', dst, f'{dur(dst):.1f} s')


if __name__ == '__main__':
    main()
