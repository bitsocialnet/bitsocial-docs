---
title: Topluluk Adresini Değiştirme
description: Bir topluluk ad aldığında, adını değiştirdiğinde veya adını bıraktığında mevcut gönderilere ve okurlara ne olur?
---

# Topluluk Adresini Değiştirme

Bir topluluğun adresini değiştirmek gönderilerini silmez. Ancak bir adın yerine farklı bir ad koymak, eski adla yazılmış gönderileri gizler. Bu yüzden bütün gönderiler hâlâ veritabanında olsa bile topluluk boş görünebilir.

Bir topluluğun adresi, `cooking.bso` gibi bir addır; adı yoksa adresi açık anahtarıdır. Ad ne olursa olsun açık anahtar aynı kalır. Adı değiştirmek ile adresi değiştirmek aynı işlemdir.

## Mevcut gönderilere ne olur?

| Değişiklik                                                | Değişiklikten önce yazılmış gönderiler                                                             |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| İlk kez ad ekleme: açık anahtardan `cooking.bso` adına    | Görünür kalır                                                                                      |
| Adı değiştirme: `cooking.bso` adından `recipes.bso` adına | `cooking.bso` için yazılmış gönderiler gizlenir                                                    |
| Eski ada dönme: `recipes.bso` adından `cooking.bso` adına | `cooking.bso` için yazılmış gönderiler geri gelir, `recipes.bso` için yazılmış gönderiler gizlenir |
| Adı bırakma: `cooking.bso` adından açık anahtara          | Görünür kalır                                                                                      |

Gizlenen gönderiler, topluluğun yanıt sayılarından ve istatistiklerinden de çıkar. Topluluğun henüz hiçbir adı yokken yazılmış gönderiler her durumda görünür kalır.

## Yeni ad eski gönderileri neden gizler?

Her gönderi, yazarının dijital imzasını taşır. Bu imza, gönderinin yazıldığı topluluğun adını da kapsar. Bir ad için imzalanmış gönderi başka adlı bir toplulukta göründüğünde uygulamalar onu reddeder. Bu nedenle topluluğun düğümü bu gönderileri dışarıda bırakır.

Topluluk sahibi eski gönderileri güncelleyemez, çünkü onları yalnızca yazarları imzalayabilir. Adı olmayan bir toplulukta karşılaştırılacak bir ad yoktur; uygulamalar bunun yerine açık anahtarını kontrol eder.

## Okurlara ne olur?

- **Topluluğu eski adıyla açan kişiler** değişikliği otomatik olarak takip etmez. Uygulamaları yeni adı taşıyan güncellemeleri reddeder ve eski ada gönderi yazamazlar. Topluluğu yeni adıyla veya açık anahtarıyla açmaları gerekir.
- **Topluluğu açık anahtarıyla açan kişiler** değişikliği otomatik olarak takip eder.

## Değiştirmeden önce

1. **Adı erkenden seçin.** İlk kez ad eklemek her zaman güvenlidir. Adı değiştirmek ise o adla yazılan tüm gönderileri gizler.
2. **Önce yeni adı topluluğunuza yönlendirin.** Adın `bitsocial` kaydını topluluğun açık anahtarına ayarlayın. Kayıt doğru olana kadar kimse topluluğu yeni adıyla açamaz.
3. **Yeni adresi duyurun.** Bunu, insanlar topluluğu hâlâ eski adıyla okuyabiliyorken yapın.
4. **Eski adın sahibi olarak kalın.** Geri dönmek isterseniz ona ihtiyacınız olur. Ayrıca başka birinin bu adı farklı bir topluluk için kullanmasını da önlersiniz.

Değişiklik, topluluğu barındıran düğümde veya `owner` rolüne sahip bir hesapla yapılabilir. Bkz. [Topluluk rolleri ve izinleri](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Gönderileriniz kaybolduysa

Topluluk yeni bir addan sonra boş görünüyorsa gönderileri geri getirmenin iki yolu vardır:

- **Eski ada dönün.** O adla yazılmış gönderiler yeniden görünür, daha yeni adla yazılmış gönderiler gizlenir.
- **Adı bırakıp açık anahtarı kullanın.** Topluluğun bütün adlarıyla yazılmış gönderiler birlikte gösterilir. Bundan sonra insanların topluluğu açık anahtarıyla açması gerekir.

## `.eth` adından `.bso` adına geçiş

Gönderilerin silinmesine yol açabilecek tek adres değişikliği budur. `cooking.eth` ve `cooking.bso` bir zamanlar aynı ad sayılıyordu, ancak artık sahipleri farklı olabilen ayrı adlardır.

Bir topluluk pkc-js 0.0.169 veya sonraki bir sürümle ilk kez başladığında, bir defalık bir veritabanı yükseltmesi yapılır. Bu yükseltme, topluluğun şu anki adı olmayan herhangi bir `.eth` adı için yazılmış gönderileri, altlarındaki bütün yanıtlarla birlikte kalıcı olarak siler.

Yükseltme başarılı olur olmaz düğüm kendi yedeğini siler. Bu gönderilerin bir kopyasını saklamak istiyorsanız yükseltmeden önce düğümü durdurun ve topluluk veritabanını kendiniz kopyalayın.

Yükseltme, bu adlarla yapılan düzenlemeleri ve denetim işlemlerini de siler; yazarlara verilen yasaklar da buna dahildir. Sonrasında yasaklarınızı kontrol edin ve gerekirse yeniden uygulayın.

Sonraki ad değişiklikleri bu silme işlemini yeniden çalıştırmaz.

## Teknik başvuru

Hata kodları ve kayıtların nasıl kontrol edildiği dahil kesin kurallar, pkc-js belgelerinin [adlar ve adresler](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments) bölümündedir.
