---
title: "Bitsocial ja Aether"
description: "Miten Aetherin vertaisverkon keskustelufoorumit eroavat Bitsocialista moderaattorien valinnan, paikallisen suodatuksen, työtodisteen ja julkaisujen säilytysajan suhteen?"
---

# Bitsocial ja Aether

[Aether](https://getaether.net/) on vertaisverkossa toimiva keskustelusovellus, jossa on aihekohtaisia foorumeita, keskusteluketjuja ja äänestysmahdollisuus. [Seeditin](/apps/seedit/) tavoin sen avulla voi perustaa yhteisön pyytämättä sille tilaa alustan ylläpitäjältä.

Moderaattorin päätöksellä on eri merkitys näissä järjestelmissä. Aetherissa kahdella ihmisellä voi olla sama kopio keskusteluketjusta, vaikka he olisivat eri mieltä siitä, mitkä vastaukset piilotetaan. Bitsocialissa yhteisön solmu päättää jo siitä, mitkä vastaukset ylipäätään pääsevät ketjuun.

## Miten Aether toimii?

- **Replikointi.** Aetherin solmut pyrkivät säilyttämään kopion verkon tuoreista teksteistä, myös sellaisten foorumien viesteistä, joita lukija ei ole koskaan avannut. Solmut vaihtavat muutokset keskenään muodostaessaan yhteyden. Jokainen asiakasohjelma rakentaa yhteisistä tiedoista oman näkymänsä foorumeihin ja ketjuihin. Katso [Aetherin tekninen yleiskatsaus](https://getaether.net/docs/tech/).
- **Identiteetti ja roskaposti.** Käyttäjät allekirjoittavat julkaisunsa avainparilla. Jokaiseen muutokseen, myös annettuun ääneen, liittyy lisäksi Hashcashiin perustuva työtodiste. Sen luominen vie lähettäjältä laskenta-aikaa, ja solmut tarkistavat sen ennen muutoksen hyväksymistä.
- **Säilytys.** Asiakasohjelma säilyttää sekä verkon että paikallisen historian [oletuksena 180 päivää](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88). Aika- tai tilarajan täyttyessä solmu alkaa poistaa sisältöä, jonka viimeisimmästä tapahtumasta on pisin aika.
- **Moderointi.** Foorumin perustaja voi nimetä moderaattoreita. Heidän toimensa näkyvät julkisessa lokissa, ja lukija voi poistaa yksittäisen moderaattorin käytöstä paikallisesti. Aetherin [moderointimallissa](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) lukijan omat valinnat ohittavat foorumin oletusasetukset.

## Mitä eroa niillä on?

### Mitä tapahtuu, kun moderaattori poistaa vastauksen?

![Aether — Lukija valitsee (A näkee vastauksen, B piilottaa vastauksen). Bitsocial — Poisto hyväksytty (A näkee poiston, B näkee poiston).](/img/diagrams/aether.svg)

Oletetaan, että moderaattori poistaa vastauksen aiheeseen kuulumattomana. Aether välittää moderointitoimen tiedot keskustelun mukana. Moderaattoriin luottavalta lukijalta vastaus piilotetaan. Moderaattorin käytöstä poistanut lukija näkee sen edelleen omassa kopiossaan. Molemmat voivat jatkaa samalla foorumilla.

Bitsocialissa yhteisön solmu tarkistaa moderaattorin allekirjoittaman pyynnön omistajan määräämien roolien perusteella. Jos solmu hyväksyy poiston, yhteisö julkaisee muutoksen kaikille. Alkuperäisen vastauksen tallentaneella voi yhä olla siitä kopio. Kukin sovellus voi lisäksi suodattaa näyttämäänsä sisältöä. Katso [paikallinen moderointi](/local-moderation/).

### Kuka valitsee moderaattorit?

Aetherin [vaalisäännöt](https://getaether.net/docs/faq/voting_and_elections/) kuvaavat jatkuvaa äänestystä. Keskusteluun osallistuvat voivat äänestää moderaattorin lisäämisestä tai erottamisesta. Julkiset äänet ovat voimassa kuusi kuukautta, ja tulos määrää oletusasetuksen niille lukijoille, jotka eivät ole tehneet omaa valintaa. [Vaalivälilehti asiakasohjelman julkaistussa lähdekoodissa](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) näyttää yhä pelkkää paikkamerkkiä. Usein kysytyissä kysymyksissä kuvataan suunniteltu äänestysmenettely, mutta tällä välilehden versiolla ei voi äänestää.

Bitsocialissa yhteisön omistaja valitsee sen moderaattorit. Kaksi eri moderaattoriryhmien hoitamaa yhteisöä voi kilpailla samasta aiheesta sovelluksen [hakemistossa](/directories/). Jos toinen yhteisö saa Seeditissä polun `/s/funny`, uudet kävijät päätyvät sinne. Vanha yhteisö pitää moderaattorinsa, julkaisunsa ja osoitteensa.

### Missä roskaposti torjutaan?

Aether tekee massajulkaisemisesta kallista vaatimalla työtä jokaista muutosta varten. Kun julkaisu läpäisee verkon tarkistukset, solmut voivat kopioida sen, vaikka niiden lukijat piilottaisivat sen. Bitsocialissa kukin yhteisö voi käyttää erilaista [varmennustehtävää](/custom-challenges/) ennen julkaisun lisäämistä syötteeseensä. Yksi voi pyytää ratkaisemaan CAPTCHA-tehtävän ja toinen tarkistaa sallittujen kirjoittajien luettelon. Hylätyt julkaisut jäävät pois yhteisön julkaisemista tiedoista.

### Mitä kunkin lukijan on tallennettava?

Aetherin laajan replikoinnin ansiosta lukija voi avata toisen foorumin jo levyllä olevista tiedoista. Samalla uusi asennus joutuu hakemaan aiempia tapahtumia paljon laajemmalta kuin lukijan tilaamilta foorumeilta.

Bitsocialin asiakasohjelma hakee lukijan avaamat yhteisöt ja ketjut. Ne saa yhteisön solmulta ja sisältöä jakavilta solmuilta. Yhteisöt päättävät omista säilytyskäytännöistään, joten lyhytikäinen kuvalauta ja vuosien historian säilyttävä foorumi voivat käyttää samaa protokollaa. Uudet julkaisut edellyttävät yhteyttä yhteisön solmuun. Katso [missä ja kuinka kauan julkaisuja säilytetään](/content-persistence/).

## Projektin tila

Aetherin [työpöytäversion muutoslokin](https://getaether.net/docs/changelog/) viimeinen merkintä on `2.0.0.dev.15` marraskuulta 2020. Alkuperäisen asiakasohjelman oletushaaran [viimeinen muutos](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) tehtiin heinäkuussa 2021. Ei tiedetä, kuinka moni solmu vaihtaa yhä julkaisuja.

## Vertailu

| Ominaisuus            | Aether                                                                              | Bitsocial                                                                              |
| --------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Luokka                | Vertaisverkon keskustelusovellus                                                    | Yhteisöjen vertaisverkko                                                               |
| Identiteetti          | Käyttäjien avainparit                                                               | Käyttäjien ja yhteisöjen Ed25519-avainparit                                            |
| Mitä solmu säilyttää? | Tuoreita tekstejä eri foorumeilta                                                   | Lukemiensa tai jakamiensa yhteisöjen sisältöä                                          |
| Julkaiseminen         | Solmut vaihtavat allekirjoitettuja muutoksia suoraan                                | Yhteisön solmu hyväksyy tai hylkää jokaisen julkaisun                                  |
| Roskapostin torjunta  | Työtodiste jokaiselle muutokselle                                                   | Yhteisön valitsemat varmennustehtävät                                                  |
| Moderointi            | Julkiset toimet, jotka lukijat voivat ohittaa paikallisesti                         | Omistajat jakavat roolit ja yhteisön solmu toteuttaa päätökset                         |
| Säilytys              | Oletuksena 180 päivää paikallisten rajojen puitteissa                               | Kukin yhteisö määrää oman käytäntönsä                                                  |
| Selain                | Työpöytäohjelma, jossa on mukana vertaissolmu                                       | Vertaissolmu selaimen välilehdellä                                                     |
| Keskeinen kompromissi | Lukijat voivat valita moderaattorit, mutta solmut kopioivat myös muita keskusteluja | Lukijat hakevat sisältöä valikoiden, mutta uudet julkaisut riippuvat yhteisön solmusta |
