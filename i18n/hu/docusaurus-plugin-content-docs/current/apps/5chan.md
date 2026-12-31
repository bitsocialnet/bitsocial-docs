---
title: 5chan
description: Szerver nélküli, decentralizált imageboard a Bitsocial protokollra építve, ahol bárki létrehozhat és birtokolhat táblákat.
sidebar_position: 1
---

# 5chan

Az 5chan egy szerver nélküli, adminisztrátor nélküli, teljesen decentralizált imageboard, amely a Bitsocial protokollon fut. Az ismerős imageboard-könyvtárszerkezetet követi, de decentralizált tulajdonlást vezet be – bárki létrehozhat táblát, és több tábla is versenghet ugyanazért a könyvtárhelyért egy szavazási mechanizmuson keresztül.

## Letöltések

| Platform  | Link                                                                                                |
| --------- | --------------------------------------------------------------------------------------------------- |
| Web       | [5chan.app](https://5chan.app)                                                                      |
| Web (ENS) | `5chan.eth` a [Freedom Browser](https://freedom.baby/), a Brave vagy az IPFS Companion segítségével |
| Asztali   | Elérhető Mac, Windows és Linux rendszerekre                                                         |
| Mobil     | Elérhető Androidra                                                                                  |

## Képernyőképek

**Katalógus** — Böngéssz az Állatok és természet tábla bélyegképei között. Minden kép egy témát nyit meg.

[![Az 5chan állatos táblájának bélyegképei](/img/apps/5chan-catalog.png)](pathname:///img/apps/5chan-catalog.png)

**Téma** — Kövesd az eredeti bejegyzést és a válaszokat egy fotós beszélgetésben.

[![Fotós beszélgetés az 5chanen](/img/apps/5chan-thread.png)](pathname:///img/apps/5chan-thread.png)

## Hogyan működnek a táblák

Az 5chan klasszikus könyvtárelrendezés szerint (például `/b/`, `/g/`) rendezi táblákba a tartalmat. A hagyományos imageboardokkal ellentétben, ahol egy központi adminisztrátor felügyel minden táblát, itt bármelyik felhasználó létrehozhat saját táblát, amely teljes egészében az övé marad. Ha több tábla ugyanarra a könyvtárhelyre pályázik, versenyeznek az adott pozícióért; lásd: [Címtárak](/directories/).

### Tábla létrehozása

Új tábla létrehozásához a `bitsocial-cli` eszközt peer-to-peer csomópontként kell futtatnia. Így a tábla decentralizált módon érhető el, anélkül hogy bármilyen központi szerverre támaszkodna.

[Közösség üzemeltetésének hardverkövetelményei](/hardware-requirements/)

### Címtár-hozzárendelések

Az egyes címtárak jelölt tábláit a [bitsocialnet/lists](https://github.com/bitsocialnet/lists) tároló egy-egy `5chan-directories/5chan-<code>-directory.json` fájlja sorolja fel, és egy tábla az adott fájlhoz beküldött pull requesttel csatlakozik egy címtárhoz. Az 5chan emellett minden címtárhoz szavazási versenyt is futtat a [`@bitsocial/pubsub-voting`](https://github.com/bitsocialnet/pubsub-voting) segítségével: minden 5chan Pass-birtokos egy szavazattal rendelkezik, és egy nem listázott táblára leadott szavazat jelöli az adott táblát. A versenyek az Ethereum főhálózatán futnak. A legtöbb szavazatot kapott tábla nyeri el a címtárat, feltéve, hogy online van, és megfelel a címtár követelményeinek. Amíg egy címtárban senki sem szavaz, a fájljában közzétett sorrend dönt.

## Belső működés

A motorháztető alatt az 5chan a közös Bitsocial protokoll kliensrétegét használja a hálózati
kommunikációhoz. Az 5chan.app webalkalmazása alapértelmezés szerint Helia csomópontot futtat a
böngészőben, így egy szokásos böngészőfül peerként csatlakozik a hálózathoz: más peerektől tölti be a
táblákat, és pubsubon keresztül publikál, központi IPFS-átjáró nélkül a tartalom útvonalában. A
[böngészős peer-to-peer](/browser-p2p/) oldal írja le, hogy ez mivel jár, és mit nem tud továbbra sem
egy böngészőben futó csomópont.

## Linkek

- **GitHub**: [github.com/bitsocialnet/5chan](https://github.com/bitsocialnet/5chan)
- **Telegram**: [t.me/fivechandev](https://t.me/fivechandev)
- **Licenc**: GPL-2.0-only
