"""Recadre les fonds de l'accueil et les calques du professeur pour le médaillon.

À lancer depuis la racine du dépôt : python design/scripts/medaillon.py
Entrées : public/illustrations/accueil/*.webp (fonds 2560x1440)
          design/professeur/coach_professeur_*.webp (calques pleine taille 1376x768)
Sorties : public/illustrations/partie/fenetre_*.webp et coach_professeur_*.webp (768x768)

Même boîte pour tous, en coordonnées d'une image 1376x768 : (440, 13, 940, 513).
"""
import glob
import os
from PIL import Image

BOITE = (440, 13, 940, 513)
TAILLE = 768
SORTIE = "public/illustrations/partie"


def recadre(im):
    echelle = im.size[0] / 1376
    return im.crop(tuple(round(v * echelle) for v in BOITE)).resize((TAILLE, TAILLE), Image.LANCZOS)


os.makedirs(SORTIE, exist_ok=True)
for f in sorted(glob.glob("public/illustrations/accueil/*.webp")):
    nom = os.path.basename(f).replace("accueil_", "fenetre_")
    recadre(Image.open(f).convert("RGB")).save(f"{SORTIE}/{nom}", quality=78, method=6)
# Liste explicite : le dossier contient aussi des intermédiaires (_vert, _detoure).
CALQUES = [
    f"design/professeur/coach_professeur_{moment}_{expression}.webp"
    for moment in ("jour", "nuit")
    for expression in ("neutre", "reflechit", "approuve", "inquiet", "explique")
]
for f in CALQUES:
    im = Image.open(f).convert("RGBA")
    assert im.size == (1376, 768), (f, im.size)
    recadre(im).save(f"{SORTIE}/{os.path.basename(f)}", quality=90, method=6, exact=True)
print(len(os.listdir(SORTIE)), "fichiers dans", SORTIE)
