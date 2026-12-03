# Crée un worktree dédié à une issue : un dossier frère du dépôt, sur sa propre branche.
# Usage (depuis le dossier du dépôt) :
#   .\scripts\worktree.ps1 -Issue 12 -Slug echiquier [-Type feat]
param(
  [Parameter(Mandatory = $true)][int]$Issue,
  [Parameter(Mandatory = $true)][string]$Slug,
  [string]$Type = "feat"
)

$ErrorActionPreference = "Stop"
$repo = (git rev-parse --show-toplevel).Trim()
$branch = "$Type/$Issue-$Slug"
$target = Join-Path (Split-Path $repo -Parent) "chessmate-$Issue"

git -C $repo fetch origin
git -C $repo worktree add $target -b $branch --no-track origin/main

# Les secrets ne sont pas dans Git : on copie le .env.local du dépôt principal.
$env = Join-Path $repo ".env.local"
if (Test-Path $env) { Copy-Item $env (Join-Path $target ".env.local") }

Push-Location $target
pnpm install
Pop-Location

Write-Host "Worktree prêt : $target (branche $branch)"
Write-Host "Rappel : une seule base Neon de dev partagée, donc aucune migration Prisma en parallèle."
