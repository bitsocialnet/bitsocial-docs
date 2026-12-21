---
title: Bitsocial Indexer
description: "Seçtiğiniz topluluklar için aranabilir bir arşiv oluşturun."
sidebar_position: 6
---

# Bitsocial Indexer

Seçtiğiniz topluluklar için aranabilir bir arşiv oluşturun. Dizinleyici boş listeyle başlar. Takip edilecek toplulukları seçip dizinleyiciyi bir [Bitsocial CLI](/developer-tools/cli/) arka plan hizmetine bağlayın.

## Arama nasıl çalışır?

Tarayıcı bot gönderi ve yanıtları SQLite’a kaydeder. Arama, API üzerinden bu yerel kopyayı sorgular. Sonuçlar işletmecinin neleri dizinlediğine bağlıdır.

![Bir tarayıcı bot, API üzerinden arama sonuçları sunan SQLite veritabanını besler.](/img/diagrams/bitsocial-indexer.svg)

İsteğe bağlı web arayüzü sonuçları gösterir. Herkese açık iki kurulum farklı listeler ve arayüzler kullanır.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[Kendi dizinleyicinizi çalıştırın](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [Kurulum kılavuzu](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [Kaynak kodu](https://github.com/bitsocialnet/bitsocial-indexer)
