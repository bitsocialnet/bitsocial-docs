---
title: "Bitsocial és Aether"
description: "Az Aether peer-to-peer fórumainak összevetése a Bitsociallal a moderátorválasztás, a helyi szűrés, a munkabizonyíték és a bejegyzések elérhetőségi ideje alapján."
---

# Bitsocial és Aether

Az [Aether](https://getaether.net/) peer-to-peer fórumalkalmazás tematikus fórumokkal, beszélgetésszálakkal és szavazással. A [Seedit](/apps/seedit/) alkalmazáshoz hasonlóan itt is bárki indíthat közösséget anélkül, hogy tárhelyet kérne egy platform üzemeltetőjétől.

A moderátor döntése mást jelent a két rendszerben. Az Aetherben két embernek ugyanaz a másolata lehet egy beszélgetésről, mégis máshogy dönthetnek arról, mely válaszokat rejtik el. A Bitsocialban a közösség csomópontja már arról is dönt, hogy mely válaszok kerülhetnek egyáltalán a beszélgetésbe.

## Hogyan működik az Aether?

- **Replikáció.** Az Aether csomópontjai igyekeznek megőrizni a hálózat friss szöveges tartalmának másolatát, olyan fórumok bejegyzéseit is beleértve, amelyeket az olvasó sosem nyitott meg. Kapcsolódáskor kicserélik a változásokat. A közös adatokból minden kliens maga állítja össze a fórumok és beszélgetések nézetét. Lásd az [Aether műszaki áttekintését](https://getaether.net/docs/tech/).
- **Azonosítás és spam.** A felhasználók kulcspárral írják alá hozzászólásaikat. Minden módosításhoz, így a szavazatokhoz is, Hashcash-alapú munkabizonyíték tartozik. Ennek előállítása számítási időbe kerül a küldőnek, a csomópontok pedig ellenőrzik a módosítás elfogadása előtt.
- **Megőrzés.** A kliens a hálózati és a helyi előzményeket is [alapértelmezés szerint 180 napig](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) őrzi meg. Az idő- vagy tárhelykorlát elérésekor a csomópont azokat a tartalmakat kezdi törölni, amelyeknél a legrégebben történt változás.
- **Moderálás.** A fórum létrehozója moderátorokat nevezhet ki. Intézkedéseik nyilvános naplóba kerülnek, és az olvasó helyben kikapcsolhat egy-egy moderátort. Az Aether [moderálási modelljében](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) az olvasó saját döntései felülírják a fórum alapbeállításait.

## Miben különböznek?

### Mi történik, ha egy moderátor eltávolít egy választ?

![Aether — Az olvasó dönt (A látja a választ, B elrejti). Bitsocial — Törlés jóváhagyva (A látja a törlést, B látja a törlést).](/img/diagrams/aether.svg)

Tegyük fel, hogy egy moderátor eltávolít egy témába nem vágó választ. Az Aether az intézkedést a beszélgetéssel együtt terjeszti. Aki megbízik a moderátorban, annál a válasz rejtve marad. Aki kikapcsolta a moderátort, továbbra is láthatja a választ a saját másolatában. Mindketten ugyanazon a fórumon maradhatnak.

A Bitsocialban a közösség csomópontja a tulajdonos által kiosztott szerepkörök alapján ellenőrzi a moderátor aláírt kérését. Ha elfogadja az eltávolítást, a közösség mindenki számára közzéteszi a változást. Aki elmentette az eredeti választ, annak még lehet egy másolata. Emellett minden alkalmazás szűrheti a megjelenített tartalmat. Lásd a [helyi moderálást](/local-moderation/).

### Ki választja a moderátorokat?

Az Aether [választási szabályai](https://getaether.net/docs/faq/voting_and_elections/) folyamatos szavazást írnak le. A hozzászólók moderátorok kinevezésére vagy leváltására szavazhatnak. A nyilvános szavazatok hat hónapig érvényesek, és az eredmény határozza meg az alapbeállítást azoknak az olvasóknak, akik nem döntöttek maguk. A [választások lapja a kliens közzétett forráskódjában](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) még mindig csak ideiglenes tartalmat jelenít meg. A gyakori kérdések leírják a tervezett eljárást, de a lap ezen változatában nem lehet szavazni.

A Bitsocialban az adott közösség tulajdonosa választja a moderátorokat. Két különböző moderátori csapattal működő közösség versenyezhet ugyanazért a témáért az alkalmazás [jegyzékében](/directories/). Ha a Seeditben másik közösség nyeri el az `/s/funny` útvonalat, az új látogatók oda érkeznek. A régi közösség megtartja moderátorait, bejegyzéseit és címét.

### Hol szűrik ki a spamet?

Az Aether minden módosításhoz munkát követel, így költségessé teszi a tömeges közzétételt. A hálózati ellenőrzéseken átjutott bejegyzést akkor is másolhatják a csomópontok, ha olvasóik elrejtik. A Bitsocialban minden közösség más [ellenőrzési feladatot](/custom-challenges/) írhat elő, mielőtt egy bejegyzés bekerül a hírfolyamába. Az egyik CAPTCHA megoldását kérheti, a másik ellenőrizheti az engedélyezett szerzők listáját. Az elutasított bejegyzések kimaradnak a közösség közzétett adataiból.

### Mit kell tárolnia az olvasónak?

Az Aether széles körű replikációja révén az olvasó a lemezen már meglévő adatokból nyithat meg egy másik fórumot. Emiatt viszont friss telepítéskor az előfizetett fórumokon messze túlmutató változásokat is le kell tölteni.

A Bitsocial kliense az olvasó által megnyitott közösségeket és beszélgetésszálakat tölti le. Ezeket a közösség csomópontja és a tartalmat megosztó többi csomópont szolgáltatja. A megőrzési szabályokról a közösségek döntenek, így a rövid életű képes fórum és a sokéves előzményeket őrző fórum ugyanazt a protokollt használhatja. Az új bejegyzésekhez el kell érni a közösség csomópontját. Lásd a [bejegyzések tárolási helyét és idejét](/content-persistence/).

## A projekt állapota

Az Aether [asztali kliensének változásnaplójában](https://getaether.net/docs/changelog/) az utolsó bejegyzés a 2020 novemberében megjelent `2.0.0.dev.15`. Az eredeti kliens alapértelmezett ágán 2021 júliusában született az [utolsó commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71). Nem ismert, hány csomópont cserél még bejegyzéseket.

## Összehasonlítás

| Szempont               | Aether                                                                                              | Bitsocial                                                                                 |
| ---------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Kategória              | Peer-to-peer fórumalkalmazás                                                                        | Közösségek peer-to-peer hálózata                                                          |
| Azonosítás             | Felhasználói kulcspárok                                                                             | Felhasználói és közösségi Ed25519-kulcspárok                                              |
| Mit tárol a csomópont? | Friss szövegeket a különböző fórumokról                                                             | Az olvasott vagy megosztott közösségek tartalmát                                          |
| Közzététel             | A csomópontok közvetlenül cserélik ki az aláírt változásokat                                        | A közösség csomópontja minden bejegyzést elfogad vagy elutasít                            |
| Spamvédelem            | Munkabizonyíték minden módosításhoz                                                                 | A közösség által választott ellenőrzési feladatok                                         |
| Moderálás              | Nyilvános intézkedések, amelyeket az olvasók helyben felülbírálhatnak                               | A tulajdonosok szerepköröket osztanak ki, a közösség csomópontja végrehajtja a döntéseket |
| Megőrzés               | Alapesetben 180 nap, a helyi korlátoktól függően                                                    | Minden közösség saját szabályokat állít fel                                               |
| Böngésző               | Asztali kliens beépített csomóponttal                                                               | Peer-to-peer csomópont egy böngészőlapon                                                  |
| Fő kompromisszum       | Az olvasók választhatnak moderátorokat, de a csomópontok nem kapcsolódó beszélgetéseket is másolnak | Az olvasók válogatva töltenek le, de az új bejegyzések a közösség csomópontjától függnek  |
