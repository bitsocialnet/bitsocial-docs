---
title: Bitsocial Indexer
description: "Utwórz przeszukiwalne archiwum wybranych społeczności."
sidebar_position: 6
---

# Bitsocial Indexer

Utwórz przeszukiwalne archiwum wybranych społeczności. Indeksator zaczyna z pustą listą. Wybierz społeczności do obserwowania i połącz go z demonem [Bitsocial CLI](/developer-tools/cli/).

## Jak działa wyszukiwanie

Robot zapisuje wpisy i odpowiedzi w SQLite. Wyszukiwarka odpytuje tę lokalną kopię przez API, więc wyniki zależą od tego, co operator zindeksował.

![Robot zasila bazę SQLite, która udostępnia wyniki przez API.](/img/diagrams/bitsocial-indexer.svg)

Opcjonalny interfejs WWW wyświetla wyniki. Dwie publiczne instancje używają różnych list i interfejsów.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Uruchom własny indeksator](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Instrukcja konfiguracji](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Kod źródłowy](https://github.com/bitsocialnet/bitsocial-indexer)
