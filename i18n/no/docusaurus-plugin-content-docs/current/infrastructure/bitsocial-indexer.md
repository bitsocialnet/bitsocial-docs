---
title: Bitsocial Indexer
description: "Bygg et søkbart arkiv over fellesskapene du velger."
sidebar_position: 6
---

# Bitsocial Indexer

Bygg et søkbart arkiv over fellesskapene du velger. Indekseringsverktøyet starter med en tom liste. Velg fellesskap du vil følge, og koble verktøyet til en [Bitsocial CLI](/developer-tools/cli/)-daemon.

## Slik fungerer et søk

Søkeroboten lagrer innlegg og svar i SQLite. Et søk spør den lokale kopien via API-et, så resultatene avhenger av hva operatøren har indeksert.

![En søkerobot fyller en SQLite-database som leverer søkeresultater via et API.](/img/diagrams/bitsocial-indexer.svg)

Et valgfritt nettgrensesnitt viser resultatene. To offentlige installasjoner bruker ulike lister og grensesnitt.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Kjør ditt eget indekseringsverktøy](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Oppsettsveiledning](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Kildekode](https://github.com/bitsocialnet/bitsocial-indexer)
