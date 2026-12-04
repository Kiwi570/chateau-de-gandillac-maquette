# Rapport d’audit

Projet : `chateau-de-gandillac-maquette` · 04/12/2026 13:54:11 · 15 min · 7 page(s) · audit complet (étapes : fichiers, mesures, parcours, mouvement, captures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261204-123923-complet-partiel` · version ?v=3
- Échecs : **1**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (273), balayage (6), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (8), liens vers la page en cours (6), changements de hauteur (6), mouvement (12), effets du plan (13), souris immobile (1), captures (1)

## Passes de cette version (?v=3)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-120621-complet | complet | toutes | toutes | 6 | 17 | 1 | échecs |
| **20261204-123923-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, parcours, mouvement, captures | 1 | 2 | 0 | échecs |

## Échecs

### positions non recalculées après un changement de hauteur (1)

- **positions non recalculées après un changement de hauteur** — `/retraites` — Qui guide les retraites ? — décalage de 18 px _(1366×768)_

## À regarder

### section sans visuel (2)

- **section sans visuel** — `/organiser-un-stage` — section#demande « Demander vos dates Quatre étapes, deux minutes. Jo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/retraites` — section#questions « Questions pratiques Qui guide les retraites ? Faut » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=3
- Journal v3 : 3 étape(s) notée(s), 38 min de travail pour 80 min de budget, 0 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /le-chateau 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /organiser-un-stage 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /retraites 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /sejourner 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /le-chateau 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /organiser-un-stage 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /retraites 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /sejourner 390×844 : 5 section(s) sur 5 bougent au défilement

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/retraites --seulement=fichiers,parcours
```
