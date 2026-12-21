---
title: "Bitsocial at Aether"
description: "Paghahambing ng mga peer-to-peer na talakayan ng Aether sa Bitsocial sa pagpili ng moderator, lokal na pagsala, proof of work at tagal ng pag-iimbak ng mga post."
---

# Bitsocial at Aether

Ang [Aether](https://getaether.net/) ay isang peer-to-peer na app para sa talakayan na may mga board ayon sa paksa, mga thread at botohan. Tulad ng [Seedit](/apps/seedit/), hinahayaan nitong magtatag ng komunidad ang sinuman nang hindi humihingi ng espasyo sa operator ng platform.

Magkaiba ang epekto ng pasya ng moderator sa dalawang sistema. Sa Aether, puwedeng magkapareho ang kopya ng thread ng dalawang tao pero magkaiba ang itatago nilang sagot. Sa Bitsocial, node ng komunidad ang nagpapasya kung aling mga sagot ang maisasama pa lang sa thread.

## Paano gumagana ang Aether

- **Pagkopya.** Sinisikap ng mga peer ng Aether na magtabi ng kopya ng kamakailang teksto sa network, pati ng mga post sa mga board na hindi pa nabubuksan ng mambabasa. Nagpapalitan sila ng mga pagbabago kapag konektado. Mula sa pinagsasaluhang datos na ito, bumubuo ang bawat client ng sariling presentasyon ng mga board at thread. Tingnan ang [Teknikal na paliwanag ng Aether](https://getaether.net/docs/tech/).
- **Pagkakakilanlan at spam.** Nilalagdaan ng mga gumagamit ang kanilang ambag gamit ang isang pares ng susi. Bawat pagbabago, pati boto, ay may proof of work batay sa Hashcash. Gumugugol ng oras sa pagkukuwenta ang device ng nagpadala para gawin ito. Sinusuri muna ito ng mga peer bago tanggapin ang pagbabago.
- **Pag-iimbak.** Para sa kasaysayan ng network at lokal na tala, [180 araw ang default](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) ng client. Kapag naabot ang hangganan sa oras o espasyo, unang inaalis ng peer ang nilalamang pinakamatagal nang walang aktibidad.
- **Moderasyon.** Puwedeng magtalaga ng mga moderator ang gumawa ng board. Pampubliko ang tala ng mga aksiyon nila at puwedeng i-disable ng mambabasa ang isang moderator sa sariling device. Sa [modelo ng moderasyon](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) ng Aether, masusunod ang pasya ng mambabasa bago ang default ng board.

## Mga pagkakaiba

### Ano ang nangyayari kapag nag-alis ng tugon ang moderator?

![Aether — Pili ng mambabasa (Kita ni A ang sagot, Tinago ni B ang sagot). Bitsocial — Aprubado ang pag-alis (Kita ni A na inalis, Kita ni B na inalis).](/img/diagrams/aether.svg)

Ipagpalagay na nag-alis ang moderator ng tugong wala sa paksa. Ipinapasa ng Aether ang aksiyon kasama ng talakayan. Nakatago ang tugon para sa mambabasang nagtitiwala sa moderator na iyon. Makikita pa rin ito sa kopya ng mambabasang nag-disable sa moderator. Puwedeng manatili sa iisang board ang dalawa.

Sa Bitsocial, sinusuri ng node ng komunidad ang nilagdaang hiling ng moderator batay sa mga tungkuling itinalaga ng may-ari. Kapag tinanggap ang pag-alis, inilalathala ng komunidad ang pagbabago para sa lahat. Maaaring may kopya pa rin ang nagtabi ng orihinal na tugon. Puwede ring salain ng bawat app ang ipinapakita nito. Tingnan ang [Lokal na moderasyon](/local-moderation/).

### Sino ang pumipili ng mga moderator?

Inilalarawan ng [mga patakaran sa halalan](https://getaether.net/docs/faq/voting_and_elections/) ng Aether ang tuloy-tuloy na botohan. Maaaring bumoto ang mga nag-aambag upang magdagdag o magtanggal ng moderator. Anim na buwan ang bisa ng mga pampublikong boto. Ang resulta ang default para sa mga mambabasang hindi pa pumipili. Pansamantalang teksto pa lang ang nasa [tab ng halalan sa inilabas na source code ng client](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10). Inilalarawan sa FAQ ang planong proseso, pero wala pang paraan para bumoto sa bersiyong iyon ng tab.

Sa Bitsocial, may-ari ng komunidad ang pumipili ng mga moderator nito. Maaaring maglaban para sa iisang paksa sa [direktoryo](/directories/) ng app ang dalawang komunidad na magkaiba ang mga moderator. Kung ibang komunidad ang manalo sa rutang `/s/funny` sa Seedit, doon mapupunta ang mga bagong bisita. Mananatili sa dating komunidad ang mga moderator, post at address nito.

### Saan napipigilan ang spam?

May gastos sa maramihang pag-post sa Aether dahil kailangang magkuwenta para sa bawat pagbabago. Kapag pumasa ang post sa mga pagsusuri ng network, puwede itong kopyahin ng mga peer kahit itago ng mga mambabasa. Sa Bitsocial, maaaring magpatakbo ang bawat komunidad ng ibang [hamon](/custom-challenges/) bago mapunta sa feed ang post. Maaaring humingi ng CAPTCHA ang isa at magsuri ng listahan ng pinapayagan ang iba. Hindi kasama ang mga tinanggihang post sa inilalathalang datos ng komunidad.

### Ano ang kailangang itago ng mambabasa?

Dahil malawak ang pagkopya sa Aether, puwedeng buksan ang ibang board mula sa datos na nasa disk na. Sa bagong instalasyon, kailangan ding kunin ang maraming aktibidad sa labas ng mga sinusubaybayan ng mambabasa.

Kinukuha ng Bitsocial client ang mga komunidad at thread na binubuksan ng mambabasa. Ang node ng komunidad at mga peer na nagse-seed ang nagbibigay ng nilalaman. Bawat komunidad ang nagpapasya kung gaano katagal mag-iimbak, kaya puwedeng gamitin ang parehong protokol sa imageboard na panandalian ang mga post at sa forum na may maraming taon ng kasaysayan. Para sa mga bagong post, kailangang maabot ang node ng komunidad. Tingnan ang [Saan at gaano katagal iniimbak ang mga post](/content-persistence/).

## Kalagayan ng proyekto

Ang huling tala sa [kasaysayan ng mga pagbabago sa desktop app](https://getaether.net/docs/changelog/) ng Aether ay `2.0.0.dev.15` noong Nobyembre 2020. Noong Hulyo 2021 ang [huling commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) sa default na branch ng orihinal na client. Hindi alam kung ilang peer pa ang nagpapalitan ng post.

## Paghahambing

| Tanong              | Aether                                                                                             | Bitsocial                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Uri                 | Peer-to-peer na app para sa talakayan                                                              | Peer-to-peer na network ng mga komunidad                                                   |
| Pagkakakilanlan     | Mga pares ng susi ng gumagamit                                                                     | Mga pares ng Ed25519 na susi ng mga gumagamit at komunidad                                 |
| Itinatago ng peer   | Kamakailang teksto sa iba't ibang board                                                            | Nilalaman ng mga komunidad na binabasa o ibinabahagi nito                                  |
| Pag-post            | Direktang nagpapalitan ang mga peer ng nilagdaang pagbabago                                        | Tinatanggap o tinatanggihan ng node ng komunidad ang bawat post                            |
| Pagpigil sa spam    | Proof of work sa bawat pagbabago                                                                   | Mga hamong pinipili ng komunidad                                                           |
| Moderasyon          | Mga pampublikong aksiyong puwedeng balewalain ng mambabasa sa sariling device                      | May-ari ang nagtatalaga ng tungkulin at node ng komunidad ang nagpapatupad                 |
| Pag-iimbak          | Default na 180 araw, depende sa lokal na limitasyon                                                | Bawat komunidad ang nagtatakda ng patakaran                                                |
| Browser             | Desktop client na may kasamang peer                                                                | Peer-to-peer na node sa tab ng browser                                                     |
| Pangunahing kapalit | Puwedeng pumili ng moderator ang mga mambabasa, pero kumokopya rin ang mga peer ng ibang talakayan | Mapipili ng mambabasa ang kukunin, pero kailangan ng mga bagong post ang node ng komunidad |
