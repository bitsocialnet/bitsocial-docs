---
title: Où vivent les publications et combien de temps elles durent
description: Pourquoi les publications Bitsocial sont signées et adressées par contenu, mais ne sont pas conservées indéfiniment par chaque nœud, qui les maintient en ligne et comment les archives gardent les anciens contenus lisibles.
---

# Où vivent les publications et combien de temps elles durent

Bitsocial ne stocke pas chaque publication sur une blockchain ou dans la base de données d'une entreprise. Le
nœud de chaque communauté conserve ses publications, les lecteurs et seeders aident à les servir, et quiconque
veut un enregistrement permanent peut en garder un. Les conserver pour toujours est **facultatif, pas obligatoire** :
le protocole n'impose pas à chaque participant de stocker l'historique de tout le réseau.

Cette page précise ce que cela signifie, car « non stocké indéfiniment » se confond facilement avec « disparu »
ou « faites-moi confiance ».

## L'authenticité et la disponibilité sont deux questions distinctes

Une publication pose deux questions :

1. **Est-elle authentique ?** Cet auteur l'a-t-il écrite et cette communauté l'a-t-elle acceptée ?
2. **Est-elle encore en ligne ?** Quelqu'un peut-il la récupérer aujourd'hui ?

Bitsocial répond à la première par la cryptographie, non par la confiance. Chaque publication est signée par la
paire de clés de son auteur et, une fois acceptée, est stockée sous un identifiant de contenu (CID), le hash de ses
octets exacts. Toute personne qui la récupère peut vérifier elle-même signature et hash. Un nœud, routeur,
passerelle ou archive ne peut modifier son texte ni fabriquer une publication d'autrui sans faire échouer ce contrôle.

La seconde question concerne qui en conserve une copie, et c'est la seule partie non garantie.

## Qui maintient les publications en ligne {#who-keeps-posts-online}

- **Le nœud de la communauté.** Le nœud du propriétaire accepte les publications et les garde dans sa base de
  données tant que la communauté les conserve. Cette copie existe toujours tant que la communauté fonctionne.
  Voir [Protocole peer-to-peer](/peer-to-peer-protocol/).
- **Les lecteurs.** Les applications de bureau comme l'application Electron 5chan seedent les communautés qu'elles
  chargent pendant leur exécution ; les communautés populaires sont donc servies par de nombreux pairs, comme les
  torrents populaires. Un onglet peut mettre en cache et valider du contenu lorsqu'il est ouvert, mais n'est pas un
  hôte durable.
