---
title: A Twitter/X decentralizálása
description: "A mesterterv 2. szakasza: fókuszált, decentralizált Twitter/X-alternatíva a szövegközpontú nyilvános beszélgetéshez, cserélhető infrastruktúrával."
---

# A Twitter/X decentralizálása

A 2. szakasz egy fókuszált, decentralizált Twitter/X-alternatíva létrehozásának terve. Középpontjában a szövegközpontú nyilvános beszélgetés áll: rövid bejegyzések, válaszok, újraközlések, követések, valós idejű párbeszéd és közösségek, nyitott platformréteggel.

A Twitter/X-et továbbra is a bejegyzések, a szöveg és az ötletek megosztása határozza meg. A 2. szakasz kliensének ebben az alapélményben kell versenyeznie, és azt kiemelkedően jól kell megvalósítania.

Ez az oldal a termék irányát írja le, nem egy rögzített kiadási specifikációt. A pontos felület, az alapértelmezett hírfolyam, a hirdetési modell, az AI-funkciók és az RPC-piactér a protokoll és a korai alkalmazások érésével változhat.

## Mit kell bizonyítania

A kliensnek bizonyítania kell, hogy egy profilalapú közösségi hálózat elkerülheti a letétkezelő platformmá válást:

- a felhasználók birtokolhatják identitásukat és profiljukat
- a közösségek és a profilcsomópontok peer-to-peer alapon működhetnek
- a közösségek hálózati hatásokat vihetnek át a Bitsocial-kliensek között
- az RPC-szolgáltatók kényelmessé tehetik a klienst anélkül, hogy átvennék a letétkezelést
- a hírfolyam-algoritmusok a platform által előírt szabályok helyett választható szolgáltatások lehetnek
- más kliensek továbbra is versenyezhetnek ugyanazon a hálózaton

A cél a lehető legerősebb nyilvános beszélgetési kliens megépítése és annak bemutatása, milyen messzire terjedhet a protokoll.

## A te profilod, te szabod meg a válaszadás feltételeit

Képzeld el, hogy ma találsz egy jobb spamszűrőt, és holnap már azzal szűröd a saját bejegyzéseidre érkező válaszokat. Mások megtarthatják a saját szűrőiket, akár ugyanabban az alkalmazásban is. A cél az, hogy az [egyéni kihívások](/custom-challenges/) révén minden profiltulajdonos szabadon választhasson.

## Ismerős cél, cserélhető felépítés

Az alapértelmezett élménynek a Twitter/X alapjaival kell versenyeznie: gyors kezdőlapi hírfolyam, szöveges bejegyzések, követések, válaszok, újraközléses terjesztés, közösségek, értesítések, keresés és azonnal működő, rangsorolt For You nézet.

A Bitsocial Forge üzemeltetheti az első alapértelmezett RPC- és hírfolyam-szolgáltatást. Az alapbeállítás rangsorolt hírfolyamot és hirdetéseket is tartalmazhat, hogy a kliens már az első napon teljesnek hasson, ne pedig a hétköznapi felhasználóknak kelljen összeállítaniuk a teljes rendszert.

A különbség az, hogy az alapértelmezés nem válhat börtönné. A felhasználónak lehetősége kell legyen RPC-t, hírfolyamot, példányt, rangsorolási rendszert, hirdetést és felfedezési szolgáltatót váltani, vagy teljesen kikapcsolni a rangsorolást. A kliens az első indításkor határozott alapbeállításokat kínálhat, miközben minden fontos szolgáltatás cserélhető marad.

Ez a klienst egy hagyományos platformnál jobban testreszabhatóvá teszi. Az egyik felhasználó megtarthatja az alapértelmezett rangsorolt hírfolyamot hirdetésekkel. Egy másik időrendi hírfolyamot használhat rangsorolás nélkül. Egy harmadik adatvédelemre összpontosító RPC-t, közösségi felfedezési szolgáltatást, fizetős hirdetésmentes hírfolyamot vagy egy adott szubkultúrára szabott algoritmust választhat.

## Kliensek közötti közösségek

A közösségeknek sokkal fontosabbnak kell lenniük, mint az egyetlen alkalmazáson belüli elszigetelt csoportoknak.

