---
title: Bitsocial Indexer
description: "Vytvořte prohledávatelný archiv vybraných komunit."
sidebar_position: 6
---

# Bitsocial Indexer

Vytvořte prohledávatelný archiv vybraných komunit. Indexátor začíná s prázdným seznamem. Vyberte sledované komunity a připojte ho k démonu [Bitsocial CLI](/developer-tools/cli/).

## Jak funguje vyhledávání

Robot ukládá příspěvky i odpovědi do SQLite. Vyhledávání se přes API dotazuje této místní kopie, takže výsledky závisí na tom, co provozovatel indexoval.

![Robot plní databázi SQLite, která přes API poskytuje výsledky hledání.](/img/diagrams/bitsocial-indexer.svg)

Výsledky zobrazuje volitelné webové rozhraní. Dvě veřejné instance používají různé seznamy a rozhraní.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Spustit vlastní indexátor](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Návod k nastavení](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Zdrojový kód](https://github.com/bitsocialnet/bitsocial-indexer)
