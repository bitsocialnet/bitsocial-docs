---
title: Hardverkövetelmények
description: "Egy teljes Bitsocial-csomópont erőforrásigénye a Raspberry Pi-n futó profiltól vagy néhány fórumtól az egymillió hozzászólásos közösségig."
---

# Hardverkövetelmények

A teljes Bitsocial-csomópont két folyamatból áll, a [Kubo](https://github.com/ipfs/kubo) (IPFS) démonból és a protokollt futtató Node.js-folyamatból. Mindkettőt elindítja a [`bitsocial-cli`](/developer-tools/cli/), illetve a [5chan](/apps/5chan/) és a [Seedit](/apps/seedit/) asztali alkalmazás is, akár egy profilnak, akár néhány fórumnak vagy nagy közösségnek ad otthont a csomópont.

Jóval kevesebb erőforrást igényel egy átlagos IPFS-csomópontnál. A tartalom csak szöveg, a csomópont csak a saját közösségeit tárolja, a többieket pedig az IPFS DHT helyett HTTP-követőkön keresztül találja meg.

## Gyors áttekintés

| Tárolt tartalom                                                   | RAM   | CPU            | Tárhely                                         | Példák                                                 |
| ----------------------------------------------------------------- | ----- | -------------- | ----------------------------------------------- | ------------------------------------------------------ |
| Egy [profil](#profiles-and-desktop-apps) vagy néhány kis közösség | 2 GB  | 2 mag, 64 bit  | 16 GB, lehetőleg SSD                            | Raspberry Pi 4 vagy 5 (legalább 2 GB), a legkisebb VPS |
| Több tucat fórum vagy egy közösség több tízezer hozzászólással    | 4 GB  | 4 mag          | 64 GB SSD                                       | Raspberry Pi 5 (4 vagy 8 GB) SSD-vel, kis VPS          |
| Egy közösség több százezer vagy akár egymillió hozzászólással     | 16 GB | legalább 4 mag | NVMe SSD, kb. 20 GB egymillió hozzászólásonként | Asztali gép, mini PC vagy közepes VPS                  |

Az [asztali alkalmazások](#profiles-and-desktop-apps) ugyanezt a csomópontot futtatják, így a táblázat az ott tárolt közösségekre is érvényes. Az ajánlások az alábbi méréseken alapulnak, tartalékot hagyva az operációs rendszernek és a legnagyobb terheléssel járó első közzétételnek az újraindítás után. Ezek nem merev korlátok.

## Miért kisebb az igénye egy átlagos IPFS-csomóponténál?

A Kubo README fájlja legalább 6 GB RAM-ot és 2 processzormagot ajánl. Ennek nagy része az Amino DHT útválasztási táblájához és minden tárolt blokk ismételt bejelentéséhez kell a DHT-ban (a Kubo becslése szerint kb. 1 GiB RAM húszmillió elemenként). A Bitsocial egyáltalán nem használ DHT-t.

- **Követők DHT helyett.** A Kubo egyedi útválasztása csak HTTP-követőknek küldi a tartalomkereséseket és bejelentéseket (a `bitsocial-cli` alapból hatot használ). A közösségi rekordok pubsub útján terjednek. Nincs DHT-útválasztási tábla és tömeges újrabejelentés a DHT-ban. A követők 24 órán át tárolják a bejelentéseket, így a csomópont újra bejelenti a kínált tartalmat. Lásd a [peer-to-peer protokollt](/peer-to-peer-protocol/).
- **Csak szöveg.** A bejegyzés legfeljebb 40 KB aláírt szöveg. A képek és videók külső hivatkozások, így a csomópont nem tárol és nem szolgál ki médiafájlokat.
- **Csak saját közösségek.** A csomópont csak a nála működő közösségeket tárolja. A régi bejegyzések megőrzési idejét [a közösség szabályzata](/content-persistence/) határozza meg.
- **Takarítás.** Minden frissítés újraírja a közösség oldalait. A `bitsocial-cli` óránként elindítja a Kubo szemétgyűjtőjét a régiek törlésére.

## Mérési eredmények

Az ajánlások a Bitsocial csapat fő csomópontjának adataiból és a minden csomóponton futó [pkc-js](https://github.com/pkcprotocol/pkc-js) protokollkönyvtár nagy fórumot vizsgáló tesztjéből származnak. Raspberry Pi-n még nem végeztek közvetlen mérést. A becslések a memória- és tárhelyhasználaton alapulnak.

| Csomópont                                                  | Node.js-memória                    | Kubo-memória | Lemez                                                |
| ---------------------------------------------------------- | ---------------------------------- | ------------ | ---------------------------------------------------- |
| Fő, 75 közösség, három nappal újraindítás után             | kb. 630 MB és kb. 115 MB cserehely | kb. 205 MB   | nem mérték                                           |
| Teszt, 2000 téma, 62 298 hozzászólás, első közzététel      | csúcs 1,66 GB                      | csúcs 210 MB | nem mérték                                           |
| Teszt, 33 000 téma, 1 020 719 hozzászólás, első közzététel | csúcs 6,4 GB                       | csúcs 914 MB | SQLite 1,9 GB, Kubo-tár takarítás előtt akár 15,5 GB |

![Az első közzététel memóriaigényének csúcsa 62 298 és 1 020 719 hozzászólásnál a Node.js esetén 1,66 GB-ról 6,4 GB-ra, a Kubo esetén 210 MB-ról 914 MB-ra nőtt.](/img/diagrams/hardware-requirements.svg)

2026 októberében a Kubo 0.43.1 és a Node.js 22 használatával 62 298 hozzászólásnál az első közzétételi ciklus 19,7 másodpercig, a következő 3,7 másodpercig tartott. Egymilliónál ez 18,9 perc és kb. 5 perc volt. Indításkor a csomópont minden tárolt hozzászólást újra hozzáad a Kubóhoz, és minden oldalt újraépít. Ezért ekkor a legnagyobb a memóriaigény, később csökken.

## CPU

Kis csomópontokhoz két 64 bites mag elég, mert a Kubo és a Node.js párhuzamosan fut. A gyorsabb CPU főként a közzétételi ciklust rövidíti, vagyis hamarabb látják az olvasók az új bejegyzést. Egymillió hozzászólásnál a tesztben egy ciklus percekig tartott, ezért ekkora közösséghez Raspberry Pi helyett asztali gépet, mini PC-t vagy VPS-t használj.

## Tárhely

A lemezigény a hozzászólások számával nő. Az **SQLite** közösségenként külön adatbázist használ, hozzászólásonként kb. 2 KB-tal. A **Kubo** a hozzászólásokat, az aktuális oldalakat és a következő óránkénti takarításig a korábbi oldalakat tárolja. Egymillió hozzászólásra kb. 20 GB-ot számolj a csúcsokkal együtt. A régi témákat törlő fórum (5chan esetén alapból 48 óra után) nagy forgalomnál is kicsi marad.

Használj SSD-t. Az SQLite és a Kubo folyamatosan ír. A kis véletlenszerű írások microSD-kártyán lassúak és koptatják a kártyát. Csatlakoztass USB 3-as SSD-t a Raspberry Pi-hez, vagy indítsd arról a rendszert. Pi 5 esetén NVMe HAT is használható.

## Hálózat és üzemidő

- **Sávszélesség.** Bármilyen állandó szélessávú kapcsolat megfelel. A forgalom szöveg, aláírt bejegyzések, szavazatok és bejegyzésoldalak. A feltöltés fontosabb a letöltésnél, mert az olvasók a csomópontodról töltik le az oldalakat. A közösség növekedésével az olvasók és a [megosztók](/content-persistence/#who-keeps-posts-online) osztoznak a terhelésen.
- **Üzemidő.** Csak az online csomópont válaszol az ellenőrző feladatokra és fogad új bejegyzéseket. Mindig bekapcsolt gépet használj.
- **Elérhetőség.** Az `bitsocial reachability status` paranccsal (`bitsocial-cli` 0.19.123 vagy újabb) ellenőrizheted az asztali csomópontok és böngészők hozzáférését. Az `bitsocial reachability setup` útválasztó mögött UPnP-vel továbbítja a portokat, és a böngészők által elfogadott tanúsítványt szerez. A megosztók is segítenek betölteni a böngészőkben az otthoni útválasztók mögötti közösségeket.

## Operációs rendszer

- 64 bites Linux, macOS vagy Windows. Raspberry Pi-n használj 64 bites Raspberry Pi OS-t.
- A `bitsocial-cli` npm-es telepítéséhez [támogatott Node.js-verzió](https://github.com/bitsocialnet/bitsocial-cli#readme) kell (22.x ≥ 22.23.5, 24.x ≥ 24.22.3, ≥ 26.15.1). A Docker-lemezkép az `linux/amd64` és `linux/arm64` architektúrát támogatja. Lásd [Bitsocial CLI](/developer-tools/cli/).

## Profilok és asztali alkalmazások {#profiles-and-desktop-apps}

- **Profilok.** A [BSIP-14](https://bsips.bitsocial.net/bsip-14/) tervezete szerint a profil olyan közönséges közösség, amelybe csak a szerzője ír. Ez a legkisebb tárolható egység, így elég a táblázat első sora. A szolgáltatói RPC-ről saját Raspberry Pi-s profilcsomópontra váltás a Bitsocial által tervezett [kilépési lehetőség](/flagship-bitsocial-app/#non-custodial-rpc).
- **Asztali alkalmazások.** Az 5chan és a Seedit tartalmazza a Kubót, és ugyanazt a csomópontot futtatja ugyanazzal a követőalapú útválasztással. Futás közben megosztják a megnyitott közösségeket, és az ablak miatt kicsit több memóriát igényelnek, mint a `bitsocial-cli`. A közösség csak nyitott alkalmazás mellett érhető el. Ha mások is számítanak rá, futtasd a `bitsocial-cli` eszközt egy állandóan bekapcsolt gépen.
