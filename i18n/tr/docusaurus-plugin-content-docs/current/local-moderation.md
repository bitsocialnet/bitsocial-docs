---
title: Küresel Yasaklamalar Değil, Yerel Denetim
description: Bitsocial, ılımlılığın yerel kaldığını söylerken ne anlama geliyor?
---

# Küresel Yasaklamalar Değil, Yerel Denetim

Bitsocial moderasyondan bağımsız değildir. Protokol düzeyinde bir süper yönetici olmadan yapılan bir denetimdir.

Topluluk sahipleri hâlâ kendi alanları için kurallar koyuyor. Uygulamalar neyi dizine ekleyeceğine, sıralayacağına veya vurgulayacağına hâlâ karar verir. Bitsocial'ın içermediği şey, bir topluluğa el koyabilecek veya ağın kendisinden bir kimliği silebilecek küresel bir otoritedir.

Topluluk sahipliği, yayıncılık, zorluklar ve moderatör imzaları hakkında daha geniş ve sade bir İngilizce anlatımı için şu adresi okuyun: [Bitsocial protokolünün tam bir meslekten olmayan açıklaması](./layman-protocol-explanation.md).

## Moderasyon nasıl çalışır?

- Bir topluluk sahibi bu topluluğu denetleyebilir
- Bir uygulama neyi dizine ekleyeceğini veya göstereceğini seçebilir
- Kullanıcı başka bir topluluğa veya başka bir uygulamaya geçebilir

Bir uygulama sizi filtrelese bile başka bir uygulama yine de size göstermeyi seçebilir. Bir topluluk sizi reddederse, başka bir topluluk sizi kabul edebilir veya kendinizinkini oluşturabilirsiniz.

![Yayımlanan tek gönderi — Uygulama A → Gönderi süzüldü, Uygulama B → Gönderi görünür](/img/diagrams/local-moderation.svg)

## Topluluk rolleri ve izinleri

`community.roles` içindeki `owner`, `admin` ve `moderator` değerleri tek bir toplulukta gerçek yetkiler verir. pkc-js 0.0.101 sürümünde topluluk düğümü pubsub üzerinden gelen imzalı yayınları şöyle denetler.

| İşlem                                                                                                    | Moderatör | Yönetici | Sahip |
| -------------------------------------------------------------------------------------------------------- | --------- | -------- | ----- |
| Gönderileri kaldırma, konuları kilitleme ve bekleyen gönderileri onaylama gibi içerik denetimi işlemleri | Evet      | Evet     | Evet  |
| Başlık, açıklama, kurallar ve özellikler gibi herkese açık alanları düzenleme                            | Hayır     | Evet     | Evet  |
| `community.roles` alanını değiştirme                                                                     | Hayır     | Hayır    | Evet  |
| Eski `address` alanını düzenleme                                                                         | Hayır     | Hayır    | Evet  |
| Doğrulama yapılandırması dahil özel `community.settings` ayarlarını düzenleme                            | Hayır     | Hayır    | Hayır |

İçerik denetimi `createCommentModeration()`, herkese açık topluluk düzenlemeleri `createCommunityEdit()` kullanır. İkisi de imzalı yayındır ve topluluğun doğrulama alışverişinden geçer. Rol, doğrulamayı otomatik olarak atlatmaz ancak düğüm işletmecisi belirli rollere istisna tanımlayabilir.

Rol denetimi yayını imzalayanın kimliğini doğrular. Rol kaydı anahtardan türetilen yazar adresini veya alan adını kullanabilir. Alan adı yazarın bildirdiği adla eşleşmeli ve imza anahtarına çözümlenmelidir. Bir adresi bildirmek o adresin yetkilerini vermez.

### Herkese açık roller ve barındırma denetimi

Özel `community.settings` ayarları barındıran düğümde yerel olarak veya ayrıcalıklı RPC erişimiyle `community.edit()` üzerinden düzenlenir. Gerçek doğrulama yapılandırması da buna dahildir. Herkese açık `community.challenges` kaydı yalnızca yapılandırılmış doğrulamaları açıklar. `owner` rolündeki hesap bile pubsub üzerinden özel ayar değişikliği yayımlayamaz.

`owner` rolü tek başına topluluğun özel anahtarını veya barındıran düğüme erişim sağlamaz. Topluluğu başlatmak, durdurmak ve silmek de düğüm yönetimi işlemleridir. İşletmecinin yerel düzenleme yetkisi seçili hesabın `community.roles` kaydından bağımsızdır. Anahtar denetimi için [Kimlik ve topluluk sahipliği](./identity-and-ownership.md) sayfasına bakın.

Yalnızca sahibin değiştirebilmesi kuralı belirli alanlar içindir, zarar verebilecek her düzenlemeyi kapsamaz. 0.0.101 sürümünde açık denetim `roles` ve eski `address` alanlarını kapsar ancak yeni herkese açık `name` alanını kapsamaz. Bu, kimlikle ilgili her özelliği yalnızca sahibin değiştirebileceğini garanti etmez.

### Uygulama ve geçmiş

Sınırları [pkc-js izin denetimleri](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) ile [topluluk düzenleme testleri](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) belirler. Rinse12, [Aralık 2024 testlerinde](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) üç rolü zaten ayırmıştı ve [39 numaralı kayıtta](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) uzaktan topluluk düzenlemesinin uygulandığını doğruladı.

## Bitsocial nelerden kaçınır?

Bitsocial, bir şirketin kontrol ettiği tanıdık platform tıkanma noktasından kaçınıyor:

- sosyal grafik
- moderasyon veritabanı
- keşif yüzeyi
- hesap ad alanı

Bu merkezi nokta, bir ürün politikası kararını ağ çapında bir yasağa dönüştüren şeydir.

## Pratik değiş tokuş

Yerel denetim, her uygulamanın aynı görüneceği anlamına gelmez. Bu, ılımlılığın sonuçlarının kapsam dahilinde kaldığı anlamına gelir:

- topluluk kuralları o topluluk içinde geçerlidir
- o uygulamanın içinde uygulama kuralları geçerlidir
- ikisi de otomatik olarak protokol yasası haline gelmez

“Küresel yasak yok” ilkesinin korumaya çalıştığı şey budur.
