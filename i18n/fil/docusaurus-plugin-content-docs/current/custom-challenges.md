---
title: Mga Pasadyang Anti-Spam na Hamon
description: "Paano mapapahusay ng mga komunidad sa Bitsocial ang pagsusuri sa spam habang binabawasan ang hinihingi sa mga nagpo-post."
---

# Mga Pasadyang Anti-Spam na Hamon

Pinindot mo ang **I-post** at lumabas ang tugon mo. Posibleng nakapasa ka na sa pagsusuri sa spam nang walang nakitang CAPTCHA.

Ang **hamon** ay pagsusuring ginagawa ng komunidad bago tanggapin ang isang post, tugon o boto. **Puwedeng gamitin ng bawat komunidad ang anumang pagsusuri na kaya nitong isulat sa code.** Puwedeng tingnan ng node nito ang tagal ng account, reputasyon, IP address o listahan ng mga pinapayagan. Puwede itong humingi ng code ng imbitasyon, pagpapatunay sa SMS, maliit na bayad o patunay ng pagmamay-ari ng token. Puwede rin nitong pagsamahin ang mga pagsusuri.

## Paano ka matutulungan ng SpamBlocker na makalaktaw ng isang hakbang

Halimbawang nag-sign in ka para makapagpadala ng unang tugon sa komunidad na gumagamit ng [SpamBlocker](./anti-spam/spamblocker.md). Pagkalipas ng ilang minuto, tumugon ka ulit. Susuriin ng SpamBlocker ang bagong tugon at puwede nitong gamitin ang nauna mong pag-sign in. Kung sapat na iyon para pumasa, tuloy ang usapan nang walang hinihinging iba.

![Sinusuri ng SpamBlocker ang parehong tugon. Mag-sign in ka para sa una at lulusot ang kasunod nang walang karagdagang tanong.](/img/diagrams/spamblocker-replies.svg)

Ang komunidad ang nagpapasya kung kailan hihingi ng pagpapatunay. Puwedeng awtomatikong pumasa ang post na mababa ang panganib. Ang sunod-sunod na nagpo-post ng parehong link ay maaaring kailanganing sumagot ng CAPTCHA o mag-sign in. Puwedeng tanggihan agad ng komunidad ang mukhang spam. Maaari ding kailanganin ang pag-sign in dahil sa mga patakaran sa koneksyon kahit mababa ang marka ng panganib.

## Sino ang puwedeng tumugon sa mga post mo?

Ayon sa panukalang [BSIP-14](https://bsips.bitsocial.net/bsip-14/), ang profile mo ay isang komunidad kung saan ikaw lang ang puwedeng magsimula ng thread. Sa paunang setting, hindi puwedeng tumugon doon ang iba. Kung papayagan mo ang mga tugon, **ikaw ang pipili kung paano susuriin ang mga ito sa profile mo**.

Sa ngayon, ang may-ari lang ang puwedeng mag-post sa mga profile na ginagawa ng Seedit. Halimbawang dalawang tao ang gumagamit ng iisang app na nagpapahintulot ng mga tugon sa profile. Gumagamit si Maya ng SpamBlocker para makatugon ang mga regular na kalahok nang hindi na kailangang mag-sign in ulit. Tumatanggap lang si Leo ng tugon mula sa mga taong nasa listahan ng mga pinayagan niya. Puwedeng baguhin ng bawat isa ang sarili niyang patakaran nang hindi naaapektuhan ang isa.

Saklaw ng mga patakarang ito ang usapan sa profile mo. Kung magbabahagi ka roon ng kopya ng isang post mula sa forum, ang mga patakaran pa rin ng forum ang susundin sa orihinal na thread.

## Bakit kailangang online ang node ng komunidad

Puwedeng magbahagi ang mga peer ng mga kopya ng tinanggap nang mga post. Ang node lang ng komunidad ang puwedeng tumanggap ng bago. Kapag offline ito, **pansamantalang hihinto ang pag-post**. Walang awtoridad ang peer na may kopya ng usapan na laktawan ang pagsusuri o palitan ito ng sarili niyang paraan.

Dahil dito, magagamit ng operator ang pribadong impormasyon, gaya ng tala ng mga kamakailang pagtatangkang mag-post, nang hindi ito ibinabahagi sa bawat peer. Ang bawat komunidad ang nagpapasya kung aling mga serbisyo ang pagkakatiwalaan at kung ano ang hihingin sa mga nagpo-post.

![Iisang may-akda — Komunidad A → Lutasin ang captcha, Komunidad B → Ilagay ang code](/img/diagrams/custom-challenges.svg)

## Pagsabay sa Web2

Kapag nagbago ng taktika ang mga spammer, puwedeng baguhin ng isang Web2 site ang paraan ng pagtukoy sa kanila. Ganoon din ang isang komunidad sa Bitsocial. Puwede nitong simulang bantayan ang mga paulit-ulit na link at pasagutin lang ng CAPTCHA ang may kahina-hinalang post. Makakabalik agad sa usapan ang mga suki.

Itinatakda ng [protocol](./layman-protocol-explanation.md) kung paano nagpapalitan ng hamon at sagot ang app at komunidad. Ang app ang nagpapasya kung paano ito ipapakita. Patuloy na mapapahusay ng operator ang code na nagpapasya **kung kailan magtatanong** nang hindi naghihintay ng upgrade sa protocol o nakikiusap sa ibang komunidad na sundin ang parehong patakaran.