- **Les seeders.** [`bitsocial-seeder`](https://github.com/bitsocialnet/bitsocial-seeder) permet à chacun d'apporter
  une capacité permanente depuis un VPS ou une machine disponible. Il épingle les dernières pages et mises à jour,
  et rend chargeables dans un navigateur les communautés derrière un routeur domestique.
- **Les archiveurs.** N'importe qui peut explorer des communautés et conserver tout ce qu'il voit. Les archives sont
  des services ordinaires construits sur le réseau, non un rôle spécial du protocole.

## Quand le nœud d'une communauté passe hors ligne

Une communauté dont le nœud passe hors ligne n'est ni supprimée ni bannie. Elle devient **en lecture seule et
réactivable** :

![Nœud hors ligne → Envoi suspendu. Pair source → Copies lisibles](/img/diagrams/offline.svg)

- **En lecture seule.** Les pairs qui seedent la communauté continuent de servir son dernier état, si bien qu'on
  peut toujours la lire. Personne ne peut y publier, car seul le nœud de la communauté accepte les publications.
- **Réactivable.** Le propriétaire peut relancer le nœud à tout moment avec la même clé et les mêmes données, et la
  communauté reprend là où elle s'était arrêtée. Personne d'autre ne peut le faire, et personne ne peut empêcher le
  propriétaire de le faire.

Aujourd'hui, l'état en lecture seule est limité dans le temps. L'adresse d'une communauté mène à son dernier état
par un enregistrement signé, valable 48 heures après sa dernière publication par le nœud. Les pairs peuvent relayer
cet enregistrement, mais pas le renouveler. Une fois qu'il a expiré, la communauté ne se charge plus par son
adresse tant que le nœud du propriétaire n'est pas revenu, même si les publications encore seedées restent
récupérables par leur CID. Ces 48 heures sont une valeur par défaut du logiciel, non une limite du protocole, et
[une valeur par défaut plus longue est en discussion](https://github.com/pkcprotocol/pkc-js/discussions/742).

La succession est un ajout ultérieur possible. Une communauté dotée d'un nom `.bso` est identifiée par ce nom, et
le propriétaire du nom peut le faire pointer vers la clé d'un nouveau nœud. Si le nom est détenu par un multisig,
ses copropriétaires pourraient déplacer la communauté vers un nouveau nœud une fois le nœud d'origine disparu. Ce
processus n'a pas encore été testé.

## Les communautés choisissent leur propre rétention

La durée de conservation des anciennes publications relève du propriétaire, pas du protocole. Certaines communautés
veulent des années d'historique ; d'autres sont faites pour oublier : les boards 5chan sont des imageboards où les
fils quittent le board, passent dans une archive, puis sont purgés du nœud après un délai (48 heures par défaut).
Une communauté peut aussi se passer totalement d'archive.

Le même protocole permet ces deux usages parce que la rétention est la règle de chaque communauté, non un coût que
chaque nœud doit payer.

## Pourquoi ne pas tout conserver pour toujours ?

Un réseau qui oblige chaque nœud à conserver chaque publication pour toujours doit le financer :

- **Les blockchains** font stocker tout l'historique à chaque nœud complet ; les besoins augmentent avec l'activité
  et publier coûte généralement des frais.
- **Le stockage payant**, comme le loyer de stockage de Farcaster, fait payer l'utilisateur pour son historique et
  supprime les publications les plus anciennes au-delà de ce qui est payé. Voir [Bitsocial et Farcaster](/comparisons/farcaster/).
- **Les serveurs centraux** gardent tout, mais seulement tant qu'une entreprise le veut, selon ses règles.

Les médias sociaux n'ont pas besoin d'un registre mondial. L'ordre à la milliseconde des publications A et B importe
peu et les vieux messages sont rarement lus. Bitsocial laisse chaque nœud ne garder que ses communautés, ce qui rend
l'hébergement abordable sur un ordinateur portable, [un Raspberry Pi](/hardware-requirements/) ou un petit VPS. Voir [Pourquoi pas une blockchain ?](/peer-to-peer-protocol/#why-not-a-blockchain)

## Le compromis

Si personne ne conserve une copie, une publication peut devenir indisponible. Son CID ne change jamais, mais n'est
qu'une adresse : le contenu reste récupérable seulement tant qu'au moins un nœud le sert. Si le nœud d'une communauté
disparaît définitivement sans qu'un lecteur, seeder ou archive ait gardé ses publications, elles sont perdues.

C'est le coût honnête de l'absence de registre mondial, et celui déjà payé par les grandes plateformes quand comptes,
serveurs ou entreprises disparaissent. Avec Bitsocial, conserver quelque chose ne demande l'autorisation de personne.

## Conserver ce qui compte

- **Faites tourner vous-même le nœud de communauté.** Le propriétaire qui le maintient actif conserve l'historique
  selon les réglages de rétention de la communauté.
- **Seedez.** Laisser une application de bureau ouverte ou faire tourner `bitsocial-seeder` maintient les communautés
  accessibles aux autres.
- **Archivez.** Les archives indépendantes gardent les vieux fils lisibles et recherchables lorsqu'une communauté les
  abandonne. [5archive.org](https://5archive.org) archive les boards 5chan et
  [seeditarchive.org](https://seeditarchive.org) les communautés Seedit. Tous deux sont open source : chacun peut
  lancer un miroir ou une archive concurrente.

Chaque publication archivée restant signée, une archive ne peut réécrire discrètement les propos de quelqu'un : le
lecteur vérifie sa signature comme pour une publication en ligne.
