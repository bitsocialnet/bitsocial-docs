---
title: "Bitsocial és Usenet"
description: "Miben különböznek a Usenet hírcsoportjai a Bitsocial közösségeitől a csoportalapítás és a válaszok moderálása terén, és hogyan maradnak elérhetők a beszélgetések egy szerver leállásakor?"
---

# Bitsocial és Usenet

A [Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) témák szerinti hírcsoportokra tagolódó nyilvános vitahálózat. Két ember különböző hírszervereken keresztül olvashatja ugyanazt a beszélgetésszálat és válaszolhat egymásnak. Egy olyan Bitsocial-alkalmazásban, mint a [Seedit](/apps/seedit/), az olvasók szintén különböző csomópontoktól kaphatják meg egy beszélgetésszál másolatait.

A különbség akkor látszik, amikor valaki válaszol. Egy moderálatlan hírcsoportban több szerver egymástól függetlenül is elfogadhat új bejegyzéseket. A Bitsocialban minden válasz a közösség saját csomópontjához kerül jóváhagyásra.

## Hogyan működik a Usenet?

- **Hírcsoportok.** Az olvasó csatlakozik egy hírszerverhez, és látja az ott elérhető csoportokat. A hírolvasó programok és a szerverek a [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) segítségével cserélik ki a cikkeknek nevezett bejegyzéseket.
- **Beszélgetésszálak.** Minden cikknek egyedi `Message-ID` azonosítója van. A válasz [`References` fejlécmezője](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) felsorolja a korábbi cikkek azonosítóit, így a hírolvasók össze tudják állítani a beszélgetést.
- **Terjesztés.** A szerverek [továbbítják a cikkeket](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) az adott csoportok iránt érdeklődő más szervereknek. Egy szerver több útvonalon is megkaphatja ugyanazt a cikket, és az azonosító alapján kiszűrheti a másodpéldányokat.
- **Moderálás.** A moderált csoportokban a beküldött cikkek terjesztés előtt egy [moderátorhoz](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) kerülnek jóváhagyásra. A szerverek helyben is szűrhetik a cikkeket, még a moderálatlan csoportokban is.

## Miben különböznek?

### Csoport alapítása

Tegyük fel, hogy csoportot szeretnél indítani régi rádiók javításáról. A saját hírszervereden létrehozhatod. Egy [`newgroup` vezérlőüzenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) a többi szervert is felkéri a csoport létrehozására. Minden üzemeltető [maga dönti el, hogy teljesíti-e a kérést](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Akinek a szervere kihagyja a csoportot, annak más módon kell elérnie.

A Bitsocialban létrehozod a [közösség kulcspárját](/identity-and-ownership/), elindítod a közösség csomópontját, és megosztod a közösség címét. Az olvasók akkor is közvetlenül megnyithatják, ha egyetlen alkalmazás [jegyzékében](/directories/) sem szerepel.

### Ki állíthatja meg a spamet?

![Moderálatlan csoport — A mutatja a reklámot, B elrejti. Bitsocial — A csomópont kiszűri, A nem látja, B nem látja.](/img/diagrams/usenet.svg)

Ha az egyik Usenet-szerver kiszűri egy rádióbolt hirdetését, egy másik szerver olvasói még láthatják. Moderált csoportban a moderátor még a terjesztés előtt elutasíthatja a hirdetést.

Egy Bitsocial-közösség minden válasznál előírhat egy [ellenőrzési feladatot](/custom-challenges/), például CAPTCHA megoldását az első alkalommal hozzászólóknak. Ha a csomópont elutasítja a választ, az sosem kerül be a közösség beszélgetésszálába. A [moderátorok](/local-moderation/) később is eltávolíthatnak bejegyzéseket.

### Ha egy szerver leáll

Ha a Usenet-szolgáltatód megszűnik, egy másik szerveren keresztül továbbra is írhatsz, ha ott elérhető a csoport, és engedélyezett a közzététel. A régi beszélgetésekben hiányokat találhatsz. A szerverek ugyanahhoz a csoporthoz eltérő [megőrzési időket](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) állíthatnak be.

Ha egy Bitsocial-közösség csomópontja lekapcsolódik a hálózatról, az egész közösség csak olvasható lesz. A többi csomópont [továbbra is megoszthatja a legfrissebb változatot](/content-persistence/), amíg annak aláírt rekordja érvényes. A tulajdonos ugyanazzal a kulccsal és ugyanazokkal az adatokkal másik gépen is újraindíthatja a csomópontot.

## Összehasonlítás

| Szempont                    | Usenet                                                                     | Bitsocial                                                                         |
| --------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Kategória                   | Nyilvános hírcsoportok egymással összekapcsolt hírszervereken              | Közösségek peer-to-peer hálózata                                                  |
| A csoport azonosítása       | A szervereken egységes név                                                 | A közösség kulcspárja                                                             |
| Csoportok keresése          | Az olvasó szerverén elérhető csoportok                                     | Közvetlen címek és alkalmazások jegyzékei                                         |
| Bejegyzések helye           | Másolatok a részt vevő szervereken                                         | A közösség csomópontján és a tartalmát megosztó csomópontokon                     |
| Ki fogadja el a válaszokat? | A közzétételt engedélyező szerverek, moderált csoportokban jóváhagyás után | A közösség csomópontja                                                            |
| Spamvédelem                 | Szerveroldali szűrők és választható csoportmoderálás                       | A közösségek saját ellenőrzési feladatokat választanak                            |
| Kiesések                    | Az olvasók átválthatnak egy másik szerverre, ahol elérhető a csoport       | Az új bejegyzések a közösség csomópontjának visszatérésére várnak                 |
| Fő kompromisszum            | Több úton lehet írni, de a szerverek különböző előzményeket mutathatnak    | Egységes közzétételi szabályok, de egy adott csomópontnak elérhetőnek kell lennie |
