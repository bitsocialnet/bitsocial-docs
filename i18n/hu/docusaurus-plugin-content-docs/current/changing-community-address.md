---
title: Egy közösség címének megváltoztatása
description: Mi történik a meglévő bejegyzésekkel és az olvasókkal, amikor egy közösség nevet kap, nevet vált vagy elhagyja a nevét.
---

# Egy közösség címének megváltoztatása

Egy közösség címének megváltoztatása nem törli a bejegyzéseit. Ha azonban egy nevet egy másikra cserél, a közösség régi neve alatt írt bejegyzések rejtetté válnak. A közösség ezért üresnek tűnhet, pedig minden bejegyzés továbbra is megvan az adatbázisában.

Egy közösség címe a neve, például `cooking.bso`, vagy ha nincs neve, akkor a nyilvános kulcsa. A nyilvános kulcs mindig ugyanaz marad, bármi is a név. A név megváltoztatása és a cím megváltoztatása ugyanaz a művelet.

## Mi történik a meglévő bejegyzésekkel

| Változtatás                                              | A változtatás előtt írt bejegyzések                                                                     |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Az első név hozzáadása: nyilvános kulcs → `cooking.bso`  | Láthatók maradnak                                                                                       |
| A név lecserélése: `cooking.bso` → `recipes.bso`         | A `cooking.bso` név alatt írt bejegyzések rejtetté válnak                                               |
| Visszatérés a régi névhez: `recipes.bso` → `cooking.bso` | A `cooking.bso` név alatt írt bejegyzések visszatérnek, a `recipes.bso` név alatt írtak rejtetté válnak |
| A név elhagyása: `cooking.bso` → nyilvános kulcs         | Láthatók maradnak                                                                                       |

A rejtett bejegyzések a közösség válaszszámaiból és statisztikáiból is kikerülnek. Azok a bejegyzések, amelyeket még azelőtt írtak, hogy a közösségnek bármilyen neve lett volna, minden esetben láthatók maradnak.

## Miért rejti el az új név a régi bejegyzéseket

Minden bejegyzést a szerzője ír alá kriptográfiailag, és az aláírás kiterjed annak a közösségnek a nevére is, amelynek a bejegyzést írta. Az alkalmazások elutasítják az egyik névhez aláírt bejegyzést, ha az egy másik nevű közösségben jelenik meg. A közösség csomópontja ezért kihagyja ezeket a bejegyzéseket.

A tulajdonos nem tudja frissíteni a régi bejegyzéseket, mert azokat csak a szerzőik írhatják alá. Ha egy közösségnek nincs neve, nincs mit összehasonlítani, ezért az alkalmazások helyette a közösség nyilvános kulcsát ellenőrzik.

## Mi történik az olvasókkal

- **Akik a régi nevén nyitják meg a közösséget,** azok nem követik a változást. Az alkalmazásuk elutasítja az új nevet tartalmazó frissítéseket, és a régi névre nem tudnak bejegyzést küldeni. Az új nevén vagy a nyilvános kulcsával kell megnyitniuk a közösséget.
- **Akik a nyilvános kulcsával nyitják meg,** azok automatikusan követik a változást.

## Mielőtt megváltoztatja a címet

1. **Válasszon nevet minél korábban.** Az első nevet bármikor biztonságosan hozzáadhatja. A lecserélése elrejti az összes alatta született bejegyzést.
2. **Először irányítsa az új nevet a közösségére.** Állítsa be a név `bitsocial` rekordjában a közösség nyilvános kulcsát. Amíg a rekord nem helyes, senki sem tudja megnyitni a közösséget az új nevén.
3. **Jelentse be az új címet**, amíg a közösség a régi címen még olvasható.
4. **Tartsa meg a régi név tulajdonjogát.** Szüksége lesz rá, ha vissza akar váltani, és így más nem használhatja egy másik közösséghez.

A változtatást a közösséget kiszolgáló csomóponton lehet elvégezni, vagy egy `owner` szerepkörű fiókkal. Lásd: [Közösségi szerepkörök és jogosultságok](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Ha eltűntek a bejegyzései

Ha a közösség névváltás után üresnek tűnik, kétféleképpen hozhatja vissza a bejegyzéseket:

- **Térjen vissza a régi névhez.** Az alatta írt bejegyzések újra megjelennek, az újabb név alatt írtak pedig rejtetté válnak.
- **Hagyja el a nevet, és használja a nyilvános kulcsot.** A közösség összes neve alatt írt bejegyzések együtt jelennek meg. A közösséget ilyenkor a nyilvános kulcsával kell megnyitni.

## Váltás `.eth` névről `.bso` névre

Ez az egyetlen címváltoztatás, amely bejegyzések törléséhez vezethet. A `cooking.eth` és a `cooking.bso` korábban ugyanannak a névnek számított, ma viszont két külön név, amelyeknek más-más tulajdonosa lehet.

Amikor egy közösség először indul el a pkc-js 0.0.169-es vagy újabb verzióján, egyszeri adatbázis-frissítés fut le. Ez véglegesen eltávolítja az összes olyan bejegyzést, amelyet a közösség jelenlegi nevétől eltérő `.eth` névhez írtak, az alattuk lévő összes válasszal együtt.

A csomópont törli a saját biztonsági másolatát, amint a frissítés sikeresen befejeződött. Ha szeretne másolatot megtartani ezekről a bejegyzésekről, a frissítés előtt állítsa le a csomópontot, és másolja le maga a közösség adatbázisát.

A frissítés az ezek alatt a nevek alatt végzett szerkesztéseket és moderálási műveleteket is törli, a szerzők kitiltásait is beleértve. Utána ellenőrizze a kitiltásokat, és szükség esetén adja ki őket újra.

A későbbi névváltások nem indítják el újra ezt a törlést.

## Műszaki részletek

A pontos szabályok, köztük a hibakódok és a rekordok ellenőrzésének módja, a pkc-js dokumentációjában, a [nevek és címek](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments) részben találhatók.
