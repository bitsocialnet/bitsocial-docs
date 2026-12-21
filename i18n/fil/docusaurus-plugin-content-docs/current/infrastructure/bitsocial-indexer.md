---
title: Bitsocial Indexer
description: "Bumuo ng archive na mahahanapan ng mga post mula sa mga komunidad na pipiliin mo."
sidebar_position: 6
---

# Bitsocial Indexer

Bumuo ng archive na mahahanapan ng mga post mula sa mga komunidad na pipiliin mo. Walang laman ang listahan ng indexer sa simula. Pumili ng mga komunidad na susundan at ikonekta ang indexer sa isang [Bitsocial CLI](/developer-tools/cli/) daemon.

## Paano gumagana ang paghahanap

Iniimbak ng crawler ang mga post at sagot sa SQLite. Sinusuri ng paghahanap ang lokal na kopyang iyon sa pamamagitan ng API, kaya nakadepende ang mga resulta sa na-index ng operator.

![Pinupuno ng crawler ang isang SQLite database na nagbibigay ng mga resulta sa pamamagitan ng API.](/img/diagrams/bitsocial-indexer.svg)

Makikita ang mga resulta sa opsiyonal na web interface. Magkaiba ang mga listahan at interface ng dalawang pampublikong instalasyon.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Patakbuhin ang sarili mong indexer](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Gabay sa pag-setup](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Source code](https://github.com/bitsocialnet/bitsocial-indexer)
