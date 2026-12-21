---
title: Bitsocial Indexer
description: "Build a searchable archive of the communities you choose."
sidebar_position: 6
---

# Bitsocial Indexer

Build a searchable archive of the communities you choose. The indexer starts with an empty list. Choose communities to follow and connect it to a [Bitsocial CLI](/developer-tools/cli/) daemon.

## How a search works

The crawler saves posts and replies in SQLite. A search queries that local copy through the API, so results depend on what the operator has indexed.

![A crawler feeds a SQLite database that serves search results through an API.](/img/diagrams/bitsocial-indexer.svg)

An optional web interface displays the results. Two public deployments use different lists and interfaces.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Run your own indexer](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Setup guide](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Source code](https://github.com/bitsocialnet/bitsocial-indexer)
