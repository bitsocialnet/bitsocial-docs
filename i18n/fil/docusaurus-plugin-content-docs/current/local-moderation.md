---
title: Lokal na Pagmo-moderate, Hindi Pandaigdigang Pagbabawal
description: Ang ibig sabihin ng Bitsocial kapag sinabi nitong nananatiling lokal ang pagmo-moderate.
---

# Lokal na Pagmo-moderate, Hindi Pandaigdigang Pagbabawal

Ang bitsocial ay hindi moderation-free. Ito ay moderation na walang protocol-level super-admin.

Nagtatakda pa rin ang mga may-ari ng komunidad ng mga panuntunan para sa kanilang sariling mga espasyo. Ang mga app ay nagpapasya pa rin kung ano ang kanilang ini-index, niraranggo, o na-highlight. Ang hindi kasama sa Bitsocial ay isang pandaigdigang awtoridad na maaaring kumpiskahin ang isang komunidad o magbura ng isang pagkakakilanlan mula sa mismong network.

Para sa isang mas malawak na payak na Ingles na walkthrough ng pagmamay-ari ng komunidad, pag-publish, mga hamon, at mga lagda ng moderator, basahin [Isang kumpletong paliwanag ng karaniwang tao sa Bitsocial protocol](./layman-protocol-explanation.md).

## Paano gumagana ang moderation

- Maaaring i-moderate ng isang may-ari ng komunidad ang komunidad na iyon
- Maaaring piliin ng isang app kung ano ang ini-index o ipinapakita nito
- Maaaring lumipat ang isang user sa ibang komunidad o ibang app

Kung sinasala ka ng isang app, maaari pa ring piliin ng isa pang app na ipakita sa iyo. Kung tatanggihan ka ng isang komunidad, maaaring tanggapin ka ng ibang komunidad, o maaari kang lumikha ng sarili mong komunidad.

![Isang nailathalang post — App A → Nasala ang post, App B → Kita ang post](/img/diagrams/local-moderation.svg)

## Mga tungkulin at pahintulot sa komunidad

Ang mga halagang `owner`, `admin` at `moderator` sa `community.roles` ay nagbibigay ng aktuwal na pahintulot sa loob ng isang komunidad. Sa pkc-js 0.0.101, ganito sinusuri ng node ng komunidad ang mga nilagdaang publikasyong natanggap sa pubsub.

| Gawain                                                                                                  | Moderator | Admin | May-ari |
| ------------------------------------------------------------------------------------------------------- | --------- | ----- | ------- |
| Pagmoderate ng nilalaman gaya ng pag-alis ng post, pag-lock ng thread at pag-apruba ng nakabinbing post | Oo        | Oo    | Oo      |
| Pag-edit ng pampublikong katangian gaya ng pamagat, paglalarawan, tuntunin at feature                   | Hindi     | Oo    | Oo      |
| Pagbabago sa `community.roles`                                                                          | Hindi     | Hindi | Oo      |
| Pag-edit ng lumang field na `address`                                                                   | Hindi     | Hindi | Oo      |
| Pag-edit ng pribadong `community.settings` kasama ang pagsasaayos ng hamon                              | Hindi     | Hindi | Hindi   |

Ginagamit ang `createCommentModeration()` sa pagmoderate at `createCommunityEdit()` sa pampublikong pag-edit ng komunidad. Parehong nilagdaang publikasyon ang mga ito at dumaraan pa rin sa palitan ng hamon ng komunidad. Hindi awtomatikong nalalampasan ang hamon dahil sa tungkulin. Maaaring magtakda ang operator ng node ng mga eksepsiyon para sa ilang tungkulin.

Pinatutunayan ng pagsusuri ng tungkulin ang lumagda sa publikasyon. Puwedeng gamitin sa tala ng tungkulin ang address ng may-akda na hango sa susi o isang domain. Dapat tumugma ang domain sa pangalang ipinahayag ng may-akda at tumukoy sa susi ng paglagda. Hindi sapat ang pag-angkin sa address para makuha ang mga pahintulot nito.

### Mga pampublikong tungkulin at kontrol sa hosting

Ine-edit ang pribadong `community.settings` gamit ang `community.edit()` sa node na nagho-host, nang lokal o sa pamamagitan ng espesyal na access sa RPC ng node. Kasama rito ang aktuwal na pagsasaayos ng mga hamon. Inilalarawan lang ng pampublikong tala na `community.challenges` ang mga itinakdang hamon. Kahit ang account na may tungkuling `owner` ay hindi makapaglathala ng pagbabago sa pribadong setting sa pubsub.

Hindi ibinibigay ng talang `owner` ang pribadong susi ng komunidad o access sa node na nagho-host. Bahagi rin ng pamamahala ng node ang pagsisimula, paghinto o pagbura ng komunidad. Hiwalay ang lokal na kapangyarihan ng operator na mag-edit sa tala ng napiling account sa `community.roles`. Tingnan ang [Pagkakakilanlan at pagmamay-ari ng komunidad](./identity-and-ownership.md) para sa modelo ng kontrol sa susi.

Tiyak sa field ang tuntuning para lang sa may-ari. Hindi ito sumasaklaw sa lahat ng pagbabagong posibleng makasira. Sa 0.0.101, tuwirang sinusuri ang `roles` at lumang `address` pero hindi ang mas bagong pampublikong field na `name`. Walang garantiyang para lang sa may-ari ang bawat katangiang may kaugnayan sa pagkakakilanlan.

### Pagpapatupad at kasaysayan

Itinatakda ng [pagsusuri ng pahintulot sa pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) at [mga pagsubok sa pag-edit ng komunidad](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) ang mga hangganang ito. Pinag-iba na ni Rinse12 ang tatlong tungkulin sa [mga pagsubok noong Disyembre 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) at kinumpirma sa [isyu #39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) na naipatupad na ang malayuang pag-edit ng komunidad.

## Ang iniiwasan ng Bitsocial

Iniiwasan ng Bitsocial ang pamilyar na platform choke point kung saan kinokontrol ng isang kumpanya ang:

- ang social graph
- ang database ng moderation
- ibabaw ng pagtuklas
- ang namespace ng account

Ang pangunahing puntong iyon ay kung bakit ang isang desisyon sa patakaran sa produkto ay isang pagbabawal sa buong network.

## Ang praktikal na tradeoff

Ang lokal na pag-moderate ay hindi nangangahulugan na ang bawat app ay magmumukhang magkapareho. Nangangahulugan ito na ang mga kahihinatnan ng pag-moderate ay nananatiling saklaw:

- Nalalapat ang mga alituntunin ng komunidad sa loob ng komunidad na iyon
- Nalalapat ang mga panuntunan sa app sa loob ng app na iyon
- ni awtomatikong nagiging protocol law

Iyan ang sinusubukang pangalagaan ng "walang pandaigdigang pagbabawal".