Az X/Twitter közösségei az X-en belül maradnak. Hasznosak lehetnek, de egyetlen platform, fiókrendszer, ajánlási rendszer és termékfelület korlátait öröklik.

Egy Bitsocial-közösség különböző klienseken keresztül is létrehozható, üzemeltethető, felfedezhető és használható. Ez azt jelenti, hogy a 2. szakasz kliense a tágabb Bitsocial-hálózat közösségeit és bejegyzéseit is megjelenítheti, nem csak azokat a felhasználókat, akik ebben a kliensben kezdték. Egy közösségben egyszerre jelenhet meg aktivitás egy imageboard-kliensből, egy Reddit-szerű beszélgetési kliensből, egy szűk témájú fórumkliensből, egy mobilalkalmazásból és a 2. szakasz klienséből.

Ez a hálózati hatás legfontosabb előnye: egy kliens ismerős lehet a hétköznapi felhasználóknak, miközben számos kliensből, közösségi csomópontból, RPC-szolgáltatótól és független szolgáltatásból merít értéket.

## Választható hírfolyam-algoritmusok

A 2. szakasz kliense nem kényszeríthet mindenkire egyetlen globális rangsorolási rendszert.

A hírfolyam-algoritmusokat a felhasználónak kell választania. Algoritmust választhat egy piactérről, szolgáltatót válthat, használhat vállalati, névtelen üzemeltető által futtatott vagy közösség által készített algoritmust, futtathat sajátot, vagy teljesen elhagyhatja az algoritmust.

A nyilvános RPC-szolgáltatók természetes versenyteret biztosítanak ezeknek a szolgáltatásoknak. Indexelhetik, rangsorolhatják és ajánlhatják a tartalmakat, de nem birtokolhatják a felhasználót vagy a profilt.

Ezek a szolgáltatások magának a kliensnek a kialakításában is versenyezhetnek. Egy RPC rangsorolt, hirdetéseket tartalmazó hírfolyamot kínálhat. Egy másik rangsorolatlan, időrendi hírfolyamot. Egy harmadik az adatvédelemre, fordításra, moderálásra, közösségfelfedezésre vagy egy szűkebb közönség közösségi gráfjára szakosodhat.

Ha a gazdasági modell működik, az RPC-alapú hírfolyam-szolgáltatások a nagy platformok által is fejlesztett AI-funkciókat adhatnak hozzá: automatikus fordításokat, összefoglalókat, botok által segített válaszokat, keresési válaszokat, moderálási segítséget vagy közösségi jegyzetekhez hasonló kontextust.

Ezeknek szolgáltatási választásoknak, nem pedig protokollkövetelményeknek kell lenniük. Az alapértelmezett RPC gazdagabb hírfolyammal versenyezhet, de a felhasználóknak és a versenytárs klienseknek továbbra is lehetőséget kell kapniuk egyszerűbb, privát, időrendi, hirdetésmentes vagy egy adott közösségre szabott alternatívák választására.

## Nem letétkezelő RPC {#non-custodial-rpc}

A [BSIP-14](https://bsips.bitsocial.net/bsip-14/) tervezete szerint az aláírókulcsod nálad marad. Üzemeltethetsz saját teljes csomópontot, vagy igénybe vehetsz egy szolgáltatót, például a Forge RPC-t. Egyetlen csomópont sok, különböző szabályok szerint működő profilt kiszolgálhat.

A tárhelyszolgáltató elutasíthat egy választ, vagy leállíthatja a profilod kiszolgálását. A nevedben viszont nem írhat alá. Ha nem hajlandó elvégezni az általad választott ellenőrzéseket, ugyanazt a profilcímet átirányíthatod másik szolgáltatóhoz vagy a [Raspberry Pi-n](/hardware-requirements/) futó saját csomópontodra.

## A Bitsocial Chain által erősített nyilvános beszélgetés

A Bitsocial Chain tartós elnevezést, fizetést, borravalót, díjakat és más pénzügyi lehetőségeket hozhat közvetlenül a nyilvános beszélgetésbe.

A 2. szakasz kliense a bejegyzésekre, a szövegre, az ötletek megosztására és a valós idejű párbeszédre összpontosít, miközben közösségeket és hálózati hatásokat oszt meg más Bitsocial-kliensekkel.
