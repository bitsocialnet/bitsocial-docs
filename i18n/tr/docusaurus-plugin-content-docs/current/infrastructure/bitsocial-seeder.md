---
title: Bitsocial Seeder
description: "Masaüstünden bağlanan az sayıda okur olduğunda bile topluluk sayfalarını erişilebilir tutun."
sidebar_position: 5
---

# Bitsocial Seeder

Masaüstü uygulamaları yükledikleri toplulukları zaten paylaşır. Herkese açık bir sunucudaki özel paylaşım düğümü günün her saati kopya sunabilir.

## Ev yönlendiricisinin arkasında

Tarayıcı, sahibin düğümüne doğrudan bağlanamayabilir. İkisi de sayfaları sunan ve yayınlama sınamalarını ileten herkese açık bir paylaşım düğümüne bağlanabilir.

![Topluluk düğümü ve tarayıcı herkese açık bir paylaşım düğümüne bağlanır.](/img/diagrams/bitsocial-seeder.svg)

Hangi gönderilerin kabul edileceğine yine sahibin düğümü karar verir. Düğüm çevrimdışı kalırsa okurlar paylaşılan kopyaları alabilir ancak yeni gönderiler beklemek zorundadır.

## Paylaşım düğümü çalıştırın

Paylaşım düğümü yerel Bitsocial arka plan hizmetini kullanır veya paketle gelen hizmeti başlatır. Özel sunucu için Docker Compose önerilir.

[Kurulum kılavuzu](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Kaynak kodu](https://github.com/bitsocialnet/bitsocial-seeder)
