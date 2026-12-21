---
title: Bitsocial Seeder
description: "Gardez les pages des communautés accessibles même quand peu de lecteurs sont connectés sur ordinateur."
sidebar_position: 5
---

# Bitsocial Seeder

Les applications de bureau partagent déjà les communautés qu’elles chargent. Un seeder dédié sur un serveur public peut fournir des copies en permanence.

## Derrière un routeur domestique

Le navigateur ne peut pas toujours joindre directement le nœud du propriétaire. Les deux peuvent se connecter à un seeder public qui fournit les pages et relaie les défis de publication.

![Le nœud de la communauté et le navigateur se connectent à un seeder public.](/img/diagrams/bitsocial-seeder.svg)

Le nœud du propriétaire décide toujours des messages à accepter. Hors ligne, il laisse les lecteurs consulter les copies partagées, mais les nouveaux messages doivent attendre.

## Lancer un seeder

Le seeder réutilise un démon Bitsocial local ou lance celui fourni. Docker Compose est recommandé sur un serveur dédié.

[Guide de configuration](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Code source](https://github.com/bitsocialnet/bitsocial-seeder)
