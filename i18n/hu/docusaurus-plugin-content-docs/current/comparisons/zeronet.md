---
title: "Bitsocial és ZeroNet"
description: "A ZeroNet és a rá épülő ZeroTalk fórum összevetése a Bitsociallal a tartalom megosztása, a közzétételi jogosultságok, a spamszűrés és a tulajdonos kiesésének következményei alapján."
---

# Bitsocial és ZeroNet

A [ZeroNet](https://github.com/HelloZeroNet/ZeroNet) segítségével egy webhely látogatói egymástól tölthetik le az oldal fájljait, és továbbadhatják őket az újabb látogatóknak. A rá épülő [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) fórumon a [Seedit](/apps/seedit/) felületéhez hasonlóan beszélgetésszálak, válaszok és pozitív szavazatok vannak.

A ZeroTalk és a Bitsocial olvasói egyaránt segíthetnek abban, hogy a beszélgetés elérhető maradjon. Mi történik, ha a tulajdonos csomópontja leáll? A ZeroTalkban a jogosultsággal már rendelkező szerzők más csomópontokon keresztül továbbra is írhatnak. A Bitsocialban az olvasók továbbra is megoszthatják a másolatokat, de az új válaszoknak meg kell várniuk, amíg a közösség csomópontja újra elérhető lesz.

## Hogyan működik a ZeroNet?

- **Webhelyek.** A webhely címe egy nyilvános kulcsból származik. A tulajdonos aláír egy `content.json` fájlt, amely felsorolja a webhely fájljait és azok kivonatait. A csomópontok a frissítés elfogadása előtt ellenőrzik az aláírást és a kivonatokat. A ZeroNet a Bitcoin cím- és aláírásformátumát használja, de sem a webhelyeket, sem a frissítéseket nem rögzíti a Bitcoin blokkláncán. Lásd a [ZeroNet gyakori kérdéseit](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Csomópontok keresése.** A helyi ZeroNet-kliens a BitTorrent nyomkövetőitől kérdezi le, hogy mely csomópontok osztják meg a webhelyet. Letölti tőlük a fájlokat, továbbadja őket más látogatóknak, és a webhely frissítésekor letölti a változásokat. A böngésző a helyi kliens webes felületét nyitja meg.
- **Több szerző.** A webhely tulajdonosa más kulcsokkal is engedélyezheti a fájlok aláírását adott könyvtárakban. A [felhasználói tartalom szabályai](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) korlátozhatják a fájlneveket és a fájlméretet, meghatározhatják az elfogadott tanúsítványkibocsátókat és letilthatnak egyes szerzőket.
- **Fórumbejegyzések.** A [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) minden szerzőhöz külön könyvtárat tart fenn egy `data.json` fájllal. Amikor valaki válaszol, a kliense [menti és közzéteszi a frissítést](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). A csomópontok maguk is ellenőrizhetik a szerző aláírását és tanúsítványát a fórum szabályai szerint.

## Miben különböznek?

### Ki fogadja el a választ?

![ZeroTalk — Szerző → Aláírt fájl → Társak ellenőrzik. Bitsocial — Szerző → Aláírt válasz → Csomópont ellenőrzi.](/img/diagrams/zeronet.svg)

A ZeroTalk-fórum tulajdonosa előre meghatározza a szabályokat. Ha a szerző már kapott tanúsítványt egy elfogadott kibocsátótól, sem a kibocsátónak, sem a webhely tulajdonosának nem kell minden választ aláírnia. A webhely szabályait ismerő csomópontok közvetlenül elfogadhatják a szerző új fájlját. A webhely módosításairól továbbra is a tulajdonos dönt, így a megbízható kibocsátók köréről is.

A Bitsocialban a szerző aláírja a választ és elküldi a közösség csomópontjának. A csomópont ellenőrzi a bejegyzést, lefuttatja a közösség ellenőrzési eljárását, majd dönt a válasz befogadásáról. Más csomópontok terjeszthetik az eredményt, de a tartalom megosztása nem jogosítja fel őket arra, hogy a közösség nevében bejegyzéseket fogadjanak el. Lásd a [peer-to-peer protokollt](/peer-to-peer-protocol/).

### Spamvédelem

A [ZeroTalk mintakonfigurációja](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) a `zeroid.bit` és a `kxoid.bit` tanúsítványait fogadja el, és alapértelmezés szerint szerzőnként 20 000 bájtot biztosít. A szabályok egyes szerzőknek több helyet adhatnak, vagy teljesen ki is tilthatják őket. Az újonnan érkezőnek akkor is szüksége van egy, a webhely által megbízhatónak ítélt kibocsátóra, ha sok csomópont osztja meg a fórumot. Más ZeroNet-webhelyek eltérő szabályokat alkalmazhatnak.

A Bitsocial felhasználói helyben generálhatnak kulcspárt. Minden közösség üzemeltetője saját kódot futtathat egy bejegyzés elfogadása előtt. Egy közösség például az első bejegyzésnél CAPTCHA megoldását kérheti, a visszatérő szerzőket pedig felmentheti ez alól. Lásd az [egyéni spamvédelmi feladatokat](/custom-challenges/).

### Mi marad elérhető?

A ZeroNet csomópontja helyi másolatot tárol a webhelyről, a megjelenítéshez szükséges kóddal együtt. A látogató kapcsolat nélkül is újra megnyithatja a letöltött oldalakat. Egy új látogatónak viszont szüksége van egy elérhető csomópontra, ahol megvannak a fájlok.

A Bitsocialban a közösség és az alkalmazás különálló egység. Az [5chan](/apps/5chan/) és a Seedit eltérő elrendezésben jelenítheti meg ugyanazt a közösséget. Ha a közösség csomópontja leáll, más csomópontok addig oszthatják meg a legutóbb közzétett változatot, amíg az aláírt rekordja érvényes. Lejárat után is letöltheti a bejegyzést az az olvasó, aki ismeri a tartalomazonosítóját, ha valamelyik csomópont megőrizte. Lásd a [bejegyzések tárolási helyét és idejét](/content-persistence/).

### Böngésző

A ZeroNet szokásos beállításaival külön kliens fut a látogató gépén. A Bitsocial-alkalmazások egy böngészőlapon belül is futtathatnak peer-to-peer csomópontot. Az asztali gépek felhasználói az általuk olvasott közösségek tartalmának megosztásában is segíthetnek. Lásd a [peer-to-peer működést a böngészőben](/browser-p2p/).

## A projekt állapota

Az eredeti ZeroNet-tároló alapértelmezett ágán az [utolsó commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) 2021. január 25-én született. Ez az összehasonlítás erre a kliensre és az eredeti ZeroTalk-példára vonatkozik. A különvált projektek, például a [ZeroNetX](https://github.com/ZeroNetX/ZeroNet), önállóan fejlődnek.

## Összehasonlítás

| Szempont                       | ZeroNet és ZeroTalk                                                                          | Bitsocial                                                                                     |
| ------------------------------ | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Kategória                      | Peer-to-peer webhelyek, köztük fórumok                                                       | Közösségek peer-to-peer hálózata                                                              |
| Azonosítás                     | Webhelykulcsok és a ZeroTalkban tanúsított szerzői kulcsok                                   | Felhasználói és közösségi Ed25519-kulcspárok                                                  |
| Bejegyzések helye              | A szerzők fájljaiban, amelyeket a webhelyet megosztó csomópontok másolnak                    | A közösség csomópontján és a tartalmát megosztó csomópontokon                                 |
| Ki fogadja el a bejegyzéseket? | Minden csomópont ellenőrzi a webhely aláírt szabályait                                       | A közösség csomópontja                                                                        |
| Spamvédelem                    | Elfogadott kibocsátók, fájlkorlátok és kitiltások a ZeroTalkban                              | A közösségek saját ellenőrzési feladatokat választanak                                        |
| A tulajdonos csomópontja leáll | A tanúsítvánnyal rendelkező szerzők más csomópontokon át továbbra is publikálhatnak          | A csomópontok megoszthatják a másolatokat, de az új bejegyzések várnak                        |
| Böngésző                       | Helyi kliens webes felülete                                                                  | Peer-to-peer csomópont egy böngészőlapon                                                      |
| Fő kompromisszum               | A tulajdonos nélkül is lehet írni, de az újonnan érkezők egy elfogadott kibocsátótól függnek | Rugalmas ellenőrzés minden bejegyzésnél, de a közösség csomópontjának elérhetőnek kell lennie |
