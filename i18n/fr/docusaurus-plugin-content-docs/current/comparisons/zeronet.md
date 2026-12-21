---
title: "Bitsocial et ZeroNet"
description: "Comparaison de ZeroNet et de son forum ZeroTalk avec Bitsocial sur l’hébergement par les pairs, les droits de publication, la lutte contre le spam et les effets d’une déconnexion du propriétaire."
---

# Bitsocial et ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) permet aux visiteurs d’un site de télécharger ses fichiers les uns auprès des autres et de les fournir au visiteur suivant. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) est un forum fondé sur ce réseau, avec des fils de discussion, des réponses et des votes positifs, comme sur [Seedit](/apps/seedit/).

Sur ZeroTalk comme sur Bitsocial, les lecteurs peuvent contribuer à maintenir une discussion en ligne. Que se passe-t-il si le nœud du propriétaire se déconnecte ? Sur ZeroTalk, les auteurs déjà autorisés peuvent continuer à publier via d’autres pairs. Sur Bitsocial, les lecteurs peuvent encore diffuser des copies, mais les nouvelles réponses doivent attendre le retour du nœud de la communauté.

## Fonctionnement de ZeroNet

- **Sites.** L’adresse d’un site dérive d’une clé publique. Le propriétaire signe un fichier `content.json` qui répertorie les fichiers du site et leurs empreintes. Les pairs vérifient la signature et les empreintes avant d’accepter une mise à jour. ZeroNet utilise les formats d’adresse et de signature de Bitcoin sans inscrire les sites ni leurs mises à jour sur la blockchain de Bitcoin. Voir la [FAQ de ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Recherche de pairs.** Le client ZeroNet local demande aux trackers BitTorrent quels pairs diffusent le site. Il télécharge les fichiers auprès de ces pairs, les fournit aux autres visiteurs et récupère les modifications au fil des mises à jour du site. Le navigateur ouvre l’interface web du client local.
- **Auteurs multiples.** Le propriétaire du site peut autoriser d’autres clés à signer des fichiers dans certains répertoires. Les [règles du site relatives aux contenus des utilisateurs](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) peuvent imposer des restrictions sur les noms et la taille des fichiers, préciser quels émetteurs de certificats accepter et bloquer certains auteurs.
- **Messages du forum.** Sur [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk), chaque auteur dispose d’un répertoire contenant un fichier `data.json`. Lorsqu’une personne répond, son client [écrit et publie la mise à jour](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Les pairs peuvent vérifier eux-mêmes la signature et le certificat de l’auteur au regard des règles du forum.

## Différences

### Qui accepte une réponse ?

![ZeroTalk — Auteur → Fichier signé → Les pairs vérifient. Bitsocial — Auteur → Réponse signée → Le nœud vérifie.](/img/diagrams/zeronet.svg)

Le propriétaire d’un forum ZeroTalk fixe les règles à l’avance. Une fois que l’auteur a obtenu un certificat auprès d’un émetteur reconnu, ni l’émetteur ni le propriétaire du site n’ont à signer chaque réponse. Les pairs qui disposent des règles du site peuvent accepter directement le nouveau fichier de l’auteur. Le propriétaire garde la maîtrise des modifications du site lui-même, y compris du choix des émetteurs de confiance.

Sur Bitsocial, l’auteur signe sa réponse et l’envoie au nœud de la communauté. Ce nœud vérifie la publication, exécute le test prévu par la communauté et décide d’inclure ou non la réponse. Les autres pairs peuvent diffuser le résultat, mais relayer les contenus d’une communauté ne les autorise pas à accepter des publications en son nom. Voir [Protocole pair à pair](/peer-to-peer-protocol/).

### Lutte contre le spam

L’[exemple de configuration de ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) accepte les certificats de `zeroid.bit` et de `kxoid.bit` et accorde par défaut 20 000 octets à chaque auteur. Les règles peuvent accorder davantage d’espace à un auteur ou l’exclure entièrement. Les nouveaux venus ont besoin d’un émetteur reconnu par le site, même si de nombreux pairs diffusent le forum. Les autres sites ZeroNet peuvent choisir des règles différentes.

Les utilisateurs de Bitsocial peuvent générer une paire de clés en local. Chaque responsable de communauté peut exécuter son propre code avant d’accepter une publication. Une communauté peut par exemple demander de résoudre un captcha lors de la première publication et en dispenser les personnes qui ont déjà participé. Voir [Tests antispam personnalisés](/custom-challenges/).

### Ce qui reste en ligne

Un pair ZeroNet conserve une copie locale du site, y compris le code qui en assure l’affichage. Un visiteur peut rouvrir hors ligne les pages téléchargées. Un nouveau visiteur a toujours besoin d’un pair joignable qui possède les fichiers.

Sur Bitsocial, la communauté et l’application sont distinctes. [5chan](/apps/5chan/) et Seedit peuvent afficher la même communauté avec des mises en page différentes. Si le nœud de la communauté s’arrête, les pairs peuvent diffuser la dernière version publiée tant que son enregistrement signé reste valide. Après son expiration, un lecteur qui dispose de l’identifiant de contenu d’une publication peut encore la récupérer si un pair l’a conservée. Voir [Où sont stockées les publications et combien de temps elles restent disponibles](/content-persistence/).

### Navigateur

Dans la configuration habituelle de ZeroNet, un client distinct tourne sur l’ordinateur du visiteur. Les applications Bitsocial peuvent exécuter un nœud pair à pair dans un onglet du navigateur. Sur ordinateur, les utilisateurs peuvent aussi contribuer à diffuser les contenus des communautés qu’ils lisent. Voir [Le pair à pair dans le navigateur](/browser-p2p/).

## État du projet

Le [dernier commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) sur la branche par défaut du dépôt d’origine de ZeroNet date du 25 janvier 2021. Cette comparaison porte sur ce client et sur l’exemple d’origine de ZeroTalk. Les projets dérivés comme [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) ont leur propre historique de développement.

## Comparaison

| Question                        | ZeroNet et ZeroTalk                                                                                         | Bitsocial                                                                                     |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Catégorie                       | Sites web pair à pair, dont des forums                                                                      | Réseau de communautés pair à pair                                                             |
| Identité                        | Clés du site et, sur ZeroTalk, clés certifiées des auteurs                                                  | Paires de clés Ed25519 pour les utilisateurs et les communautés                               |
| Stockage des publications       | Fichiers des auteurs copiés par les pairs qui diffusent le site                                             | Nœud de la communauté et pairs qui diffusent ses contenus                                     |
| Qui accepte les publications ?  | Chaque pair vérifie les règles signées du site                                                              | Le nœud de la communauté                                                                      |
| Lutte contre le spam            | Émetteurs reconnus, limites sur les fichiers et exclusions sur ZeroTalk                                     | Chaque communauté choisit ses propres tests                                                   |
| Nœud du propriétaire hors ligne | Les auteurs certifiés peuvent encore publier via les pairs                                                  | Les pairs peuvent diffuser des copies, mais les nouvelles publications doivent attendre       |
| Navigateur                      | Interface web fournie par un client local                                                                   | Nœud pair à pair dans un onglet du navigateur                                                 |
| Principal compromis             | La publication reste possible sans le propriétaire, mais les nouveaux venus dépendent d’un émetteur reconnu | Contrôles flexibles pour chaque publication, mais le nœud de la communauté doit être en ligne |
