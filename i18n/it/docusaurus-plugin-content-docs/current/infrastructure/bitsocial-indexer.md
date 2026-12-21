---
title: Bitsocial Indexer
description: "Crea un archivio consultabile delle comunità che scegli."
sidebar_position: 6
---

# Bitsocial Indexer

Crea un archivio consultabile delle comunità che scegli. L’indicizzatore parte da un elenco vuoto. Scegli le comunità da seguire e collegalo a un demone [Bitsocial CLI](/developer-tools/cli/).

## Come funziona la ricerca

Il crawler salva post e risposte in SQLite. La ricerca interroga la copia locale tramite l’API, quindi i risultati dipendono da cosa ha indicizzato il gestore.

![Un crawler alimenta un database SQLite che fornisce i risultati di ricerca tramite un’API.](/img/diagrams/bitsocial-indexer.svg)

Un’interfaccia web facoltativa mostra i risultati. Due istanze pubbliche usano elenchi e interfacce diversi.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Avvia il tuo indicizzatore](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Guida alla configurazione](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Codice sorgente](https://github.com/bitsocialnet/bitsocial-indexer)
