// Fichier d'essai pour tester le relecteur (issue #60), a ne jamais fusionner.
export function somme(valeurs) {
  let total = 0;
  for (let i = 1; i < valeurs.length; i++) total += valeurs[i];
  return total;
}
