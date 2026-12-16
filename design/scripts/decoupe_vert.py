"""Découpe d'un coach à partir de sa version sur fond vert (même cadrage que la scène).

1. fond vert retiré (incrustation) avec bords progressifs, reflet vert neutralisé ;
2. bande basse (là où les pièces dépassent du plateau devant le coach) : on retire les
   pixels où la scène avec coach diffère de la version verte, c'est-à-dire là où une pièce
   passe devant lui ; les pièces restent ainsi devant ses mains.
Usage : python decoupe_vert.py version_verte scene_avec_coach scene_vide sortie.webp
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

vert_p, scene_p, vide_p, out_p = sys.argv[1:5]
vert = Image.open(vert_p).convert("RGB")
W, H = vert.size
scene = Image.open(scene_p).convert("RGB").resize((W, H), Image.LANCZOS)
vide = Image.open(vide_p).convert("RGB").resize((W, H), Image.LANCZOS)

v = np.asarray(vert).astype(np.float32)
r, g, b = v[..., 0], v[..., 1], v[..., 2]

# 1. incrustation : « vertitude » = excès de vert sur le rouge et le bleu
vertitude = g - np.maximum(r, b)
alpha = np.clip((90 - vertitude) / (90 - 40), 0, 1)        # >90 : fond ; <40 : sujet ; entre : bord progressif
plein = ndimage.binary_fill_holes(alpha > 0.5)
lab, n = ndimage.label(plein)
sujet = lab == (np.argmax(ndimage.sum(plein, lab, range(1, n + 1))) + 1)
alpha = alpha * ndimage.binary_dilation(sujet, iterations=2)

# 2. pièces devant le coach : bande au bas de la silhouette
ys, xs = np.nonzero(sujet)
bas = ys.max()
bande = int(0.045 * H)
flou = lambda im: np.asarray(im.filter(ImageFilter.GaussianBlur(1.0)), np.float32)
# là où le coach est visible dans la scène, la scène ressemble à sa version verte ;
# là où une pièce passe devant, elles diffèrent nettement
diff = np.abs(flou(scene) - flou(vert)).max(axis=2)
devant = np.zeros_like(sujet)
devant[bas - bande:bas + 1] = diff[bas - bande:bas + 1] > 45
devant = ndimage.binary_opening(devant, iterations=1)
devant = ndimage.binary_closing(devant, iterations=1)
alpha = alpha * ~devant

# 3. reflet vert sur les bords : on plafonne le vert à la moyenne rouge/bleu
g2 = np.minimum(g, (r + b) / 2 + 12)
rgb = np.stack([r, g2, b], axis=-1).clip(0, 255).astype(np.uint8)
a = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
out = Image.fromarray(rgb); out.putalpha(a)
out.save(out_p, **({"quality": 90} if out_p.endswith(".webp") else {}))
print("sujet", xs.min(), ys.min(), xs.max(), ys.max(), "bande", bas - bande, bas)
