---
title: Bitsocial Indexer
description: "Створіть архів вибраних спільнот із можливістю пошуку."
sidebar_position: 6
---

# Bitsocial Indexer

Створіть архів вибраних спільнот із можливістю пошуку. Спочатку список індексатора порожній. Виберіть спільноти для відстеження й під’єднайте індексатор до демона [Bitsocial CLI](/developer-tools/cli/).

## Як працює пошук

Пошуковий робот зберігає дописи й відповіді в SQLite. Пошук звертається до локальної копії через API, тож результати залежать від того, що проіндексував оператор.

![Пошуковий робот наповнює базу даних SQLite, яка надає результати пошуку через API.](/img/diagrams/bitsocial-indexer.svg)

Додатковий вебінтерфейс показує результати. Дві публічні інсталяції використовують різні списки та інтерфейси.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Запустіть власний індексатор](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Посібник із налаштування](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Вихідний код](https://github.com/bitsocialnet/bitsocial-indexer)
