---
title: "Bitsocial et Usenet"
description: "Comparaison des groupes de discussion Usenet avec les communautés Bitsocial sur la création d’un groupe, la modération des réponses et la disponibilité des discussions en cas de panne d’un serveur."
---

# Bitsocial et Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) est un réseau public de discussion organisé en groupes thématiques appelés groupes de discussion. Deux personnes peuvent lire le même fil et se répondre via des serveurs de nouvelles différents. Dans une application Bitsocial comme [Seedit](/apps/seedit/), les lecteurs peuvent aussi obtenir des copies d’un fil auprès de différents pairs.

La différence apparaît quand quelqu’un répond. Dans un groupe de discussion sans modération, plusieurs serveurs peuvent accepter de nouvelles publications indépendamment les uns des autres. Sur Bitsocial, chaque réponse est soumise au nœud de la communauté pour approbation.

## Fonctionnement d’Usenet

- **Groupes de discussion.** Le lecteur se connecte à un serveur de nouvelles et voit les groupes que celui-ci propose. Les logiciels de lecture et les serveurs utilisent le [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) pour échanger des publications appelées articles.
- **Fils de discussion.** Chaque article possède un `Message-ID` unique. L’[en-tête `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) d’une réponse énumère les identifiants des articles précédents pour que les logiciels de lecture puissent reconstituer la conversation.
- **Diffusion.** Les serveurs [relaient les articles](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) vers d’autres serveurs intéressés par ces groupes. Un serveur peut recevoir le même article par plusieurs chemins et utiliser son identifiant pour éliminer les doublons.
- **Modération.** Dans un groupe modéré, les articles sont soumis à un [modérateur](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) pour approbation avant leur diffusion. Les serveurs peuvent aussi filtrer les articles localement, même dans les groupes sans modération.

## Différences

### Créer un groupe

Imaginons que vous souhaitiez créer un groupe consacré à la réparation de vieux postes de radio. Vous pouvez l’ajouter à votre propre serveur de nouvelles. Un [message de contrôle `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) demande aux autres serveurs de le créer à leur tour. Chaque opérateur [décide de donner suite ou non à la demande](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Les lecteurs dont le serveur ne propose pas le groupe doivent trouver un autre moyen d’y accéder.

Sur Bitsocial, vous créez une [paire de clés pour la communauté](/identity-and-ownership/), démarrez le nœud de la communauté et partagez son adresse. Les lecteurs peuvent y accéder directement, même si aucune application ne la répertorie dans un [annuaire](/directories/).

### Qui peut bloquer le spam ?

![Groupe non modéré — A affiche la pub, B masque la pub. Bitsocial — Le nœud refuse la pub, A sans pub, B sans pub.](/img/diagrams/usenet.svg)

Si un serveur Usenet filtre une publicité pour un magasin de radios, les lecteurs d’un autre serveur peuvent encore la voir. Dans un groupe modéré, le modérateur peut refuser la publicité avant qu’elle ne circule.

Une communauté Bitsocial peut appliquer un [test](/custom-challenges/) à chaque réponse, par exemple un captcha pour les personnes qui publient pour la première fois. Si le nœud refuse la réponse, elle n’entre jamais dans le fil de la communauté. Les [modérateurs](/local-moderation/) peuvent aussi supprimer des publications par la suite.

### Quand un serveur passe hors ligne

Si votre fournisseur d’accès à Usenet cesse son activité, vous pouvez continuer à publier via un autre serveur qui propose le groupe et autorise la publication. Il peut manquer des articles dans les anciens fils. Les serveurs peuvent fixer des [durées de conservation](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) différentes pour un même groupe.

Si le nœud d’une communauté Bitsocial se déconnecte, toute la communauté passe en lecture seule. Les pairs peuvent [continuer à diffuser la dernière version](/content-persistence/) tant que son enregistrement signé est valide. Le propriétaire peut redémarrer le nœud sur une autre machine avec la même clé et les mêmes données.

## Comparaison

| Question                      | Usenet                                                                                     | Bitsocial                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| Catégorie                     | Groupes de discussion publics sur des serveurs de nouvelles interconnectés                 | Réseau de communautés pair à pair                                           |
| Identité du groupe            | Un nom commun aux serveurs                                                                 | Une paire de clés de la communauté                                          |
| Comment trouver les groupes ? | Groupes proposés par le serveur du lecteur                                                 | Adresses directes et annuaires des applications                             |
| Stockage des publications     | Copies sur les serveurs participants                                                       | Nœud de la communauté et pairs qui diffusent ses contenus                   |
| Qui accepte les réponses ?    | Les serveurs qui autorisent la publication, après approbation dans les groupes modérés     | Le nœud de la communauté                                                    |
| Lutte contre le spam          | Filtres des serveurs et modération facultative du groupe                                   | Chaque communauté choisit ses propres tests                                 |
| Pannes                        | Les lecteurs peuvent passer à un autre serveur qui propose le groupe                       | Les nouvelles publications attendent le retour du nœud de la communauté     |
| Principal compromis           | Plusieurs moyens de publier, mais les serveurs peuvent afficher des historiques différents | Des règles de publication communes, mais un nœud précis doit être joignable |
