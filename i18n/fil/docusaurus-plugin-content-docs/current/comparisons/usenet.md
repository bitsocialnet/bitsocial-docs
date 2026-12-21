---
title: "Bitsocial at Usenet"
description: "Paghahambing ng mga newsgroup sa Usenet at mga komunidad sa Bitsocial sa pagbuo ng grupo, pagmo-moderate ng mga tugon at pagpapatuloy ng talakayan kapag nawalan ng koneksyon ang isang server."
---

# Bitsocial at Usenet

Ang [Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) ay isang pampublikong network para sa talakayan na nahahati sa mga grupong tinatawag na newsgroup ayon sa paksa. Puwedeng basahin ng dalawang tao ang iisang thread at sagutin ang isa’t isa gamit ang magkaibang news server. Sa isang Bitsocial app gaya ng [Seedit](/apps/seedit/), puwede ring kumuha ang mga mambabasa ng mga kopya ng isang thread mula sa iba’t ibang peer.

Makikita ang pagkakaiba kapag may tumugon. Sa newsgroup na walang moderasyon, puwedeng tumanggap ng mga bagong post ang ilang server nang hindi umaasa sa isa’t isa. Sa Bitsocial, ipinapadala ang bawat tugon sa sariling node ng komunidad para aprubahan.

## Paano gumagana ang Usenet

- **Mga newsgroup.** Kumokonekta ang mambabasa sa isang news server at nakikita niya ang mga grupong inaalok nito. Ginagamit ng mga newsreader at server ang [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) para magpalitan ng mga post na tinatawag na artikulo.
- **Mga thread.** Bawat artikulo ay may natatanging `Message-ID`. Nakalista sa [header na `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) ng isang tugon ang mga ID ng naunang artikulo para mabuo muli ng newsreader ang takbo ng usapan.
- **Pamamahagi.** [Ipinapasa ng mga server ang mga artikulo](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) sa iba pang server na gustong tumanggap ng mga artikulo mula sa mga grupong iyon. Puwedeng makarating ang iisang artikulo sa isang server sa iba’t ibang ruta. Gamit ang ID nito, naaalis ng server ang mga dobleng kopya.
- **Moderasyon.** Sa grupong may moderasyon, dinadaan muna ang mga isinumiteng post sa [moderator](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) para aprubahan bago ipamahagi. Maaari ding magsala ng mga artikulo ang bawat server, kahit sa mga grupong walang moderasyon.

## Mga pagkakaiba

### Pagbuo ng grupo

Halimbawa, gusto mong bumuo ng grupo tungkol sa pagkukumpuni ng mga lumang radyo. Puwede mo itong idagdag sa sarili mong news server. Sa pamamagitan ng [control message na `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1), hinihiling sa ibang mga server na gawin din ang grupong iyon. Bawat operator ang [nagpapasya kung pagbibigyan ang hiling](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Kung wala sa server ng mambabasa ang grupo, kailangan niyang humanap ng ibang paraan para ma-access ito.

Sa Bitsocial, gagawa ka ng [pares ng susi para sa komunidad](/identity-and-ownership/), patatakbuhin mo ang node nito at ibabahagi ang address. Puwedeng buksan ng mga mambabasa ang komunidad gamit mismo ang address kahit wala pang app na naglilista rito sa isang [direktoryo](/directories/).

### Sino ang makapipigil sa spam

![Grupong walang moderator — Ipinakita ni A ang ad, Itinago ni B ang ad. Bitsocial — Tinanggihan ng node, Walang ad kay A, Walang ad kay B.](/img/diagrams/usenet.svg)

Kung salain ng isang Usenet server ang patalastas ng tindahan ng radyo, maaari pa rin itong makita ng mga mambabasa sa ibang server. Sa grupong may moderasyon, puwedeng tanggihan ng moderator ang patalastas bago ito kumalat.

Puwedeng magpatupad ang isang komunidad sa Bitsocial ng [hamon](/custom-challenges/) sa bawat tugon, gaya ng captcha para sa mga unang beses pa lang magpo-post. Kapag tinanggihan ng node ang tugon, hindi ito mapapasama sa thread ng komunidad. Puwede ring mag-alis ng mga post ang mga [moderator](/local-moderation/) matapos mailathala ang mga ito.

### Kapag nag-offline ang server

Kung tumigil sa operasyon ang iyong Usenet provider, puwede ka pa ring mag-post sa ibang server na nag-aalok din ng grupong iyon at tumatanggap ng mga post. Maaaring may mga nawawalang bahagi ng mga lumang thread. Puwedeng magtakda ang mga server ng magkakaibang [tagal ng pag-iimbak](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) para sa iisang grupo.

Kapag nag-offline ang node ng komunidad sa Bitsocial, mababasa na lang ang nilalaman ng buong komunidad. Puwedeng [patuloy na ibahagi ng mga peer ang pinakabagong bersyon](/content-persistence/) habang may bisa ang nilagdaang rekord nito. Puwedeng paandarin muli ng may-ari ang node sa ibang computer gamit ang parehong susi at data.

## Paghahambing

| Tanong                            | Usenet                                                                                          | Bitsocial                                                                             |
| --------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Kategorya                         | Mga pampublikong newsgroup sa magkakaugnay na news server                                       | Peer-to-peer na network ng mga komunidad                                              |
| Pagkakakilanlan ng grupo          | Pangalang gamit sa lahat ng server ng grupo                                                     | Pares ng susi ng komunidad                                                            |
| Pagtuklas                         | Mga grupong nasa server ng mambabasa                                                            | Mga direktang address at direktoryo ng mga app                                        |
| Saan nakaimbak ang mga post       | Mga kopya sa mga kasaling server                                                                | Node ng komunidad at mga peer na nagse-seed ng nilalaman nito                         |
| Sino ang tumatanggap ng mga tugon | Mga server na tumatanggap ng post, na may pag-apruba sa mga grupong may moderasyon              | Node ng komunidad                                                                     |
| Pagkontrol sa spam                | Mga filter ng server at opsyonal na moderasyon ng grupo                                         | Bawat komunidad ang pumipili ng sarili nitong mga hamon                               |
| Kapag naputol ang serbisyo        | Puwedeng lumipat ang mambabasa sa ibang server na may parehong grupo                            | Kailangang hintayin ng mga bagong post na bumalik online ang node ng komunidad        |
| Pangunahing kapalit               | Maraming paraan para mag-post pero maaaring magkakaiba ang kasaysayang makikita sa bawat server | Iisa ang mga tuntunin sa pag-post pero kailangang maabot ang isang partikular na node |
