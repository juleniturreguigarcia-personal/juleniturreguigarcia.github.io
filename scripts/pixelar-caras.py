"""Pixela solo la piel de las caras indicadas (no el pelo), con cuadrados pequenos. Julen (id 0) no se toca.
Uso: python scripts/pixelar-caras.py ORIGINAL.jpg SALIDA.jpg scripts/pixelar-caras-fotoMoni.json
Requiere: pip install pillow numpy
Cada cara del JSON: [id, centro_x, centro_y, ancho, alto] en pixeles de la imagen original.
El original sin pixelar NUNCA va al repo: guardalo en cv/privado/ (ignorado por git).
"""
import sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
src, dst, cfg = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(src).convert("RGB")
out = im.copy()
F = json.load(open(cfg))
ycc = np.asarray(im.convert("YCbCr")).astype(int)
for i, cx, cy, w, h in F:
    if i == 0: continue                                    # Julen: intacto
    x0, y0, x1, y1 = int(cx-w/2), int(cy-h/2), int(cx+w/2), int(cy+h/2)
    Y, Cb, Cr = (ycc[y0:y1, x0:x1, k] for k in range(3))
    piel = (Y > 35) & (Cb >= 80) & (Cb <= 130) & (Cr >= 133) & (Cr <= 178)
    el = Image.new("L", (x1-x0, y1-y0), 0)
    ImageDraw.Draw(el).ellipse([1, 1, x1-x0-2, y1-y0-2], fill=255)
    el = np.asarray(el) > 0
    sel = piel & el
    if sel.sum() < 60: sel = el
    m = Image.fromarray((sel * 255).astype("uint8"))
    m = m.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9))      # incluye ojos, cejas y boca
    m = Image.fromarray(np.minimum(np.asarray(m), (el * 255).astype("uint8")))
    m = m.filter(ImageFilter.GaussianBlur(1.5))
    box = im.crop((x0, y0, x1, y1))
    b = max(4, round(w / 9))                                # cuadrados mas pequeños que antes (w/6)
    mos = box.resize((max(1, box.width // b), max(1, box.height // b)), Image.BILINEAR).resize(box.size, Image.NEAREST)
    out.paste(mos, (x0, y0), m)
out.save(dst, quality=90, optimize=True)
