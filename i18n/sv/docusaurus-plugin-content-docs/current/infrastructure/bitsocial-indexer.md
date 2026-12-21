---
title: Bitsocial Indexer
description: "Bygg ett sökbart arkiv över de grupper du väljer."
sidebar_position: 6
---

# Bitsocial Indexer

Bygg ett sökbart arkiv över de grupper du väljer. Indexeringsverktyget börjar med en tom lista. Välj grupper att följa och anslut verktyget till en [Bitsocial CLI](/developer-tools/cli/)-demon.

## Så fungerar en sökning

Sökroboten sparar inlägg och svar i SQLite. En sökning frågar den lokala kopian via API:et, så resultaten beror på vad operatören har indexerat.

![En sökrobot fyller en SQLite-databas som levererar sökresultat via ett API.](/img/diagrams/bitsocial-indexer.svg)

Ett valfritt webbgränssnitt visar resultaten. Två offentliga installationer använder olika listor och gränssnitt.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Kör ditt eget indexeringsverktyg](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Installationsguide](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Källkod](https://github.com/bitsocialnet/bitsocial-indexer)
