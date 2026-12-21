---
title: "Bitsocial ja Usenet"
description: "Miten ryhmän perustaminen ja vastausten moderointi eroavat Usenetin uutisryhmissä ja Bitsocialin yhteisöissä, ja miten keskustelut pysyvät saatavilla palvelimen vikaantuessa?"
---

# Bitsocial ja Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) on julkinen keskusteluverkko, joka jakautuu aihekohtaisiin uutisryhmiin. Kaksi ihmistä voi lukea samaa ketjua ja vastata toisilleen eri uutispalvelinten kautta. Myös Bitsocial-sovelluksissa, kuten [Seedit](/apps/seedit/)-sovelluksessa, lukijat voivat saada kopioita ketjusta eri vertaissolmuilta.

Ero näkyy, kun joku vastaa. Moderoimattomassa uutisryhmässä useat palvelimet voivat hyväksyä uusia viestejä toisistaan riippumatta. Bitsocialissa jokainen vastaus menee yhteisön oman solmun hyväksyttäväksi.

## Miten Usenet toimii?

- **Uutisryhmät.** Lukija muodostaa yhteyden uutispalvelimeen ja näkee sen tarjoamat ryhmät. Uutisryhmien lukuohjelmat ja palvelimet vaihtavat artikkeleiksi kutsuttuja viestejä [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) -protokollan avulla.
- **Keskusteluketjut.** Jokaisella artikkelilla on yksilöllinen `Message-ID`-tunniste. Vastauksen [`References`-otsake](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) luettelee aiempien artikkelien tunnisteet, jotta lukuohjelmat voivat koota keskustelun uudelleen.
- **Jakelu.** Palvelimet [välittävät artikkeleita](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) muille kyseisistä ryhmistä kiinnostuneille palvelimille. Palvelin voi saada saman artikkelin useaa reittiä ja karsia kaksoiskappaleet tunnisteen perusteella.
- **Moderointi.** Moderoidussa ryhmässä viestit lähetetään [moderaattorin](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) hyväksyttäviksi ennen jakelua. Palvelimet voivat myös suodattaa artikkeleita paikallisesti, jopa moderoimattomissa ryhmissä.

## Mitä eroa niillä on?

### Ryhmän perustaminen

Oletetaan, että haluat perustaa ryhmän vanhojen radioiden korjaamisesta. Voit lisätä sen omalle uutispalvelimellesi. [`newgroup`-ohjausviestillä](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) pyydetään muitakin palvelimia luomaan ryhmä. Kukin ylläpitäjä [päättää, suostuuko pyyntöön](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Jos lukijan palvelin ei ota ryhmää tarjontaansa, lukijan on löydettävä toinen tapa päästä ryhmään.

Bitsocialissa luot [yhteisön avainparin](/identity-and-ownership/), käynnistät yhteisön solmun ja jaat yhteisön osoitteen. Lukijat voivat avata yhteisön suoraan, vaikka se ei olisi minkään sovelluksen [hakemistossa](/directories/).

### Kuka voi pysäyttää roskapostin?

![Moderoimaton ryhmä — A näyttää mainoksen, B piilottaa mainoksen. Bitsocial — Solmu torjuu mainoksen, Ei mainosta A:lle, Ei mainosta B:lle.](/img/diagrams/usenet.svg)

Jos yksi Usenet-palvelin suodattaa radioliikkeen mainoksen pois, toisen palvelimen lukijat voivat silti nähdä sen. Moderoidussa ryhmässä moderaattori voi hylätä mainoksen ennen kuin se lähtee jakeluun.

Bitsocial-yhteisö voi käyttää kunkin vastauksen yhteydessä [varmennustehtävää](/custom-challenges/), esimerkiksi CAPTCHA-tehtävää ensikertalaisille. Jos solmu hylkää vastauksen, se ei koskaan päädy yhteisön keskusteluketjuun. [Moderaattorit](/local-moderation/) voivat myös poistaa julkaisuja jälkikäteen.

### Kun palvelin poistuu verkosta

Jos Usenet-palveluntarjoajasi lopettaa toimintansa, voit jatkaa kirjoittamista toisen palvelimen kautta, jos se tarjoaa ryhmän ja sallii viestien lähettämisen. Vanhoissa ketjuissa voi olla aukkoja. Palvelimet voivat määrittää samalle ryhmälle eri [säilytysajat](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html).

Jos Bitsocial-yhteisön solmu poistuu verkosta, koko yhteisöä voi vain lukea. Muut solmut voivat [jatkaa uusimman version jakamista](/content-persistence/) niin kauan kuin sen allekirjoitettu tietue on voimassa. Omistaja voi käynnistää solmun uudelleen toisella koneella käyttämällä samaa avainta ja samoja tietoja.

## Vertailu

| Ominaisuus                | Usenet                                                                                        | Bitsocial                                                                     |
| ------------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Luokka                    | Julkiset uutisryhmät toisiinsa yhdistetyillä uutispalvelimilla                                | Yhteisöjen vertaisverkko                                                      |
| Ryhmän identiteetti       | Sama nimi eri palvelimilla                                                                    | Yhteisön avainpari                                                            |
| Ryhmien löytäminen        | Lukijan palvelimen tarjoamat ryhmät                                                           | Suorat osoitteet ja sovellusten hakemistot                                    |
| Julkaisujen sijainti      | Kopiot mukana olevilla palvelimilla                                                           | Yhteisön solmu ja sen sisältöä jakavat solmut                                 |
| Kuka hyväksyy vastaukset? | Viestien lähettämisen sallivat palvelimet, moderoiduissa ryhmissä moderaattorin hyväksynnällä | Yhteisön solmu                                                                |
| Roskapostin torjunta      | Palvelinten suodattimet ja ryhmien valinnainen moderointi                                     | Kukin yhteisö valitsee omat varmennustehtävänsä                               |
| Käyttökatkot              | Lukijat voivat vaihtaa toiseen ryhmää tarjoavaan palvelimeen                                  | Uudet julkaisut odottavat yhteisön solmun paluuta                             |
| Keskeinen kompromissi     | Useita tapoja julkaista, mutta keskusteluhistoria voi vaihdella palvelimittain                | Yhteiset julkaisusäännöt, mutta yhden tietyn solmun on oltava tavoitettavissa |
