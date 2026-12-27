---
title: "Bitsocial és Freenet"
description: "A Freenet és a River csevegőalkalmazás összevetése a Bitsociallal a tárhely, a moderálás, az adatvédelem és az üzenetek fogadása szempontjából, amikor a szoba létrehozója nincs online."
---

# Bitsocial és Freenet

A [Freenet](https://freenet.org/) alkalmazások futtatására szolgáló peer-to-peer hálózat. Csoportos csevegőalkalmazásában, a [River](https://github.com/freenet/river) alkalmazásban minden szobának saját tulajdonosa, tagjai és szabályai vannak. A Freenet csomópontjai tárolják a szobát és ellenőrzik az új üzeneteket, így a tagok a létrehozó távollétében is beszélgethetnek. Egy Bitsocial-közösség bejegyzéseit is sok csomópont megoszthatja, de új bejegyzést csak a közösség saját csomópontja fogadhat el. **A Bitsocial azért működik így, hogy minden közösség bármilyen, kódban megfogalmazható spamszűrési eljárást használhasson.**

![A River csomópontjai a tulajdonos távollétében is ellenőrzik az üzeneteket. A Bitsocialban a közösség saját csomópontja végzi az ellenőrzést. Ha leáll, a közzététel szünetel, de a többi csomópont továbbra is megoszthatja a másolatokat.](/img/diagrams/freenet.svg)

Két projekt is használta a Freenet nevet. Ez az oldal az eredetileg Locutus néven ismert hálózatról szól, amely 2023-ban vette fel a Freenet nevet. A régebbi, névtelen közzétételt szolgáló hálózat [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html) néven működik tovább.

## Hogyan működik a Freenet?

- **Szerződések.** Az alkalmazás egy szerződésnek nevezett kis WebAssembly-programban határozza meg adatait és módosításuk szabályait. A másolatokat tároló csomópontok ugyanazt a kódot futtatják a frissítések ellenőrzéséhez és egyesítéséhez. A Freenet nem használ blokkláncot, és egy szoba módosításához nincs szükség a hálózat többi részének egyetértésére. Lásd [a River működését](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Szobák.** Minden River-szobának saját szerződése van. Ez tárolja a tulajdonos által aláírt beállításokat, a taglistát, a kitiltásokat és a legutóbbi üzenetek közül meghatározott számút. Az [üzenetek ellenőrzésekor](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) minden üzenetet a szerző kulcsával hitelesítenek. A felhasználónak minden szobában külön azonosítója van.
- **Csatlakozás.** A tagok másokat is meghívhatnak. A nyilvános szobák tulajdonosai a [nyílt belépést](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91) is engedélyezhetik. Ilyenkor az újonnan érkező munkabizonyíték benyújtásával ideiglenesen csatlakozhat. A szoba korlátozza, hány ideiglenes szerzőt és üzenetet tart nyilván.
- **Moderálás.** A meghívások fát alkotnak, amelynek csúcsán a tulajdonos áll. Ha egy tag meghívja egy barátját, aki két további embert hív meg, az első tag e három ember bármelyikét kitilthatja. A River ezt [meghívási fa szerinti moderálásnak](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control) nevezi.

## Miben különböznek?

### Mi történik, ha a házigazda lekapcsolódik?

Képzeljünk el egy szobát, amelynek létrehozója hétvégére kikapcsolja a laptopját. A River-szoba meglévő tagjai továbbra is üzenhetnek. Amíg a csomópontok tárolják a szobát, maguk is ellenőrizhetik a tag aláírását és alkalmazhatják a szoba szabályait. A tulajdonosnak fenntartott beállítások módosításához továbbra is az ő aláírása kell.

A Bitsocialban is kikapcsolva maradhat a tulajdonos laptopja, ha a közösség csomópontját máshol futtatja. Ha maga a csomópont áll le, a közösség csak olvasható lesz. Más csomópontok addig oszthatják meg a legutóbb közzétett változatot, amíg az aláírt rekordja érvényes. Nem újíthatják meg a rekordot, és válaszokat sem fogadhatnak el. Lásd a [bejegyzések tárolási helyét és idejét](/content-persistence/).

### Ki módosíthatja a közzététel szabályait?

A River-szoba tulajdonosa változtathat a szerződésben szereplő beállításokon, például azon, hány üzenetet őrizzen meg a szoba a legutóbbiak közül. Új felvételi mód bevezetése már nagyobb változás. Minden, a szobát ellenőrző csomópontnak tudnia kell ugyanazokat a bizonyítékokat ellenőrizni, ezért az ellenőrzés módját a szerződésnek kell meghatároznia.

A Bitsocial-közösség üzemeltetője a közösség csomópontján módosíthatja az [ellenőrzést](/custom-challenges/). A [SpamBlocker](../anti-spam/spamblocker.md) például a beszélgetés megszakítása nélkül átengedhet egy választ, miközben CAPTCHA megoldását kérheti attól, aki ugyanazt a hivatkozást küldi be újra meg újra. A szolgáltatás változtathat a spamszűrés módján anélkül, hogy minden csomópontnak ismernie kellene a pontszám kiszámításának módját.

**Miért szünetel a közzététel, ha a csomópont leáll?** Egy másik csomópont ellenőrizheti a tegnapi bejegyzés aláírását. Azt viszont nem tudja eldönteni, hogy a mai válasz átmegy-e egy nem nyilvános spamszűrőn. Egy Freenet-alkalmazás is kérhet aláírt jóváhagyást egy szolgáltatástól, de akkor annak minden új jóváhagyáskor elérhetőnek kell lennie.

Így a Bitsocial-közösségek a spammódszerek változásával is lépést tarthatnak a Web2-vel. Minden üzemeltető a protokoll frissítése nélkül javíthat a szűrésen és könnyítheti meg a jóhiszemű szerzők dolgát.

### Ki dönti el, mely válaszok jelennek meg a profilodon?

A Riverben a csomópontok ellenőrizhetik, hogy egy tag üzenete megfelel-e a szoba szabályainak. A Bitsocialban akár egyetlen ember profilja is lehet közösség. A [BSIP-14](https://bsips.bitsocial.net/bsip-14/) tervezete szerint ha engedélyezed a válaszokat a profilodon, te választod ki az ellenőrzéseket. A profilodat kiszolgáló csomópont akkor is fogadhat válaszokat, ha a telefonod ki van kapcsolva. Ha viszont a csomópont lekapcsolódik, senki sem tud új választ küldeni.

### Tagság és adatvédelem

Egy nyilvános River-szoba tartalmát bárki olvashatja, aki ismeri a címét. Az íráshoz felvétel szükséges. Privát szobában a River titkosítja az üzeneteket, a szoba nevét és a tagok beceneveit. A szobát tároló csomópontok így is látják a taglétszámot, hogy ki kit hívott meg, és nagyjából mikor küldték az üzeneteket. Lásd a [River adatvédelmi modelljét](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

A Bitsocial közösségei nyilvánosak. Az olvasó az alkalmazásban taglistára való felvétel nélkül is feliratkozhat, a szerző pedig azonnal megpróbálhat írni. Az elfogadott bejegyzéseket akkor is bárki olvashatja, ha a közösség csak az engedélyezett listán szereplő szerzőknek enged írni. A tulajdonos attól függetlenül osztja ki a [moderátori szerepköröket](/local-moderation/), hogy ki kit hozott a közösségbe.

### Böngésző

A River webes felülete [helyi Freenet-csomóponthoz](https://freenet.org/quickstart/) csatlakozhat. Az [online bemutató](https://freenet.org/try/) telepítés nélkül használható, mert a Freenet csapata által futtatott csomópontra kapcsolódik. Ilyenkor a felhasználó munkamenetét is az üzemeltető kezeli.

Egy Bitsocial-alkalmazás szokványos böngészőlapon is futtathatja a csomópontot. Más csomópontoktól tölthet le bejegyzéseket, és pubsub segítségével közvetlenül a közösségben publikálhat. Lásd a [peer-to-peer működést a böngészőben](/browser-p2p/).

## Összehasonlítás

| Szempont                       | Freenet és River                                                                                      | Bitsocial                                                                       |
| ------------------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Kategória                      | Peer-to-peer alkalmazásplatform csoportos csevegővel                                                  | Közösségek peer-to-peer hálózata                                                |
| Azonosítás                     | Külön tagkulcs minden River-szobához                                                                  | Több közösségben is használható felhasználói kulcspárok                         |
| Bejegyzések helye              | A legutóbbi üzenetek a Freenet csomópontjai által másolt szobaadatokban                               | A közösség csomópontján és a tartalmát megosztó csomópontokon                   |
| Ki fogadja el a frissítéseket? | A szoba szerződését futtató csomópontok                                                               | A közösség csomópontja                                                          |
| A létrehozó offline            | A tagok addig cseveghetnek, amíg a csomópontok fenntartják a szobát                                   | A közzététel folytatódhat, ha a közösség csomópontja online marad               |
| Spamvédelem                    | Meghívás vagy munkabizonyíték, az ideiglenes tagokra vonatkozó korlátokkal                            | A közösségek saját ellenőrzési feladatokat választanak                          |
| Moderálás                      | A tagok bárkit kitilthatnak a meghívási fa saját ágáról                                               | A tulajdonosok osztják ki a moderátori szerepköröket                            |
| Adatvédelem                    | Nyilvános és titkosított privát szobák                                                                | Nyilvános közösségek                                                            |
| Böngésző                       | Helyi vagy szolgáltatónál futó csomóponthoz kapcsolódó webes felület                                  | Peer-to-peer csomópont egy böngészőlapon                                        |
| Fő kompromisszum               | A szobához nem kell külön kiszolgáló, de a csomópontoknak azonos szabályokat kell tudniuk ellenőrizni | Egyedi ellenőrzés minden bejegyzésnél, de a közösségnek elérhető csomópont kell |
