---
title: Moderimi lokal, jo ndalimet globale
description: Çfarë do të thotë Bitsocial kur thotë se moderimi qëndron lokal.
---

# Moderimi lokal, jo ndalimet globale

Bitsocial nuk është pa moderim. Është moderim pa një super-administrator të nivelit të protokollit.

Pronarët e komunitetit ende vendosin rregulla për hapësirat e tyre. Aplikacionet ende vendosin se çfarë indeksojnë, renditin ose nënvizojnë. Ajo që Bitsocial nuk përfshin është një autoritet global që mund të konfiskojë një komunitet ose të fshijë një identitet nga vetë rrjeti.

Për një përmbledhje më të gjerë në anglisht të pronësisë së komunitetit, publikimit, sfidave dhe nënshkrimeve të moderatorit, lexoni [Një shpjegim i plotë laik i protokollit Bitsocial](./layman-protocol-explanation.md).

## Si funksionon moderimi

- Një pronar i komunitetit mund ta moderojë atë komunitet
- Një aplikacion mund të zgjedhë atë që indekson ose shfaq
- Një përdorues mund të lëvizë në një komunitet tjetër ose në një aplikacion tjetër

Nëse një aplikacion ju filtron, një aplikacion tjetër mund të zgjedhë përsëri t'ju shfaqë. Nëse një komunitet ju refuzon, një komunitet tjetër mund t'ju pranojë, ose ju mund të krijoni tuajin.

![Një postim i publikuar — Aplikacioni A → Postimi u filtrua, Aplikacioni B → Postimi duket](/img/diagrams/local-moderation.svg)

## Rolet dhe lejet në komunitet

Vlerat `owner`, `admin` dhe `moderator` te `community.roles` japin leje reale brenda një komuniteti. Në pkc-js 0.0.101 nyja e komunitetit kontrollon kështu publikimet e nënshkruara që merr përmes pubsub.

| Veprimi                                                                                                        | Moderatori | Administratori | Pronari |
| -------------------------------------------------------------------------------------------------------------- | ---------- | -------------- | ------- |
| Moderimi i përmbajtjes, përfshirë heqjen e postimeve, kyçjen e diskutimeve dhe miratimin e postimeve në pritje | Po         | Po             | Po      |
| Ndryshimi i vetive publike si titulli, përshkrimi, rregullat dhe funksionet                                    | Jo         | Po             | Po      |
| Ndryshimi i `community.roles`                                                                                  | Jo         | Jo             | Po      |
| Redaktimi i fushës së vjetër `address`                                                                         | Jo         | Jo             | Po      |
| Ndryshimi i cilësimeve private `community.settings`, përfshirë konfigurimin e sfidave                          | Jo         | Jo             | Jo      |

Moderimi përdor `createCommentModeration()` dhe ndryshimet publike të komunitetit përdorin `createCommunityEdit()`. Të dyja janë publikime të nënshkruara dhe kalojnë përmes shkëmbimit të sfidave me komunitetin. Roli nuk përjashton automatikisht nga sfidat, por operatori i nyjës mund të caktojë përjashtime për role të veçanta.

Kontrolli i rolit vërteton identitetin e nënshkruesit të publikimit. Regjistrimi i rolit mund të përdorë adresën e autorit të nxjerrë nga çelësi ose një domen. Domeni duhet të përputhet me emrin e deklaruar nga autori dhe të tregojë çelësin e nënshkrimit. Vetëm deklarimi i adresës nuk jep lejet e saj.

### Rolet publike dhe kontrolli i pritjes

Cilësimet private `community.settings` ndryshohen me `community.edit()` në nyjën pritëse, lokalisht ose me qasje të privilegjuar RPC. Këtu përfshihet konfigurimi real i sfidave. Regjistrimi publik `community.challenges` vetëm përshkruan sfidat e konfiguruara. As një llogari me rolin `owner` nuk mund të publikojë ndryshime të cilësimeve private përmes pubsub.

Vetë roli `owner` nuk jep çelësin privat të komunitetit ose qasje në nyjën pritëse. Nisja, ndalimi dhe fshirja e komunitetit janë gjithashtu veprime administrimi të nyjës. E drejta e operatorit për redaktim lokal është e pavarur nga regjistrimi i llogarisë së zgjedhur te `community.roles`. Për kontrollin e çelësave shih [Identiteti dhe pronësia e komunitetit](./identity-and-ownership.md).

Kufizimi vetëm për pronarin vlen për fusha të veçanta, jo për çdo ndryshim potencialisht dëmtues. Në 0.0.101 kontrolli i drejtpërdrejtë mbulon `roles` dhe fushën e vjetër `address`, por jo fushën publike më të re `name`. Kjo nuk garanton se vetëm pronari mund të ndryshojë çdo veti të identitetit.

### Zbatimi dhe historiku

[Kontrollet e lejeve në pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) dhe [testet e redaktimit të komunitetit](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) përcaktojnë kufijtë. [Testet e dhjetorit 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) nga Rinse12 tashmë dallonin tri rolet dhe ai konfirmoi zbatimin e redaktimit në distancë në [çështjen nr. 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445).

## Çfarë shmang Bitsocial

Bitsocial shmang pikën e njohur të mbytjes së platformës ku një kompani kontrollon:

- grafiku social
- bazën e të dhënave të moderimit
- sipërfaqen e zbulimit
- hapësirën e emrave të llogarisë

Kjo pikë qendrore është ajo që e kthen një vendim të politikës së produktit në një ndalim në të gjithë rrjetin.

## Kompensimi praktik

Moderimi lokal nuk do të thotë që çdo aplikacion do të duket identik. Kjo do të thotë se pasojat e moderimit mbeten të shtrira:

- rregullat e komunitetit zbatohen brenda atij komuniteti
- rregullat e aplikacionit zbatohen brenda atij aplikacioni
- as automatikisht nuk bëhet ligj protokoll

Kjo është ajo që "asnjë ndalim global" po përpiqet të ruajë.
