---
title: "Bitsocial at Freenet"
description: "Paghahambing ng Freenet at ng chat app nitong River sa Bitsocial pagdating sa hosting, moderasyon, pagkapribado at kung sino ang makakatanggap ng mensahe kapag offline ang gumawa ng silid."
---

# Bitsocial at Freenet

Ang [Freenet](https://freenet.org/) ay isang peer-to-peer na network para sa pagpapatakbo ng mga app. Sa group chat app nitong [River](https://github.com/freenet/river), may may-ari, mga miyembro at mga patakaran ang bawat silid. Ang mga peer ng Freenet ang nag-iimbak ng silid at sumusuri ng bagong mensahe kaya tuloy ang usapan kahit offline ang gumawa nito. Marami ring peer ang puwedeng magbahagi ng mga post ng komunidad sa Bitsocial, pero sariling node lang ng komunidad ang makakatanggap ng bagong post. **Ganito ang disenyo ng Bitsocial para makagamit ang bawat komunidad ng anumang pagsusuri sa spam na kaya nitong isulat sa code.**

![Sinusuri ng mga peer ng River ang mga mensahe kahit offline ang may-ari. Ang node ng Bitsocial ang nagpapatakbo ng mga pagsusuri ng komunidad. Kapag huminto ito, pansamantalang hihinto ang pag-post pero makakapagbahagi pa rin ng mga kopya ang mga peer.](/img/diagrams/freenet.svg)

Dalawang proyekto ang gumamit ng pangalang Freenet. Ang tinatalakay rito ay ang network na dating Locutus na naging Freenet noong 2023. Nagpapatuloy bilang [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html) ang mas lumang network para sa paglalathala nang hindi nagpapakilala.

## Paano gumagana ang Freenet

- **Mga kontrata.** Itinatakda ng app ang datos nito at mga patakaran sa pagbabago sa isang maliit na programang WebAssembly na tinatawag na kontrata. Parehong code ang ginagamit ng mga peer na may kopya para suriin at pagsamahin ang mga update. Walang blockchain ang Freenet at hindi kailangan ng pagsang-ayon ng buong network para sa pagbabago sa isang silid. Tingnan ang [Paano gumagana ang River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Mga silid.** May sariling kontrata ang bawat silid sa River. Nasa kontrata ang mga setting na nilagdaan ng may-ari, listahan ng mga miyembro, mga pagbabawal at limitadong bilang ng pinakabagong mensahe. Sa [pagsusuri ng mensahe](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166), pinatutunayan ang bawat mensahe gamit ang susi ng may-akda. May hiwalay na pagkakakilanlan ang isang tao sa bawat silid.
- **Pagsali.** Puwedeng mag-imbita ang mga miyembro. Puwede ring buksan ng may-ari ng pampublikong silid ang [malayang pagsali](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Makakapagsumite ang bagong sali ng proof of work para pansamantalang makapasok. Limitado ang bilang ng mga pansamantalang kasapi at ng kanilang mga mensaheng itinatago sa silid.
- **Moderasyon.** Bumubuo ng mga sangay ang mga imbitasyon, na ang may-ari ang nasa itaas. Kung nag-imbita ng kaibigan ang isang miyembro at nag-imbita pa ng dalawa ang kaibigan, puwedeng pagbawalan ng unang miyembro ang sinuman sa tatlo. Tawag dito ng River ang [moderasyon batay sa mga sangay ng imbitasyon](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Mga pagkakaiba

### Kapag nag-offline ang host

Halimbawang pinatay ng gumawa ng silid ang laptop niya para sa katapusan ng linggo. Makakapagpadala pa rin ng mensahe ang dati nang miyembro ng River. Hangga't may kopya ng silid ang mga peer, masusuri nila ang lagda ng miyembro at maipapatupad ang mga patakaran. Kailangan pa rin ng lagda ng may-ari para sa mga setting na siya lang ang puwedeng magbago.

Sa Bitsocial, puwede ring patayin ng may-ari ang laptop kung nasa ibang lugar ang node ng komunidad. Kapag ang node mismo ang huminto, mababasa na lang ang komunidad. Maibabahagi ng mga peer ang huling bersiyong inilathala habang may bisa ang nilagdaang tala. Hindi nila mapapahaba ang bisa nito o matatanggap ang mga tugon. Tingnan ang [Saan at gaano katagal iniimbak ang mga post](/content-persistence/).

### Sino ang puwedeng magbago ng mga patakaran sa pag-post?

Puwedeng baguhin ng may-ari sa River ang mga setting na nasa kontrata, gaya ng bilang ng pinakabagong mensaheng itatago. Mas malaking pagbabago ang pagdaragdag ng paraan ng pagtanggap ng miyembro. Kailangang masuri ng bawat peer na nagpapatunay sa silid ang parehong ebidensiya, kaya dapat nakasaad sa kontrata kung paano ito susuriin.

Puwedeng baguhin ng operator ng Bitsocial ang [hamon](/custom-challenges/) sa node ng komunidad. Halimbawa, puwedeng palusutin ng [SpamBlocker](../anti-spam/spamblocker.md) ang isang tugon nang hindi naaantala ang usapan, pero pasagutin ng CAPTCHA ang paulit-ulit na nagpo-post ng parehong link. Puwedeng baguhin ng serbisyo ang paraan ng pagtukoy sa spam nang hindi kailangang malaman ng bawat peer kung paano kinukuwenta ang marka.

**Bakit humihinto ang pag-post kapag offline ang node?** Kayang tiyakin ng isang peer na wasto ang lagda sa post kahapon. Pero hindi nito malalaman kung papasa ang tugon ngayon sa pribadong pagsusuri sa spam. Puwedeng humingi ang isang app sa Freenet ng pag-aprubang may lagda mula sa isang serbisyo, pero kailangan ding online ang serbisyong iyon sa tuwing magbibigay ito ng bagong pag-apruba.

Sa ganitong paraan, makakasabay sa Web2 ang mga komunidad sa Bitsocial kahit magbago ang mga taktika ng spammer. Mapapahusay ng bawat operator ang pagsusuri at mababawasan nito ang hinihingi sa mga lehitimong nagpo-post nang hindi ina-upgrade ang protocol.

### Sino ang magpapasya kung aling mga tugon ang lalabas sa profile mo?

Sa River, puwedeng suriin ng mga peer kung sumusunod sa mga patakaran ng silid ang mensahe ng isang miyembro. Sa Bitsocial, kahit ang profile ng isang tao ay puwedeng maging komunidad. Ayon sa panukalang [BSIP-14](https://bsips.bitsocial.net/bsip-14/), kung papayagan mo ang mga tugon sa profile mo, ikaw ang pipili ng mga pagsusuri. Kahit patay ang telepono mo, puwede pa ring tumanggap ng mga tugon ang node ng profile mo. Kapag nag-offline ang node na iyon, walang makapagpapadala ng bagong tugon.

### Pagiging miyembro at pagkapribado

Mababasa ng sinumang may address ng pampublikong silid sa River ang nilalaman nito. Kailangang tanggapin muna para makapagsulat. Sa pribadong silid, ine-encrypt ng River ang mga mensahe, pangalan ng silid at palayaw ng mga miyembro. Nakikita pa rin ng mga peer na nag-iimbak ng silid ang bilang ng miyembro, kung sino ang nag-imbita kanino at tinatayang oras ng pagpapadala. Tingnan ang [Modelo ng pagkapribado ng River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Pampubliko ang mga komunidad sa Bitsocial. Makakasubaybay ang mambabasa sa app nang hindi pumapasok sa listahan ng miyembro, at puwedeng subukang mag-post agad. Kahit nasa listahan lang ng pinapayagan ang makakapag-post, mababasa ng lahat ang mga tinanggap na post. Ang may-ari ang nagtatalaga ng [mga tungkulin ng moderator](/local-moderation/) anuman ang pinagmulan ng imbitasyon.

### Browser

Makakakonekta ang web interface ng River sa [lokal na Freenet peer](https://freenet.org/quickstart/). Sa [hosted na demo](https://freenet.org/try/), ginagamit ang peer na pinapatakbo ng pangkat ng Freenet kaya hindi na kailangang mag-install. Ang operator din ang nagho-host sa session ng gumagamit.

Kayang magpatakbo ng Bitsocial app ng peer sa ordinaryong tab ng browser. Makakakuha ito ng mga post sa ibang peer at direktang makakapag-post sa komunidad sa pamamagitan ng pubsub. Tingnan ang [Peer-to-peer sa browser](/browser-p2p/).

## Paghahambing

| Tanong                              | Freenet at River                                                                                | Bitsocial                                                                      |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Uri                                 | Peer-to-peer na platform ng mga app na may group chat                                           | Peer-to-peer na network ng mga komunidad                                       |
| Pagkakakilanlan                     | Hiwalay na susi ng miyembro sa bawat silid ng River                                             | Pares ng susi na magagamit sa iba't ibang komunidad                            |
| Lokasyon ng mga post                | Pinakabagong mensahe sa datos ng silid na kinokopya ng mga peer ng Freenet                      | Node ng komunidad at mga peer na nagse-seed ng nilalaman                       |
| Sino ang tumatanggap ng mga update? | Mga peer na nagpapatakbo ng kontrata ng silid                                                   | Node ng komunidad                                                              |
| Offline ang gumawa                  | Tuloy ang usapan habang may mga peer na nagho-host ng silid                                     | Tuloy ang pag-post kung online ang node ng komunidad                           |
| Pagpigil sa spam                    | Imbitasyon o proof of work at mga limitasyon sa pansamantalang miyembro                         | Sariling hamon ng bawat komunidad                                              |
| Moderasyon                          | Maaaring pagbawalan ng miyembro ang sinuman sa sariling sangay ng imbitasyon                    | Nagtatalaga ng mga moderator ang may-ari                                       |
| Pagkapribado                        | Mga pampubliko at naka-encrypt na pribadong silid                                               | Mga pampublikong komunidad                                                     |
| Browser                             | Web interface na nakakonekta sa lokal o hosted na peer                                          | Peer-to-peer na node sa tab ng browser                                         |
| Pangunahing kapalit                 | Walang kailangang nakalaang host ng silid, pero dapat masuri ng mga peer ang parehong patakaran | Naaangkop ang pagsusuri sa bawat post, pero dapat maabot ang node ng komunidad |
