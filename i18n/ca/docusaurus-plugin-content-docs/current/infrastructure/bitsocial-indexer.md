---
title: Bitsocial Indexer
description: "Crea un arxiu amb cercador de les comunitats que triïs."
sidebar_position: 6
---

# Bitsocial Indexer

Crea un arxiu amb cercador de les comunitats que triïs. L’indexador comença amb una llista buida. Tria les comunitats que seguirà i connecta’l a un dimoni de [Bitsocial CLI](/developer-tools/cli/).

## Com funciona la cerca

El rastrejador desa publicacions i respostes a SQLite. La cerca consulta la còpia local mitjançant l’API, de manera que els resultats depenen del que ha indexat l’operador.

![Un rastrejador alimenta una base de dades SQLite que ofereix resultats de cerca mitjançant una API.](/img/diagrams/bitsocial-indexer.svg)

Una interfície web opcional mostra els resultats. Dues instàncies públiques fan servir llistes i interfícies diferents.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Executa el teu indexador](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Guia de configuració](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Codi font](https://github.com/bitsocialnet/bitsocial-indexer)
