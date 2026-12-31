---
title: 5chan
description: En serverlös, decentraliserad imageboard byggd på Bitsocial-protokollet där vem som helst kan skapa och äga boards.
sidebar_position: 1
---

# 5chan

5chan är en serverlös, adminlös och fullständigt decentraliserad imageboard som körs på Bitsocial-protokollet. Den följer den välbekanta katalogstrukturen från imageboards men inför decentraliserat ägande — vem som helst kan skapa en board, och flera boards kan konkurrera om samma katalogplats genom en röstningsmekanism.

## Nedladdningar

| Plattform  | Länk                                                                                 |
| ---------- | ------------------------------------------------------------------------------------ |
| Webb       | [5chan.app](https://5chan.app)                                                       |
| Webb (ENS) | `5chan.eth` via [Freedom Browser](https://freedom.baby/), Brave eller IPFS Companion |
| Dator      | Tillgänglig för Mac, Windows och Linux                                               |
| Mobil      | Tillgänglig för Android                                                              |

## Skärmbilder

**Katalog** — Bläddra bland miniatyrerna på tavlan Djur och natur. Varje bild öppnar en tråd.

[![Miniatyrer från djurtavlan på 5chan](/img/apps/5chan-catalog.png)](pathname:///img/apps/5chan-catalog.png)

**Tråd** — Följ det ursprungliga inlägget och svaren i en diskussion om fotografering.

[![Fotodiskussion på 5chan](/img/apps/5chan-thread.png)](pathname:///img/apps/5chan-thread.png)

## Så fungerar boards

5chan organiserar innehåll i boards med en klassisk kataloglayout (t.ex. `/b/`, `/g/`). Till skillnad från traditionella imageboards där en central administratör styr varje board kan vilken användare som helst skapa och fullt ut äga sin egen board på 5chan. När flera boards siktar på samma katalogplats konkurrerar de om den positionen; se [Kataloger](/directories/).

### Skapa en board

För att skapa en ny board behöver du köra `bitsocial-cli` som en peer-to-peer-nod. Det säkerställer att din board hostas decentraliserat utan att förlita sig på någon central server.

[Maskinvarukrav för att driva en gemenskap](/hardware-requirements/)

### Katalogtilldelningar

Varje katalogs kandidatboards listas i en `5chan-directories/5chan-<code>-directory.json`-fil i repositoriet [bitsocialnet/lists](https://github.com/bitsocialnet/lists), och en board går med i en katalog genom en pull request till den filen. 5chan kör också en omröstning för varje katalog med [`@bitsocial/pubsub-voting`](https://github.com/bitsocialnet/pubsub-voting): varje innehavare av ett 5chan Pass får en röst, och en röst på en board som inte finns på listan nominerar den. Omröstningarna körs på Ethereums huvudnät. Den board som har flest röster vinner katalogen, så länge den är online och uppfyller katalogens krav. Tills någon röstar i en katalog avgör ordningen som publicerats i dess fil.

## Interna detaljer

Under huven använder 5chan det delade klientlagret för Bitsocial-protokollet för sina
nätverksinteraktioner. Webbappen på 5chan.app kör som standard en Helia-nod i webbläsaren, så en
vanlig flik ansluter till nätverket som en peer: den läser in boards från andra peers och publicerar
över pubsub, utan någon centraliserad IPFS-gateway i innehållets väg. Se
[Peer-to-peer i webbläsaren](/browser-p2p/) för vad det innebär och vad en webbläsarnod fortfarande
inte kan göra.

## Länkar

- **GitHub**: [github.com/bitsocialnet/5chan](https://github.com/bitsocialnet/5chan)
- **Telegram**: [t.me/fivechandev](https://t.me/fivechandev)
- **Licens**: GPL-2.0-only
