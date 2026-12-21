---
title: Bitsocial Seeder
description: "Panatilihing naaabot ang mga pahina ng komunidad kahit iilan lang ang mambabasang online sa desktop."
sidebar_position: 5
---

# Bitsocial Seeder

Ibinabahagi na ng mga desktop app ang mga komunidad na nilo-load nila. Kayang maghatid ng mga kopya ng isang nakalaang seeder sa pampublikong server buong araw at gabi.

## Sa likod ng router sa bahay

Maaaring hindi direktang makakonekta ang browser sa node ng may-ari. Pareho silang puwedeng kumonekta sa pampublikong seeder na naghahatid ng mga pahina at nagpapasa ng mga hamon sa paglalathala.

![Kumokonekta ang node ng komunidad at ang browser sa pampublikong seeder.](/img/diagrams/bitsocial-seeder.svg)

Ang node pa rin ng may-ari ang nagpapatya kung aling mga post ang tatanggapin. Kapag offline ito, makakakuha pa rin ang mga mambabasa ng mga nakabahaging kopya pero maghihintay ang mga bagong post.

## Magpatakbo ng seeder

Gagamitin ng seeder ang lokal na Bitsocial daemon o sisimulan ang kasama nitong daemon. Inirerekomenda ang Docker Compose para sa nakalaang server.

[Gabay sa pag-setup](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Source code](https://github.com/bitsocialnet/bitsocial-seeder)
