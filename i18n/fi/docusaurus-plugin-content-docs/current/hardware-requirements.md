---
title: Laitteistovaatimukset
description: "Bitsocialin täyden solmun laitteisto yhdestä profiilista tai muutamasta Raspberry Pi ‑laitteen keskustelupalstasta miljoonan kommentin yhteisöön."
---

# Laitteistovaatimukset

Bitsocialin täydessä solmussa on kaksi prosessia, [Kubo](https://github.com/ipfs/kubo)-taustapalvelu (IPFS) ja protokollaa suorittava Node.js-prosessi. Sekä [`bitsocial-cli`](/developer-tools/cli/) että palvelujen [5chan](/apps/5chan/) ja [Seedit](/apps/seedit/) työpöytäsovellukset käynnistävät molemmat, olipa solmussa yksi profiili, muutama palsta tai suuri yhteisö.

Solmu tarvitsee tavallista IPFS-solmua vähemmän resursseja. Sisältö on pelkkää tekstiä, kukin solmu tallentaa vain omat yhteisönsä ja solmut löytävät toisensa HTTP-seurantapalvelimien avulla IPFS:n DHT:n sijaan.

## Pikaopas

| Solmun sisältö                                                            | RAM   | Suoritin              | Tallennustila                                   | Esimerkkejä                                       |
| ------------------------------------------------------------------------- | ----- | --------------------- | ----------------------------------------------- | ------------------------------------------------- |
| Yksi [profiili](#profiles-and-desktop-apps) tai muutama pieni yhteisö     | 2 GB  | 2 ydintä, 64-bittinen | 16 GB, mieluiten SSD                            | Raspberry Pi 4 tai 5 (vähintään 2 GB), pienin VPS |
| Kymmeniä palstoja tai yksi yhteisö, jossa on kymmeniätuhansia kommentteja | 4 GB  | 4 ydintä              | 64 GB SSD                                       | Raspberry Pi 5 (4 tai 8 GB) ja SSD, pieni VPS     |
| Yksi yhteisö, jossa on satojatuhansia tai enintään miljoona kommenttia    | 16 GB | Vähintään 4 ydintä    | NVMe-SSD, noin 20 GB miljoonaa kommenttia kohti | Pöytäkone, minitietokone tai keskikokoinen VPS    |

[Työpöytäsovellukset](#profiles-and-desktop-apps) käyttävät samaa solmua, joten taulukko koskee myös niiden yhteisöjä. Ohjearvot perustuvat alla oleviin mittauksiin. Niissä on varaa käyttöjärjestelmälle ja uudelleenkäynnistyksen jälkeiselle ensimmäiselle julkaisulle, jolloin kuormitus on suurin.

## Miksi solmu on tavallista IPFS-solmua kevyempi

Kubon README suosittelee vähintään 6 GB RAM-muistia ja kahta ydintä. Suuri osa kuluu Amino-DHT:n reititystaulun ylläpitoon ja jokaisen tallennetun lohkon ilmoittamiseen uudelleen. Kubo arvioi kulutukseksi noin 1 GiB RAM-muistia 20 miljoonaa kohdetta kohti. Bitsocial ei käytä DHT:tä.

- **Seurantapalvelimet DHT:n sijaan.** Bitsocial määrittää Kubon lähettämään haut ja ilmoitukset vain HTTP-seurantapalvelimille (`bitsocial-cli` sisältää oletuksena kuusi). Yhteisötietueet kulkevat pubsubin kautta. DHT:n reititystaulua tai ilmoitusten uusintakierrosta DHT:ssä ei tarvita. Palvelimet säilyttävät ilmoitukset 24 tuntia, joten solmu uusii ne. Katso [vertaisverkkoprotokolla](/peer-to-peer-protocol/).
- **Vain tekstiä.** Julkaisussa on enintään 40 KB allekirjoitettua tekstiä. Kuvat ja videot ovat ulkoisia linkkejä. Solmu ei tallenna eikä tarjoa mediaa.
- **Vain omat yhteisöt.** Solmu säilyttää ylläpitämänsä yhteisöt, ei koko verkkoa. Kukin yhteisö päättää vanhojen julkaisujen [säilytysajasta](/content-persistence/).
- **Vanhojen sivujen poisto.** Jokainen päivitys kirjoittaa yhteisön sivut uudelleen. `bitsocial-cli` käynnistää Kubon roskienkeruun tunnin välein vanhojen sivujen poistamiseksi.

## Mittaustulokset

Luvut ovat peräisin Bitsocial-tiimin pääsolmusta ja kaikkien solmujen käyttämän protokollakirjaston [pkc-js](https://github.com/pkcprotocol/pkc-js) suuren palstan testistä. Raspberry Pi ‑suositukset perustuvat näihin muisti- ja levylukuihin. Itse laitetta ei ole vielä testattu.

| Solmu                                                              | Node.js-muisti                          | Kubo-muisti   | Levy                                                               |
| ------------------------------------------------------------------ | --------------------------------------- | ------------- | ------------------------------------------------------------------ |
| Pääsolmu, 75 yhteisöä, kolme päivää uudelleenkäynnistyksestä       | Noin 630 MB ja noin 115 MB sivutustilaa | Noin 205 MB   | Ei mitattu                                                         |
| Testi, 2 000 ketjua ja 62 298 kommenttia, ensimmäinen julkaisu     | Huippu 1,66 GB                          | Huippu 210 MB | Ei mitattu                                                         |
| Testi, 33 000 ketjua ja 1 020 719 kommenttia, ensimmäinen julkaisu | Huippu 6,4 GB                           | Huippu 914 MB | SQLite 1,9 GB, Kubon tietovarasto enintään 15,5 GB ennen siivousta |

![Muistihuippu ensi julkaisussa — 62 298 kommenttia (Node.js 1.66 GB, Kubo 210 MB), 1 020 719 kommenttia (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

Lokakuussa 2026 versioilla Kubo 0.43.1 ja Node.js 22 kaksi ensimmäistä julkaisukierrosta kestivät 62 298 kommentilla 19,7 ja 3,7 sekuntia. Miljoonalla ne kestivät 18,9 ja noin 5 minuuttia. Käynnistyksen jälkeen solmu lisää kaikki kommentit uudelleen Kuboon ja rakentaa kaikki sivut uudelleen. Huipun jälkeen muistinkäyttö laskee.

## CPU

Pienelle solmulle riittää kaksi 64-bittistä ydintä, sillä Kubo ja Node.js toimivat rinnakkain. Nopeampi suoritin lyhentää etenkin aikaa, jonka kuluttua lukijat näkevät uuden julkaisun. Miljoonalla kommentilla kierros kesti minuutteja. Valitse silloin Raspberry Pi ‑laitteen sijaan pöytäkone, minitietokone tai VPS.

## Tallennustila

Tilantarve kasvaa tallennettujen kommenttien määrän mukana.

- **SQLite.** Oma tietokanta kullekin yhteisölle, noin 2 KB kommenttia kohti.
- **Kubo.** Tietovarastossa ovat kommentit, nykyiset sivut ja vanhat sivut seuraavaan tunnin välein tehtävään siivoukseen asti.

Varaa noin 20 GB miljoonaa kommenttia kohti huiput mukaan lukien. Vanhoja ketjuja poistava palsta (5chanissa oletuksena 48 tunnin jälkeen) pysyy pienenä vilkkaassakin käytössä.

Käytä SSD-levyä. SQLiten ja Kubon jatkuvat pienet satunnaiskirjoitukset ovat microSD-korteilla hitaita ja kuluttavat niitä. Liitä Raspberry Pi ‑laitteeseen USB 3 ‑SSD tai käynnistä siltä. Pi 5 tukee myös NVMe HAT ‑lisäkorttia.

## Verkko ja käytettävyys

- **Kaistanleveys.** Mikä tahansa jatkuva laajakaistayhteys riittää. Liikenne on tekstiä, kuten allekirjoitettuja julkaisuja, ääniä ja julkaisusivuja. Lähetysnopeus ratkaisee, koska lukijat hakevat sivut solmusta. Lukijat ja [jakajat](/content-persistence/#who-keeps-posts-online) jakavat kuormaa yhteisön kasvaessa.
- **Käytettävyys.** Vain verkossa oleva solmu vastaa haasteisiin ja hyväksyy uusia julkaisuja. Käytä aina päällä olevaa konetta.
- **Tavoitettavuus.** Tarkista komennolla `bitsocial reachability status` (`bitsocial-cli` 0.19.123 tai uudempi), saavatko työpöytäsolmut ja selaimet yhteyden. `bitsocial reachability setup` ohjaa portit reitittimen takana UPnP:n avulla ja hankkii selainten hyväksymän varmenteen. Jakajatkin tuovat kotireitittimien takana olevat yhteisöt selainten ulottuville.

## Käyttöjärjestelmä

- 64-bittinen Linux, macOS tai Windows. Käytä Raspberry Pi ‑laitteessa 64-bittistä Raspberry Pi OS ‑järjestelmää.
- Kun asennat `bitsocial-cli`-ohjelman npm:llä, käytä [tuettua Node.js-versiota](https://github.com/bitsocialnet/bitsocial-cli#readme) (22.x alkaen versiosta 22.23.5, 24.x alkaen versiosta 24.22.3 tai 26.15.1 ja uudemmat). Docker-levykuva tukee alustoja `linux/amd64` ja `linux/arm64`. Katso [Bitsocial CLI](/developer-tools/cli/).

## Profiilit ja työpöytäsovellukset {#profiles-and-desktop-apps}

- **Profiilit.** Luonnoksen [BSIP-14](https://bsips.bitsocial.net/bsip-14/) mukaan profiili on tavallinen yhteisö, jossa vain tekijä julkaisee. Se on pienin solmun ylläpidettävä yksikkö, joten siihen soveltuu taulukon ensimmäinen rivi. Siirtyminen ulkoisesta RPC-palvelusta omaan profiilisolmuun Raspberry Pi ‑laitteessa on Bitsocialin tarjoama [irtautumistapa](/flagship-bitsocial-app/#non-custodial-rpc).
- **Työpöytäsovellukset.** 5chanin ja Seeditin sovellukset sisältävät Kubon ja käyttävät samaa solmua ja reititystä seurantapalvelimien kautta. Ne jakavat avaamiasi yhteisöjä käynnissä ollessaan ja tarvitsevat ikkunaa varten hieman enemmän muistia kuin `bitsocial-cli`. Yhteisö on verkossa vain sovelluksen ollessa auki. Jos muut ovat siitä riippuvaisia, käytä `bitsocial-cli`-ohjelmaa aina päällä olevalla koneella.
