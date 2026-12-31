---
title: 5chan
description: En serverløs, desentralisert bildetavle bygget på Bitsocial-protokollen der hvem som helst kan opprette og eie tavler.
sidebar_position: 1
---

# 5chan

5chan er en serverløs bildetavle uten administrator, fullstendig desentralisert og drevet av Bitsocial-protokollen. Den følger den velkjente katalogstrukturen fra bildetavler, men innfører desentralisert eierskap – hvem som helst kan opprette en tavle, og flere tavler kan konkurrere om den samme katalogplassen gjennom en avstemningsmekanisme.

## Nedlastinger

| Plattform | Lenke                                                                                |
| --------- | ------------------------------------------------------------------------------------ |
| Web       | [5chan.app](https://5chan.app)                                                       |
| Web (ENS) | `5chan.eth` via [Freedom Browser](https://freedom.baby/), Brave eller IPFS Companion |
| Desktop   | Tilgjengelig for Mac, Windows og Linux                                               |
| Mobil     | Tilgjengelig for Android                                                             |

## Skjermbilder

**Katalog** — Bla gjennom tavlen Dyr og natur via miniatyrbilder. Hvert bilde åpner en tråd.

[![Miniatyrbilder fra dyretavlen på 5chan](/img/apps/5chan-catalog.png)](pathname:///img/apps/5chan-catalog.png)

**Tråd** — Følg det opprinnelige innlegget og svarene i en diskusjon om fotografering.

[![Fotodiskusjon på 5chan](/img/apps/5chan-thread.png)](pathname:///img/apps/5chan-thread.png)

## Slik fungerer tavler

5chan organiserer innhold i tavler med et klassisk katalogoppsett (f.eks. `/b/`, `/g/`). I motsetning til tradisjonelle bildetavler, der én sentral administrator styrer hver tavle, lar 5chan hvilken som helst bruker opprette og eie sin egen tavle fullt ut. Når flere tavler sikter mot den samme katalogplassen, konkurrerer de om plasseringen; se [Kataloger](/directories/).

### Opprette en tavle

For å opprette en ny tavle må du kjøre `bitsocial-cli` som en peer-to-peer-node. Slik blir tavlen din hostet på en desentralisert måte, uten å være avhengig av noen sentral server.

[Maskinvarekrav for å drifte et fellesskap](/hardware-requirements/)

### Katalogtildelinger

Kandidattavlene for hver katalog står i en fil `5chan-directories/5chan-<code>-directory.json` i depotet [bitsocialnet/lists](https://github.com/bitsocialnet/lists), og en tavle blir med i en katalog gjennom en pull request til den filen. 5chan kjører også en avstemning for hver katalog med [`@bitsocial/pubsub-voting`](https://github.com/bitsocialnet/pubsub-voting): hver innehaver av et 5chan Pass får én stemme, og en stemme på en tavle som ikke står på listen, nominerer den. Avstemningene kjører på Ethereums hovednett. Tavlen med flest stemmer vinner katalogen, så lenge den er på nett og oppfyller katalogens krav. Inntil noen stemmer i en katalog, er det rekkefølgen publisert i katalogens fil som avgjør.

## Under panseret

5chan bruker det delte klientlaget for Bitsocial-protokollen til nettverkskommunikasjonen sin.
Nettappen på 5chan.app kjører som standard en Helia-node i nettleseren, slik at en helt vanlig fane
blir med i nettverket som en peer: den henter tavler fra andre peers og publiserer over pubsub, uten
en sentralisert IPFS-gateway i innholdsbanen. Se [Nettleser-P2P](/browser-p2p/) for hva det
innebærer, og hva en nettlesernode fortsatt ikke kan gjøre.

## Lenker

- **GitHub**: [github.com/bitsocialnet/5chan](https://github.com/bitsocialnet/5chan)
- **Telegram**: [t.me/fivechandev](https://t.me/fivechandev)
- **Lisens**: GPL-2.0-only
