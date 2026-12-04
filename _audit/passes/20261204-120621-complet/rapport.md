# Rapport d’audit

Projet : `chateau-de-gandillac-maquette` · 04/12/2026 13:29:44 · 23 min · 7 page(s) · audit complet

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261204-120621-complet` · version ?v=3
- Échecs : **6**
- À regarder : **17**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (273), balayage (6), films d’ouverture (12), films de transition (12), bords de l’écran (7), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (8), liens vers la page en cours (6), changements de hauteur (6), fluidité (12), défilement selon l’appareil (5), mouvement (12), effets du plan (13), souris immobile (1), vitesse (6), captures (1)

## Échecs

### contenu inaccessible (2)

- **contenu inaccessible** — `/` — section#parc > div.parc-bande:nth-of-type(2) > div.parc-piste > figure.media.parc-media:nth-of-type(5) — 2 élément(s) de galerie hors de l'écran, sans défilement possible _(844×390 sansJs, 768×1024 sansJs, 1024×768 sansJs, 1000×560 sansJs, 1280×720 sansJs, 1366×768 sansJs, +1)_
- **contenu inaccessible** — `/` — section#parc > div.parc-bande:nth-of-type(2) > div.parc-piste > figure.media.parc-media:nth-of-type(6) — 1 élément(s) de galerie hors de l'écran, sans défilement possible _(1728×1000 sansJs, 1920×1080 sansJs)_

### accessibilité (axe) : color-contrast (2)

- **accessibilité (axe) : color-contrast** — `/le-chateau` — .est-lue > h3 ; .est-lue > p ; li[data-piece="1"] > h3 — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/le-chateau` — li[data-piece="1"] > p ; li[data-piece="2"] > p ; li[data-piece="3"] > p — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_

### photo faible affichée en grand (2)

- **photo faible affichée en grand** — `/retraites` — section#prevenu > figure.media.prevenu-media > picture > img « Bûches et feu de cheminée » — retraites-feu (3/5, faible, 100 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal, 1366×768 normal)_
- **photo faible affichée en grand** — `/retraites` — section#prevenu > figure.media.prevenu-media > picture > img « Bûches et feu de cheminée » — retraites-feu (3/5, faible, 79 % de l'écran) : en vignette, ou une meilleure image _(1920×1080 normal)_

## À regarder

### « à compléter » visible (4)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `organiser-un-stage.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `retraites.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `sejourner.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 3 de donnees/site.json

### section sans visuel (5)

- **section sans visuel** — `/organiser-un-stage` — section#acces « Venir avec un groupe 40 min Gare TGV 1 h Aéroport  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/organiser-un-stage` — section#demande « Demander vos dates Quatre étapes, deux minutes. Jo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/retraites` — section#agenda « Agenda Les prochaines retraites de Johanna Les dat » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/retraites` — section#questions « Questions pratiques Qui guide les retraites ? Faut » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/sejourner` — section#reserver « Réserver Une chambre d'hôtes Choisissez votre cham » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### retour arrière : changement brusque (2)

- **retour arrière : changement brusque** — `/` — à 253 ms (différence 21 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_
- **retour arrière : changement brusque** — `/` — à 58 ms (différence 25 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/le-chateau` — à 68 ms (différence 34 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/le-chateau` — à 73 ms (différence 35 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### effet qui ne bouge pas au défilement (3)

- **effet qui ne bouge pas au défilement** — `/organiser-un-stage` — svg — formules-plan : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/organiser-un-stage` — span — etapes : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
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

- Numéro de version des fichiers : ?v=3
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2789 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2474 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /le-chateau (1366×768) : 2457 ms depuis le premier octet
- Ouverture /organiser-un-stage (1366×768) : 2481 ms depuis le premier octet
- Ouverture /retraites (1366×768) : 2474 ms depuis le premier octet
- Ouverture /sejourner (1366×768) : 2478 ms depuis le premier octet
- Ouverture / (390×844) : 2705 ms depuis le premier octet
- Ouverture /contact (390×844) : 2453 ms depuis le premier octet
- Ouverture /le-chateau (390×844) : 2474 ms depuis le premier octet
- Ouverture /organiser-un-stage (390×844) : 2473 ms depuis le premier octet
- Ouverture /retraites (390×844) : 2445 ms depuis le premier octet
- Ouverture /sejourner (390×844) : 2468 ms depuis le premier octet
- film de l'ouverture /sejourner 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 561 images d’intro, 27 de voile et 178 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-chateau : aucune section épinglée ou plein écran.
- Tient dans l'écran /organiser-un-stage : aucune section épinglée ou plein écran.
- Tient dans l'écran /retraites : aucune section épinglée ou plein écran.
- Tient dans l'écran /sejourner : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 2 % d'images lentes sur 355, tâche la plus longue 62 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 125, tâche la plus longue 0 ms
- Fluidité /le-chateau 1366×768 (molette) : 0 % d'images lentes sur 288, tâche la plus longue 0 ms
- Fluidité /organiser-un-stage 1366×768 (molette) : 0 % d'images lentes sur 231, tâche la plus longue 0 ms
- Fluidité /retraites 1366×768 (molette) : 0 % d'images lentes sur 332, tâche la plus longue 0 ms
- Fluidité /sejourner 1366×768 (molette) : 0 % d'images lentes sur 287, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1418, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /le-chateau 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /organiser-un-stage 390×844 (doigt) : 0 % d'images lentes sur 1356, tâche la plus longue 0 ms
- Fluidité /retraites 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /sejourner 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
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
- Vitesse / : 0.78 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-chateau : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /organiser-un-stage : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /retraites : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /sejourner : 0.43 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/le-chateau,/retraites --seulement=fichiers,mesures
```
