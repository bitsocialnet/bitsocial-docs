---
title: Bitsocial Indexer
description: "Hozz létre kereshető archívumot a kiválasztott közösségekről."
sidebar_position: 6
---

# Bitsocial Indexer

Hozz létre kereshető archívumot a kiválasztott közösségekről. Az indexelő üres listával indul. Válaszd ki a követendő közösségeket, és csatlakoztasd az indexelőt egy [Bitsocial CLI](/developer-tools/cli/)-démonhoz.

## A keresés működése

A keresőrobot SQLite-ba menti a bejegyzéseket és válaszokat. A keresés ezt a helyi másolatot kérdezi le az API-n át, így a találatok az üzemeltető által indexelt tartalomtól függenek.

![A keresőrobot SQLite-adatbázist tölt fel, amely API-n át adja vissza a találatokat.](/img/diagrams/bitsocial-indexer.svg)

A találatok választható webes felületen jelennek meg. Két nyilvános példány eltérő listákat és felületeket használ.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Saját indexelő futtatása](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Beállítási útmutató](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Forráskód](https://github.com/bitsocialnet/bitsocial-indexer)
