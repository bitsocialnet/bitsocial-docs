---
title: "Bitsocial ve Freenet"
description: "Freenet ve sohbet uygulaması River ile Bitsocial'ın barındırma, moderasyon, gizlilik ve oda kurucusu çevrimdışıyken mesajları kimin kabul edebileceği açısından karşılaştırması."
---

# Bitsocial ve Freenet

[Freenet](https://freenet.org/), uygulamaları çalıştırmak için kullanılan eşler arası bir ağdır. Grup sohbeti uygulaması [River](https://github.com/freenet/river) içinde her odanın sahibi, üyeleri ve kuralları vardır. Freenet eşleri odayı saklayıp yeni mesajları denetlediği için kurucu çevrimdışıyken de üyeler sohbet edebilir. Bitsocial'da da çok sayıda eş topluluk gönderilerini sunabilir, ancak yeni bir gönderiyi yalnızca topluluğun kendi düğümü kabul edebilir. **Bitsocial bu tasarımı, her topluluk kodla ifade edebildiği her türlü spam denetimini uygulayabilsin diye seçti.**

![River eşleri, oda sahibi çevrimdışıyken de mesajları denetler. Bitsocial düğümü topluluğun kendi denetimlerini yürütür. Düğüm durursa yeni gönderi paylaşımı duraklar, ancak eşler kopyaları sunmaya devam edebilir.](/img/diagrams/freenet.svg)

Freenet adını iki proje kullandı. Bu sayfa, 2023'te Freenet adını alan ve daha önce Locutus olarak bilinen ağı inceliyor. Daha eski anonim yayın ağı [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html) adıyla devam ediyor.

## Freenet nasıl çalışır?

- **Sözleşmeler.** Uygulama verilerini ve değişiklik kurallarını sözleşme denen küçük bir WebAssembly programında tanımlar. Kopyaları saklayan eşler aynı kodu çalıştırarak güncellemeleri denetler ve birleştirir. Freenet'te blokzincir yoktur. Bir odadaki değişiklik için ağın geri kalanının uzlaşması gerekmez. Bkz. [River nasıl çalışır?](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Odalar.** Her River odasının kendi sözleşmesi vardır. Burada sahibinin imzaladığı ayarlar, üye listesi, yasaklar ve sınırlı sayıda son mesaj saklanır. [Mesaj denetimleri](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) her mesajı yazarın anahtarıyla doğrular. Kullanıcının her odada ayrı bir kimliği vardır.
- **Katılım.** Üyeler başkalarını davet edebilir. Herkese açık odaların sahipleri [açık katılımı](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91) da etkinleştirebilir. Yeni gelen biri iş ispatı sunarak geçici olarak katılabilir. Odanın sakladığı geçici yazar ve mesaj sayısı sınırlıdır.
- **Moderasyon.** Davetler en üstte oda sahibinin olduğu bir ağaç oluşturur. Bir üye bir arkadaşını, o arkadaş da iki kişiyi davet ederse ilk üye bu üç kişiden herhangi birini yasaklayabilir. River buna [davet ağacına dayalı moderasyon](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control) der.

## Aralarındaki farklar

### Barındıran cihaz çevrimdışı olursa ne olur?

Bir odanın kurucusunun hafta sonu dizüstü bilgisayarını kapattığını düşünün. Mevcut River üyeleri yine de mesaj gönderebilir. Eşler odayı sakladıkları sürece üyenin imzasını denetleyip odanın kurallarını kendileri uygulayabilir. Yalnızca sahibinin değiştirebildiği ayarlar için hâlâ onun imzası gerekir.

Bitsocial'da da topluluğun düğümü başka bir yerde çalışıyorsa sahibi bilgisayarını kapatabilir. Düğümün kendisi durursa topluluk salt okunur olur. İmzalı kaydın geçerliliği sürdükçe eşler yayımlanan son sürümü sunabilir. Kaydı yenileyemez veya yanıt kabul edemezler. Bkz. [Gönderiler nerede ve ne kadar süre saklanır?](/content-persistence/).

### Gönderi kurallarını kim değiştirebilir?

River oda sahibi, son mesajlardan kaçının saklanacağı gibi sözleşmenin sunduğu ayarları değiştirebilir. Üye kabulüne yeni bir yöntem eklemek daha büyük bir değişikliktir. Odayı doğrulayan her eş aynı kanıtı denetleyebilmelidir, dolayısıyla sözleşme nasıl doğrulanacağını tanımlamalıdır.

Bitsocial topluluğunun işletmecisi, topluluk düğümündeki [sınamayı](/custom-challenges/) değiştirebilir. Örneğin [SpamBlocker](../anti-spam/spamblocker.md) sohbeti bölmeden bir yanıtı kabul ederken aynı bağlantıyı tekrar tekrar paylaşan birinden CAPTCHA çözmesini isteyebilir. Hizmet, her eşe risk puanının nasıl hesaplandığını öğretmeye gerek kalmadan spam algılama yöntemini değiştirebilir.

**Düğüm çevrimdışı olduğunda neden yeni gönderi kabulü durur?** Bir eş dünkü gönderinin imzasını doğrulayabilir. Ancak bugünkü yanıtın kuralları gizli bir spam denetiminden geçip geçmediğini belirleyemez. Bir Freenet uygulaması da bir hizmetten imzalı onay isteyebilir, ancak bu durumda o hizmetin de her yeni onay için çevrimiçi olması gerekir.

Böylece Bitsocial toplulukları spam taktikleri değiştikçe Web2'ye ayak uydurabilir. Her işletmeci protokolü güncellemeden denetimleri iyileştirebilir ve iyi niyetli yazarların işini kolaylaştırabilir.

### Profilinizde hangi yanıtların görüneceğine kim karar verir?

River'da eşler bir üyenin mesajının oda kurallarına uyup uymadığını denetleyebilir. Bitsocial'da tek bir kişinin profili bile bir topluluk olabilir. [BSIP-14](https://bsips.bitsocial.net/bsip-14/) taslağına göre profilinizde yanıtlara izin verirseniz denetimleri siz seçersiniz. Telefonunuz kapalıyken de profil düğümünüz yanıt kabul edebilir. O düğüm çevrimdışı olursa kimse yanıt ekleyemez.

### Üyelik ve gizlilik

Herkese açık bir River odasının adresini bilen herkes içeriği okuyabilir. Yazmak için kabul edilmek gerekir. Özel odalarda River mesajları, oda adını ve üye takma adlarını şifreler. Odayı saklayan eşler üye sayısını, kimin kimi davet ettiğini ve mesajların yaklaşık gönderim saatlerini görebilir. Bkz. [River'ın gizlilik modeli](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Bitsocial toplulukları herkese açıktır. Okur üye listesine girmeden uygulamadan abone olabilir ve yazar hemen gönderi yayımlamayı deneyebilir. Gönderileri izin listesindeki yazarlarla sınırlayan bir toplulukta bile herkes kabul edilen gönderileri okuyabilir. Topluluk sahibi, kimin kimi getirdiğinden bağımsız olarak [moderatör rollerini](/local-moderation/) atar.

### Tarayıcı

River'ın web arayüzü [yerel bir Freenet eşine](https://freenet.org/quickstart/) bağlanabilir. [Barındırılan demo](https://freenet.org/try/) Freenet ekibinin çalıştırdığı eşi kullandığından kurulum gerektirmez. Bu durumda işletmeci kullanıcının oturumunu da barındırır.

Bitsocial uygulaması normal bir tarayıcı sekmesinde eş çalıştırabilir. Diğer eşlerden gönderileri alıp pubsub üzerinden doğrudan topluluğa gönderi yayımlayabilir. Bkz. [Tarayıcıda eşler arası iletişim](/browser-p2p/).

## Karşılaştırma

| Soru                           | Freenet ve River                                                                         | Bitsocial                                                                        |
| ------------------------------ | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Kategori                       | Grup sohbeti uygulaması olan eşler arası uygulama platformu                              | Eşler arası topluluk ağı                                                         |
| Kimlik                         | Her River odası için ayrı üye anahtarı                                                   | Topluluklar arasında kullanılabilen kullanıcı anahtar çiftleri                   |
| Gönderilerin konumu            | Freenet eşlerinin çoğalttığı oda verilerindeki son mesajlar                              | Topluluk düğümü ve içeriği dağıtan eşler                                         |
| Güncellemeleri kim kabul eder? | Odanın sözleşmesini çalıştıran eşler                                                     | Topluluk düğümü                                                                  |
| Kurucu çevrimdışıyken          | Eşler odayı barındırdıkça sohbet sürer                                                   | Topluluk düğümü çevrimiçi kaldıkça gönderi yayımlanabilir                        |
| Spam denetimi                  | Davetler veya iş ispatı ve geçici üyelere getirilen sınırlar                             | Her topluluk kendi doğrulama yöntemini seçer                                     |
| Moderasyon                     | Üyeler davet ağacındaki kendi dallarında herkesi yasaklayabilir                          | Sahipler moderatör rollerini atar                                                |
| Gizlilik                       | Herkese açık odalar ve şifreli özel odalar                                               | Herkese açık topluluklar                                                         |
| Tarayıcı                       | Yerel veya barındırılan eşe bağlı web arayüzü                                            | Tarayıcı sekmesinde eşler arası düğüm                                            |
| Temel ödünleşim                | Oda için özel bir sunucu gerekmez, ancak eşlerin aynı kuralları denetleyebilmesi gerekir | Gönderi başına özel denetim mümkündür, ancak topluluk düğümüne ulaşılabilmelidir |
