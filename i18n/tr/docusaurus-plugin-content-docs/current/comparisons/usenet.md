---
title: "Bitsocial ve Usenet"
description: "Grup kurma, yanıtları denetleme ve bir sunucu çevrimdışı olduğunda tartışmaları sürdürme açısından Usenet haber grupları ile Bitsocial topluluklarının karşılaştırması."
---

# Bitsocial ve Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1), konulara göre ayrılmış haber gruplarından oluşan, herkese açık bir tartışma ağıdır. İki kişi farklı haber sunucuları üzerinden aynı tartışma dizisini okuyabilir ve birbirine yanıt verebilir. [Seedit](/apps/seedit/) gibi Bitsocial uygulamalarında da okurlar aynı tartışma dizisinin kopyalarını farklı eşlerden alabilir.

Fark, biri yanıt yazdığında ortaya çıkar. Ön onay gerektirmeyen bir haber grubunda birden fazla sunucu birbirinden bağımsız olarak yeni gönderileri kabul edebilir. Bitsocial'da ise her yanıt onay için topluluğun kendi düğümüne gider.

## Usenet nasıl çalışır?

- **Haber grupları.** Okur bir haber sunucusuna bağlanır ve sunucunun sunduğu grupları görür. Haber okuyucu uygulamaları ve sunucular, makale adı verilen gönderileri [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) üzerinden birbirlerine iletir.
- **Tartışma dizileri.** Her makalenin benzersiz bir `Message-ID` değeri vardır. Bir yanıtın [`References` başlığında](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) önceki makalelerin kimlikleri listelenir. Haber okuyucular bu bilgilerle konuşmanın akışını yeniden oluşturabilir.
- **Dağıtım.** Sunucular [makaleleri](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) ilgili grupların yayınını almak isteyen diğer sunuculara iletir. Aynı makale bir sunucuya birden fazla yoldan ulaşabilir. Sunucu, makalenin kimliğinden yararlanarak yinelenen kopyaları ayıklar.
- **Moderasyon.** Ön onaylı bir grupta gönderiler dağıtımdan önce [moderatörün](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) onayına sunulur. Ön onay gerektirmeyen gruplarda bile sunucular makaleleri kendi kurallarına göre filtreleyebilir.

## Aralarındaki farklar

### Grup kurma

Eski radyoların onarımıyla ilgili bir grup kurmak istediğinizi düşünün. Grubu kendi haber sunucunuza ekleyebilirsiniz. [`newgroup` denetim iletisiyle](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) diğer sunuculardan da aynı grubu oluşturmalarını istersiniz. Her sunucu yöneticisi [isteği kabul edip etmeyeceğine kendisi karar verir](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Kullandıkları sunucuda bu grup yoksa okurların gruba erişmenin başka bir yolunu bulması gerekir.

Bitsocial'da bir [topluluk anahtar çifti](/identity-and-ownership/) oluşturur, topluluk düğümünü çalıştırır ve adresini paylaşırsınız. Hiçbir uygulama topluluğu [dizinine](/directories/) eklemese bile okurlar topluluğu doğrudan açabilir.

### Spam'i kim engelleyebilir?

![Denetimsiz grup — A reklamı gösterir, B reklamı gizler. Bitsocial — Düğüm reklamı reddeder, A’da reklam yok, B’de reklam yok.](/img/diagrams/usenet.svg)

Bir Usenet sunucusu bir radyo dükkânının reklamını filtrelese bile başka bir sunucudaki okurlar reklamı görebilir. Ön onaylı bir grupta moderatör, reklamı dağıtıma girmeden reddedebilir.

Bir Bitsocial topluluğu her yanıtta bir [doğrulama sınaması](/custom-challenges/) uygulayabilir. Örneğin ilk kez gönderi paylaşanlardan CAPTCHA çözmelerini isteyebilir. Düğüm yanıtı reddederse yanıt topluluğun tartışma dizisine hiç girmez. [Moderatörler](/local-moderation/) gönderileri sonradan da kaldırabilir.

### Bir sunucu çevrimdışı olduğunda

Usenet sağlayıcınız faaliyetini durdurursa grubu sunan ve gönderi paylaşımına izin veren başka bir sunucu üzerinden yazmaya devam edebilirsiniz. Eski tartışma dizilerinde eksikler olabilir. Sunucular aynı grup için farklı [saklama süreleri](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) belirleyebilir.

Bitsocial topluluk düğümü çevrimdışı olursa topluluğun tamamı salt okunur hâle gelir. İmzalı kayıt geçerli olduğu sürece eşler [en son sürümü sunmaya devam edebilir](/content-persistence/). Topluluk sahibi aynı anahtarı ve verileri kullanarak düğümü başka bir makinede yeniden çalıştırabilir.

## Karşılaştırma

| Soru                        | Usenet                                                                                   | Bitsocial                                                                              |
| --------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Kategori                    | Birbirine bağlı haber sunucularında herkese açık haber grupları                          | Eşler arası topluluk ağı                                                               |
| Grup kimliği                | Sunucuların ortak kullandığı ad                                                          | Topluluğa ait anahtar çifti                                                            |
| Keşif                       | Okurun sunucusunda bulunan gruplar                                                       | Doğrudan adresler ve uygulama dizinleri                                                |
| Gönderilerin saklandığı yer | Ağa katılan sunuculardaki kopyalar                                                       | Topluluğun düğümü ve içeriklerini paylaşan eşler                                       |
| Yanıtları kim kabul eder?   | Gönderileri alan sunucular, ön onaylı gruplarda moderatörün onayıyla                     | Topluluğun kendi düğümü                                                                |
| Spam denetimi               | Sunucu filtreleri ve isteğe bağlı grup moderasyonu                                       | Her topluluk kendi sınamalarını seçer                                                  |
| Kesintiler                  | Okurlar aynı grubu sunan başka bir sunucuya geçebilir                                    | Yeni gönderiler topluluk düğümünün tekrar çevrimiçi olmasını bekler                    |
| Temel ödünleşim             | Gönderi paylaşmanın birden fazla yolu vardır ama sunucular farklı geçmişler gösterebilir | Herkes aynı paylaşım kurallarına tabidir ama belirli bir düğüme erişilebilmesi gerekir |
