---
title: Bitsocial Seeder
description: "Pidä yhteisösivut saatavilla, vaikka vain harva työpöytäsovelluksen käyttäjä olisi verkossa."
sidebar_position: 5
---

# Bitsocial Seeder

Työpöytäsovellukset jakavat jo lataamiaan yhteisöjä. Julkisella palvelimella toimiva erillinen jakaja voi tarjota kopioita ympäri vuorokauden.

## Kotireitittimen takana

Selain ei aina saa suoraa yhteyttä omistajan solmuun. Molemmat voivat muodostaa yhteyden julkiseen jakajaan, joka tarjoaa sivuja ja välittää julkaisuhaasteet.

![Yhteisösolmu ja selain muodostavat yhteyden julkiseen jakajaan.](/img/diagrams/bitsocial-seeder.svg)

Omistajan solmu päättää edelleen, mitkä julkaisut hyväksytään. Jos se poistuu verkosta, lukijat voivat hakea jaettuja kopioita, mutta uusien julkaisujen on odotettava.

## Käynnistä jakaja

Jakaja käyttää paikallista Bitsocial-taustaprosessia tai käynnistää mukana toimitetun prosessin. Erilliselle palvelimelle suositellaan Docker Composea.

[Asennusohje](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Lähdekoodi](https://github.com/bitsocialnet/bitsocial-seeder)
