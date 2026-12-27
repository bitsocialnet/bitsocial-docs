---
title: Helyi moderálás, nem globális tiltások
description: Mit jelent a Bitsocial, amikor azt mondja, hogy a moderálás helyben marad.
---

# Helyi moderálás, nem globális tiltások

A Bitsocial nem moderálásmentes. Ez moderálás protokoll szintű szuper-admin nélkül.

A közösségi tulajdonosok továbbra is szabályokat határoznak meg saját tereikre vonatkozóan. Az alkalmazások továbbra is eldöntik, hogy mit indexelnek, rangsorolnak vagy kiemelnek. A Bitsocial nem tartalmaz olyan globális hatóságot, amely elkobozhat egy közösséget vagy törölhet egy identitást magából a hálózatból.

A közösség tulajdonjogával, közzétételével, kihívásaival és moderátori aláírásaival kapcsolatos átfogóbb, egyszerű angol áttekintésért olvassa el [A Bitsocial protokoll teljes laikus magyarázata](./layman-protocol-explanation.md).

## Hogyan működik a moderálás

- A közösség tulajdonosa moderálhatja a közösséget
- Egy alkalmazás kiválaszthatja, hogy mit indexeljen vagy jelenítsen meg
- A felhasználó átléphet egy másik közösségbe vagy másik alkalmazásba

Ha az egyik alkalmazás szűri Önt, egy másik alkalmazás továbbra is megjelenítheti. Ha egy közösség elutasít téged, egy másik közösség elfogadhat téged, vagy létrehozhatod a sajátodat.

![Egy közzétett bejegyzés — A alkalmazás → Kiszűrve, B alkalmazás → Látható](/img/diagrams/local-moderation.svg)

## Közösségi szerepkörök és jogosultságok

A `community.roles` mezőben az `owner`, `admin` és `moderator` érték tényleges jogosultságot ad egyetlen közösségen belül. A pkc-js 0.0.101 verziójában a közösségi csomópont így ellenőrzi a pubsub útján kapott aláírt közzétételeket.

| Művelet                                                                                                | Moderátor | Adminisztrátor | Tulajdonos |
| ------------------------------------------------------------------------------------------------------ | --------- | -------------- | ---------- |
| Tartalom moderálása, például bejegyzések eltávolítása, témák lezárása és függő bejegyzések jóváhagyása | Igen      | Igen           | Igen       |
| Nyilvános tulajdonságok, például cím, leírás, szabályok és funkciók módosítása                         | Nem       | Igen           | Igen       |
| A `community.roles` módosítása                                                                         | Nem       | Nem            | Igen       |
| A régi `address` mező szerkesztése                                                                     | Nem       | Nem            | Igen       |
| A privát `community.settings` beállítások szerkesztése, beleértve az ellenőrző feladatok beállítását   | Nem       | Nem            | Nem        |

A moderálás a `createCommentModeration()`, a nyilvános közösségi szerkesztés a `createCommunityEdit()` függvényt használja. Mindkettő aláírt közzététel, amely végigmegy a közösség ellenőrző feladatainak egyeztetésén. A szerepkör nem mentesít automatikusan a feladatok alól, de a csomópont üzemeltetője egyes szerepkörökre kivételt állíthat be.

A szerepkör ellenőrzése hitelesíti a közzététel aláíróját. A szerepkör bejegyzésében a szerző kulcsból származtatott címe vagy egy tartománynév szerepelhet. A tartománynévnek egyeznie kell a szerző által megadott névvel, és az aláírókulcsra kell feloldódnia. Egy cím puszta megadása nem adja meg a cím jogosultságait.

### Nyilvános szerepkörök és a tárhely kezelése

A privát `community.settings` beállítások a `community.edit()` hívással szerkeszthetők a kiszolgáló csomóponton helyben vagy kiemelt RPC-hozzáféréssel. Ide tartozik a feladatok tényleges beállítása is. A nyilvános `community.challenges` rekord csak leírja a beállított feladatokat. Még az `owner` szerepkörű fiók sem tehet közzé privát beállításmódosítást pubsub útján.

Az `owner` szerepkör önmagában nem adja át a közösség privát kulcsát vagy a hozzáférést a kiszolgáló csomóponthoz. A közösség indítása, leállítása és törlése is csomópontkezelési művelet. Az üzemeltető helyi szerkesztési joga független a kiválasztott fiók `community.roles` bejegyzésétől. A kulcsok kezeléséről lásd az [Identitás és közösségi tulajdon](./identity-and-ownership.md) oldalt.

A kizárólagos tulajdonosi jog adott mezőkre vonatkozik, nem minden esetlegesen káros szerkesztésre. A 0.0.101 verzió kifejezetten ellenőrzi a `roles` és a régi `address` mezőt, de az újabb nyilvános `name` mezőt nem. Ez nem garantálja, hogy minden identitáshoz kapcsolódó tulajdonságot csak a tulajdonos módosíthat.

### Megvalósítás és előzmények

A határokat a [pkc-js jogosultság-ellenőrzései](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) és a [közösségszerkesztési tesztek](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) szabják meg. Rinse12 [2024. decemberi tesztjei](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) már megkülönböztetik a három szerepkört, és a [39. hibajegyben](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) megerősítette, hogy a távoli szerkesztés elkészült.

## Amit a Bitsocial elkerül

A Bitsocial elkerüli az ismerős platform fojtópontot, ahol az egyik vállalat irányítja:

- a társadalmi gráf
- a moderációs adatbázis
- a felfedezési felület
- a fiók névterét

Ez a központi pont az, ami a termékpolitikai döntést az egész hálózatra kiterjedő tilalommá változtatja.

## A gyakorlati kompromisszum

A helyi moderálás nem jelenti azt, hogy minden alkalmazás egyformán fog kinézni. Ez azt jelenti, hogy a moderálás következményei továbbra is érvényesek:

- közösségi szabályok érvényesek a közösségen belül
- alkalmazásszabályok érvényesek az alkalmazáson belül
- egyik sem válik automatikusan protokolltörvényvé

Ezt próbálja megőrizni a „nincs globális tilalom”.
