---
title: Bitsocial Indexer
description: "Creează o arhivă în care poți căuta în comunitățile alese."
sidebar_position: 6
---

# Bitsocial Indexer

Creează o arhivă în care poți căuta în comunitățile alese. Indexatorul pornește cu o listă goală. Alege comunitățile urmărite și conectează-l la un daemon [Bitsocial CLI](/developer-tools/cli/).

## Cum funcționează căutarea

Robotul salvează postările și răspunsurile în SQLite. Căutarea interoghează copia locală prin API, deci rezultatele depind de conținutul indexat de operator.

![Un robot alimentează o bază SQLite care furnizează rezultate printr-un API.](/img/diagrams/bitsocial-indexer.svg)

O interfață web opțională afișează rezultatele. Două instanțe publice folosesc liste și interfețe diferite.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Rulează propriul indexator](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Ghid de configurare](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Cod sursă](https://github.com/bitsocialnet/bitsocial-indexer)
