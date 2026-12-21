---
title: "Bitsocial dhe Aether"
description: "Si krahasohen forumet peer-to-peer të Aether me Bitsocial për zgjedhjen e moderatorëve, filtrimin lokal, provën e punës dhe kohën që postimet mbeten të qasshme."
---

# Bitsocial dhe Aether

[Aether](https://getaether.net/) është një aplikacion diskutimi peer-to-peer me forume tematike, diskutime të organizuara në tema dhe votim. Si [Seedit](/apps/seedit/), u lejon njerëzve të krijojnë një komunitet pa i kërkuar hapësirë për të një administratori platforme.

Vendimi i një moderatori ka kuptime të ndryshme në këto dy sisteme. Në Aether, dy persona mund të kenë të njëjtën kopje të një diskutimi dhe të mos bien dakord për përgjigjet që duhen fshehur. Në Bitsocial, nyja e komunitetit vendos që në fillim se cilat përgjigje bëhen pjesë e diskutimit.

## Si funksionon Aether

- **Replikimi.** Nyjet e Aether përpiqen të ruajnë një kopje të teksteve të fundit në rrjet, përfshirë postime nga forume që lexuesi nuk i ka hapur kurrë. Kur lidhen me njëra-tjetrën, shkëmbejnë ndryshimet. Nga këto të dhëna të përbashkëta, çdo klient ndërton pamjen e vet të forumeve dhe diskutimeve. Shih [përmbledhjen teknike të Aether](https://getaether.net/docs/tech/).
- **Identiteti dhe mesazhet e padëshiruara.** Përdoruesit nënshkruajnë kontributet e tyre me një çift çelësash. Çdo ndryshim, edhe një votë, shoqërohet me një provë pune të bazuar në Hashcash. Dërguesi shpenzon kohë përllogaritjeje për ta krijuar dhe nyjet e verifikojnë para se të pranojnë ndryshimin.
- **Ruajtja.** Klienti ruan si historikun e rrjetit, ashtu edhe atë lokal [për 180 ditë si parazgjedhje](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88). Kur një nyje arrin kufirin e kohës ose të hapësirës, fillon të heqë përmbajtjet që kanë më shumë kohë pa aktivitet.
- **Moderimi.** Krijuesi i forumit mund të emërojë moderatorë. Veprimet e tyre shfaqen në një regjistër publik dhe lexuesi mund ta çaktivizojë një moderator në pajisjen e vet. Në [modelin e moderimit](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) të Aether, zgjedhjet e lexuesit kanë përparësi ndaj cilësimeve të parazgjedhura të forumit.

## Ku ndryshojnë

### Çfarë ndodh kur një moderator heq një përgjigje

![Aether — Lexuesi zgjedh (A sheh përgjigjen, B fsheh përgjigjen). Bitsocial — Heqja u pranua (A sheh heqjen, B sheh heqjen).](/img/diagrams/aether.svg)

Ta zëmë se një moderator heq një përgjigje sepse del jashtë teme. Aether shpërndan veprimin e moderimit bashkë me diskutimin. Për lexuesin që i beson atij moderatori, përgjigjja fshihet nga pamja. Dikush që e ka çaktivizuar moderatorin mund ta shohë ende në kopjen e vet. Të dy mund të qëndrojnë në të njëjtin forum.

Në Bitsocial, nyja e komunitetit kontrollon kërkesën e nënshkruar të moderatorit sipas roleve të caktuara nga pronari. Nëse e pranon heqjen, komuniteti e publikon ndryshimin për të gjithë. Dikush që e ka ruajtur përgjigjen origjinale mund të ketë ende një kopje. Çdo aplikacion mund edhe të filtrojë atë që shfaq. Shih [moderimin lokal](/local-moderation/).

### Kush i zgjedh moderatorët

[Rregullat e zgjedhjeve](https://getaether.net/docs/faq/voting_and_elections/) të Aether përshkruajnë një votim të vazhdueshëm. Kontribuesit mund të votojnë për të shtuar ose larguar një moderator. Votat publike vlejnë për gjashtë muaj dhe rezultati përcakton parazgjedhjen për lexuesit që nuk kanë bërë një zgjedhje të tyren. [Skeda e zgjedhjeve në kodin burimor të publikuar të klientit](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) ende shfaq vetëm një tekst të përkohshëm. Pyetjet e shpeshta përshkruajnë procesin e planifikuar të votimit, por ky version i skedës nuk ofron mundësi për të votuar.

Në Bitsocial, pronari zgjedh moderatorët e një komuniteti të caktuar. Dy komunitete me ekipe të ndryshme moderatorësh mund të konkurrojnë për të njëjtën temë në [katalogun](/directories/) e një aplikacioni. Nëse një komunitet tjetër fiton shtegun `/s/funny` në Seedit, vizitorët e rinj drejtohen atje. Komuniteti i vjetër ruan moderatorët, postimet dhe adresën e vet.

### Ku ndalohen mesazhet e padëshiruara

Aether e bën të kushtueshëm postimin në masë duke kërkuar punë për çdo ndryshim. Pasi një postim kalon kontrollet e rrjetit, nyjet mund ta kopjojnë edhe nëse lexuesit e tyre e fshehin. Në Bitsocial, çdo komunitet mund të zbatojë një [provë](/custom-challenges/) të ndryshme para se një postim të hyjë në rrjedhën e tij. Një komunitet mund të kërkojë një CAPTCHA, ndërsa një tjetër kontrollon një listë autorësh të lejuar. Postimet e refuzuara mbeten jashtë të dhënave të publikuara nga ai komunitet.

### Çfarë duhet të ruajë çdo lexues

Replikimi i gjerë në Aether i lejon lexuesit të hapë një forum tjetër me të dhënat që ka tashmë në disk. Kjo do të thotë edhe se pas një instalimi të ri duhen marrë përditësime të shumta përtej forumeve ku është abonuar lexuesi.

Klienti i Bitsocial merr komunitetet dhe diskutimet që hap lexuesi. Ato ofrohen nga nyja e komunitetit dhe nyjet që shpërndajnë përmbajtjen. Komunitetet caktojnë politikat e tyre të ruajtjes, ndaj një forum imazhesh jetëshkurtër dhe një forum me historik shumëvjeçar mund të përdorin të njëjtin protokoll. Për postimet e reja duhet që nyja e komunitetit të jetë e arritshme. Shih [ku dhe për sa kohë ruhen postimet](/content-persistence/).

## Gjendja e projektit

Zëri i fundit në [regjistrin e ndryshimeve të versionit për kompjuter](https://getaether.net/docs/changelog/) të Aether është `2.0.0.dev.15` i nëntorit 2020. [Ndryshimi i fundit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) në degën e parazgjedhur të klientit origjinal u regjistrua në korrik 2021. Nuk dihet sa nyje shkëmbejnë ende postime.

## Krahasimi

| Çështja                               | Aether                                                                                                 | Bitsocial                                                                        |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Kategoria                             | Aplikacion diskutimi peer-to-peer                                                                      | Rrjet komunitetesh peer-to-peer                                                  |
| Identiteti                            | Çifte çelësash të përdoruesve                                                                          | Çifte çelësash Ed25519 për përdoruesit dhe komunitetet                           |
| Çfarë ruan një nyje                   | Tekste të fundit nga forume të ndryshme                                                                | Përmbajtje nga komunitetet që lexon ose shpërndan                                |
| Publikimi                             | Nyjet shkëmbejnë drejtpërdrejt ndryshimet e nënshkruara                                                | Nyja e komunitetit pranon ose refuzon çdo postim                                 |
| Kontrolli i mesazheve të padëshiruara | Provë pune për çdo ndryshim                                                                            | Prova të zgjedhura nga çdo komunitet                                             |
| Moderimi                              | Veprime publike që lexuesit mund t'i shpërfillin lokalisht                                             | Pronarët caktojnë rolet dhe nyja e komunitetit zbaton vendimet                   |
| Ruajtja                               | Si parazgjedhje 180 ditë, në varësi të kufijve lokalë                                                  | Çdo komunitet cakton politikën e vet                                             |
| Shfletuesi                            | Klient për kompjuter me nyje të integruar                                                              | Nyje peer-to-peer brenda një skede të shfletuesit                                |
| Kompromisi kryesor                    | Lexuesit mund të zgjedhin moderatorët, por nyjet kopjojnë edhe diskutime pa lidhje me interesat e tyre | Lexuesit zgjedhin çfarë marrin, por postimet e reja varen nga nyja e komunitetit |
