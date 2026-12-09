# Travailler en parallèle avec herdr

Analogie : chaque issue a son **établi** (un worktree = un dossier + une branche). Herdr est le
contremaître : il affiche l'état de chaque agent (en cours, bloqué, terminé).

Les outils sont communs à tous les projets : les skills `work`, `review`, `fix`, `issues` et
`modeles` du dépôt `matchls/agent-skills`, liés à Claude Code par son script
`scripts/lier-skills.ps1`. Ce fichier ne garde que les règles propres à ChessMate.

## Règles

1. Une issue = une branche = un worktree = un espace herdr.
2. Deux issues ne touchent jamais les mêmes fichiers. Zones à risque : `prisma/schema.prisma`,
   `package.json`, `pnpm-lock.yaml`, layouts. Si deux issues en ont besoin, on les fait l'une
   après l'autre (labels `area:*` et `migration`, que `/work` respecte).
3. Les migrations Prisma ne tournent jamais en parallèle (une seule base Neon de dev).
4. Les règles de fusion de `docs/workflow.md` restent inchangées. Aucun agent ne fusionne.

## Démarrer une issue

Dans Claude Code, depuis `DEV\chessmate` :

- `/work` : prend la plus ancienne issue `ready` ; `/work 3` en prend jusqu'à 3 ; `/work #12` prend l'issue 12.
- Pour chaque issue, le skill crée `DEV\worktrees\chessmate\<n>` (branche `<type>/<n>-<slug>`,
  `.env.local` copié, `pnpm install`), puis ouvre un espace herdr `issue-<n>` avec Claude.
- Le modèle vient du label `model:haiku|sonnet|opus` de l'issue, Sonnet par défaut.
- L'issue `ready` vaut feu vert (voir `CLAUDE.md`, règle 2) : l'agent poste un court plan en
  commentaire, puis va jusqu'à la PR (`Closes #<n>`), poste un commentaire de passation sur l'issue,
  puis ferme son espace herdr. S'il est bloqué, il laisse l'espace ouvert et attend.

## Relecture et correction

- `/review <PR>` relit la PR selon les critères de l'issue liée (Opus).
- `/fix <PR>` corrige les remarques du propriétaire du dépôt (ou de l'utilisateur gh qui le lance) et de
  `claude[bot]`, ignore les autres, et s'arrête après 3 tours.
- Dans herdr, la vue **Pull requests** lance ces deux skills ; avec l'interrupteur **Auto**, elle
  lance seule `/review` sur les nouvelles PR et `/fix` sur les remarques de tes PR.

## Nettoyer après la fusion

GitHub supprime la branche distante à la fusion. En local, depuis `DEV\chessmate` :

```powershell
git worktree remove ..\worktrees\chessmate\12
git branch -D feat/12-echiquier
```

Ou `/commit-commands:clean_gone`, qui supprime d'un coup les branches dont la branche distante a
disparu, avec leurs worktrees.
