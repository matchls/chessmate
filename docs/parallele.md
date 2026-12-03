# Travailler en parallèle avec herdr

Analogie : chaque issue a son **établi** (un worktree = un dossier + une branche). Herdr est le
contremaître : il affiche l'état de chaque agent (en cours, bloqué, terminé).

## Règles

1. Une issue = une branche = un worktree = un espace herdr.
2. Deux issues ne touchent jamais les mêmes fichiers. Zones à risque : `prisma/schema.prisma`,
   `package.json`, `pnpm-lock.yaml`, layouts. Si deux issues en ont besoin, on les fait l'une
   après l'autre.
3. Les migrations Prisma ne tournent jamais en parallèle (une seule base Neon de dev).
4. Les règles de fusion de `docs/workflow.md` restent inchangées.

## Démarrer une issue

```powershell
cd C:\dev\chessmate
.\scripts\worktree.ps1 -Issue 12 -Slug echiquier
herdr workspace create --cwd C:\dev\chessmate-12 --label issue-12
```

Dans l'espace, lancer l'agent choisi (`claude`, `codex`, `gemini`, `copilot`) et lui donner le plan
de l'issue. Attendre sa fin : `herdr agent wait <pane> --until done`.

Premier envoi : `git push -u origin HEAD` (le script crée la branche sans suivi, pour éviter tout push vers main).

## Choix du modèle (provisoire, à revoir)

| Tâche                                        | Modèle |
| -------------------------------------------- | ------ |
| Mécanique (renommage, textes, petits tests)  | Haiku  |
| Code courant                                 | Sonnet |
| Plan d'architecture, relecture, cas délicats | Opus   |

## Nettoyer après la fusion

```powershell
cd C:\dev\chessmate
git worktree remove ..\chessmate-12
git branch -D feat/12-echiquier
```
