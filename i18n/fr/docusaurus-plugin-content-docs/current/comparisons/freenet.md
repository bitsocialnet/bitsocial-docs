---
title: "Bitsocial et Freenet"
description: "Comparaison de Freenet et de sa messagerie River avec Bitsocial sur l’hébergement, la modération, la confidentialité et les personnes habilitées à accepter les messages en l’absence du créateur d’un salon."
---

# Bitsocial et Freenet

[Freenet](https://freenet.org/) est un réseau pair à pair qui permet d’exécuter des applications. Dans sa messagerie de groupe, [River](https://github.com/freenet/river), chaque salon a un propriétaire, des membres et des règles. Les pairs de Freenet stockent les données du salon et vérifient les nouveaux messages. Les membres peuvent donc continuer à discuter lorsque le créateur est hors ligne. Sur Bitsocial aussi, de nombreux pairs peuvent diffuser les publications d’une communauté, mais seul le nœud de cette communauté peut en accepter une nouvelle. **Bitsocial a fait ce choix pour que chaque communauté puisse appliquer tout contrôle anti-spam qu’elle sait programmer.**

![Les pairs de River vérifient les messages quand le propriétaire est hors ligne. Le nœud Bitsocial applique les contrôles de la communauté. S’il s’arrête, les publications sont suspendues et les pairs peuvent continuer à diffuser des copies.](/img/diagrams/freenet.svg)

Deux projets ont porté le nom de Freenet. Cette page présente le réseau initialement appelé Locutus, qui a pris le nom de Freenet en 2023. L’ancien réseau de publication anonyme poursuit son activité sous le nom d’[Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Fonctionnement de Freenet

- **Contrats.** Une application définit ses données et leurs règles de modification dans un petit programme WebAssembly appelé contrat. Les pairs qui stockent des copies exécutent le même code pour vérifier et fusionner les mises à jour. Freenet n’utilise pas de blockchain et une modification dans un salon ne nécessite pas l’accord du reste du réseau. Voir [Fonctionnement de River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Salons.** Chaque salon River a son propre contrat. Celui-ci contient les paramètres signés par le propriétaire, la liste des membres, les exclusions et un nombre limité de messages récents. Les [contrôles des messages](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) vérifient chaque message à l’aide de la clé de son auteur. Un utilisateur a une identité distincte dans chaque salon.
- **Admission.** Les membres peuvent inviter d’autres personnes. Les propriétaires de salons publics peuvent aussi activer l’[admission ouverte](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Un nouvel arrivant peut alors soumettre une preuve de travail pour être admis à titre provisoire. Le salon limite le nombre d’auteurs provisoires et de messages de ces auteurs qu’il conserve.
- **Modération.** Les invitations forment un arbre au sommet duquel se trouve le propriétaire. Si un membre invite un ami qui invite ensuite deux autres personnes, le premier membre peut exclure n’importe laquelle de ces trois personnes. River parle de [modération par arbre d’invitations](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Différences

### Que se passe-t-il quand l’hôte se déconnecte ?

Imaginons que le créateur d’un salon éteigne son ordinateur portable pour le week-end. Un membre déjà admis dans le salon River peut encore envoyer un message. Tant que les pairs disposent des données du salon, ils peuvent vérifier la signature du membre et appliquer eux-mêmes les règles du salon. La modification d’un paramètre réservé au propriétaire exige toujours sa signature.

Sur Bitsocial, le propriétaire peut aussi laisser son portable éteint s’il exécute le nœud de la communauté ailleurs. Si le nœud lui-même s’arrête, la communauté passe en lecture seule. Les pairs peuvent continuer à diffuser la dernière version publiée tant que son enregistrement signé est valide. Ils ne peuvent ni renouveler cet enregistrement ni accepter de réponses. Voir [Où sont stockées les publications et combien de temps elles restent disponibles](/content-persistence/).

### Qui peut changer les règles de publication ?

Le propriétaire d’un salon River peut modifier les paramètres prévus par le contrat, comme le nombre de messages récents à conserver. Ajouter un nouveau mode d’admission est un changement plus important. Tous les pairs qui valident les données du salon doivent pouvoir contrôler les mêmes justificatifs. Le contrat doit donc définir comment les vérifier.

Sur Bitsocial, le responsable peut modifier le [défi](/custom-challenges/) sur le nœud de la communauté. Par exemple, [SpamBlocker](../anti-spam/spamblocker.md) peut laisser passer une réponse sans interrompre la conversation et demander à quelqu’un qui publie le même lien à répétition de résoudre un CAPTCHA. Le service peut faire évoluer sa détection du spam sans que chaque pair ait à apprendre à calculer le score de risque.

**Pourquoi suspendre les publications quand le nœud est hors ligne ?** Un pair peut vérifier la signature du message d’hier. Il ne peut pas déterminer si la réponse d’aujourd’hui satisfait à un contrôle anti-spam privé. Une application Freenet pourrait exiger une approbation signée par un service. Ce service devrait alors lui aussi être en ligne pour chaque nouvelle approbation.

Les communautés Bitsocial peuvent ainsi suivre le rythme du Web2 à mesure que les techniques de spam évoluent. Chaque responsable peut améliorer les contrôles et simplifier la tâche des auteurs de bonne foi sans mettre à jour le protocole.

### Qui décide des réponses qui apparaissent sur votre profil ?

Dans River, les pairs peuvent vérifier si le message d’un membre respecte les règles du salon. Sur Bitsocial, même le profil d’une seule personne peut être une communauté. D’après le projet de norme [BSIP-14](https://bsips.bitsocial.net/bsip-14/), si vous activez les réponses sur votre profil, vous choisissez les contrôles à appliquer. Le nœud de votre profil peut accepter des réponses même si votre téléphone est éteint. Si ce nœud se déconnecte, personne ne peut ajouter de réponse.

### Adhésion et confidentialité

Toute personne qui connaît l’adresse d’un salon River public peut en lire les messages. Pour écrire, il faut être admis. Dans un salon privé, River chiffre les messages, le nom du salon et les pseudonymes des membres. Les pairs qui stockent le salon voient encore le nombre de membres, qui a invité qui et l’heure approximative d’envoi des messages. Voir le [modèle de confidentialité de River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Les communautés Bitsocial sont publiques. Un lecteur peut s’abonner dans une application sans rejoindre une liste de membres et un auteur peut tenter de publier immédiatement. Même lorsqu’une communauté réserve la publication aux auteurs d’une liste d’autorisation, chacun peut lire les publications acceptées. Le propriétaire attribue les [rôles de modération](/local-moderation/) indépendamment de la personne qui a invité chacun dans la communauté.

### Navigateur

L’interface web de River peut se connecter à un [pair Freenet local](https://freenet.org/quickstart/). La [démo en ligne](https://freenet.org/try/) évite toute installation grâce à un pair exploité par l’équipe de Freenet. Dans ce cas, l’opérateur héberge aussi la session de l’utilisateur.

Une application Bitsocial peut exécuter le pair dans un onglet ordinaire du navigateur. Elle peut récupérer des publications auprès d’autres pairs et publier directement dans la communauté via pubsub. Voir [Le pair à pair dans le navigateur](/browser-p2p/).

## Comparaison

| Question                       | Freenet et River                                                                    | Bitsocial                                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Catégorie                      | Plateforme d’applications pair à pair avec messagerie de groupe                     | Réseau de communautés pair à pair                                                                |
| Identité                       | Une clé de membre distincte par salon River                                         | Paires de clés des utilisateurs utilisables dans plusieurs communautés                           |
| Stockage des publications      | Messages récents dans les données du salon répliquées par les pairs de Freenet      | Nœud de la communauté et pairs qui diffusent ses contenus                                        |
| Qui accepte les mises à jour ? | Les pairs qui exécutent le contrat du salon                                         | Le nœud de la communauté                                                                         |
| Créateur hors ligne            | Les membres peuvent continuer à discuter tant que des pairs hébergent le salon      | La publication reste possible si le nœud de la communauté reste en ligne                         |
| Lutte contre le spam           | Invitations ou preuve de travail et limites pour les membres provisoires            | Chaque communauté choisit ses propres tests                                                      |
| Modération                     | Les membres peuvent exclure toute personne de leur branche de l’arbre d’invitations | Les propriétaires attribuent les rôles de modération                                             |
| Confidentialité                | Salons publics et salons privés chiffrés                                            | Communautés publiques                                                                            |
| Navigateur                     | Interface web reliée à un pair local ou hébergé par un tiers                        | Nœud pair à pair dans un onglet du navigateur                                                    |
| Principal compromis            | Aucun hôte dédié au salon, mais les pairs doivent pouvoir vérifier les mêmes règles | Contrôles personnalisés pour chaque publication, mais la communauté a besoin d’un nœud joignable |
