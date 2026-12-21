---
title: "Bitsocial at ZeroNet"
description: "Paghahambing ng ZeroNet at ng forum nitong ZeroTalk sa Bitsocial pagdating sa pagho-host ng mga peer, pahintulot sa pag-post, pagpigil sa spam at epekto kapag offline ang may-ari."
---

# Bitsocial at ZeroNet

Sa [ZeroNet](https://github.com/HelloZeroNet/ZeroNet), nakakapag-download ang mga bisita ng mga file ng site mula sa isa't isa at naipapasa ang mga ito sa susunod na bisita. Ang [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) ay isang forum na ginawa sa ibabaw nito. May mga thread, tugon at upvote ito gaya ng [Seedit](/apps/seedit/).

Sa ZeroTalk at Bitsocial, makakatulong ang mga mambabasa para patuloy na mabasa ang talakayan. Paano kung mag-offline ang node ng may-ari? Sa ZeroTalk, puwede pa ring mag-post sa pamamagitan ng ibang peer ang mga may pahintulot na. Sa Bitsocial, makakapagbigay pa rin ng mga kopya ang mga mambabasa pero kailangang maghintay ng mga bagong tugon hanggang bumalik ang node ng komunidad.

## Paano gumagana ang ZeroNet

- **Mga site.** Mula sa isang pampublikong susi ang address ng site. Nilalagdaan ng may-ari ang `content.json` na naglilista ng mga file at ng hash ng bawat isa. Sinusuri ng mga peer ang lagda at mga hash bago tanggapin ang update. Ginagamit ng ZeroNet ang mga format ng address at lagda ng Bitcoin nang hindi itinatala sa blockchain ng Bitcoin ang mga site o update. Tingnan ang [Mga karaniwang tanong tungkol sa ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Paghahanap ng mga peer.** Nagtatanong ang lokal na ZeroNet client sa mga BitTorrent tracker kung aling mga peer ang may kopya ng site. Dina-download nito ang mga file mula sa kanila, ibinabahagi sa ibang bisita at kinukuha ang mga pagbabago kapag na-update ang site. Binubuksan ng browser ang web interface ng lokal na client.
- **Maraming may-akda.** Puwedeng pahintulutan ng may-ari ang ibang susi na lumagda sa mga file sa ilang direktoryo. Maaaring limitahan ng [mga patakaran sa nilalaman ng gumagamit](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) ang pangalan at laki ng file, itakda kung aling mga tagapagbigay ng sertipiko ang kinikilala at harangin ang mga partikular na may-akda.
- **Mga post sa forum.** Sa [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk), bawat may-akda ay may direktoryong naglalaman ng `data.json`. Kapag may tumugon, [isinusulat at inilalathala ng client niya ang update](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Kayang suriin ng bawat peer ang lagda at sertipiko ng may-akda ayon sa mga patakaran ng forum.

## Mga pagkakaiba

### Sino ang tumatanggap ng tugon?

![ZeroTalk — May-akda → Nilagdaang file → Suri ng mga peer. Bitsocial — May-akda → Nilagdaang sagot → Suri ng node.](/img/diagrams/zeronet.svg)

Maagang itinatakda ng may-ari ng ZeroTalk ang mga patakaran. Kapag may sertipiko na ang may-akda mula sa kinikilalang tagapagbigay, hindi na kailangang lagdaan ng tagapagbigay o ng may-ari ng site ang bawat tugon. Direktang matatanggap ng mga peer na may kopya ng mga patakaran ang bagong file ng may-akda. Hawak pa rin ng may-ari ang mga pagbabago sa site, kabilang ang pagpili ng mga pinagkakatiwalaang tagapagbigay.

Sa Bitsocial, nilalagdaan ng may-akda ang tugon at ipinapadala ito sa node ng komunidad. Sinusuri ng node ang isinumite, pinapatakbo ang hamon ng komunidad at pinagpapasyahan kung isasama ang tugon. Maipapasa ng ibang peer ang resulta, pero ang pagse-seed ng nilalaman ay hindi nagbibigay ng kapangyarihang tumanggap ng mga post para sa komunidad. Tingnan ang [Protokol na peer-to-peer](/peer-to-peer-protocol/).

### Pagpigil sa spam

Tumatanggap ang [halimbawang configuration ng ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) ng sertipiko mula sa `zeroid.bit` at `kxoid.bit` at naglalaan ng 20,000 byte sa bawat may-akda bilang default. Puwedeng dagdagan ang espasyo ng isang may-akda o ipagbawal siya nang tuluyan. Kahit maraming peer ang nagbibigay ng kopya ng forum, kailangan pa rin ng bagong kasali ng tagapagbigay na pinagkakatiwalaan ng site. Puwedeng pumili ng ibang patakaran ang ibang site sa ZeroNet.

Makakagawa ng pares ng susi ang mga gumagamit ng Bitsocial sa sarili nilang device. Puwedeng magpatakbo ang bawat tagapangasiwa ng sariling code bago tumanggap ng post. Halimbawa, puwedeng magpasagot ng CAPTCHA sa unang beses na mag-post at palampasin ang nakapag-ambag na dati. Tingnan ang [Mga pasadyang hamon laban sa spam](/custom-challenges/).

### Ano ang patuloy na mababasa?

May lokal na kopya ng site ang isang ZeroNet peer, kasama ang code na nagpapakita nito. Mabubuksan muli ng bisita ang mga na-download na pahina kahit offline. Kailangan pa rin ng bagong bisita na makakonekta sa isang peer na may mga file.

Sa Bitsocial, hiwalay ang komunidad sa app. Maaaring magkaiba ang ayos ng iisang komunidad sa [5chan](/apps/5chan/) at Seedit. Kung huminto ang node ng komunidad, maibabahagi ng mga peer ang huling bersiyong inilathala habang may bisa ang nilagdaang tala. Kapag nag-expire ito, makukuha pa rin ng mambabasang may content identifier ng post ang kopya kung may peer na nagtabi nito. Tingnan ang [Saan at gaano katagal iniimbak ang mga post](/content-persistence/).

### Browser

Karaniwang may hiwalay na client ang ZeroNet sa device ng bisita. Kayang magpatakbo ng Bitsocial app ng peer-to-peer na node sa mismong tab ng browser. Makakatulong din sa pagse-seed ng komunidad na binabasa nila ang mga gumagamit ng desktop app. Tingnan ang [Peer-to-peer sa browser](/browser-p2p/).

## Kalagayan ng proyekto

Noong Enero 25, 2021 ang [huling commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) sa default na branch ng orihinal na repository ng ZeroNet. Saklaw ng paghahambing na ito ang client na iyon at ang orihinal na halimbawa ng ZeroTalk. May sariling kasaysayan ng pagbuo ang mga fork gaya ng [ZeroNetX](https://github.com/ZeroNetX/ZeroNet).

## Paghahambing

| Tanong                        | ZeroNet at ZeroTalk                                                                                 | Bitsocial                                                                           |
| ----------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Uri                           | Mga peer-to-peer na site, kabilang ang mga forum                                                    | Peer-to-peer na network ng mga komunidad                                            |
| Pagkakakilanlan               | Susi ng site at sa ZeroTalk, sertipikadong susi ng may-akda                                         | Mga pares ng Ed25519 na susi ng mga gumagamit at komunidad                          |
| Lokasyon ng mga post          | Mga file ng may-akda na kinokopya ng mga peer ng site                                               | Node ng komunidad at mga peer na nagse-seed ng nilalaman                            |
| Sino ang tumatanggap ng post? | Sinusuri ng bawat peer ang nilagdaang patakaran ng site                                             | Node ng komunidad                                                                   |
| Pagpigil sa spam              | Sa ZeroTalk, mga kinikilalang tagapagbigay, limitasyon sa file at pagbabawal                        | Bawat komunidad ang pumipili ng hamon                                               |
| Offline ang node ng may-ari   | Makakapag-post pa rin sa mga peer ang may sertipiko                                                 | Makakapagbigay ng kopya ang mga peer, kailangang maghintay ng mga bagong post       |
| Browser                       | Web interface mula sa lokal na client                                                               | Peer-to-peer na node sa tab ng browser                                              |
| Pangunahing kapalit           | Tuloy ang pag-post kahit wala ang may-ari, pero umaasa ang mga baguhan sa kinikilalang tagapagbigay | Naaangkop ang pagsusuri sa bawat post, pero kailangang online ang node ng komunidad |
