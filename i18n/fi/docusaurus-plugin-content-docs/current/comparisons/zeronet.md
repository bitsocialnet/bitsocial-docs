---
title: "Bitsocial ja ZeroNet"
description: "Miten ZeroNet ja sen ZeroTalk-foorumi eroavat Bitsocialista sivustojen jakamisen, julkaisuoikeuksien ja roskapostin torjunnan suhteen ja mitä tapahtuu omistajan poistuessa verkosta?"
---

# Bitsocial ja ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) antaa sivuston kävijöiden ladata sivuston tiedostoja toisiltaan ja jakaa niitä seuraaville kävijöille. Sen päälle rakennettu [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) on [Seeditin](/apps/seedit/) kaltainen foorumi, jossa on keskusteluketjuja, vastauksia ja plusääniä.

Sekä ZeroTalkissa että Bitsocialissa lukijat voivat auttaa pitämään keskustelun saatavilla. Mitä tapahtuu, jos omistajan solmu poistuu verkosta? ZeroTalkissa julkaisuoikeuden jo saaneet kirjoittajat voivat jatkaa julkaisemista muiden solmujen kautta. Bitsocialissa lukijat voivat edelleen jakaa kopioita, mutta uudet vastaukset joutuvat odottamaan yhteisön solmun paluuta.

## Miten ZeroNet toimii?

