---
title: 5chan
description: Palvelimeton, hajautettu kuvalauta, joka on rakennettu Bitsocial-protokollan päälle ja jossa kuka tahansa voi luoda ja omistaa lautoja.
sidebar_position: 1
---

# 5chan

5chan on palvelimeton, ylläpitäjätön ja täysin hajautettu kuvalauta, joka toimii Bitsocial-protokollan päällä. Se noudattaa tuttua kuvalautojen hakemistorakennetta, mutta tuo mukaan hajautetun omistajuuden — kuka tahansa voi luoda laudan, ja useampi lauta voi kilpailla samasta hakemistopaikasta äänestyksen kautta.

## Lataukset

| Alusta    | Linkki                                                                                     |
| --------- | ------------------------------------------------------------------------------------------ |
| Web       | [5chan.app](https://5chan.app)                                                             |
| Web (ENS) | `5chan.eth` [Freedom Browserin](https://freedom.baby/), Braven tai IPFS Companionin kautta |
| Työpöytä  | Saatavilla Macille, Windowsille ja Linuxille                                               |
| Mobiili   | Saatavilla Androidille                                                                     |

## Kuvakaappaukset

**Luettelo** — Selaa Eläimet ja luonto -lautaa pikkukuvien avulla. Jokainen kuva avaa ketjun.

[![5chanin eläinlaudan pikkukuvat](/img/apps/5chan-catalog.png)](pathname:///img/apps/5chan-catalog.png)

**Ketju** — Seuraa aloitusviestiä ja vastauksia valokuvauskeskustelussa.

[![Valokuvauskeskustelu 5chanissa](/img/apps/5chan-thread.png)](pathname:///img/apps/5chan-thread.png)

## Miten laudat toimivat

5chan järjestää sisällön laudoiksi klassisen hakemistorakenteen avulla (esimerkiksi `/b/`, `/g/`). Toisin kuin perinteisillä kuvalaudoilla, joissa keskitetty ylläpitäjä hallitsee jokaista lautaa, 5chanissa kuka tahansa käyttäjä voi luoda oman lautansa ja omistaa sen kokonaan. Kun useampi lauta tavoittelee samaa hakemistopaikkaa, ne kilpailevat siitä; katso [Hakemistot](/directories/).

### Laudan luominen

Uuden laudan luominen edellyttää, että ajat `bitsocial-cli`-ohjelmaa vertaisverkkosolmuna. Näin lautaasi isännöidään hajautetusti ilman riippuvuutta keskitetystä palvelimesta.

[Yhteisön ylläpidon laitteistovaatimukset](/hardware-requirements/)

### Hakemistopaikkojen jako

Kunkin hakemiston ehdokaslaudat luetellaan `5chan-directories/5chan-<code>-directory.json`-tiedostossa [bitsocialnet/lists](https://github.com/bitsocialnet/lists)-repositoriossa, ja lauta liittyy hakemistoon pull requestilla kyseiseen tiedostoon. Lisäksi 5chan järjestää jokaiselle hakemistolle äänestyskilpailun [`@bitsocial/pubsub-voting`](https://github.com/bitsocialnet/pubsub-voting)-kirjaston avulla: jokainen 5chan Passin haltija saa yhden äänen, ja ääni luettelon ulkopuoliselle laudalle asettaa sen ehdolle. Kilpailut käydään Ethereumin pääverkossa. Eniten ääniä saanut lauta voittaa hakemiston, kunhan se on verkossa ja täyttää hakemiston vaatimukset. Kunnes joku äänestää hakemistossa, ratkaisee sen tiedostossa julkaistu järjestys.

## Sisäinen toteutus

Konepellin alla 5chan käyttää verkkoliikenteeseensä Bitsocial-protokollan yhteistä asiakaskerrosta.
Osoitteessa 5chan.app toimiva verkkosovellus ajaa oletuksena Helia-solmua selaimessa, joten
tavallinen välilehti liittyy verkkoon vertaisena: se lataa lautoja muilta vertaisilta ja julkaisee
pubsubin kautta ilman keskitettyä IPFS-yhdyskäytävää sisältöpolussa. Katso
[Selaimen vertaisverkko](/browser-p2p/), niin näet mitä se edellyttää ja mihin selainsolmu ei
edelleenkään pysty.

## Linkit

- **GitHub**: [github.com/bitsocialnet/5chan](https://github.com/bitsocialnet/5chan)
- **Telegram**: [t.me/fivechandev](https://t.me/fivechandev)
- **Lisenssi**: GPL-2.0-only
