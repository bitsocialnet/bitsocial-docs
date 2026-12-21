---
title: Donanım gereksinimleri
description: "Raspberry Pi üzerinde bir profil veya birkaç panodan bir milyon yorumlu topluluğa kadar tam Bitsocial düğümünün gereksinimleri."
---

# Donanım gereksinimleri

Tam Bitsocial düğümünde iki süreç çalışır, [Kubo](https://github.com/ipfs/kubo) (IPFS) hizmeti ve protokolü yürüten Node.js süreci. Düğüm ister tek profil ister birkaç pano veya büyük bir topluluk barındırsın, hem [`bitsocial-cli`](/developer-tools/cli/) hem de [5chan](/apps/5chan/) ve [Seedit](/apps/seedit/) masaüstü uygulamaları bu süreçleri başlatır.

Sıradan bir IPFS düğümünden çok daha az kaynak gerekir. İçerik yalnızca metindir, her düğüm sadece kendi topluluklarını saklar ve diğer düğümleri IPFS DHT yerine HTTP izleyicileriyle bulur.

## Hızlı başvuru

| Barındırılan içerik                                                 | RAM   | CPU                | Depolama                                     | Örnek donanım                                    |
| ------------------------------------------------------------------- | ----- | ------------------ | -------------------------------------------- | ------------------------------------------------ |
| Bir [profil](#profiles-and-desktop-apps) veya birkaç küçük topluluk | 2 GB  | 2 çekirdek, 64 bit | 16 GB, tercihen SSD                          | Raspberry Pi 4 veya 5 (en az 2 GB), en küçük VPS |
| Onlarca pano veya on binlerce yorumlu bir topluluk                  | 4 GB  | 4 çekirdek         | 64 GB SSD                                    | SSD ile Raspberry Pi 5 (4 veya 8 GB), küçük VPS  |
| Yüz bin ile bir milyon arasında yorumu olan topluluk                | 16 GB | en az 4 çekirdek   | NVMe SSD, milyon yorum başına yaklaşık 20 GB | Masaüstü, mini PC veya orta boy VPS              |

[Masaüstü uygulamaları](#profiles-and-desktop-apps) aynı düğümü çalıştırır. Tablo onların barındırdığı topluluklara da uygulanır. Bunlar aşağıdaki ölçümlere dayalı önerilerdir. İşletim sistemi ve en yoğun an olan yeniden başlatma sonrası ilk yayın için pay bırakılmıştır. Değerler kesin sınırlar değildir.

## Neden sıradan bir IPFS düğümünden daha hafif?

Kubo README dosyası en az 6 GB RAM ve 2 işlemci çekirdeği önerir. Amino DHT, yönlendirme tablosunu tutmak ve kayıtlı her bloğu DHT üzerinden tekrar duyurmak için bunun büyük bölümünü tüketir (Kubo tahmini 20 milyon öğe başına yaklaşık 1 GiB RAM). Bitsocial DHT kullanmaz.

- **DHT yerine izleyiciler.** Kubo’nun özel yönlendirmesi içerik aramalarını ve duyurularını yalnızca HTTP izleyicilerine gönderir (`bitsocial-cli` varsayılan olarak altı tane sunar). Topluluk kayıtları pubsub üzerinden iletilir. DHT yönlendirme tablosu ve toplu yeniden duyuru taraması yoktur. İzleyiciler duyuruları 24 saat sakladığından düğüm sunduğu içeriği tekrar duyurur. Bkz. [eşler arası protokol](/peer-to-peer-protocol/).
- **Yalnızca metin.** Gönderi en fazla 40 KB imzalı metindir. Resimler ve videolar başka sunuculara bağlantılardır. Düğüm medya saklamaz veya sunmaz.
- **Yalnızca kendi toplulukları.** Düğüm yalnızca barındırdığı toplulukları saklar. Eski gönderilerin ömrünü topluluğun [saklama politikası](/content-persistence/) belirler.
- **Eski sayfalar temizlenir.** Her güncelleme topluluk sayfalarını yeniden yazar. `bitsocial-cli` eski sayfaları silmek için her saat Kubo’nun çöp toplayıcısını çalıştırır.

## Ölçümler

Öneriler Bitsocial ekibinin ana düğümüne ve her düğümün kullandığı protokol kitaplığı [pkc-js](https://github.com/pkcprotocol/pkc-js) içindeki büyük pano testine dayanır. Raspberry Pi henüz doğrudan test edilmedi. Pi tahminleri bellek ve disk ölçümlerinden gelir.

| Düğüm                                                    | Node.js belleği                                   | Kubo belleği    | Disk                                                      |
| -------------------------------------------------------- | ------------------------------------------------- | --------------- | --------------------------------------------------------- |
| Ana düğüm, 75 topluluk, yeniden başlatmadan üç gün sonra | yaklaşık 630 MB ve takas alanında yaklaşık 115 MB | yaklaşık 205 MB | ölçülmedi                                                 |
| Test, 2.000 konu, 62.298 yorum, ilk yayın                | en çok 1,66 GB                                    | en çok 210 MB   | ölçülmedi                                                 |
| Test, 33.000 konu, 1.020.719 yorum, ilk yayın            | en çok 6,4 GB                                     | en çok 914 MB   | SQLite 1,9 GB, temizlik öncesi Kubo deposu en çok 15,5 GB |

![62.298 ve 1.020.719 yorumla ilk yayında en yüksek bellek kullanımı Node.js için 1,66 GB’tan 6,4 GB’a, Kubo için 210 MB’tan 914 MB’a çıktı.](/img/diagrams/hardware-requirements.svg)

Ekim 2026’da Kubo 0.43.1 ve Node.js 22 ile 62.298 yorumda ilk yayın döngüsü 19,7 saniye, sonraki 3,7 saniye sürdü. Bir milyon yorumda süreler 18,9 dakika ve yaklaşık 5 dakikaydı. Başlangıçta düğüm tüm kayıtlı yorumları Kubo’ya tekrar ekler ve tüm sayfaları yeniden oluşturur. Bu nedenle ilk yayında bellek kullanımı zirve yapar, sonra düşer.

## CPU

Kubo ve Node.js paralel çalıştığından küçük düğümlere iki 64 bit çekirdek yeter. Daha hızlı işlemci öncelikle yayın döngüsünü, yani okuyucuların yeni gönderiyi görme süresini kısaltır. Testte bir milyon yorumda her döngü dakikalar sürdü. Bu ölçekte Raspberry Pi yerine masaüstü, mini PC veya VPS kullanın.

## Depolama

Disk kullanımı saklanan yorum sayısıyla artar. **SQLite** her topluluk için ayrı veritabanında yorum başına yaklaşık 2 KB kullanır. **Kubo** yorumları, güncel sayfaları ve saatlik temizliğe kadar eski sayfaları tutar. En yoğun anlar dahil milyon yorum başına yaklaşık 20 GB ayırın. Eski konuları silen panolar (5chan varsayılanı 48 saat) çok hareketli olsa bile küçük kalır.

SSD kullanın. SQLite ve Kubo sürekli yazar. Küçük rastgele yazmalar microSD kartlarda yavaştır ve kartları yıpratır. Raspberry Pi’ye USB 3 üzerinden SSD bağlayın veya sistemi oradan başlatın. Pi 5 için NVMe HAT de kullanabilirsiniz.

## Ağ ve çalışma süresi

- **Bant genişliği.** Sürekli açık her geniş bant bağlantısı yeterlidir. Trafik imzalı gönderi, oy ve gönderi sayfalarından oluşan metindir. Okuyucular sayfaları düğümünüzden aldığından yükleme hızı indirme hızından önemlidir. Topluluk büyüdükçe okuyucular ve [dağıtıcılar](/content-persistence/#who-keeps-posts-online) yükü paylaşır.
- **Çalışma süresi.** Yalnızca çevrimiçi düğüm doğrulama isteklerini yanıtlayıp yeni gönderileri kabul eder. Sürekli açık bir bilgisayar kullanın.
- **Erişilebilirlik.** Masaüstü düğümlerinin ve tarayıcıların erişimini `bitsocial reachability status` (`bitsocial-cli` 0.19.123 veya sonrası) ile denetleyin. `bitsocial reachability setup` yönlendirici arkasında UPnP ile portları yönlendirip tarayıcıların güvendiği bir sertifika alır. Dağıtıcılar da tarayıcıların ev yönlendiricileri arkasındaki toplulukları yüklemesini sağlar.

## İşletim sistemi

- 64 bit Linux, macOS veya Windows. Raspberry Pi’de 64 bit Raspberry Pi OS kullanın.
- npm ile `bitsocial-cli` kurmak için [desteklenen bir Node.js sürümü](https://github.com/bitsocialnet/bitsocial-cli#readme) (22.x ≥ 22.23.5, 24.x ≥ 24.22.3, ≥ 26.15.1) kullanın. Docker imajı `linux/amd64` ve `linux/arm64` destekler. Bkz. [Bitsocial CLI](/developer-tools/cli/).

## Profiller ve masaüstü uygulamaları {#profiles-and-desktop-apps}

- **Profiller.** [BSIP-14](https://bsips.bitsocial.net/bsip-14/) taslağına göre profil yalnızca yazarının gönderi yayımladığı sıradan bir topluluktur. Düğümün barındırabileceği en küçük birim olduğundan tablonun ilk satırı yeterlidir. Barındırılan RPC’den Raspberry Pi’de kendi profil düğümünüze geçmek Bitsocial’ın öngördüğü [çıkış yoludur](/flagship-bitsocial-app/#non-custodial-rpc).
- **Masaüstü uygulamaları.** 5chan ve Seedit Kubo içerir ve aynı düğümü aynı izleyici yönlendirmesiyle çalıştırır. Açıkken ziyaret ettiğiniz toplulukları paylaşır ve uygulama penceresi için `bitsocial-cli` aracından biraz fazla bellek kullanırlar. Barındırılan topluluk yalnızca uygulama açıkken çevrimiçidir. Başkaları ona güveniyorsa sürekli açık bir makinede `bitsocial-cli` kullanın.
