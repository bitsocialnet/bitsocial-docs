---
title: Bitsocial Indexer
description: "Ndërto një arkiv të kërkueshëm të komuniteteve që zgjedh."
sidebar_position: 6
---

# Bitsocial Indexer

Ndërto një arkiv të kërkueshëm të komuniteteve që zgjedh. Indeksuesi nis me një listë bosh. Zgjidh komunitetet për t’u ndjekur dhe lidhe indeksuesin me një shërbim [Bitsocial CLI](/developer-tools/cli/).

## Si funksionon kërkimi

Roboti i kërkimit ruan postimet dhe përgjigjet në SQLite. Kërkimi shqyrton kopjen lokale përmes API-së, ndaj rezultatet varen nga përmbajtja që ka indeksuar operatori.

![Një robot furnizon një bazë të dhënash SQLite që ofron rezultate kërkimi përmes një API-je.](/img/diagrams/bitsocial-indexer.svg)

Një ndërfaqe opsionale uebi shfaq rezultatet. Dy instalime publike përdorin lista dhe ndërfaqe të ndryshme.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Nis indeksuesin tënd](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Udhëzues konfigurimi](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Kodi burimor](https://github.com/bitsocialnet/bitsocial-indexer)
