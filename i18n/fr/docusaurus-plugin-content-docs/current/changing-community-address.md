---
title: Changer l'adresse d'une communauté
description: Ce que deviennent les publications existantes et les lecteurs quand une communauté reçoit un nom, en change ou l'abandonne.
---

# Changer l'adresse d'une communauté

Changer l'adresse d'une communauté ne supprime pas ses publications. En revanche, remplacer un nom par un autre masque les publications faites sous l'ancien nom. La communauté peut donc sembler vide alors que toutes ses publications sont encore dans sa base de données.

L'adresse d'une communauté est son nom, par exemple `cooking.bso`, ou sa clé publique si elle n'a pas de nom. La clé publique reste la même quel que soit le nom. Changer le nom et changer l'adresse sont une seule et même action.

## Ce que deviennent les publications existantes

| Changement                                                  | Publications antérieures au changement                                                                  |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Ajouter un premier nom : de la clé publique à `cooking.bso` | Restent visibles                                                                                        |
| Remplacer le nom : de `cooking.bso` à `recipes.bso`         | Les publications écrites pour `cooking.bso` sont masquées                                               |
| Revenir à l'ancien nom : de `recipes.bso` à `cooking.bso`   | Les publications écrites pour `cooking.bso` reviennent, celles écrites pour `recipes.bso` sont masquées |
| Abandonner le nom : de `cooking.bso` à la clé publique      | Restent visibles                                                                                        |

Les publications masquées ne comptent plus non plus dans le nombre de réponses et les statistiques de la communauté. Les publications faites avant que la communauté ait un nom restent visibles dans tous les cas.

## Pourquoi un nouveau nom masque les anciennes publications

Chaque publication porte la signature cryptographique de son auteur, et cette signature couvre le nom de la communauté pour laquelle elle a été écrite. Les applications rejettent une publication signée pour un nom lorsqu'elle apparaît dans une communauté qui porte un autre nom. Le nœud de la communauté écarte donc ces publications.

Le propriétaire ne peut pas mettre à jour les anciennes publications, car seuls leurs auteurs peuvent les signer. Quand une communauté n'a pas de nom, il n'y a aucun nom à comparer. Les applications vérifient alors sa clé publique.

## Ce qui change pour les lecteurs

- **Les personnes qui ouvrent la communauté par son ancien nom** ne suivent pas le changement. Leur application refuse les mises à jour qui portent le nouveau nom, et elles ne peuvent plus publier sous l'ancien nom. Elles doivent ouvrir la communauté par son nouveau nom ou par sa clé publique.
- **Les personnes qui l'ouvrent par sa clé publique** suivent le changement automatiquement.

## Avant de changer l'adresse

1. **Choisissez le nom tôt.** Vous pouvez ajouter un premier nom sans risque à tout moment. Le remplacer masque toutes les publications faites sous ce nom.
2. **Faites d'abord pointer le nouveau nom vers votre communauté.** Indiquez la clé publique de la communauté dans l'enregistrement `bitsocial` du nom. Tant que cet enregistrement n'est pas correct, personne ne peut ouvrir la communauté par le nouveau nom.
3. **Annoncez la nouvelle adresse** pendant que la communauté est encore lisible à l'ancienne.
4. **Restez propriétaire de l'ancien nom.** Vous en aurez besoin si vous voulez revenir en arrière, et personne d'autre ne pourra l'utiliser pour une autre communauté.

Le changement peut se faire sur le nœud qui héberge la communauté, ou depuis un compte qui a le rôle `owner`. Voir [Rôles et permissions dans une communauté](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Si vos publications ont disparu

Si la communauté semble vide après un changement de nom, il y a deux façons de faire revenir les publications :

- **Revenir à l'ancien nom.** Les publications faites sous ce nom réapparaissent, et celles faites sous le nom plus récent sont masquées.
- **Abandonner le nom et utiliser la clé publique.** Les publications faites sous tous les noms de la communauté s'affichent ensemble. Il faut alors ouvrir la communauté par sa clé publique.

## Passer de `.eth` à `.bso`

C'est le seul changement d'adresse qui peut entraîner la suppression de publications. `cooking.eth` et `cooking.bso` étaient autrefois traités comme un même nom. Ce sont maintenant des noms distincts, qui peuvent avoir des propriétaires différents.

La première fois qu'une communauté démarre avec pkc-js 0.0.169 ou une version ultérieure, une mise à niveau unique de la base de données supprime définitivement les publications écrites pour tout nom `.eth` qui n'est pas le nom actuel de la communauté, ainsi que toutes leurs réponses.

Le nœud supprime sa propre sauvegarde dès que la mise à niveau a réussi. Pour garder une copie de ces publications, arrêtez le nœud et copiez vous-même la base de données de la communauté avant la mise à niveau.

La mise à niveau supprime aussi les modifications et les actions de modération faites sous ces noms, y compris les bannissements d'auteurs. Vérifiez ensuite vos bannissements et prononcez-les à nouveau si nécessaire.

Les changements de nom suivants ne relancent pas cette suppression.

## Référence technique

Les règles exactes, y compris les codes d'erreur et la vérification des enregistrements, se trouvent dans la documentation de pkc-js sur les [noms et adresses](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
