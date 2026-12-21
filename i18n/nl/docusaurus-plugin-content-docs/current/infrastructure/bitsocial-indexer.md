---
title: Bitsocial Indexer
description: "Bouw een doorzoekbaar archief van de groepen die je kiest."
sidebar_position: 6
---

# Bitsocial Indexer

Bouw een doorzoekbaar archief van de groepen die je kiest. De indexeerder begint met een lege lijst. Kies groepen om te volgen en verbind de indexeerder met een [Bitsocial CLI](/developer-tools/cli/)-daemon.

## Hoe zoeken werkt

De crawler slaat berichten en reacties op in SQLite. Een zoekopdracht doorzoekt die lokale kopie via de API. De resultaten hangen dus af van wat de beheerder heeft geïndexeerd.

![Een crawler vult een SQLite-database die zoekresultaten via een API levert.](/img/diagrams/bitsocial-indexer.svg)

Een optionele webinterface toont de resultaten. Twee openbare installaties gebruiken verschillende lijsten en interfaces.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Draai je eigen indexeerder](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Installatiegids](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Broncode](https://github.com/bitsocialnet/bitsocial-indexer)
