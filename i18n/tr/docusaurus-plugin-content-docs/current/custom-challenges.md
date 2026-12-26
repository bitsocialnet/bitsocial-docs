---
title: Özel Spam Önleme Sınamaları
description: "Bitsocial toplulukları gönderi paylaşanlardan daha az şey isterken spam denetimlerini nasıl sürekli iyileştirebilir?"
---

# Özel Spam Önleme Sınamaları

**Gönder** düğmesine dokundunuz ve yanıtınız yayımlandı. CAPTCHA görmeden bir spam denetiminden geçmiş olabilirsiniz.

**Sınama**, bir topluluğun gönderi, yanıt veya oy kabul etmeden önce yaptığı denetimdir. **Her topluluk kodla ifade edebildiği her türlü denetimi uygulayabilir.** Topluluk düğümü hesabın yaşını, itibarını, IP adresini veya izin listesini kontrol edebilir. Davet kodu, SMS doğrulaması, küçük bir ödeme ya da token sahibi olduğunuzu gösteren bir kanıt isteyebilir. Birden çok denetimi birlikte de kullanabilir.

## SpamBlocker bir adımı nasıl atlamanızı sağlayabilir?

[SpamBlocker](./anti-spam/spamblocker.md) kullanan bir toplulukta ilk yanıtınızı paylaşmak için oturum açtığınızı düşünün. Birkaç dakika sonra tekrar yanıt veriyorsunuz. SpamBlocker yeni yanıtı denetlerken önceki oturum açma işleminizi dikkate alabilir. Bu yeterliyse başka bir işlem yapmadan sohbete devam edebilirsiniz.

![SpamBlocker iki yanıtı da denetler. İlk yanıt için oturum açarsınız, sonraki yanıt başka bir istek olmadan kabul edilir.](/img/diagrams/spamblocker-replies.svg)

Ne zaman doğrulama isteneceğine topluluk karar verir. Düşük riskli bir gönderi otomatik olarak kabul edilebilir. Aynı bağlantıyı kısa aralıklarla paylaşan birinin CAPTCHA çözmesi veya oturum açması gerekebilir. Topluluk, spam olma olasılığı yüksek gönderileri doğrudan reddedebilir. Bağlantı kuralları, risk puanı düşükken bile oturum açmayı gerektirebilir.

## Gönderilerinize kimler yanıt verebilir?

[BSIP-14](https://bsips.bitsocial.net/bsip-14/) taslağına göre profiliniz, yalnızca sizin yeni bir tartışma başlatabildiğiniz bir topluluktur. Varsayılan olarak başkaları orada yanıt veremez. Yanıtlara izin verirseniz **profilinizin bu yanıtları nasıl denetleyeceğini siz seçersiniz**.

Seedit şimdilik yalnızca sahibinin paylaşım yapabildiği profiller oluşturuyor. Profillerde yanıt vermeyi destekleyen bir uygulamayı kullanan iki kişi düşünün. Maya, düzenli katılımcıların tekrar oturum açmadan yanıt verebilmesi için SpamBlocker kullanıyor. Leo ise yalnızca izin listesindeki kişilerin yanıtlarını kabul ediyor. İkisi de diğerini etkilemeden kendi kurallarını değiştirebilir.

Bu kurallar profilinizdeki tartışma için geçerlidir. Bir forum gönderisinin kopyasını orada paylaşırsanız asıl tartışmada forumun kuralları geçerli olmaya devam eder.

## Topluluk düğümü neden çevrimiçi olmalı?

Eşler kabul edilen gönderilerin kopyalarını paylaşabilir. Yeni bir gönderiyi yalnızca topluluğun kendi düğümü kabul edebilir. Düğüm çevrimdışı olursa **yeni gönderi kabulü duraklar**. Tartışmanın bir kopyasını tutan eş, denetimi atlama veya kendi denetimini onun yerine koyma yetkisine sahip değildir.

Bu tercih, işletmecinin son denemelerin geçmişi gibi özel bilgileri her eşle paylaşmadan kullanabilmesini sağlar. Her topluluk hangi hizmetlere güveneceğine ve yazarlardan ne isteyeceğine kendisi karar verir.

![Aynı yazar — Topluluk A → Captcha çöz, Topluluk B → Kupon gir](/img/diagrams/custom-challenges.svg)

## Web2'ye ayak uydurmak

Spam gönderenler taktik değiştirdiğinde bir Web2 sitesi onları saptama yöntemini değiştirebilir. Bir Bitsocial topluluğu da aynı özgürlüğe sahiptir. Örneğin tekrarlanan bağlantıları denetlemeye başlayıp yalnızca şüpheli gönderilerin yazarlarından CAPTCHA çözmelerini isteyebilir. Düzenli katılımcılar hemen sohbete dönebilir.

[Protokol](./layman-protocol-explanation.md), uygulama ile topluluğun sınamayı ve yanıtı birbirine nasıl ileteceğini belirler. Sınamanın nasıl gösterileceğine uygulama karar verir. İşletmeci, protokolün güncellenmesini beklemeden ve diğer topluluklardan aynı kuralları benimsemelerini istemeden **ne zaman doğrulama isteneceğini** belirleyen kodu sürekli iyileştirebilir.
