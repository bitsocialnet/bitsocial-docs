---
title: Paikallinen moderointi, ei globaaleja estoja
description: Mitä Bitsocial tarkoittaa, kun se sanoo, että moderointi pysyy paikallisena.
---

# Paikallinen moderointi, ei globaaleja estoja

Bitsocial ei ole moderaatiovapaa. Se on moderointia ilman protokollatason super-järjestelmänvalvojaa.

Yhteisön omistajat asettavat edelleen säännöt omille tiloilleen. Sovellukset päättävät silti, mitä ne indeksoivat, sijoittavat tai korostavat. Bitsocial ei sisällä globaalia auktoriteettia, joka voi takavarikoida yhteisön tai poistaa identiteetin verkosta itsestään.

Jos haluat laajemman englanninkielisen esittelyn yhteisön omistajuudesta, julkaisemisesta, haasteista ja moderaattorien allekirjoituksista, lue [Täydellinen maallikon selitys Bitsocial-protokollasta](./layman-protocol-explanation.md).

## Miten moderointi toimii

- Yhteisön omistaja voi valvoa tätä yhteisöä
- Sovellus voi valita, mitä se indeksoi tai näyttää
- Käyttäjä voi siirtyä toiseen yhteisöön tai toiseen sovellukseen

Jos jokin sovellus suodattaa sinut, toinen sovellus voi silti näyttää sinulle. Jos yksi yhteisö hylkää sinut, toinen yhteisö voi hyväksyä sinut tai voit luoda oman.

![Yksi julkaisu — Sovellus A → Suodatettu, Sovellus B → Näkyvissä](/img/diagrams/local-moderation.svg)

## Yhteisön roolit ja käyttöoikeudet

Kentän `community.roles` arvot `owner`, `admin` ja `moderator` antavat todellisia oikeuksia yhdessä yhteisössä. Versiossa pkc-js 0.0.101 solmu tarkistaa pubsubin kautta vastaanotetut allekirjoitetut julkaisut seuraavasti.

| Toiminto                                                                                                         | Moderaattori | Ylläpitäjä | Omistaja |
| ---------------------------------------------------------------------------------------------------------------- | ------------ | ---------- | -------- |
| Sisällön moderointi, kuten julkaisujen poistaminen, ketjujen lukitseminen ja odottavien julkaisujen hyväksyminen | Kyllä        | Kyllä      | Kyllä    |
| Julkisten ominaisuuksien, kuten otsikon, kuvauksen, sääntöjen ja toimintojen muokkaus                            | Ei           | Kyllä      | Kyllä    |
| Kentän `community.roles` muuttaminen                                                                             | Ei           | Ei         | Kyllä    |
| Vanhan kentän `address` muokkaus                                                                                 | Ei           | Ei         | Kyllä    |
| Yksityisten asetusten `community.settings` muokkaus, mukaan lukien haasteiden määritys                           | Ei           | Ei         | Ei       |

Moderointiin käytetään funktiota `createCommentModeration()` ja yhteisön julkisiin muutoksiin funktiota `createCommunityEdit()`. Molemmat ovat allekirjoitettuja julkaisuja, jotka käyvät läpi yhteisön haastekättelyn. Rooli ei vapauta haasteista automaattisesti, mutta solmun ylläpitäjä voi määrittää roolikohtaisia poikkeuksia.

Roolitarkistus todentaa julkaisun allekirjoittajan. Rooli voidaan liittää avaimesta johdettuun tekijän osoitteeseen tai verkkotunnukseen. Verkkotunnuksen pitää vastata tekijän ilmoittamaa nimeä ja osoittaa allekirjoitusavaimeen. Pelkkä osoitteen ilmoittaminen ei anna siihen liittyviä oikeuksia.

### Julkiset roolit ja isäntäsolmun hallinta

Yksityisiä asetuksia `community.settings` muokataan funktiolla `community.edit()` isäntäsolmussa paikallisesti tai solmun erityisoikeuksia edellyttävän RPC-yhteyden kautta. Niihin kuuluu haasteiden varsinainen määritys. Julkinen tietue `community.challenges` vain kuvaa määritetyt haasteet. Edes tilillä, jolla on rooli `owner`, ei voi julkaista yksityisten asetusten muutosta pubsubin kautta.

Rooli `owner` ei yksin anna yhteisön yksityistä avainta eikä pääsyä isäntäsolmuun. Myös yhteisön käynnistäminen, pysäyttäminen ja poistaminen kuuluvat solmun hallintaan. Solmun ylläpitäjän paikallinen muokkausoikeus ei riipu valitun tilin merkinnästä kentässä `community.roles`. Katso avainten hallinnasta [Identiteetti ja yhteisön omistus](./identity-and-ownership.md).

Rajaus omistajalle koskee tiettyjä kenttiä, ei kaikkia mahdollisesti tuhoisia muutoksia. Versiossa 0.0.101 nimenomainen tarkistus kattaa kentät `roles` ja vanhan `address`, mutta ei uudempaa julkista kenttää `name`. Se ei takaa, että kaikki identiteettiin liittyvät ominaisuudet olisi varattu omistajalle.

### Toteutus ja historia

[pkc-js:n oikeustarkistukset](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) ja [yhteisön muokkaustestit](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) määrittävät nämä rajat. Rinse12 erotteli kolme roolia jo [joulukuun 2024 testeissä](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) ja vahvisti [ilmoituksessa 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445), että yhteisön etämuokkaus oli toteutettu.

## Mitä Bitsocial välttää

Bitsocial välttää tutun alustan kuristuspisteen, jossa yksi yritys hallitsee:

- sosiaalinen kaavio
- moderointitietokanta
- löydön pinta
- tilin nimiavaruudesta

Tämä keskeinen kohta tekee tuotepoliittisesta päätöksestä verkon laajuisen kiellon.

## Käytännön kompromissi

Paikallinen moderointi ei tarkoita, että kaikki sovellukset näyttävät samalta. Se tarkoittaa, että moderoinnin seuraukset pysyvät rajattuina:

- yhteisön säännöt pätevät yhteisön sisällä
- sovelluksen sisällä sovelletaan sovellussääntöjä
- kummastakaan ei tule automaattisesti protokollalakia

Sitä "ei globaaleja kieltoja" yrittää säilyttää.
