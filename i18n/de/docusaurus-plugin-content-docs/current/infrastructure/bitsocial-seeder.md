---
title: Bitsocial Seeder
description: "Halte Communityseiten erreichbar, wenn nur wenige Desktop-Leser online sind."
sidebar_position: 5
---

# Bitsocial Seeder

Desktop-Apps teilen die geladenen Communitys bereits. Ein eigener Seeder auf einem öffentlichen Server kann rund um die Uhr Kopien liefern.

## Hinter einem Heimrouter

Ein Browser erreicht den Knoten des Inhabers eventuell nicht direkt. Beide können sich mit einem öffentlichen Seeder verbinden, der Seiten ausliefert und Prüfaufgaben für Beiträge weiterleitet.

![Communityknoten und Browser verbinden sich mit einem öffentlichen Seeder.](/img/diagrams/bitsocial-seeder.svg)

Der Knoten des Inhabers entscheidet weiterhin über die Annahme von Beiträgen. Ist er offline, können Leser geteilte Kopien abrufen, aber neue Beiträge müssen warten.

## Seeder betreiben

Der Seeder nutzt einen lokalen Bitsocial-Daemon oder startet den mitgelieferten. Für einen eigenen Server wird Docker Compose empfohlen.

[Einrichtungsanleitung](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Quellcode](https://github.com/bitsocialnet/bitsocial-seeder)
