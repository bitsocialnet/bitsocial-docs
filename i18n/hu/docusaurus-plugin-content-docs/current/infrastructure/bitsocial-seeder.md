---
title: Bitsocial Seeder
description: "Tartsd elérhetően a közösségi oldalakat akkor is, ha kevés asztali olvasó van online."
sidebar_position: 5
---

# Bitsocial Seeder

Az asztali alkalmazások már megosztják a betöltött közösségeket. Egy nyilvános szerveren futó külön seeder éjjel-nappal biztosíthat másolatokat.

## Otthoni router mögött

Előfordulhat, hogy a böngésző nem éri el közvetlenül a tulajdonos csomópontját. Mindkettő kapcsolódhat egy nyilvános seederhez, amely oldalakat szolgál ki és továbbítja a közzétételhez szükséges ellenőrző feladatokat.

![A közösség csomópontja és a böngésző nyilvános seederhez kapcsolódik.](/img/diagrams/bitsocial-seeder.svg)

Továbbra is a tulajdonos csomópontja dönt a bejegyzések elfogadásáról. Ha leáll, a megosztott másolatok elérhetők, de az új bejegyzéseknek várniuk kell.

## Seeder futtatása

A seeder a helyi Bitsocial-démont használja vagy elindítja a mellékeltet. Dedikált szerveren a Docker Compose ajánlott.

[Beállítási útmutató](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Forráskód](https://github.com/bitsocialnet/bitsocial-seeder)
