---
title: "Bitsocial ve Aether"
description: "Aether'ın eşler arası tartışma panoları ile Bitsocial'ın moderatör seçimi, yerel filtreleme, iş ispatı ve gönderilerin yayında kalma süresi açısından karşılaştırması."
---

# Bitsocial ve Aether

[Aether](https://getaether.net/), konulara göre düzenlenmiş panoları, başlıklar altında ilerleyen tartışmaları ve oylamaları olan eşler arası bir uygulamadır. [Seedit](/apps/seedit/) gibi, bir platform işletmecisinden barındırma alanı istemeden topluluk kurmayı sağlar.

Moderatörün kararı iki sistemde farklı sonuçlar doğurur. Aether'da aynı tartışmanın özdeş kopyalarına sahip iki kişi farklı yanıtları gizleyebilir. Bitsocial'da hangi yanıtların tartışmaya katılacağına en başta topluluk düğümü karar verir.

## Aether nasıl çalışır?

- **Çoğaltma.** Aether eşleri, okurun hiç açmadığı panolardaki gönderiler dahil ağdaki son metinlerin kopyasını tutmaya çalışır. Bağlandıklarında değişiklikleri birbirlerine aktarırlar. Her istemci ortak verilerden kendi pano ve tartışma görünümünü oluşturur. Bkz. [Aether'a teknik bakış](https://getaether.net/docs/tech/).
- **Kimlik ve spam.** Kullanıcılar katkılarını bir anahtar çiftiyle imzalar. Oylar dahil her değişiklik Hashcash tabanlı bir iş ispatı da taşır. Gönderen bunu üretmek için işlemci zamanı harcar ve eşler değişikliği kabul etmeden önce ispatı doğrular.
- **Saklama.** İstemci, ağ geçmişini ve yerel geçmişi [varsayılan olarak 180 gün saklar](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88). Eş süre veya alan sınırına ulaştığında en uzun zamandır etkinlik görülmeyen içerikten başlayarak siler.
- **Moderasyon.** Panoyu kuran kişi moderatör atayabilir. Yaptıkları işlemler herkese açık bir günlüğe kaydedilir. Okur bir moderatörü kendi cihazında devre dışı bırakabilir. Aether'ın [moderasyon modelinde](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) okurun tercihleri panonun varsayılanlarından önce gelir.

## Aralarındaki farklar

### Moderatör bir yanıtı kaldırırsa ne olur?

![Aether — Okur seçer (A yanıtı görür, B yanıtı gizler). Bitsocial — Kaldırma onaylandı (A silindiğini görür, B silindiğini görür).](/img/diagrams/aether.svg)

Moderatörün konu dışı bir yanıtı kaldırdığını düşünün. Aether moderasyon işlemini tartışmayla birlikte dağıtır. Bu moderatöre güvenen okurdan yanıt gizlenir. Moderatörü devre dışı bırakan okur kendi kopyasında yanıtı görmeye devam eder. İkisi de aynı panoda kalabilir.

Bitsocial'da topluluk düğümü, moderatörün imzalı isteğini topluluk sahibinin verdiği rollere göre denetler. Kaldırmayı kabul ederse topluluk bu değişikliği herkese duyurur. Yanıtın aslını kaydeden kişinin elinde bir kopya kalabilir. Uygulamalar da gösterdikleri içeriği filtreleyebilir. Bkz. [Yerel moderasyon](/local-moderation/).

### Moderatörleri kim seçer?

Aether'ın [seçim kuralları](https://getaether.net/docs/faq/voting_and_elections/) sürekli açık bir oylama tarif eder. Katkıda bulunanlar moderatör seçmek veya görevden almak için oy kullanabilir. Herkese açık oylar altı ay geçerlidir. Sonuç, kendi tercihini belirtmemiş okurlar için varsayılanı belirler. [Yayımlanmış istemci kaynak kodundaki Seçimler sekmesinde](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) hâlâ geçici bir açıklama bulunuyor. Sık sorulan sorularda planlanan süreç anlatılsa da sekmenin bu sürümünden oy verilemiyor.

Bitsocial'da topluluğun moderatörlerini sahibi seçer. Moderasyon ekipleri farklı iki topluluk, uygulamanın [dizininde](/directories/) aynı konu için yarışabilir. Seedit'te `/s/funny` yolunu başka bir topluluk kazanırsa yeni ziyaretçiler oraya gider. Eski topluluğun moderatörleri, gönderileri ve adresi kendisinde kalır.

### Spam nerede durdurulur?

Aether her değişiklik için hesaplama gerektirerek toplu gönderinin maliyetini artırır. Bir gönderi ağın denetimlerini geçince okurlar gizlese bile eşler onu kopyalayabilir. Bitsocial'da her topluluk, gönderi akışa girmeden önce farklı bir [doğrulama](/custom-challenges/) uygulayabilir. Biri CAPTCHA isterken diğeri izin listesini kontrol edebilir. Reddedilen gönderiler o topluluğun yayımladığı verilere girmez.

### Okur hangi verileri saklar?

Aether'ın geniş kapsamlı çoğaltması sayesinde okur başka bir panoyu diskte bulunan verilerden açabilir. Bu aynı zamanda yeni kurulan istemcinin abonelikler dışındaki pek çok etkinliği de eşitlemesi demektir.

Bitsocial istemcisi okurun açtığı toplulukları ve tartışmaları getirir. İçeriği topluluk düğümü ve dağıtıma katılan eşler sunar. Her topluluk kendi saklama politikasını belirlediğinden kısa ömürlü bir görsel panosu ile yıllarca geçmiş tutan bir forum aynı protokolü kullanabilir. Yeni gönderiler için topluluk düğümüne ulaşılabilmelidir. Bkz. [Gönderiler nerede ve ne kadar süre saklanır?](/content-persistence/).

## Projenin durumu

Aether'ın [masaüstü değişiklik günlüğündeki](https://getaether.net/docs/changelog/) son kayıt Kasım 2020 tarihli `2.0.0.dev.15` sürümüdür. Özgün istemcinin varsayılan dalına [son değişiklik](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) Temmuz 2021'de işlendi. Hâlâ kaç eşin gönderi alışverişi yaptığı bilinmiyor.

## Karşılaştırma

| Soru                   | Aether                                                                    | Bitsocial                                                                      |
| ---------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Kategori               | Eşler arası tartışma uygulaması                                           | Eşler arası topluluk ağı                                                       |
| Kimlik                 | Kullanıcı anahtar çiftleri                                                | Kullanıcılar ve topluluklar için Ed25519 anahtar çiftleri                      |
| Eşin sakladığı veriler | Panolardaki son metinler                                                  | Okuduğu veya dağıttığı toplulukların içeriği                                   |
| Yayımlama              | Eşler imzalı değişiklikleri doğrudan paylaşır                             | Topluluk düğümü her gönderiyi kabul veya reddeder                              |
| Spam denetimi          | Her değişiklikte iş ispatı                                                | Toplulukların seçtiği doğrulamalar                                             |
| Moderasyon             | Okurun yerel olarak etkisiz kılabildiği herkese açık işlemler             | Sahip rolleri atar, topluluk düğümü kararları uygular                          |
| Saklama                | Yerel sınırlara bağlı olarak varsayılan 180 gün                           | Her topluluk kendi politikasını belirler                                       |
| Tarayıcı               | Düğüm içeren masaüstü istemcisi                                           | Tarayıcı sekmesinde eşler arası düğüm                                          |
| Temel ödünleşim        | Okurlar moderatör seçebilir, ancak eşler ilgisiz tartışmaları da kopyalar | Okurlar içeriği seçerek alır, ancak yeni gönderiler topluluk düğümüne bağlıdır |
