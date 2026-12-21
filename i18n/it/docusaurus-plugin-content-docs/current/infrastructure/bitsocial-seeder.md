---
title: Bitsocial Seeder
description: "Mantieni accessibili le pagine delle comunità anche quando pochi lettori sono online da desktop."
sidebar_position: 5
---

# Bitsocial Seeder

Le app desktop condividono già le comunità che caricano. Un seeder dedicato su un server pubblico può fornire copie 24 ore su 24.

## Dietro un router domestico

Il browser potrebbe non riuscire a collegarsi direttamente al nodo del proprietario. Entrambi possono collegarsi a un seeder pubblico che serve le pagine e inoltra le verifiche richieste per pubblicare.

![Il nodo della comunità e il browser si collegano a un seeder pubblico.](/img/diagrams/bitsocial-seeder.svg)

Il nodo del proprietario continua a decidere quali post accettare. Se va offline, i lettori possono recuperare le copie condivise, ma i nuovi post devono attendere.

## Avvia un seeder

Il seeder riutilizza un demone Bitsocial locale o avvia quello incluso. Per un server dedicato si consiglia Docker Compose.

[Guida alla configurazione](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Codice sorgente](https://github.com/bitsocialnet/bitsocial-seeder)