- **Sivustot.** Sivuston osoite johdetaan julkisesta avaimesta. Omistaja allekirjoittaa `content.json`-tiedoston, joka luettelee sivuston tiedostot ja niiden tiivisteet. Solmut tarkistavat allekirjoituksen ja tiivisteet ennen päivityksen hyväksymistä. ZeroNet käyttää Bitcoinin osoite- ja allekirjoitusmuotoja tallentamatta sivustoja tai päivityksiä Bitcoinin lohkoketjuun. Katso [ZeroNetin usein kysytyt kysymykset](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Solmujen löytäminen.** Paikallinen ZeroNet-asiakasohjelma kysyy BitTorrent-seurantapalvelimilta, mitkä solmut jakavat sivustoa. Se lataa niiltä tiedostot, jakaa niitä muille kävijöille ja hakee muutokset sivuston päivittyessä. Selain avaa paikallisen asiakasohjelman verkkokäyttöliittymän.
- **Useita kirjoittajia.** Sivuston omistaja voi sallia tiedostojen allekirjoittamisen muilla avaimilla tietyissä hakemistoissa. Sivuston [käyttäjäsisällön säännöillä](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) voi rajoittaa tiedostojen nimiä ja kokoja, määrittää hyväksytyt varmenteiden myöntäjät ja estää yksittäisiä kirjoittajia.
- **Foorumiviestit.** [ZeroTalkissa](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) jokaisella kirjoittajalla on oma hakemisto, jossa on `data.json`-tiedosto. Kun joku vastaa, hänen asiakasohjelmansa [tallentaa ja julkaisee päivityksen](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Solmut voivat itse tarkistaa kirjoittajan allekirjoituksen ja varmenteen foorumin sääntöjen mukaan.

## Mitä eroa niillä on?

### Kuka hyväksyy vastauksen?

![ZeroTalk — Tekijä → Allekirj. tiedosto → Vertaiset tarkistavat. Bitsocial — Tekijä → Allekirj. vastaus → Solmu tarkistaa.](/img/diagrams/zeronet.svg)

ZeroTalk-foorumin omistaja asettaa säännöt etukäteen. Kun kirjoittajalla on hyväksytyn myöntäjän varmenne, sen enempää myöntäjän kuin sivuston omistajankaan ei tarvitse allekirjoittaa jokaista vastausta. Sivuston säännöt tuntevat solmut voivat hyväksyä kirjoittajan uuden tiedoston suoraan. Omistaja päättää edelleen itse sivuston muutoksista, myös siitä, mihin myöntäjiin sivusto luottaa.

Bitsocialissa kirjoittaja allekirjoittaa vastauksen ja lähettää sen yhteisön solmulle. Solmu tarkistaa julkaisun, suorittaa yhteisön määrittämän varmennustehtävän ja päättää, otetaanko vastaus mukaan. Muut solmut voivat levittää tulosta, mutta yhteisön sisällön jakaminen ei anna niille oikeutta hyväksyä julkaisuja yhteisön puolesta. Katso [vertaisverkkoprotokolla](/peer-to-peer-protocol/).

### Roskapostin torjunta

[ZeroTalkin esimerkkiasetuksissa](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) hyväksytään myöntäjien `zeroid.bit` ja `kxoid.bit` varmenteet, ja jokainen kirjoittaja saa oletuksena 20 000 tavua tilaa. Säännöillä voi antaa yksittäiselle kirjoittajalle lisää tilaa tai estää hänet kokonaan. Uusi kirjoittaja tarvitsee sivuston luottaman myöntäjän, vaikka moni solmu jakaisi foorumia. Muut ZeroNet-sivustot voivat valita eri säännöt.

Bitsocialin käyttäjät voivat luoda avainparin paikallisesti. Kukin yhteisön ylläpitäjä voi suorittaa omaa koodiaan ennen julkaisun hyväksymistä. Yhteisö voi esimerkiksi pyytää ensikertalaista ratkaisemaan CAPTCHA-tehtävän ja antaa aiemmin kirjoittaneen ohittaa sen. Katso [omat tehtävät roskapostin torjuntaan](/custom-challenges/).

### Mikä pysyy saatavilla?

ZeroNet-solmu säilyttää paikallisen kopion sivustosta ja sen näyttämiseen tarvittavasta koodista. Kävijä voi avata ladatut sivut uudelleen ilman verkkoyhteyttä. Uusi kävijä tarvitsee edelleen yhteyden solmuun, jolla on tiedostot.

Bitsocialissa yhteisö ja sovellus ovat erillisiä. [5chan](/apps/5chan/) ja Seedit voivat näyttää saman yhteisön eri asetteluilla. Jos yhteisön solmu pysähtyy, muut solmut voivat jakaa viimeksi julkaistua versiota niin kauan kuin sen allekirjoitettu tietue on voimassa. Tietueen vanhennuttuakin julkaisun sisältötunnuksen tunteva lukija voi hakea julkaisun, jos jokin solmu on säilyttänyt sen. Katso [missä ja kuinka kauan julkaisuja säilytetään](/content-persistence/).

### Selain

ZeroNetin tavallisessa kokoonpanossa kävijän laitteella toimii erillinen asiakasohjelma. Bitsocial-sovellukset voivat ajaa vertaissolmua selaimen välilehdellä. Tietokoneen käyttäjät voivat myös auttaa jakamaan lukemiensa yhteisöjen sisältöä. Katso [vertaisverkko selaimessa](/browser-p2p/).

## Projektin tila

Alkuperäisen ZeroNet-koodivaraston oletushaaran [viimeinen muutos](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) tehtiin 25. tammikuuta 2021. Vertailu koskee kyseistä asiakasohjelmaa ja alkuperäistä ZeroTalk-esimerkkiä. Projektista haarautuneilla hankkeilla, kuten [ZeroNetX](https://github.com/ZeroNetX/ZeroNet):llä, on oma kehityshistoriansa.

## Vertailu

| Ominaisuus                      | ZeroNet ja ZeroTalk                                                                                 | Bitsocial                                                                          |
| ------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Luokka                          | Vertaisverkkosivustot, myös foorumit                                                                | Yhteisöjen vertaisverkko                                                           |
| Identiteetti                    | Sivustojen avaimet ja ZeroTalkissa kirjoittajien varmennetut avaimet                                | Käyttäjien ja yhteisöjen Ed25519-avainparit                                        |
| Julkaisujen sijainti            | Kirjoittajien tiedostot, joita sivustoa jakavat solmut kopioivat                                    | Yhteisön solmu ja sen sisältöä jakavat solmut                                      |
| Kuka hyväksyy julkaisut?        | Jokainen solmu tarkistaa sivuston allekirjoitetut säännöt                                           | Yhteisön solmu                                                                     |
| Roskapostin torjunta            | Hyväksytyt myöntäjät, tiedostorajat ja estot ZeroTalkissa                                           | Kukin yhteisö valitsee omat varmennustehtävänsä                                    |
| Omistajan solmu poissa verkosta | Varmenteen saaneet kirjoittajat voivat yhä julkaista muiden solmujen kautta                         | Solmut voivat jakaa kopioita, mutta uudet julkaisut odottavat                      |
| Selain                          | Paikallisen asiakasohjelman verkkokäyttöliittymä                                                    | Vertaissolmu selaimen välilehdellä                                                 |
| Keskeinen kompromissi           | Julkaiseminen voi jatkua ilman omistajaa, mutta uudet kirjoittajat tarvitsevat hyväksytyn myöntäjän | Joustavat julkaisukohtaiset tarkistukset, mutta yhteisön solmun on oltava verkossa |
