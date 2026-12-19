"""Carrusel para Instagram (19-dic). Hace de 5 a 10 imágenes 1080x1350 con el estilo Ridmer.
Uso: python3 tools/carrusel.py spec.json carpeta_salida
spec.json = {"slides": [{"img": "foto.jpg", "texto": "Frase con *palabras* en amarillo", "titulo": "solo en la 1.ª"}, ...],
             "caption": "texto de la publicación"}
- "img" puede ser una foto o "video.mp4@12.5" (toma ese segundo del video; recorta el centro para quitar
  la cabecera y los subtítulos del video vertical).
- La 1.ª imagen lleva "titulo" grande sobre una franja roja tipo pincel; las demás, la foto arriba y el texto abajo.
- Deja slide_01.jpg ... y caption.txt en la carpeta de salida."""
import json, os, random, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps

W, H = 1080, 1350
AQUI = os.path.dirname(os.path.abspath(__file__))
NEGRA = os.path.join(AQUI, '..', 'assets', 'InterDisplay-Black.otf')
AMARILLO, BLANCO, ROJO = (255, 214, 0), (255, 255, 255), (200, 16, 30)


def _abrir(ref):
    if '@' in ref and ref.split('@')[0].endswith(('.mp4', '.mov')):
        vid, t = ref.rsplit('@', 1)
        tmp = tempfile.mktemp(suffix='.jpg')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', t, '-i', vid, '-frames:v', '1', '-q:v', '2', tmp], check=True)
        im = Image.open(tmp).convert('RGB')
        w, h = im.size
        if h > w:                                   # video vertical: quitar cabecera y subtítulos
            im = im.crop((0, int(h * 0.25), w, int(h * 0.60)))
        return im
    return Image.open(ref).convert('RGB')


def _palabras(texto):
    """Devuelve palabras como listas de trozos [(texto, amarillo)]; la puntuación se pega a la palabra anterior."""
    partes = [(t, i % 2 == 1) for i, t in enumerate(texto.split('*')) if t]
    pal = []
    for t, am in partes:
        pegado = not t[:1].isspace()
        for j, w in enumerate(t.split()):
            if j == 0 and pegado and pal and (w[0] in '.,…:;?!)' ):
                pal[-1].append((w, am))
            else:
                pal.append([(w, am)])
    return pal


def _caja(d, texto, x0, y0, ancho, alto, tmax=84, tmin=34, sombra=True):
    pal = _palabras(texto)
    for tam in range(tmax, tmin - 1, -2):
        f = ImageFont.truetype(NEGRA, tam)
        lineas, act, an = [], [], 0
        for w in pal:
            lw = f.getlength(''.join(t for t, _ in w) + ' ')
            if act and an + lw > ancho:
                lineas.append(act); act, an = [], 0
            act.append(w); an += lw
        if act:
            lineas.append(act)
        if len(lineas) * tam * 1.18 <= alto:
            break
    y = y0 + (alto - len(lineas) * tam * 1.18) / 2
    for l in lineas:
        tw = sum(f.getlength(''.join(t for t, _ in w) + ' ') for w in l) - f.getlength(' ')
        x = x0 + (ancho - tw) / 2
        for w in l:
            for t, am in w:
                if sombra:
                    d.text((x + 3, y + 3), t, font=f, fill=(0, 0, 0))
                d.text((x, y), t, font=f, fill=AMARILLO if am else BLANCO, stroke_width=2, stroke_fill=(0, 0, 0))
                x += f.getlength(t)
            x += f.getlength(' ')
        y += tam * 1.18


def _pincel(img, y0, alto):
    """Franja roja tipo pincel (bordes irregulares)."""
    capa = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(capa)
    rnd = random.Random(7)
    pts = [(0, y0 + rnd.randint(0, 18))]
    for x in range(0, W + 40, 40):
        pts.append((x, y0 + rnd.randint(-14, 14)))
    for x in range(W, -40, -40):
        pts.append((x, y0 + alto + rnd.randint(-14, 14)))
    d.polygon(pts, fill=235)
    capa = capa.filter(ImageFilter.GaussianBlur(2))
    img.paste(Image.new('RGB', (W, H), ROJO), (0, 0), capa)


def _marca(d, n, total):
    f = ImageFont.truetype(NEGRA, 30)
    d.rounded_rectangle((28, 28, 28 + f.getlength('RIDMER HISTORIAS') + 36, 80), 10, fill=ROJO)
    d.text((46, 34), 'RIDMER HISTORIAS', font=f, fill=BLANCO)
    if total > 1:
        t = f'{n}/{total}'
        d.rounded_rectangle((W - 40 - f.getlength(t) - 30, 28, W - 28, 80), 10, fill=(0, 0, 0))
        d.text((W - 40 - f.getlength(t) - 12, 34), t, font=f, fill=BLANCO)


def portada(s, total):
    img = ImageOps.fit(_abrir(s['img']), (W, H), centering=(0.5, 0.45))
    img = ImageEnhance.Contrast(img).enhance(1.08)
    sombra = Image.new('L', (1, H))
    for y in range(H):
        sombra.putpixel((0, y), max(0, min(235, int((y - H * 0.38) / (H * 0.62) * 260))))
    img.paste(Image.new('RGB', (W, H), (0, 0, 0)), (0, 0), sombra.resize((W, H)))
    _pincel(img, 760, 330)
    d = ImageDraw.Draw(img)
    _caja(d, s['titulo'], 50, 770, W - 100, 310, tmax=96, tmin=44)
    if s.get('texto'):
        _caja(d, s['texto'], 60, 1110, W - 120, 190, tmax=56, tmin=30)
    _marca(d, 1, total)
    return img


def normal(s, n, total):
    img = Image.new('RGB', (W, H), (8, 8, 10))
    alto = 820
    foto = ImageOps.fit(_abrir(s['img']), (W, alto), centering=(0.5, 0.45))
    img.paste(ImageEnhance.Contrast(foto).enhance(1.06), (0, 0))
    d = ImageDraw.Draw(img)
    d.rectangle((0, alto, W, alto + 10), fill=ROJO)
    _caja(d, s['texto'], 60, alto + 40, W - 120, H - alto - 80, tmax=70, tmin=34, sombra=False)
    _marca(d, n, total)
    return img


def main(spec, salida):
    sp = json.load(open(spec))
    os.makedirs(salida, exist_ok=True)
    total = len(sp['slides'])
    for i, s in enumerate(sp['slides'], 1):
        im = portada(s, total) if i == 1 else normal(s, i, total)
        im.save(os.path.join(salida, f'slide_{i:02d}.jpg'), quality=90)
    open(os.path.join(salida, 'caption.txt'), 'w').write(sp.get('caption', ''))
    print('listo', total, 'imágenes en', salida)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
