---
title: Mukautetut roskapostin torjuntahaasteet
description: "Miten Bitsocial-yhteisöt voivat jatkuvasti parantaa roskapostin torjuntaa ja samalla helpottaa kirjoittajien arkea."
---

# Mukautetut roskapostin torjuntahaasteet

Napautat **Julkaise**, ja vastauksesi menee läpi. Olet saattanut juuri läpäistä roskapostitarkistuksen näkemättä yhtään CAPTCHA-tehtävää.

**Haaste** on tarkistus, jonka yhteisö tekee ennen julkaisun, vastauksen tai äänen hyväksymistä. **Kukin yhteisö voi käyttää mitä tahansa tarkistusta, jonka se pystyy ohjelmoimaan.** Sen solmu voi tarkistaa tilin iän, maineen, IP-osoitteen tai kuulumisen sallittujen käyttäjien luetteloon. Se voi pyytää kutsukoodia, tekstiviestivarmennusta, pientä maksua tai todistetta tokenin omistuksesta. Tarkistuksia voi myös yhdistellä.

## Miten SpamBlocker voi säästää sinulta yhden vaiheen

Oletetaan, että kirjaudut sisään lähettääksesi ensimmäisen vastauksesi yhteisössä, jossa on käytössä [SpamBlocker](./anti-spam/spamblocker.md). Vastaat uudestaan muutaman minuutin kuluttua. SpamBlocker tarkistaa uuden vastauksen ja voi hyödyntää aiempaa kirjautumistasi. Jos se riittää, voit jatkaa keskustelua ilman lisäpyyntöjä.

![SpamBlocker tarkistaa molemmat vastaukset. Kirjaudut sisään ensimmäistä varten, ja seuraava menee läpi ilman lisävaiheita.](/img/diagrams/spamblocker-replies.svg)

Yhteisö päättää, milloin varmennusta pyydetään. Pienen riskin julkaisu voi mennä läpi automaattisesti. Jos joku julkaisee saman linkin monta kertaa peräkkäin, häntä saatetaan pyytää ratkaisemaan CAPTCHA-tehtävä tai kirjautumaan sisään. Yhteisö voi hylätä todennäköisen roskapostin suoraan. Yhteystyyppiä koskevat säännöt voivat edellyttää kirjautumista myös silloin, kun riskipisteitä on vähän.

## Kuka voi vastata julkaisuihisi?

[BSIP-14](https://bsips.bitsocial.net/bsip-14/)-luonnoksen mukaan profiilisi on yhteisö, jossa vain sinä voit aloittaa keskusteluketjun. Oletusarvoisesti muut eivät voi vastata siellä. Jos sallit vastaukset, **päätät itse, miten profiilisi tarkistaa ne**.

Seedit luo tällä hetkellä profiileja, joissa vain omistaja voi julkaista. Kuvittele kaksi ihmistä, jotka käyttävät sovellusta, jossa voi vastata profiilien julkaisuihin. Maya käyttää SpamBlockeria, jotta vakituiset osallistujat voivat vastata kirjautumatta uudelleen sisään. Leo hyväksyy vastauksia vain sallittujen käyttäjien listalla olevilta henkilöiltä. Kumpikin voi muuttaa omia sääntöjään vaikuttamatta toiseen.

Nämä säännöt koskevat profiilissasi käytävää keskustelua. Jos jaat siellä kopion foorumijulkaisusta, alkuperäiseen keskusteluketjuun sovelletaan edelleen foorumin sääntöjä.

## Miksi yhteisön solmun on oltava verkossa

Solmut voivat jakaa kopioita hyväksytyistä julkaisuista. Vain yhteisön oma solmu voi hyväksyä uuden julkaisun. Jos se poistuu verkosta, **julkaiseminen keskeytyy**. Keskustelun kopio ei anna toiselle solmulle oikeutta ohittaa tarkistusta tai korvata sitä omallaan.

Näin ylläpitäjä voi käyttää yksityisiä tietoja, kuten viimeaikaisten yritysten historiaa, jakamatta niitä kaikille solmuille. Kukin yhteisö päättää itse, mihin palveluihin se luottaa ja mitä se kirjoittajiltaan vaatii.

![Sama tekijä — Yhteisö A → Ratkaise captcha, Yhteisö B → Syötä koodi](/img/diagrams/custom-challenges.svg)

## Web2:n tahdissa

Kun roskapostittajat muuttavat taktiikkaansa, Web2-sivusto voi muuttaa tapaansa tunnistaa heidät. Bitsocial-yhteisöllä on sama vapaus. Se voisi alkaa etsiä toistuvia linkkejä ja pyytää vain epäilyttävien julkaisujen kirjoittajia ratkaisemaan CAPTCHA-tehtävän. Vakio-osallistujat voisivat jatkaa keskustelua suoraan.

[Protokolla](./layman-protocol-explanation.md) määrittelee, miten sovellus ja yhteisö välittävät haasteen ja vastauksen toisilleen. Sovellus päättää, miten se näyttää haasteen. Ylläpitäjä voi jatkuvasti parantaa koodia, joka ratkaisee, **milloin varmennusta pyydetään**. Protokollan päivitystä ei tarvitse odottaa eikä muita yhteisöjä pyytää ottamaan käyttöön samoja sääntöjä.
