---
title: Bitsocial Indexer
description: "Opbyg et søgbart arkiv over de fællesskaber, du vælger."
sidebar_position: 6
---

# Bitsocial Indexer

Opbyg et søgbart arkiv over de fællesskaber, du vælger. Indekseringsværktøjet starter med en tom liste. Vælg de fællesskaber, du vil følge, og forbind værktøjet til en [Bitsocial CLI](/developer-tools/cli/)-dæmon.

## Sådan fungerer en søgning

Crawleren gemmer opslag og svar i SQLite. En søgning forespørger den lokale kopi via API’et, så resultaterne afhænger af, hvad operatøren har indekseret.

![En crawler fylder en SQLite-database, som leverer søgeresultater via et API.](/img/diagrams/bitsocial-indexer.svg)

En valgfri webgrænseflade viser resultaterne. To offentlige installationer bruger forskellige lister og grænseflader.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Kør din egen indeksering](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Opsætningsvejledning](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Kildekode](https://github.com/bitsocialnet/bitsocial-indexer)
