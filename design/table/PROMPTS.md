# Prompts de la scène de jeu (Gemini)

Une nouvelle conversation par image. La table est la première image de la série : aucune image jointe.

## table_noyer_dessus

Fichier généré : 1024×1024. Passé en 2400×2400 `.webp` (moins de 300 Ko) dans `public/illustrations/partie/`.

```
Illustration of a walnut wooden table seen from directly above, perfectly flat top-down
view, camera straight overhead, square format 1:1. The wooden tabletop fills the entire
frame edge to edge, no floor and no wall visible. Rich dark walnut with visible grain,
a few subtle scratches, a warm worn patina. The center of the table, about 60% of the
width and height, is completely empty plain wood: no object, no board, no pieces, no cloth.
Objects sit only in the four corners, each one small and close to the edges:
- top-left: a brass candle holder with an unlit candle (no flame),
- top-right: an old open book with a pair of round reading glasses on it,
- bottom-left: a cup of tea on a saucer,
- bottom-right: an ink pot with a feather quill and a closed pocket watch.
Even, neutral, soft lighting with only short soft shadows, so a colored light can be added
later. Hand-drawn illustration style with fine ink outlines and cross-hatching, warm
earthy colors, a cozy old study mood. No text, no letters, no people.
```

Zone libre pour l'échiquier : environ 56 % de la largeur, centrée (le pot d'encre touche le coin
bas droit de cette zone).

## table_noyer_dessus (v2, version publiée)

Retouche dans la même conversation que la v1. Seuls la bougie (haut gauche) et le thé (bas gauche)
sont gardés. Le livre, le pot d'encre, la plume et la montre sont retirés.

```
Keep the same table, the same wood and the same art style. Remove the open book with the
glasses, the ink pot, the feather quill and the pocket watch: replace them with plain walnut
wood continuing the same grain. Keep only the brass candle holder with its unlit candle in
the top-left corner and the cup of tea on its saucer in the bottom-left corner, in the same
places, about 20% smaller. The whole right side and the central area, about 75% of the width
and height, must be completely empty plain walnut wood. Do not add any new object.
```

Zone libre pour l'échiquier avec son cadre : 60 % de la table, de 28 % à 88 % en largeur et de 20 % à 80 %
en hauteur (décalée vers la droite, à cause de la bougie et du thé).
