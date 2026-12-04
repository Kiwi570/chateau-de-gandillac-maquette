# Château de Gandillac : maquette v1

Maquette du nouveau site du Château de Gandillac (Saint-Martial-Viveyrol, Dordogne), d'après le site actuel www.chateaudegandillac.fr.
Direction « Le silence se fait » : chaux et pierre blonde, l'olive du logo (cercle ensō), EB Garamond et Hanken Grotesk.

Adresse de la maquette : https://chateau-de-gandillac-maquette.vercel.app

## Pages

- Accueil, avec son moment : la photo s'agite pendant le défilement et devient nette dès qu'on s'arrête, puis l'ensō se referme en trois secondes de calme.
- Le château : les deux tours, la maison pièce par pièce, le parc au fil des saisons, l'aile Est avec les plans de l'architecte.
- Retraites : la retraite silencieuse, le cercle de respiration, l'espace, Johanna, l'agenda, les questions pratiques, et un formulaire « Être prévenu ».
- Organiser un stage : la salle qui grandit de 45 à 89 m², les deux formules, les lieux, l'accès, et une demande en quatre étapes.
- Séjourner : les cinq chambres d'hôtes, les services, la privatisation avec son échéancier, la réservation (lien Amenitiz) et la demande pour le château entier.
- Contact, et une page 404.

## Ce que le client doit fournir (à compléter)

| Information | Où | État |
|---|---|---|
| Mentions légales : éditeur, SIRET, directeur de la publication | pied de page | à compléter |
| Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 3 décembre 2026 sur vercel.com) | mentions légales | à compléter |
| Politique de confidentialité (formulaires de contact, de stage, de privatisation, « Être prévenu ») : sous les formulaires, la maquette dit seulement « ni partagées ni revendues » | pied de page, formulaires | à compléter |
| Assurance responsabilité civile, classement ou label éventuel des chambres d'hôtes | mentions légales | à compléter |
| Crédits des illustrations générées (6 images marquées « Illustration générée ») | mentions légales | à compléter |

## Retiré ou remplacé par une phrase d'attente, faute d'information sur le site actuel

| Information manquante | Page | Ce qui s'affiche à la place |
|---|---|---|
| Dates et tarifs des retraites de Johanna | Retraites | « Les dates ne sont pas encore publiées : écrivez pour être prévenu » |
| Programme d'une journée de retraite | Retraites | Aucun programme : seulement ce que dit le site (silence, pleine conscience, Johanna, IMA) |
| Tarif de la privatisation et des locations d'espaces | Séjourner, Organiser un stage | « Vincent vous répond avec les disponibilités et le tarif » |
| Périodes d'ouverture des chambres d'hôtes | Séjourner | « ouvertes à certaines périodes de l'année : demandez vos dates » |
| Heures d'arrivée et de départ, conditions d'annulation | Séjourner | rien n'est affiché |
| Description des chambres 5 et 7 | Séjourner | seules les chambres 1, 2, 3, 4 et 6 sont présentées |
| Nom de la gare TGV et de l'aéroport | Accueil, Organiser un stage, Contact | « Gare TGV à 40 min », « aéroport international à 1 h » |
| Témoignages et avis | toutes | aucun : le site actuel n'en publie pas |

## Points à confirmer avec le client

- Le petit-déjeuner : « inclus » dans la description d'une page, « au choix » dans la liste des services. La maquette dit « petit-déjeuner au choix ».
- La future salle de l'aile Est : « plus de 85 m² » sur l'accueil actuel, 89 m² sur la page du projet. La maquette dit 89 m².
- Sept chambres au château, cinq proposées en chambres d'hôtes : la maquette suit le site actuel.
- Le menu actuel contient un lien appelé « Nouveau lien » (vers la réservation) : il disparaît dans la maquette.

## À la mise en ligne définitive

- Retirer : la consigne `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), les formulaires simulés (les brancher sur un vrai envoi), les mentions « à compléter » du pied de page, les phrases d'attente ci-dessus une fois les informations fournies.
- Garder : la mention « Illustration générée » sur les six images créées par IA.

## Travailler sur le site

- Textes : `donnees/textes/fr.json` ; chambres : `donnees/chambres.json` ; agenda : `donnees/agenda.json`.
- Après chaque modification : `node outils/generer.mjs` (les pages HTML sont générées, ne pas les modifier à la main).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).

## Images d'origine

Les photos récupérées sur le site actuel (dossier `recu/site/`) ne sont pas dans le zip, pour qu'il reste léger : elles sont dans `~/Downloads/chateau-de-gandillac-recu`. Pour refaire les images, recopier ce dossier en `recu/site/`, puis lancer `node bibliotheque-maquettes/images/produire.mjs plan-images.json` depuis le projet.
