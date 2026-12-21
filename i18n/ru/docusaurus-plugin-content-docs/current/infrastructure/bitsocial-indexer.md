---
title: Bitsocial Indexer
description: "Создайте архив выбранных сообществ с возможностью поиска."
sidebar_position: 6
---

# Bitsocial Indexer

Создайте архив выбранных сообществ с возможностью поиска. Сначала список индексатора пуст. Выберите сообщества для отслеживания и подключите индексатор к демону [Bitsocial CLI](/developer-tools/cli/).

## Как работает поиск

Робот сохраняет посты и ответы в SQLite. Поиск обращается через API к этой локальной копии, поэтому результаты зависят от того, что проиндексировал оператор.

![Робот наполняет базу SQLite, которая выдаёт результаты поиска через API.](/img/diagrams/bitsocial-indexer.svg)

Для вывода результатов есть дополнительный веб-интерфейс. Два публичных экземпляра используют разные списки и интерфейсы.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Запустить свой индексатор](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Руководство по настройке](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Исходный код](https://github.com/bitsocialnet/bitsocial-indexer)
