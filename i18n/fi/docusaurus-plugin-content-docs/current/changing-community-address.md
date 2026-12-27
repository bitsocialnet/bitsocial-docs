---
title: Yhteisön osoitteen vaihtaminen
description: Mitä olemassa oleville julkaisuille ja lukijoille tapahtuu, kun yhteisö saa nimen, vaihtaa sen tai luopuu siitä.
---

# Yhteisön osoitteen vaihtaminen

Yhteisön osoitteen vaihtaminen ei poista yhteisön julkaisuja. Jos nimi kuitenkin vaihdetaan toiseen, yhteisön vanhalla nimellä tehdyt julkaisut piilotetaan. Yhteisö voi siis näyttää tyhjältä, vaikka kaikki julkaisut ovat yhä sen tietokannassa.

Yhteisön osoite on sen nimi, esimerkiksi `cooking.bso`, tai sen julkinen avain, jos yhteisöllä ei ole nimeä. Julkinen avain pysyy samana, olipa nimi mikä tahansa. Nimen vaihtaminen ja osoitteen vaihtaminen ovat sama toiminto.

## Mitä olemassa oleville julkaisuille tapahtuu

| Muutos                                                       | Ennen muutosta tehdyt julkaisut                                                                                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Ensimmäisen nimen lisääminen: julkinen avain → `cooking.bso` | Pysyvät näkyvissä                                                                                                         |
| Nimen vaihtaminen: `cooking.bso` → `recipes.bso`             | Nimen `cooking.bso` aikana tehdyt julkaisut piilotetaan                                                                   |
| Paluu vanhaan nimeen: `recipes.bso` → `cooking.bso`          | Nimen `cooking.bso` aikana tehdyt julkaisut palaavat näkyviin, ja nimen `recipes.bso` aikana tehdyt julkaisut piilotetaan |
| Nimestä luopuminen: `cooking.bso` → julkinen avain           | Pysyvät näkyvissä                                                                                                         |

Piilotetut julkaisut eivät myöskään enää näy yhteisön vastausmäärissä eivätkä tilastoissa. Julkaisut, jotka on tehty ennen kuin yhteisöllä oli mitään nimeä, pysyvät näkyvissä kaikissa tapauksissa.

## Miksi uusi nimi piilottaa vanhat julkaisut

Jokainen julkaisu on kirjoittajansa kryptografisesti allekirjoittama, ja allekirjoitus kattaa sen yhteisön nimen, jolle julkaisu on kirjoitettu. Sovellukset hylkäävät yhdelle nimelle allekirjoitetun julkaisun, kun se ilmestyy toisennimiseen yhteisöön. Siksi yhteisön solmu jättää nämä julkaisut pois.

Omistaja ei voi päivittää vanhoja julkaisuja, koska vain niiden kirjoittajat voivat allekirjoittaa ne. Jos yhteisöllä ei ole nimeä, verrattavaa nimeä ei ole. Silloin sovellukset tarkistavat sen sijaan yhteisön julkisen avaimen.

## Mitä lukijoille tapahtuu

- **Ne, jotka avaavat yhteisön sen vanhalla nimellä,** eivät siirry muutoksen mukana. Heidän sovelluksensa hylkää päivitykset, joissa on uusi nimi, eivätkä he voi julkaista vanhalle nimelle. Heidän täytyy avata yhteisö sen uudella nimellä tai julkisella avaimella.
- **Ne, jotka avaavat sen julkisella avaimella,** siirtyvät muutoksen mukana automaattisesti.

## Ennen kuin vaihdat osoitteen

1. **Valitse nimi ajoissa.** Ensimmäisen nimen voi lisätä turvallisesti milloin tahansa. Nimen vaihtaminen toiseen piilottaa kaikki sen aikana tehdyt julkaisut.
2. **Ohjaa uusi nimi ensin yhteisöösi.** Aseta nimen `bitsocial`-tietueeseen yhteisön julkinen avain. Ennen kuin tietue on oikein, kukaan ei voi avata yhteisöä uudella nimellä.
3. **Ilmoita uudesta osoitteesta**, kun yhteisöä voi vielä lukea vanhalla osoitteella.
4. **Pidä vanha nimi omistuksessasi.** Tarvitset sitä, jos haluat vaihtaa takaisin, eikä kukaan muu voi silloin ottaa sitä toisen yhteisön käyttöön.

Muutoksen voi tehdä solmussa, joka isännöi yhteisöä, tai tilillä, jolla on rooli `owner`. Katso [Yhteisön roolit ja oikeudet](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Jos julkaisusi katosivat

Jos yhteisö näyttää tyhjältä nimen vaihtamisen jälkeen, julkaisut voi palauttaa näkyviin kahdella tavalla:

- **Palaa vanhaan nimeen.** Sillä tehdyt julkaisut tulevat takaisin näkyviin, ja uudemmalla nimellä tehdyt julkaisut piilotetaan.
- **Luovu nimestä ja käytä julkista avainta.** Yhteisön kaikilla nimillä tehdyt julkaisut näytetään yhdessä. Yhteisö täytyy silloin avata sen julkisella avaimella.

## Siirtyminen `.eth`-nimestä `.bso`-nimeen

Tämä on ainoa osoitteen muutos, joka voi johtaa julkaisujen poistamiseen. `cooking.eth` ja `cooking.bso` käsiteltiin aiemmin samana nimenä, mutta nyt ne ovat erillisiä nimiä, joilla voi olla eri omistajat.

Kun yhteisö käynnistyy ensimmäisen kerran pkc-js-versiolla 0.0.169 tai uudemmalla, tietokanta päivitetään kertaluonteisesti. Päivitys poistaa pysyvästi julkaisut, jotka on tehty jollekin muulle `.eth`-nimelle kuin yhteisön nykyiselle nimelle, sekä kaikki niiden alla olevat vastaukset.

Solmu poistaa oman varmuuskopionsa heti, kun päivitys on onnistunut. Jos haluat säilyttää kopion näistä julkaisuista, pysäytä solmu ja kopioi yhteisön tietokanta itse ennen päivitystä.

Päivitys poistaa myös näiden nimien aikana tehdyt muokkaukset ja moderointitoimet, myös kirjoittajien porttikiellot. Tarkista porttikiellot päivityksen jälkeen ja anna ne tarvittaessa uudelleen.

Myöhemmät nimenvaihdot eivät käynnistä tätä poistoa uudelleen.

## Tekniset tiedot

Tarkat säännöt, myös virhekoodit ja tietueiden tarkistustapa, löytyvät pkc-js:n dokumentaatiosta kohdasta [nimet ja osoitteet](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
