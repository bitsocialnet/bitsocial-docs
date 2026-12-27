---
title: Configuration matérielle
description: "Matériel pour un nœud complet Bitsocial, du profil ou de quelques forums sur Raspberry Pi à la communauté d’un million de commentaires."
---

# Configuration matérielle

Un nœud complet Bitsocial comporte deux processus, un démon [Kubo](https://github.com/ipfs/kubo) (IPFS) et un processus Node.js qui exécute le protocole. [`bitsocial-cli`](/developer-tools/cli/) et les applications de bureau de [5chan](/apps/5chan/) et [Seedit](/apps/seedit/) les lancent tous deux pour héberger un profil, quelques forums ou une grande communauté.

Il consomme bien moins qu’un nœud IPFS classique. Le contenu se limite au texte, chaque nœud ne stocke que ses communautés et les nœuds se trouvent via des trackers HTTP plutôt que via la DHT d’IPFS.

## En bref

| Contenu hébergé                                                                        | RAM   | CPU             | Stockage                                            | Exemples                                           |
| -------------------------------------------------------------------------------------- | ----- | --------------- | --------------------------------------------------- | -------------------------------------------------- |
| Un [profil](#profiles-and-desktop-apps) ou quelques petites communautés                | 2 Go  | 2 cœurs 64 bits | 16 Go, SSD de préférence                            | Raspberry Pi 4 ou 5 (2 Go minimum), plus petit VPS |
| Des dizaines de forums ou une communauté avec des dizaines de milliers de commentaires | 4 Go  | 4 cœurs         | SSD de 64 Go                                        | Raspberry Pi 5 (4 ou 8 Go) avec SSD, petit VPS     |
| Une communauté de plusieurs centaines de milliers à un million de commentaires         | 16 Go | 4 cœurs ou plus | SSD NVMe, environ 20 Go par million de commentaires | Ordinateur de bureau, mini PC ou VPS moyen         |

Les [applications de bureau](#profiles-and-desktop-apps) utilisent le même nœud. Le tableau vaut donc pour les communautés qu’elles hébergent. Ces recommandations indicatives reposent sur les mesures ci-dessous, avec une marge pour le système et la première publication après redémarrage, le moment le plus exigeant.

## Pourquoi ce nœud est plus léger qu’un nœud IPFS classique

Le README de Kubo recommande au moins 6 Go de RAM et 2 cœurs. La DHT Amino en utilise une bonne partie pour maintenir la table de routage et réannoncer chaque bloc stocké. Kubo estime ce coût à environ 1 Gio de RAM pour 20 millions d’éléments. Bitsocial se passe de DHT.

- **Des trackers à la place de la DHT.** Bitsocial configure Kubo pour envoyer les recherches et annonces de contenu uniquement aux trackers HTTP (`bitsocial-cli` en fournit six par défaut). Les fiches des communautés circulent via pubsub. Il n’y a ni table de routage ni balayage pour renouveler les annonces sur la DHT. Les trackers conservent les annonces 24 heures et le nœud les renouvelle. Voir [Protocole pair à pair](/peer-to-peer-protocol/).
- **Texte seul.** Une publication contient au plus 40 Ko de texte signé. Images et vidéos sont des liens externes. Le nœud ne stocke ni ne distribue de médias.
- **Ses propres communautés uniquement.** Le nœud conserve les communautés hébergées, pas tout le réseau. Chacune fixe sa [politique de conservation](/content-persistence/) des anciennes publications.
- **Nettoyage des pages.** Chaque mise à jour réécrit les pages de la communauté. Toutes les heures, `bitsocial-cli` lance le ramasse-miettes de Kubo pour supprimer les anciennes.

## Mesures

Les chiffres proviennent du nœud principal de l’équipe Bitsocial et du test d’un grand forum dans [pkc-js](https://github.com/pkcprotocol/pkc-js), la bibliothèque du protocole utilisée par chaque nœud. Les estimations pour Raspberry Pi reposent sur ces mesures de mémoire et de disque, sans essai direct sur Pi.

| Nœud                                                              | Mémoire de Node.js                         | Mémoire de Kubo | Disque                                                    |
| ----------------------------------------------------------------- | ------------------------------------------ | --------------- | --------------------------------------------------------- |
| Nœud principal, 75 communautés, trois jours après redémarrage     | Environ 630 Mo plus environ 115 Mo de swap | Environ 205 Mo  | Non mesuré                                                |
| Test, 2 000 fils et 62 298 commentaires, première publication     | Pic de 1,66 Go                             | Pic de 210 Mo   | Non mesuré                                                |
| Test, 33 000 fils et 1 020 719 commentaires, première publication | Pic de 6,4 Go                              | Pic de 914 Mo   | SQLite 1,9 Go, dépôt Kubo jusqu’à 15,5 Go avant nettoyage |

![Pic mémoire à la première publication — 62 298 commentaires (Node.js 1.66 GB, Kubo 210 MB), 1 020 719 commentaires (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

En octobre 2026, avec Kubo 0.43.1 et Node.js 22, les deux premiers cycles de publication ont pris 19,7 puis 3,7 secondes pour 62 298 commentaires. Pour un million, ils ont pris 18,9 minutes puis environ 5 minutes. Au démarrage, le nœud réinsère chaque commentaire dans Kubo et reconstruit toutes les pages. Après ce pic, la consommation de mémoire baisse.

## CPU

Deux cœurs 64 bits suffisent aux petits nœuds car Kubo et Node.js travaillent en parallèle. Un processeur plus rapide raccourcit surtout le délai avant que les lecteurs voient une nouvelle publication. À un million de commentaires, chaque cycle prenait plusieurs minutes. À cette échelle, préférez un ordinateur de bureau, un mini PC ou un VPS au Raspberry Pi.

## Stockage

L’espace utilisé augmente avec le nombre de commentaires conservés.

- **SQLite.** Une base par communauté, environ 2 Ko par commentaire.
- **Kubo.** Le dépôt contient les commentaires, les pages actuelles et les anciennes jusqu’au prochain nettoyage horaire.

Prévoyez environ 20 Go par million de commentaires, pics compris. Un forum qui supprime les anciens fils, par défaut après 48 heures sur 5chan, reste petit même en cas de forte activité.

Utilisez un SSD. Les petites écritures aléatoires incessantes de SQLite et Kubo sont lentes sur les cartes microSD et les usent. Sur Raspberry Pi, branchez un SSD USB 3 ou démarrez dessus. Sur Pi 5, un HAT NVMe convient aussi.

## Réseau et disponibilité

- **Débit.** Toute connexion haut débit permanente convient. Le trafic est textuel et comprend publications signées, votes et pages de publications. Le débit montant prime car les lecteurs téléchargent les pages du nœud. Lecteurs et [semeurs](/content-persistence/#who-keeps-posts-online) se partagent la charge à mesure que la communauté grandit.
- **Disponibilité.** Seul un nœud en ligne répond aux défis et accepte les nouvelles publications. Utilisez une machine toujours allumée.
- **Accessibilité.** Vérifiez avec `bitsocial reachability status` (`bitsocial-cli` 0.19.123 ou ultérieur) si les nœuds de bureau et navigateurs peuvent se connecter. `bitsocial reachability setup` redirige les ports via UPnP derrière un routeur et obtient un certificat reconnu des navigateurs. Les semeurs permettent aussi aux navigateurs de charger les communautés derrière des routeurs domestiques.

## Système d’exploitation

- Linux, macOS ou Windows 64 bits. Sur Raspberry Pi, utilisez Raspberry Pi OS 64 bits.
- Pour installer `bitsocial-cli` avec npm, utilisez [une version compatible de Node.js](https://github.com/bitsocialnet/bitsocial-cli#readme) (à partir de 22.23.5 pour 22.x, de 24.22.3 pour 24.x ou de 26.15.1). L’image Docker prend en charge `linux/amd64` et `linux/arm64`. Voir [Bitsocial CLI](/developer-tools/cli/).

## Profils et applications de bureau {#profiles-and-desktop-apps}

- **Profils.** Selon le projet [BSIP-14](https://bsips.bitsocial.net/bsip-14/), un profil est une communauté ordinaire où seul son auteur publie. C’est la plus petite unité hébergeable, donc la première ligne du tableau s’applique. Passer d’un RPC hébergé à son propre nœud de profil sur Raspberry Pi est la [porte de sortie](/flagship-bitsocial-app/#non-custodial-rpc) prévue par Bitsocial.
- **Applications de bureau.** Celles de 5chan et Seedit intègrent Kubo et exécutent le même nœud avec le même routage par trackers. Elles partagent les communautés ouvertes pendant leur exécution et demandent un peu plus de mémoire que `bitsocial-cli` pour la fenêtre. La communauté hébergée reste en ligne tant que l’application est ouverte. Si d’autres en dépendent, utilisez `bitsocial-cli` sur une machine toujours allumée.
