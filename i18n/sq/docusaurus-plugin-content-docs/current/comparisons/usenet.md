---
title: "Bitsocial dhe Usenet"
description: "Si krahasohen grupet e lajmeve të Usenet me komunitetet e Bitsocial për krijimin e një grupi, moderimin e përgjigjeve dhe ruajtjen e qasjes në diskutime kur një server del jashtë funksionit."
---

# Bitsocial dhe Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) është një rrjet publik diskutimesh i organizuar në grupe tematike që quhen grupe lajmesh. Dy persona mund të lexojnë të njëjtën temë diskutimi dhe t’i përgjigjen njëri-tjetrit përmes serverëve të ndryshëm të lajmeve. Edhe në një aplikacion Bitsocial si [Seedit](/apps/seedit/), lexuesit mund të marrin kopje të një diskutimi nga nyje të ndryshme.

Dallimi bëhet i dukshëm kur dikush përgjigjet. Në një grup lajmesh pa moderim, disa serverë mund të pranojnë postime të reja në mënyrë të pavarur nga njëri-tjetri. Në Bitsocial, çdo përgjigje i dërgohet për miratim nyjës së vetë komunitetit.

## Si funksionon Usenet

- **Grupet e lajmeve.** Lexuesi lidhet me një server lajmesh dhe sheh grupet që ofron ai. Programet për leximin e lajmeve dhe serverët përdorin protokollin [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) për të shkëmbyer postime, të cilat quhen artikuj.
- **Temat e diskutimit.** Çdo artikull ka një identifikues unik `Message-ID`. Përgjigjja rendit identifikuesit e artikujve të mëparshëm në [fushën `References` të kreut](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10), që programet e leximit të mund të rindërtojnë bisedën.
- **Shpërndarja.** Serverët [ua përcjellin artikujt](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) serverëve të tjerë të interesuar për ato grupe. Një server mund ta marrë të njëjtin artikull përmes disa rrugëve dhe të përdorë identifikuesin për të hequr kopjet e tepërta.
- **Moderimi.** Në një grup të moderuar, artikujt e dërguar i kalojnë një [moderatori](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) për miratim para shpërndarjes. Serverët mund t’i filtrojnë artikujt edhe lokalisht, madje edhe në grupet pa moderim.

## Ku ndryshojnë

### Krijimi i një grupi

Ta zëmë se dëshiron të krijosh një grup për riparimin e radiove të vjetra. Mund ta shtosh në serverin tënd të lajmeve. Një [mesazh kontrolli `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) u kërkon serverëve të tjerë ta krijojnë edhe ata grupin. Çdo administrator [vendos vetë nëse do ta plotësojë kërkesën](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Lexuesit, serveri i të cilëve nuk e përfshin grupin, duhet të gjejnë një mënyrë tjetër për të hyrë në të.

Në Bitsocial, krijon një [çift çelësash për komunitetin](/identity-and-ownership/), vë në punë nyjën e komunitetit dhe ndan adresën e tij me të tjerët. Lexuesit mund ta hapin drejtpërdrejt, edhe nëse asnjë aplikacion nuk e përfshin në një [katalog](/directories/).

### Kush mund t’i ndalojë mesazhet e padëshiruara

![Grup pa moderim — A shfaq reklamën, B fsheh reklamën. Bitsocial — Nyja refuzon reklamën, Pa reklamë për A, Pa reklamë për B.](/img/diagrams/usenet.svg)

Nëse një server Usenet filtron një reklamë për një dyqan radiosh, lexuesit në një server tjetër mund ta shohin ende. Në një grup të moderuar, moderatori mund ta refuzojë reklamën para se ajo të qarkullojë.

Një komunitet Bitsocial mund të zbatojë një [provë](/custom-challenges/) për çdo përgjigje, për shembull një CAPTCHA për ata që postojnë për herë të parë. Nëse nyja e refuzon përgjigjen, ajo nuk bëhet kurrë pjesë e diskutimit të komunitetit. [Moderatorët](/local-moderation/) mund t’i heqin postimet edhe më vonë.

### Kur një server shkëputet nga rrjeti

Nëse ofruesi yt i shërbimit Usenet e ndërpret veprimtarinë, mund të vazhdosh të postosh përmes një serveri tjetër që ofron grupin dhe lejon postimet. Në diskutimet e vjetra mund të mungojnë disa artikuj. Serverët mund të caktojnë [periudha ruajtjeje](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) të ndryshme për të njëjtin grup.

Nëse nyja e komunitetit Bitsocial shkëputet nga rrjeti, i gjithë komuniteti kalon në modalitetin vetëm për lexim. Nyjet e tjera mund të [vazhdojnë të ofrojnë versionin më të fundit](/content-persistence/) për sa kohë që regjistrimi i tij i nënshkruar është i vlefshëm. Pronari mund ta rivërë nyjën në punë në një kompjuter tjetër me të njëjtin çelës dhe të njëjtat të dhëna.

## Krahasimi

| Çështja                               | Usenet                                                                         | Bitsocial                                                                         |
| ------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Kategoria                             | Grupe publike lajmesh në serverë lajmesh të lidhur me njëri-tjetrin            | Rrjet komunitetesh peer-to-peer                                                   |
| Identiteti i grupit                   | Një emër i përbashkët në serverë të ndryshëm                                   | Një çift çelësash i komunitetit                                                   |
| Gjetja e grupeve                      | Grupet që ofron serveri i lexuesit                                             | Adresa të drejtpërdrejta dhe katalogë në aplikacione                              |
| Ku ruhen postimet                     | Kopje në serverët pjesëmarrës                                                  | Në nyjën e komunitetit dhe nyjet që shpërndajnë përmbajtjen e tij                 |
| Kush i pranon përgjigjet              | Serverët që lejojnë postimet, me miratim në grupet e moderuara                 | Nyja e komunitetit                                                                |
| Kontrolli i mesazheve të padëshiruara | Filtra në server dhe moderim sipas dëshirës në grup                            | Çdo komunitet zgjedh provat e veta                                                |
| Ndërprerjet                           | Lexuesit mund të kalojnë te një server tjetër që ofron grupin                  | Postimet e reja presin rikthimin e nyjës së komunitetit                           |
| Kompromisi kryesor                    | Disa mënyra për të postuar, por serverët mund të shfaqin historikë të ndryshëm | Rregulla të njëjta për postimet, por një nyje e caktuar duhet të jetë e arritshme |
