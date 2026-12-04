# Rapport d’audit

Projet : `chateau-de-gandillac-maquette` · 03/12/2026 20:52:20 · 13 min · 7 page(s) · audit standard

## Résumé

- Statut : **5 échec(s)**
- Passe : `20261203-193854-standard` · version ?v=1
- Échecs : **5**
- À regarder : **16**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (77), balayage (6), films d’ouverture (6), films de transition (6), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (8), liens vers la page en cours (6), changements de hauteur (3), fluidité (6), défilement selon l’appareil (5), mouvement (6), effets du plan (12), souris immobile (1), vitesse (6), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-192109-standard | standard | toutes | toutes | 28 | 29 | 1 | échecs |
| **20261203-193854-standard** (celle-ci) | standard | toutes | toutes | 5 | 16 | 1 | échecs |

## Échecs

### contraste sur image (1)

- **contraste sur image** — `/` — section#debut > div.hero-contenu.conteneur:nth-of-type(1) > p.hero-lieu:nth-of-type(1) « Saint-Martial-Viveyrol, Dordogne » — 4.38:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.co-texte > p.co-actions:nth-of-type(2) > a.bouton:nth-of-type(1) « Écrire au château » _(844×390 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.co-texte > p.co-actions:nth-of-type(2) > a.co-tel:nth-of-type(2) « 06 07 26 98 43 » _(844×390 normal)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/sejourner` — div.conteneur.sj-grille > div.sj-visuel:nth-of-type(2) > p.sj-prix > span:nth-of-type(1) « dès » — avec div.conteneur.sj-grille > div.sj-visuel:nth-of-type(2) > p.sj-prix > strong « 115 € » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/sejourner` — div.conteneur.sj-grille > div.sj-visuel:nth-of-type(2) > p.sj-prix > strong « 115 € » — avec div.conteneur.sj-grille > div.sj-visuel:nth-of-type(2) > p.sj-prix > span:nth-of-type(2) « la nuit » _(1920×1080 normal)_

## À regarder

### « à compléter » visible (4)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `organiser-un-stage.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `retraites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `sejourner.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (7)

- **section sans visuel** — `/organiser-un-stage` — section#formules « Deux formules Choisissez ce que vous voulez porter » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/organiser-un-stage` — section#acces « Venir avec un groupe 40 min Gare TGV 1 h Aéroport  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/organiser-un-stage` — section#demande « Demander vos dates Quatre étapes, deux minutes. Jo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/retraites` — section#agenda « Agenda Les prochaines retraites de Johanna Les dat » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/retraites` — section#questions « Questions pratiques Qui guide les retraites ? Faut » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/retraites` — section#prevenu « Être prévenu de la prochaine retraite Laissez votr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/sejourner` — section#reserver « Réserver Une chambre d'hôtes Choisissez votre cham » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 344 ms (différence 21 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/le-chateau` — à 84 ms (différence 49 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/le-chateau` — à 78 ms (différence 47 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (4.2 %), voir comparaisons/rechargement-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — span.venir-nombre — chiffres-facons : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 58 min de travail pour 95 min de budget, 20 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /retraites, /sejourner.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2901 ms depuis le premier octet
- Ouverture /retraites (1366×768) : 2508 ms depuis le premier octet
- Ouverture /sejourner (1366×768) : 2524 ms depuis le premier octet
- Ouverture / (390×844) : 2718 ms depuis le premier octet
- Ouverture /retraites (390×844) : 2482 ms depuis le premier octet
- Ouverture /sejourner (390×844) : 2492 ms depuis le premier octet
- film de l'ouverture /sejourner 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 277 images d’intro, 17 de voile et 98 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-chateau : aucune section épinglée ou plein écran.
- Tient dans l'écran /organiser-un-stage : aucune section épinglée ou plein écran.
- Tient dans l'écran /retraites : aucune section épinglée ou plein écran.
- Tient dans l'écran /sejourner : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 401, tâche la plus longue 62 ms
- Fluidité /retraites 1366×768 (molette) : 0 % d'images lentes sur 322, tâche la plus longue 0 ms
- Fluidité /sejourner 1366×768 (molette) : 0 % d'images lentes sur 281, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1421, tâche la plus longue 0 ms
- Fluidité /retraites 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /sejourner 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /retraites 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /sejourner 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /retraites 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /sejourner 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse / : 0.87 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-chateau : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /organiser-un-stage : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /retraites : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /sejourner : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/contact,/sejourner --seulement=fichiers,mesures
```
