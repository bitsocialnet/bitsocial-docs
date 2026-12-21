---
title: Bitsocial Indexer
description: "Luo valitsemistasi yhteisöistä haettava arkisto."
sidebar_position: 6
---

# Bitsocial Indexer

Luo valitsemistasi yhteisöistä haettava arkisto. Indeksointiohjelman luettelo on aluksi tyhjä. Valitse seurattavat yhteisöt ja yhdistä ohjelma [Bitsocial CLI](/developer-tools/cli/) -taustaprosessiin.

## Näin haku toimii

Hakurobotti tallentaa julkaisut ja vastaukset SQLiteen. Haku kohdistuu tähän paikalliseen kopioon rajapinnan kautta, joten tulokset riippuvat ylläpitäjän indeksoimasta sisällöstä.

![Hakurobotti täyttää SQLite-tietokantaa, joka tarjoaa hakutuloksia rajapinnan kautta.](/img/diagrams/bitsocial-indexer.svg)

Valinnainen verkkokäyttöliittymä näyttää tulokset. Kahdessa julkisessa asennuksessa on eri luettelot ja käyttöliittymät.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Käynnistä oma indeksointiohjelma](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Asennusohje](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Lähdekoodi](https://github.com/bitsocialnet/bitsocial-indexer)
