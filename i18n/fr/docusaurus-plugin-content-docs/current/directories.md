---
title: Répertoires
description: Comment les applications Bitsocial permettent aux communautés de se disputer un nom de sujet au lieu de le réserver à celui qui l'a revendiqué en premier.
---

# Répertoires

Sur Reddit, un nom comme `r/opensource` ne peut appartenir qu'à une seule communauté, et celui qui la contrôle le garde. Si ses modérateurs font des choix que les utilisateurs désapprouvent, la seule alternative est de lancer `r/opensource2`. La nouvelle communauté démarre avec zéro abonné, alors que la plupart des personnes abonnées à `r/opensource` s'intéressaient à l'open source, pas à cette équipe de modération en particulier.

Les applications Bitsocial évitent ce problème grâce aux **répertoires**. Un répertoire est un nom de sujet, comme `opensource`, que les communautés se disputent. La route courte associée à ce nom ouvre la communauté qui se classe actuellement en tête, si bien qu'une meilleure communauté peut reprendre le nom sans demander la permission à quiconque.

## Fonctionnement

1. **Un code de répertoire est un nom de sujet.** Seedit utilise des routes comme `/s/funny`. 5chan utilise des chemins d'imageboard comme `/g/`.
2. **Les communautés concourent en tant que candidates.** Chaque répertoire possède une liste de communautés candidates, chacune avec sa propre adresse exacte, par exemple `funny-posting.bso`.
3. **La candidate la mieux classée remporte la route.** Ouvrir `/s/funny` affiche la gagnante actuelle.
4. **Perdre ne supprime rien.** Une communauté qui n'est pas gagnante conserve son adresse, ses publications et ses abonnés, et chacun peut toujours l'ouvrir directement.

## Le nom est une porte d'entrée, pas une identité

Un code de répertoire n'est qu'une route de découverte. Tout ce qui est durable pointe vers une communauté précise :

![/s/funny — Avant A, Après B. Abonnement actuel — A.](/img/diagrams/directory-switch.svg)

- S'abonner depuis `/s/funny` revient à s'abonner à l'adresse exacte de la gagnante actuelle. Le code de répertoire lui-même n'est jamais enregistré comme abonnement.
- Les liens vers les publications utilisent toujours l'adresse exacte de la communauté, de sorte qu'un ancien lien ne peut pas se mettre à pointer vers une autre communauté quand la gagnante change.
- Quand la gagnante change, Seedit ne touche pas aux abonnements existants et demande à chaque abonné s'il veut passer à la nouvelle gagnante, garder les deux ou conserver la communauté actuelle. Le basculement automatique est un réglage facultatif, à activer répertoire par répertoire, et chaque basculement automatique affiche une notification permettant de l'annuler. Ces propositions suivent l'ordre publié décrit plus bas, et non les votes.

Une communauté concurrente ne prend donc les abonnements de personne. Elle remporte le nom : les nouveaux visiteurs arrivent chez elle. Ceux qui préféraient l'ancienne communauté la gardent.

## Pourquoi pas le principe du premier arrivé

- **Pas de squat.** Détenir un bon nom ne suffit pas. Une communauté doit rester la meilleure candidate pour ce nom.
- **Aucun administrateur n'attribue les noms.** Une attribution par un administrateur recréerait le veto central que Bitsocial est conçu pour supprimer.
- **Les concurrents gardent un accès au public.** Une communauté rivale vise le même nom au lieu de repartir de zéro sous un nom moins bon.
- **Les clients s'accordent sur la gagnante.** Seedit applique partout les mêmes règles, si bien que les clients qui ont compté les mêmes votes affichent la même gagnante. Ils peuvent diverger brièvement pendant que de nouveaux votes se propagent. Seedit ne remplace pas la gagnante par une autre candidate simplement parce qu'elle est temporairement injoignable depuis la connexion d'un utilisateur. Une application qui ne compte pas les votes utilise l'ordre publié.

## Comment les gagnantes sont désignées aujourd'hui

Les candidates sont publiées sous forme de fichiers JSON dans le dépôt [bitsocialnet/lists](https://github.com/bitsocialnet/lists), un fichier par répertoire, et une communauté rejoint un répertoire via une pull request sur son fichier. Les votes désignent ensuite la gagnante. Tant que personne n'a voté dans un répertoire, c'est l'ordre publié dans son fichier qui décide.

- **5chan** organise un scrutin par répertoire avec [`@bitsocial/pubsub-voting`](https://github.com/bitsocialnet/pubsub-voting). Les clients échangent des bulletins signés via libp2p gossipsub et calculent eux-mêmes le décompte, sans aucun serveur chargé de compter les votes. Pour voter, il faut détenir un 5chan Pass, un jeton non transférable, et chaque détenteur dispose d'une voix. Voter pour un board qui n'est pas encore listé revient à le proposer comme candidat. Les scrutins se déroulent sur le réseau principal d'Ethereum. Le board qui a le plus de votes remporte le répertoire, à condition d'être en ligne et de remplir les exigences du répertoire.
- **Seedit** classe les candidates d'un répertoire par score, puis par date d'ajout, puis par adresse. Chaque fichier de répertoire porte un numéro de révision, et toute modification de ses candidates ou de sa gagnante publie une nouvelle révision. Cet ordre publié ne décide de la route courte que tant que personne n'a voté dans le répertoire. Ensuite, c'est la communauté qui a le plus de votes qui gagne. Les abonnements par défaut et les propositions de changement de communauté suivent toujours l'ordre publié. Le vote fonctionne comme sur 5chan, mais nécessite Seedit Gold, lui aussi un jeton non transférable.

Pour compter les votes, une application doit exécuter son propre nœud pair-à-pair. Si elle se connecte plutôt à un nœud séparé, comme le font par défaut les applications de bureau, elle utilise l'ordre publié.

## Protocole ou application ?

Les répertoires ne font pas partie de PKC, la couche peer-to-peer qui stocke et transporte les communautés. Ils relèvent d'une convention que les clients appliquent au-dessus de cette couche, aux côtés des listes par défaut et de la recherche ; voir [Découverte de contenu](./content-discovery.md). Un client peut lire les mêmes fichiers de répertoire, publier les siens ou se passer complètement des répertoires, et les utilisateurs peuvent toujours ouvrir n'importe quelle communauté par son adresse.
