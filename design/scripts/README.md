# Scripts des illustrations

Python 3 avec `pillow`, `numpy` et `scipy` (`pip install pillow numpy scipy`). Ils ne font pas partie de
l'appli (pas de `package.json`). À lancer depuis la racine du dépôt.

- `medaillon.py` : recadre les 18 fonds de l'accueil et les 10 calques du professeur pour le médaillon
  (768×768, même boîte pour tous). Écrit dans `public/illustrations/partie/`.
- `decoupe_vert.py` : détoure le professeur à partir de sa version sur fond vert #00FF00.
  `python design/scripts/decoupe_vert.py VERSION_VERTE SCENE FOND_VIDE SORTIE.webp`
  (le fond vide de nuit est `accueil_automne-pluie_nuit`). La sortie a la taille de la version verte,
  qui doit donc être en 1376×768 (`medaillon.py` le vérifie sur les calques finaux). Vérifier chaque calque seul sur fond magenta avant de l'utiliser.
