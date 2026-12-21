---
title: Bitsocial Indexer
description: "Créez une archive consultable des communautés de votre choix."
sidebar_position: 6
---

# Bitsocial Indexer

Créez une archive consultable des communautés de votre choix. L’indexeur démarre avec une liste vide. Choisissez les communautés à suivre et connectez-le à un démon [Bitsocial CLI](/developer-tools/cli/).

## Fonctionnement de la recherche

Le robot enregistre les messages et réponses dans SQLite. Les recherches interrogent cette copie locale via l’API et les résultats dépendent donc du contenu indexé par l’opérateur.

![Un robot alimente une base SQLite qui fournit des résultats de recherche via une API.](/img/diagrams/bitsocial-indexer.svg)

Une interface web facultative affiche les résultats. Deux instances publiques utilisent des listes et des interfaces différentes.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Lancer votre propre indexeur](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Guide de configuration](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Code source](https://github.com/bitsocialnet/bitsocial-indexer)
