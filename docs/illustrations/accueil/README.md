# Illustrations de l'écran d'accueil

Une même scène (cabinet d'étude, fenêtre gothique, deux fauteuils dans l'axe, échiquier)
déclinée selon la saison, la météo et le moment de la journée.
L'image de référence est `accueil_printemps-soleil_jour` : toutes les variantes en dérivent.

L'appli sert les fichiers `.webp` de `public/illustrations/accueil/` (2560×1440, 400 Ko au plus). Les sources générées font
1376×768 : elles ont été agrandies, sans gain de détail. Pour une nouvelle image, la convertir
dans ce format sous le même nom.

Choix à l'écran (`src/lib/ambiance.ts`) : jour de 7 h à 20 h, saisons inversées dans
l'hémisphère sud. Sans météo (#37), c'est la variante `soleil` (`degage` en hiver) ; les autres
variantes ne sont pas encore affichées.

## Nommage

`accueil_{saison}-{meteo}_{moment}.{ext}`

- tout en minuscules, sans accent ni espace ;
- `_` sépare les blocs, `-` sépare la saison de la météo ;
- `moment` : `jour` ou `nuit`.

## Liste des images

| Saison    | Jour                              | Nuit                              |
| --------- | --------------------------------- | --------------------------------- |
| Printemps | `accueil_printemps-soleil_jour`   | `accueil_printemps-soleil_nuit`   |
| Printemps | `accueil_printemps-pluie_jour`    | `accueil_printemps-pluie_nuit`    |
| Été       | `accueil_ete-soleil_jour`         | `accueil_ete-soleil_nuit`         |
| Été       | `accueil_ete-orage_jour`          | `accueil_ete-orage_nuit`          |
| Automne   | `accueil_automne-soleil_jour`     | `accueil_automne-soleil_nuit`     |
| Automne   | `accueil_automne-pluie_jour`      | `accueil_automne-pluie_nuit`      |
| Automne   | `accueil_automne-brouillard_jour` | `accueil_automne-brouillard_nuit` |
| Hiver     | `accueil_hiver-neige_jour`        | `accueil_hiver-neige_nuit`        |
| Hiver     | `accueil_hiver-degage_jour`       | `accueil_hiver-degage_nuit`       |

`hiver-degage` : paysage enneigé, ciel clair, sans chute de neige.
