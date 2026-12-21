---
title: Bitsocial Indexer
description: "Crie um arquivo pesquisável das comunidades que escolher."
sidebar_position: 6
---

# Bitsocial Indexer

Crie um arquivo pesquisável das comunidades que escolher. O indexador começa com uma lista vazia. Escolha as comunidades a seguir e conecte-o a um daemon do [Bitsocial CLI](/developer-tools/cli/).

## Como funciona a busca

O rastreador salva posts e respostas no SQLite. A busca consulta a cópia local pela API, então os resultados dependem do que o operador indexou.

![Um rastreador alimenta um banco de dados SQLite que fornece resultados de busca por uma API.](/img/diagrams/bitsocial-indexer.svg)

Uma interface web opcional mostra os resultados. Duas instâncias públicas usam listas e interfaces diferentes.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Execute seu próprio indexador](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Guia de configuração](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Código-fonte](https://github.com/bitsocialnet/bitsocial-indexer)
