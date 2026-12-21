---
title: "Bitsocial ve ZeroNet"
description: "ZeroNet ve forumu ZeroTalk ile Bitsocial'ın eşler üzerinden barındırma, gönderi izinleri, spam denetimi ve site sahibi çevrimdışıyken işleyiş açısından karşılaştırması."
---

# Bitsocial ve ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet), bir sitenin ziyaretçilerinin dosyaları birbirinden indirip sonraki ziyaretçilere sunmasını sağlar. Üzerinde çalışan [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) forumunda [Seedit](/apps/seedit/) gibi konu başlıkları, yanıtlar ve artı oylar bulunur.

ZeroTalk'ta da Bitsocial'da da okurlar tartışmanın erişilebilir kalmasına katkı sağlayabilir. Peki sahibinin düğümü çevrimdışı olursa ne olur? ZeroTalk'ta önceden izin almış yazarlar diğer eşler üzerinden yazmaya devam edebilir. Bitsocial'da okurlar kopyaları sunabilir, ancak yeni yanıtlar topluluk düğümünün geri dönmesini bekler.

## ZeroNet nasıl çalışır?

- **Siteler.** Sitenin adresi bir açık anahtardan türetilir. Sahibi, dosyaları ve özet değerlerini listeleyen `content.json` dosyasını imzalar. Eşler güncellemeyi kabul etmeden önce imzayı ve özetleri denetler. ZeroNet, siteleri veya güncellemeleri Bitcoin blokzincirine kaydetmeden Bitcoin'in adres ve imza biçimlerini kullanır. Bkz. [ZeroNet hakkında sık sorulan sorular](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Eşleri bulma.** Yerel ZeroNet istemcisi, siteyi sunan eşleri BitTorrent izleyicilerine sorar. Bu eşlerden dosyaları indirir, diğer ziyaretçilere sunar ve site güncellendikçe değişiklikleri alır. Tarayıcıda yerel istemcinin web arayüzü açılır.
- **Birden çok yazar.** Site sahibi diğer anahtarlara belirli dizinlerde dosya imzalama yetkisi verebilir. Sitenin [kullanıcı içeriği kuralları](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) dosya adlarını ve boyutlarını sınırlayabilir, hangi sertifika sağlayıcılarının kabul edileceğini belirleyebilir ve belirli yazarları engelleyebilir.
- **Forum gönderileri.** [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) içinde her yazarın `data.json` dosyasını içeren bir dizini vardır. Biri yanıt verdiğinde istemcisi [güncellemeyi kaydedip yayımlar](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Eşler yazarın imzasını ve sertifikasını forum kurallarına göre kendileri doğrulayabilir.

## Aralarındaki farklar

### Yanıtı kim kabul eder?

![ZeroTalk — Yazar → İmzalı dosya → Eşler doğrular. Bitsocial — Yazar → İmzalı yanıt → Düğüm doğrular.](/img/diagrams/zeronet.svg)

ZeroTalk'ta site sahibi kuralları önceden belirler. Yazar tanınan bir sağlayıcıdan sertifika aldıktan sonra sağlayıcının veya site sahibinin her yanıtı imzalaması gerekmez. Kuralları bilen eşler yazarın yeni dosyasını doğrudan kabul edebilir. Hangi sağlayıcılara güvenileceği dahil sitenin kendisiyle ilgili değişiklikleri site sahibi yönetmeye devam eder.

Bitsocial'da yazar yanıtı imzalayıp topluluk düğümüne gönderir. Düğüm gönderiyi denetler, topluluğun doğrulama adımını çalıştırır ve yanıtı kabul edip etmeyeceğine karar verir. Diğer eşler sonucu dağıtabilir. Topluluk verilerini paylaşmak onlara topluluk adına gönderi kabul etme yetkisi vermez. Bkz. [Eşler arası protokol](/peer-to-peer-protocol/).

### Spam denetimi

[Örnek ZeroTalk yapılandırması](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) `zeroid.bit` ve `kxoid.bit` sertifikalarını kabul eder ve varsayılan olarak yazar başına 20.000 bayt ayırır. Kurallarla bir yazara ek alan tanınabilir veya yazar tamamen engellenebilir. Forumu birçok eş sunsa bile yeni gelen biri sitenin güvendiği bir sağlayıcıya ihtiyaç duyar. Diğer ZeroNet siteleri farklı kurallar seçebilir.

Bitsocial kullanıcıları cihazlarında anahtar çifti oluşturabilir. Her topluluk yöneticisi gönderi kabul etmeden önce kendi kodunu çalıştırabilir. Örneğin ilk kez yazan birinden CAPTCHA çözmesini isteyip daha önce katkıda bulunmuş birini muaf tutabilir. Bkz. [Spame karşı özel doğrulama yöntemleri](/custom-challenges/).

### Hangi içerikler erişilebilir kalır?

ZeroNet eşi, siteyi görüntüleyen kod dahil sitenin yerel bir kopyasını saklar. Ziyaretçi indirdiği sayfaları çevrimdışıyken de açabilir. Yeni ziyaretçinin ise dosyaları tutan bir eşe erişmesi gerekir.

Bitsocial'da topluluk ve uygulama birbirinden bağımsızdır. [5chan](/apps/5chan/) ve Seedit aynı topluluğu farklı düzenlerde gösterebilir. Topluluk düğümü durursa imzalı kayıt geçerli olduğu sürece eşler yayımlanan son sürümü sunabilir. Kayıt süresi dolduğunda bile gönderinin içerik tanımlayıcısını bilen okur, bir eş kopya tutmuşsa gönderiyi alabilir. Bkz. [Gönderiler nerede ve ne kadar süre saklanır?](/content-persistence/).

### Tarayıcı

ZeroNet'in olağan kurulumunda ziyaretçinin cihazında ayrı bir istemci çalışır. Bitsocial uygulamaları tarayıcı sekmesinde eşler arası bir düğüm çalıştırabilir. Masaüstü kullanıcıları takip ettikleri toplulukların içeriğini dağıtmaya da yardımcı olabilir. Bkz. [Tarayıcıda eşler arası iletişim](/browser-p2p/).

## Projenin durumu

Özgün ZeroNet deposunun varsayılan dalına [son değişiklik](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) 25 Ocak 2021'de işlendi. Bu karşılaştırma o istemciyi ve özgün ZeroTalk örneğini ele alıyor. [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) gibi çatalların kendi geliştirme geçmişleri var.

## Karşılaştırma

| Soru                           | ZeroNet ve ZeroTalk                                                                     | Bitsocial                                                            |
| ------------------------------ | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Kategori                       | Forumlar dahil eşler arası siteler                                                      | Eşler arası topluluk ağı                                             |
| Kimlik                         | Site anahtarları ve ZeroTalk'ta sertifikalı yazar anahtarları                           | Kullanıcılar ve topluluklar için Ed25519 anahtar çiftleri            |
| Gönderilerin konumu            | Siteyi sunan eşlerin kopyaladığı yazar dosyaları                                        | Topluluk düğümü ve içeriği dağıtan eşler                             |
| Gönderileri kim kabul eder?    | Her eş sitenin imzalı kurallarını denetler                                              | Topluluk düğümü                                                      |
| Spam denetimi                  | ZeroTalk'ta tanınan sağlayıcılar, dosya sınırları ve engellemeler                       | Her topluluk kendi doğrulama yöntemini seçer                         |
| Sahibinin düğümü çevrimdışıysa | Sertifikalı yazarlar eşlere içerik gönderebilir                                         | Eşler kopyaları sunabilir, yeni gönderiler bekler                    |
| Tarayıcı                       | Yerel istemcinin sunduğu web arayüzü                                                    | Tarayıcı sekmesinde eşler arası düğüm                                |
| Temel ödünleşim                | Site sahibi yokken de yazılabilir, ancak yeni gelenler tanınan bir sağlayıcıya bağlıdır | Gönderi denetimi esnektir, ancak topluluk düğümü çevrimiçi olmalıdır |
