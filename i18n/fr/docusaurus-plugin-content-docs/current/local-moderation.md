---
title: Modération locale, pas interdictions mondiales
description: Ce que Bitsocial veut dire quand il dit que la modération reste locale.
---

# Modération locale, pas interdictions mondiales

Bitsocial n'est pas sans modération. Il s’agit d’une modération sans super-administrateur au niveau du protocole.

Les propriétaires communautaires fixent toujours des règles pour leurs propres espaces. Les applications décident toujours de ce qu’elles indexent, classent ou mettent en évidence. Ce que Bitsocial n'inclut pas, c'est une autorité mondiale qui peut confisquer une communauté ou effacer une identité du réseau lui-même.

Pour une présentation plus large en anglais simple de la propriété de la communauté, de la publication, des défis et des signatures des modérateurs, lisez [Une explication profane complète du protocole Bitsocial](./layman-protocol-explanation.md).

## Comment fonctionne la modération

- Un propriétaire de communauté peut modérer cette communauté
- Une application peut choisir ce qu'elle indexe ou affiche
- Un utilisateur peut passer à une autre communauté ou une autre application

Si une application vous filtre, une autre application peut toujours choisir de vous montrer. Si une communauté vous rejette, une autre communauté peut vous accepter ou vous pouvez créer la vôtre.

![Un message publié — Appli A → Post filtré, Appli B → Post visible](/img/diagrams/local-moderation.svg)

## Rôles et permissions de la communauté

Les valeurs `owner`, `admin` et `moderator` de `community.roles` accordent des droits effectifs dans une seule communauté. Avec pkc-js 0.0.101, le nœud applique ces contrôles aux publications signées reçues via pubsub.

| Action                                                                                                                  | Modérateur | Administrateur | Propriétaire |
| ----------------------------------------------------------------------------------------------------------------------- | ---------- | -------------- | ------------ |
| Modérer le contenu, notamment supprimer des publications, verrouiller des fils et approuver des publications en attente | Oui        | Oui            | Oui          |
| Modifier les propriétés publiques comme le titre, la description, les règles et les fonctionnalités                     | Non        | Oui            | Oui          |
| Modifier `community.roles`                                                                                              | Non        | Non            | Oui          |
| Modifier l’ancien champ `address`                                                                                       | Non        | Non            | Oui          |
| Modifier les paramètres privés `community.settings`, y compris la configuration des défis                               | Non        | Non            | Non          |

La modération utilise `createCommentModeration()` et les modifications publiques de la communauté passent par `createCommunityEdit()`. Ces deux types de publications signées suivent le protocole de défis de la communauté. Aucun rôle ne dispense automatiquement des défis, mais l’opérateur du nœud peut définir des exceptions par rôle.

Le contrôle des rôles authentifie le signataire. Un rôle peut viser une adresse d’auteur dérivée d’une clé ou un domaine. Celui-ci doit correspondre au nom déclaré par l’auteur et renvoyer à la clé de signature. Déclarer une adresse ne suffit pas pour obtenir ses droits.

### Rôles publics et contrôle de l’hébergement

Les paramètres privés `community.settings` se modifient avec `community.edit()` sur le nœud hôte, localement ou via un accès RPC privilégié au nœud. Ils comprennent la configuration effective des défis. La fiche publique `community.challenges` décrit seulement les défis configurés. Même un compte `owner` ne peut publier de modification des paramètres privés via pubsub.

Le rôle `owner` ne donne à lui seul ni la clé privée de la communauté ni accès au nœud hôte. Démarrer, arrêter ou supprimer la communauté hébergée relève aussi de la gestion du nœud. Les droits de modification locale de l’opérateur sont indépendants de l’entrée du compte sélectionné dans `community.roles`. Pour le contrôle des clés, voir [Identité et propriété de la communauté](./identity-and-ownership.md).

La restriction au propriétaire vise des champs précis, pas toute modification potentiellement destructrice. Dans la version 0.0.101, le contrôle explicite couvre `roles` et l’ancien champ `address`, mais pas le champ public plus récent `name`. Il ne garantit donc pas que toute propriété liée à l’identité soit réservée au propriétaire.

### Implémentation et historique

Les [contrôles de permissions de pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) et les [tests de modification des communautés](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) définissent ces limites. Les [tests de décembre 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) de Rinse12 distinguaient déjà les trois rôles. Rinse12 a confirmé dans le [ticket nº 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) la mise en œuvre de la modification des communautés à distance.

## Ce que Bitsocial évite

Bitsocial évite le point d'étranglement familier de la plate-forme où une entreprise contrôle :

- le graphe social
- la base de données de modération
- la surface de découverte
- l'espace de noms du compte

C’est ce point central qui transforme une décision politique en matière de produits en une interdiction à l’échelle du réseau.

## Le compromis pratique

La modération locale ne signifie pas que chaque application sera identique. Cela signifie que les conséquences de la modération restent limitées :

- les règles de la communauté s'appliquent à l'intérieur de cette communauté
- les règles de l'application s'appliquent à l'intérieur de cette application
- ni l’un ni l’autre ne devient automatiquement une loi protocolaire

C’est ce que « pas d’interdiction mondiale » tente de préserver.
