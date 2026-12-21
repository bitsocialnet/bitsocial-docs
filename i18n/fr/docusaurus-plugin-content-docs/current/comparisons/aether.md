---
title: "Bitsocial et Aether"
description: "Comparaison des forums de discussion pair à pair d’Aether avec Bitsocial sur l’élection des modérateurs, le filtrage local, la preuve de travail et la durée de disponibilité des publications."
---

# Bitsocial et Aether

[Aether](https://getaether.net/) est une application de discussion pair à pair qui propose des forums thématiques, des fils de discussion et des votes. Comme [Seedit](/apps/seedit/), elle permet de créer une communauté sans demander d’espace d’hébergement à un opérateur de plateforme.

Une décision de modération n’a pas les mêmes effets dans les deux systèmes. Sur Aether, deux personnes peuvent avoir la même copie d’un fil et ne pas s’accorder sur les réponses à masquer. Sur Bitsocial, le nœud de la communauté décide dès le départ quelles réponses font partie du fil.

## Fonctionnement d’Aether

- **Réplication.** Les pairs d’Aether tentent de conserver une copie des textes récents du réseau, y compris les publications de forums que le lecteur n’a jamais ouverts. Ils échangent les modifications lors de la connexion. Chaque client construit sa propre vue des forums et des fils à partir de ces données communes. Voir la [présentation technique d’Aether](https://getaether.net/docs/tech/).
- **Identité et spam.** Les utilisateurs signent leurs contributions à l’aide d’une paire de clés. Chaque modification, même un vote, s’accompagne aussi d’une preuve de travail fondée sur Hashcash. Sa production demande du temps de calcul à l’expéditeur et les pairs la vérifient avant d’accepter la modification.
- **Conservation.** Le client [prévoit par défaut 180 jours](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) pour l’historique du réseau comme pour l’historique local. Lorsqu’un pair atteint sa limite de durée ou d’espace, il commence par supprimer les contenus dont la dernière activité est la plus ancienne.
- **Modération.** Le créateur du forum peut nommer des modérateurs. Leurs actions figurent dans un journal public et chaque lecteur peut désactiver un modérateur en local. Dans le [modèle de modération d’Aether](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337), les choix du lecteur priment sur les paramètres par défaut du forum.

## Différences

### Que se passe-t-il quand un modérateur supprime une réponse ?

![Aether — Le lecteur choisit (A voit la réponse, B la masque). Bitsocial — Retrait validé (A voit le retrait, B voit le retrait).](/img/diagrams/aether.svg)

Imaginons qu’un modérateur supprime une réponse hors sujet. Aether diffuse l’action de modération avec la discussion. La réponse est masquée pour un lecteur qui fait confiance à ce modérateur. Une personne qui l’a désactivé peut toujours la voir dans sa copie. Les deux peuvent rester sur le même forum.

Sur Bitsocial, le nœud de la communauté vérifie la demande signée du modérateur en fonction des rôles attribués par le propriétaire. S’il accepte la suppression, la communauté publie cette modification pour tout le monde. Une personne qui a enregistré la réponse d’origine peut encore en avoir une copie. Chaque application peut aussi filtrer ce qu’elle affiche. Voir [Modération locale](/local-moderation/).

### Qui choisit les modérateurs ?

Les [règles électorales d’Aether](https://getaether.net/docs/faq/voting_and_elections/) décrivent un scrutin permanent. Les contributeurs peuvent voter pour nommer ou révoquer un modérateur. Les votes sont publics et valables six mois. Le résultat détermine le réglage par défaut pour les lecteurs qui n’ont pas fait leur propre choix. L’[onglet Élections dans le code source publié du client](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) ne contient encore qu’un texte provisoire. La FAQ décrit la procédure prévue, mais cette version de l’onglet ne permet pas de voter.

Sur Bitsocial, le propriétaire choisit les modérateurs de sa communauté. Deux communautés aux équipes de modération différentes peuvent se disputer le même thème dans l’[annuaire](/directories/) d’une application. Si une autre communauté obtient le chemin `/s/funny` sur Seedit, les nouveaux visiteurs y arrivent. L’ancienne communauté conserve ses modérateurs, ses publications et son adresse.

### Où le spam est-il bloqué ?

Aether rend la publication en masse coûteuse en exigeant un travail de calcul pour chaque modification. Une fois qu’une publication a passé les contrôles du réseau, les pairs peuvent la copier même si leurs lecteurs la masquent. Sur Bitsocial, chaque communauté peut exécuter un [test](/custom-challenges/) différent avant qu’une publication n’entre dans son fil d’actualité. L’une peut demander un captcha et une autre consulter une liste d’auteurs autorisés. Les publications refusées restent exclues des données publiées par la communauté.

### Ce que chaque lecteur doit stocker

Grâce à la réplication à grande échelle d’Aether, un lecteur peut ouvrir un autre forum à partir de données déjà sur son disque. Une nouvelle installation doit donc aussi rattraper l’activité de nombreux forums auxquels le lecteur n’est pas abonné.

Un client Bitsocial récupère les communautés et les fils que le lecteur ouvre. Le nœud de la communauté et les pairs qui diffusent les contenus les lui fournissent. Chaque communauté fixe ses propres règles de conservation. Un forum d’images éphémères et un forum avec des années d’historique peuvent donc utiliser le même protocole. Pour les nouvelles publications, le nœud de la communauté doit être joignable. Voir [Où sont stockées les publications et combien de temps elles restent disponibles](/content-persistence/).

## État du projet

La dernière entrée du [journal des modifications du client de bureau](https://getaether.net/docs/changelog/) d’Aether est `2.0.0.dev.15` et date de novembre 2020. Le [dernier commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) sur la branche par défaut du client d’origine remonte à juillet 2021. On ignore combien de pairs échangent encore des publications.

## Comparaison

| Question                | Aether                                                                                                                               | Bitsocial                                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Catégorie               | Application de discussion pair à pair                                                                                                | Réseau de communautés pair à pair                                                                                   |
| Identité                | Paires de clés des utilisateurs                                                                                                      | Paires de clés Ed25519 pour les utilisateurs et les communautés                                                     |
| Ce que conserve un pair | Textes récents des différents forums                                                                                                 | Contenus des communautés qu’il lit ou qu’il aide à diffuser                                                         |
| Publication             | Les pairs échangent directement les modifications signées                                                                            | Le nœud de la communauté accepte ou refuse chaque publication                                                       |
| Lutte contre le spam    | Preuve de travail pour chaque modification                                                                                           | Tests choisis par chaque communauté                                                                                 |
| Modération              | Actions publiques que les lecteurs peuvent ignorer en local                                                                          | Les propriétaires attribuent les rôles et le nœud de la communauté applique les décisions                           |
| Conservation            | 180 jours par défaut, selon les limites locales                                                                                      | Chaque communauté fixe ses propres règles                                                                           |
| Navigateur              | Client de bureau avec pair intégré                                                                                                   | Nœud pair à pair dans un onglet du navigateur                                                                       |
| Principal compromis     | Les lecteurs peuvent choisir les modérateurs, mais les pairs copient aussi des discussions sans rapport avec leurs centres d’intérêt | Les lecteurs choisissent ce qu’ils téléchargent, mais les nouvelles publications dépendent du nœud de la communauté |
