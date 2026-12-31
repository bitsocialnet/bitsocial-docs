---
title: 5chan
description: Et serverløst, decentraliseret imageboard bygget på Bitsocial-protokollen, hvor alle kan oprette og eje boards.
sidebar_position: 1
---

# 5chan

5chan er et serverløst, administratorløst og fuldt decentraliseret imageboard, der kører på Bitsocial-protokollen. Det følger den velkendte katalogstruktur fra imageboards, men tilføjer decentraliseret ejerskab — alle kan oprette et board, og flere boards kan konkurrere om den samme plads i kataloget gennem en afstemningsmekanisme.

## Downloads

| Platform  | Link                                                                                 |
| --------- | ------------------------------------------------------------------------------------ |
| Web       | [5chan.app](https://5chan.app)                                                       |
| Web (ENS) | `5chan.eth` via [Freedom Browser](https://freedom.baby/), Brave eller IPFS Companion |
| Desktop   | Tilgængelig til Mac, Windows og Linux                                                |
| Mobil     | Tilgængelig til Android                                                              |

## Skærmbilleder

**Katalog** — Gennemse tavlen Dyr og natur via miniaturebilleder. Hvert billede åbner en tråd.

[![Miniaturebilleder fra dyretavlen på 5chan](/img/apps/5chan-catalog.png)](pathname:///img/apps/5chan-catalog.png)

**Tråd** — Følg det oprindelige opslag og svarene i en diskussion om fotografering.

[![Fotodiskussion på 5chan](/img/apps/5chan-thread.png)](pathname:///img/apps/5chan-thread.png)

## Sådan fungerer boards

5chan organiserer indhold i boards ved hjælp af et klassisk katalogopsæt (f.eks. `/b/`, `/g/`). I modsætning til traditionelle imageboards, hvor en central administrator styrer hvert board, lader 5chan enhver bruger oprette og fuldt ud eje sit eget board. Når flere boards sigter mod den samme plads i kataloget, konkurrerer de om positionen; se [Kataloger](/directories/).

### Sådan opretter du et board

For at oprette et nyt board skal du køre `bitsocial-cli` som en peer-to-peer-node. Det sikrer, at dit board hostes decentraliseret uden at læne sig op ad nogen central server.

[Hardwarekrav til drift af et fællesskab](/hardware-requirements/)

### Tildeling af katalogpladser

Hvert katalogs kandidat-boards står i en fil `5chan-directories/5chan-<code>-directory.json` i repositoriet [bitsocialnet/lists](https://github.com/bitsocialnet/lists), og et board tilslutter sig et katalog via en pull request til den fil. 5chan afholder desuden en afstemning for hvert katalog med [`@bitsocial/pubsub-voting`](https://github.com/bitsocialnet/pubsub-voting): Hver indehaver af et 5chan Pass har én stemme, og en stemme på et board, der ikke er på listen, nominerer det. Afstemningerne kører på Ethereums mainnet. Det board, der har flest stemmer, vinder kataloget, så længe det er online og opfylder katalogets krav. Indtil nogen stemmer i et katalog, afgør den offentliggjorte rækkefølge i dets fil det.

## Interne detaljer

Under motorhjelmen bruger 5chan det fælles klientlag i Bitsocial-protokollen til sine
netværksinteraktioner. Webappen på 5chan.app kører som standard en Helia-node i browseren, så en
helt almindelig fane tilslutter sig netværket som peer: den henter boards fra andre peers og
publicerer over pubsub, uden en centraliseret IPFS-gateway i indholdsstien. Se
[Peer-to-peer i browseren](/browser-p2p/) for, hvad det indebærer, og hvad en browsernode fortsat
ikke kan.

## Links

- **GitHub**: [github.com/bitsocialnet/5chan](https://github.com/bitsocialnet/5chan)
- **Telegram**: [t.me/fivechandev](https://t.me/fivechandev)
- **Licens**: GPL-2.0-only
