---
title: Bitsocial Indexer
description: "Crea un archivo con buscador para las comunidades que elijas."
sidebar_position: 6
---

# Bitsocial Indexer

Crea un archivo con buscador para las comunidades que elijas. El indexador empieza con una lista vacía. Elige las comunidades que seguirá y conéctalo a un demonio de [Bitsocial CLI](/developer-tools/cli/).

## Cómo funciona una búsqueda

El rastreador guarda publicaciones y respuestas en SQLite. La búsqueda consulta esa copia local mediante la API, así que los resultados dependen de lo que haya indexado el operador.

![Un rastreador alimenta una base de datos SQLite que ofrece resultados de búsqueda mediante una API.](/img/diagrams/bitsocial-indexer.svg)

Una interfaz web opcional muestra los resultados. Dos instancias públicas usan listas e interfaces distintas.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Ejecuta tu propio indexador](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Guía de configuración](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Código fuente](https://github.com/bitsocialnet/bitsocial-indexer)
