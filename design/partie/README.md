# Scène de jeu : fichiers et fabrication

Tout est dans `public/illustrations/partie/` (webp). Les sources sont dans `design/`.

| Fichier                                           | Contenu                                              | Source                                                      |
| ------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------- |
| `table_noyer_dessus.webp`                         | table vue du dessus, 2400×2400                       | `design/table/` (Gemini, voir `PROMPTS.md`)                 |
| `fenetre_{saison}-{meteo}_{jour\|nuit}.webp`      | fenêtre du médaillon, 768×768, 18 variantes          | recadrage des fonds `accueil_*.webp`                        |
| `coach_professeur_{jour\|nuit}_{expression}.webp` | professeur sur fond transparent, 768×768, 10 calques | recadrage des calques pleine taille de `design/professeur/` |

Expressions : `neutre`, `reflechit`, `approuve`, `inquiet`, `explique`.

## Recadrage du médaillon

Même boîte pour tous les fichiers, en coordonnées d'une image 1376×768 : `(440, 13, 940, 513)`, soit
500×500, redimensionnée en 768×768. Fonds (2560×1440) et calques (1376×768) sont découpés avec la
même boîte proportionnelle : le professeur se superpose à la fenêtre sans aucun calcul de position.
Le bas du cadre est le bord plat des calques (niveau de la table).

## Calques du professeur

Générés dans Gemini (une conversation par image), puis découpés sur fond vert #00FF00 :
`design/professeur/coach_professeur_{jour|nuit}_{expression}.webp` (1376×768, pleine taille),
`…_vert.jpg` (version sur fond vert) et `….jpg` (dans la scène).

Exceptions : `nuit_explique` et `nuit_inquiet` n'ont pas de scène `….jpg` et gardent des intermédiaires
`…_detoure.webp` (1318×736). Leurs versions vertes font 1318×736 (celle de `nuit_explique` est un `.webp`).
`medaillon.py` ne lit que les 10 calques finaux.
