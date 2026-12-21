---
title: Bitsocial Indexer
description: "Erstelle ein durchsuchbares Archiv für ausgewählte Communitys."
sidebar_position: 6
---

# Bitsocial Indexer

Erstelle ein durchsuchbares Archiv für ausgewählte Communitys. Der Indexer startet mit einer leeren Liste. Wähle die gewünschten Communitys und verbinde ihn mit einem Daemon von [Bitsocial CLI](/developer-tools/cli/).

## So funktioniert die Suche

Der Crawler speichert Beiträge und Antworten in SQLite. Die Suche fragt diese lokale Kopie per API ab. Die Ergebnisse hängen also davon ab, was der Betreiber indexiert hat.

![Ein Crawler füllt eine SQLite-Datenbank, die Suchergebnisse per API liefert.](/img/diagrams/bitsocial-indexer.svg)

Eine optionale Weboberfläche zeigt die Ergebnisse. Zwei öffentliche Instanzen nutzen unterschiedliche Listen und Oberflächen.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Eigenen Indexer betreiben](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Einrichtungsanleitung](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Quellcode](https://github.com/bitsocialnet/bitsocial-indexer)
