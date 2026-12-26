---
title: "Bitsocial ja Freenet"
description: "Miten Freenet ja sen River-keskustelusovellus eroavat Bitsocialista ylläpidon, moderoinnin ja yksityisyyden suhteen ja kuka voi hyväksyä viestejä huoneen perustajan ollessa poissa verkosta?"
---

# Bitsocial ja Freenet

[Freenet](https://freenet.org/) on sovellusten ajamiseen tarkoitettu vertaisverkko. Sen [River](https://github.com/freenet/river)-ryhmäkeskustelusovelluksessa jokaisella huoneella on omistaja, jäsenet ja säännöt. Freenetin solmut tallentavat huoneen ja tarkistavat uudet viestit, joten jäsenet voivat jatkaa keskustelua perustajan ollessa poissa verkosta. Myös Bitsocial-yhteisön julkaisuja voi jakaa moni solmu, mutta vain yhteisön oma solmu voi hyväksyä uuden julkaisun. **Bitsocial on suunniteltu näin, jotta kukin yhteisö voi käyttää mitä tahansa ohjelmoitavissa olevaa roskapostin tarkistusta.**

![Riverin solmut tarkistavat viestit, vaikka omistaja olisi poissa verkosta. Bitsocialissa yhteisön solmu tekee yhteisön omat tarkistukset. Jos solmu sammuu, julkaiseminen keskeytyy, mutta muut solmut voivat edelleen jakaa kopioita.](/img/diagrams/freenet.svg)

Kaksi projektia on käyttänyt nimeä Freenet. Tällä sivulla käsitellään alun perin Locutus-nimistä verkkoa, joka otti Freenet-nimen käyttöön vuonna 2023. Vanhempi anonyymin julkaisemisen verkko jatkaa nimellä [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Miten Freenet toimii?

- **Sopimukset.** Sovellus määrittelee tietonsa ja niiden muutossäännöt pienessä WebAssembly-ohjelmassa, jota kutsutaan sopimukseksi. Kopioita säilyttävät solmut tarkistavat ja yhdistävät päivitykset samalla koodilla. Freenetissä ei ole lohkoketjua, eikä yhden huoneen muutos vaadi muun verkon suostumusta. Katso [miten River toimii](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Huoneet.** Jokaisella River-huoneella on oma sopimus. Se sisältää omistajan allekirjoittamat asetukset, jäsenluettelon, estot ja rajallisen määrän uusimpia viestejä. [Viestien tarkistuksessa](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) jokainen viesti varmennetaan kirjoittajan avaimella. Käyttäjällä on eri identiteetti jokaisessa huoneessa.
- **Liittyminen.** Jäsenet voivat kutsua muita mukaan. Julkisten huoneiden omistajat voivat myös sallia [avoimen liittymisen](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Uusi tulija voi silloin toimittaa työtodisteen ja liittyä alustavaksi jäseneksi. Huone rajoittaa tallennettavien alustavien kirjoittajien ja viestien määrää.
- **Moderointi.** Kutsut muodostavat puun, jonka huipulla on omistaja. Jos jäsen kutsuu ystävän, joka kutsuu kaksi muuta ihmistä, ensimmäinen jäsen voi estää kenet tahansa näistä kolmesta. River kutsuu tätä [kutsupuuhun perustuvaksi moderoinniksi](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Mitä eroa niillä on?

### Mitä tapahtuu, kun ylläpitäjä poistuu verkosta?

Kuvitellaan huone, jonka perustaja sammuttaa kannettavansa viikonlopuksi. River-huoneen nykyinen jäsen voi edelleen lähettää viestin. Niin kauan kuin solmut säilyttävät huoneen, ne voivat itse tarkistaa jäsenen allekirjoituksen ja soveltaa huoneen sääntöjä. Omistajalle varatun asetuksen muuttaminen vaatii yhä hänen allekirjoituksensa.

Myös Bitsocialissa omistaja voi pitää kannettavansa sammutettuna, jos yhteisön solmu toimii muualla. Jos itse solmu pysähtyy, yhteisöä voi vain lukea. Muut solmut voivat jatkaa viimeksi julkaistun version jakamista, kunnes sen allekirjoitettu tietue vanhenee. Ne eivät voi uusia tietuetta tai hyväksyä vastauksia. Katso [missä ja kuinka kauan julkaisuja säilytetään](/content-persistence/).

### Kuka voi muuttaa julkaisusääntöjä?

River-huoneen omistaja voi muuttaa sopimuksen tarjoamia asetuksia, kuten sitä, kuinka monta uusinta viestiä säilytetään. Uuden jäsenten hyväksymistavan lisääminen on suurempi muutos. Jokaisen huoneen tiedot varmentavan solmun on voitava tarkistaa samat todisteet, joten sopimuksessa on määriteltävä tarkistustapa.

Bitsocial-yhteisön ylläpitäjä voi muuttaa [varmennushaastetta](/custom-challenges/) yhteisön solmussa. Esimerkiksi [SpamBlocker](../anti-spam/spamblocker.md) voi päästää vastauksen läpi keskustelua keskeyttämättä ja pyytää samaa linkkiä toistuvasti julkaisevaa käyttäjää ratkaisemaan CAPTCHA-tehtävän. Palvelu voi muuttaa roskapostin tunnistustapaa ilman, että jokaisen solmun täytyy osata laskea riskipisteet.

**Miksi julkaiseminen keskeytyy, kun solmu poistuu verkosta?** Toinen solmu voi varmentaa eilisen julkaisun allekirjoituksen. Se ei voi ratkaista, läpäiseekö tämänpäiväinen vastaus yhteisön sisäisen roskapostitarkistuksen. Freenet-sovellus voisi vaatia palvelulta allekirjoitetun hyväksynnän, mutta silloin myös palvelun pitäisi olla verkossa jokaista uutta hyväksyntää varten.

Näin Bitsocial-yhteisöt voivat pysyä Web2:n tahdissa roskapostittajien muuttaessa taktiikkaa. Kukin ylläpitäjä voi parantaa tarkistuksia ja helpottaa tavallisten käyttäjien kirjoittamista ilman protokollapäivitystä.

### Kuka päättää, mitkä vastaukset näkyvät profiilissasi?

Riverissä solmut voivat tarkistaa, noudattaako jäsenen viesti huoneen sääntöjä. Bitsocialissa yhdenkin ihmisen profiili voi olla yhteisö. [BSIP-14](https://bsips.bitsocial.net/bsip-14/)-luonnoksen mukaan voit itse valita tarkistukset, jos sallit vastaukset profiilissasi. Profiilisi solmu voi hyväksyä vastauksia, vaikka puhelimesi olisi pois päältä. Jos solmu katkaisee yhteyden verkkoon, kukaan ei voi lisätä vastausta.

### Jäsenyys ja yksityisyys

Julkista River-huonetta voi lukea kuka tahansa sen osoitteen tunteva. Kirjoittaminen edellyttää hyväksymistä huoneeseen. Yksityisessä huoneessa River salaa viestit, huoneen nimen ja jäsenten nimimerkit. Huonetta säilyttävät solmut näkevät silti jäsenten määrän, kuka kutsui kenet ja viestien likimääräiset lähetysajat. Katso [Riverin yksityisyysmalli](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Bitsocialin yhteisöt ovat julkisia. Lukija voi tilata yhteisön sovelluksessa liittymättä jäsenluetteloon, ja kirjoittaja voi yrittää julkaista heti. Vaikka yhteisö sallisi kirjoittamisen vain luettelossa oleville, sen hyväksymät julkaisut ovat kaikkien luettavissa. Omistaja jakaa [moderaattoriroolit](/local-moderation/) riippumatta siitä, kuka toi kenetkin yhteisöön.

### Selain

Riverin verkkokäyttöliittymä voi muodostaa yhteyden [paikalliseen Freenet-solmuun](https://freenet.org/quickstart/). [Verkkodemo](https://freenet.org/try/) toimii ilman asennusta Freenet-tiimin ylläpitämän solmun avulla. Tällöin myös käyttäjän istunto toimii ylläpitäjän palvelimella.

Bitsocial-sovellus voi ajaa solmua tavallisella selaimen välilehdellä. Se voi hakea julkaisuja muilta solmuilta ja julkaista suoraan yhteisöön pubsubin välityksellä. Katso [vertaisverkko selaimessa](/browser-p2p/).

## Vertailu

| Ominaisuus                 | Freenet ja River                                                                             | Bitsocial                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Luokka                     | Vertaisverkon sovellusalusta ja ryhmäkeskustelusovellus                                      | Yhteisöjen vertaisverkko                                                          |
| Identiteetti               | Erillinen jäsenavain kussakin River-huoneessa                                                | Samat käyttäjän avainparit voivat toimia useissa yhteisöissä                      |
| Julkaisujen sijainti       | Uusimmat viestit Freenet-solmujen kopioimissa huoneen tiedoissa                              | Yhteisön solmu ja sen sisältöä jakavat solmut                                     |
| Kuka hyväksyy päivitykset? | Huoneen sopimusta ajavat solmut                                                              | Yhteisön solmu                                                                    |
| Perustaja poissa verkosta  | Jäsenet voivat jatkaa keskustelua niin kauan kuin solmut ylläpitävät huonetta                | Julkaiseminen jatkuu, jos yhteisön solmu pysyy verkossa                           |
| Roskapostin torjunta       | Kutsut tai työtodiste ja alustavien jäsenten rajoitukset                                     | Kukin yhteisö valitsee omat varmennustehtävänsä                                   |
| Moderointi                 | Jäsenet voivat estää kenet tahansa oman kutsupuun haaransa jäsenistä                         | Omistajat jakavat moderaattoriroolit                                              |
| Yksityisyys                | Julkiset huoneet ja salatut yksityishuoneet                                                  | Julkiset yhteisöt                                                                 |
| Selain                     | Verkkokäyttöliittymä, joka on yhteydessä paikalliseen tai palveluntarjoajan solmuun          | Vertaissolmu selaimen välilehdellä                                                |
| Keskeinen kompromissi      | Huone ei tarvitse omaa ylläpitopalvelinta, mutta solmujen on voitava tarkistaa samat säännöt | Omat julkaisukohtaiset tarkistukset, mutta yhteisö tarvitsee tavoitettavan solmun |
