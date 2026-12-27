---
title: "Bitsocial dhe Freenet"
description: "Si krahasohen Freenet dhe aplikacioni i tij i bisedave River me Bitsocial për strehimin e të dhënave, moderimin, privatësinë dhe të drejtën për të pranuar mesazhe kur krijuesi i dhomës është jashtë rrjetit."
---

# Bitsocial dhe Freenet

[Freenet](https://freenet.org/) është një rrjet peer-to-peer për ekzekutimin e aplikacioneve. Në aplikacionin e tij për biseda në grup, [River](https://github.com/freenet/river), çdo dhomë ka një pronar, anëtarë dhe rregulla. Nyjet e Freenet ruajnë dhomën dhe kontrollojnë mesazhet e reja, ndaj anëtarët mund të vazhdojnë bisedën kur krijuesi shkëputet nga rrjeti. Edhe postimet e një komuniteti Bitsocial mund të shpërndahen nga shumë nyje, por vetëm nyja e vetë komunitetit mund të pranojë një postim të ri. **Bitsocial e ka zgjedhur këtë mënyrë që çdo komunitet të mund të kryejë çfarëdo kontrolli kundër spamit që mund të shkruajë në kod.**

![Nyjet e River i kontrollojnë mesazhet edhe kur pronari nuk është në linjë. Nyja e Bitsocial kryen kontrollet e vetë komunitetit. Nëse ndalon, postimi pezullohet, por nyjet e tjera mund të vazhdojnë të shpërndajnë kopje.](/img/diagrams/freenet.svg)

Dy projekte kanë përdorur emrin Freenet. Kjo faqe trajton rrjetin e quajtur fillimisht Locutus, që mori emrin Freenet në vitin 2023. Rrjeti më i vjetër për publikime anonime vazhdon si [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Si funksionon Freenet

- **Kontratat.** Aplikacioni përcakton të dhënat e veta dhe rregullat për ndryshimin e tyre në një program të vogël WebAssembly të quajtur kontratë. Nyjet që ruajnë kopje ekzekutojnë të njëjtin kod për të kontrolluar dhe bashkuar përditësimet. Freenet nuk ka zinxhir blloqesh dhe një ndryshim në një dhomë nuk kërkon miratimin e pjesës tjetër të rrjetit. Shih [si funksionon River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Dhomat.** Çdo dhomë në River ka kontratën e vet. Ajo mban cilësimet e nënshkruara nga pronari, listën e anëtarëve, përjashtimet dhe një numër të kufizuar të mesazheve më të fundit. [Kontrollet e mesazheve](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) verifikojnë çdo mesazh me çelësin e autorit. Një përdorues ka identitet më vete në çdo dhomë.
- **Anëtarësimi.** Anëtarët mund të ftojnë persona të tjerë. Pronarët e dhomave publike mund të aktivizojnë edhe [pranimin e hapur](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Një i sapoardhur mund të paraqesë atëherë një provë pune për t'u anëtarësuar përkohësisht. Dhoma kufizon numrin e autorëve të përkohshëm dhe të mesazheve që ruan.
- **Moderimi.** Ftesat formojnë një pemë me pronarin në krye. Nëse një anëtar fton një mik që më pas fton dy persona të tjerë, anëtari i parë mund të përjashtojë cilindo nga këta të tre. River e quan këtë [moderim sipas pemës së ftesave](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Ku ndryshojnë

### Çfarë ndodh kur pritësi shkëputet nga rrjeti

Përfytyroni një dhomë, krijuesi i së cilës e fik laptopin për fundjavë. Një anëtar ekzistues i dhomës në River mund të dërgojë ende mesazhe. Për sa kohë nyjet ruajnë dhomën, mund të verifikojnë vetë nënshkrimin e anëtarit dhe të zbatojnë rregullat e dhomës. Ndryshimi i një cilësimi të rezervuar për pronarin kërkon ende nënshkrimin e tij.

Edhe në Bitsocial pronari mund ta lërë laptopin të fikur nëse e ekzekuton nyjën e komunitetit diku tjetër. Nëse ndalon së funksionuari vetë nyja, komuniteti kalon në modalitetin vetëm për lexim. Nyjet e tjera mund të vazhdojnë të ofrojnë versionin e fundit të publikuar për sa kohë regjistrimi i tij i nënshkruar është i vlefshëm. Ato nuk mund ta rinovojnë regjistrimin ose të pranojnë përgjigje. Shih [ku dhe për sa kohë ruhen postimet](/content-persistence/).

### Kush mund t'i ndryshojë rregullat e publikimit

Pronari i një dhome në River mund të ndryshojë cilësimet që ofron kontrata, si numri i mesazheve më të fundit që duhen ruajtur. Shtimi i një mënyre të re për pranimin e anëtarëve është ndryshim më i madh. Çdo nyje që verifikon dhomën duhet të jetë në gjendje të kontrollojë të njëjtat prova, prandaj kontrata duhet të përcaktojë si verifikohen ato.

Administratori i një komuniteti Bitsocial mund ta ndryshojë [provën](/custom-challenges/) në nyjën e komunitetit. Për shembull, [SpamBlocker](../anti-spam/spamblocker.md) mund ta pranojë një përgjigje pa ndërprerë bisedën dhe t’i kërkojë dikujt që poston vazhdimisht të njëjtën lidhje të zgjidhë një CAPTCHA. Shërbimi mund ta ndryshojë mënyrën e zbulimit të spamit pa qenë nevoja që çdo nyje të mësojë si llogariten pikët e rrezikut.

**Pse pezullohet postimi kur nyja shkëputet nga rrjeti?** Një nyje tjetër mund ta verifikojë nënshkrimin e postimit të djeshëm. Por nuk mund të vendosë nëse përgjigjja e sotme e kalon një kontroll privat kundër spamit. Një aplikacion në Freenet mund të kërkojë miratim të nënshkruar nga një shërbim, por atëherë edhe ai shërbim duhet të jetë në linjë për çdo miratim të ri.

Kështu, komunitetet e Bitsocial mund të ecin me hapin e Web2 edhe kur ndryshojnë taktikat e spamit. Çdo administrator mund t’i përmirësojë kontrollet dhe të kërkojë më pak nga autorët e ndershëm pa përditësuar protokollin.

### Kush vendos cilat përgjigje shfaqen në profilin tënd?

Në River, nyjet mund të kontrollojnë nëse mesazhi i një anëtari respekton rregullat e dhomës. Në Bitsocial, edhe profili i një personi të vetëm mund të jetë një komunitet. Sipas projektit [BSIP-14](https://bsips.bitsocial.net/bsip-14/), nëse lejon përgjigje në profilin tënd, kontrollet i zgjedh vetë. Nyja e profilit mund të pranojë përgjigje edhe kur e ke telefonin të fikur. Nëse ajo nyje shkëputet nga rrjeti, askush nuk mund të shtojë përgjigje.

### Anëtarësimi dhe privatësia

Kushdo që ka adresën e një dhome publike River mund t'i lexojë mesazhet. Për të shkruar duhet të pranohesh në dhomë. Në një dhomë private, River enkripton mesazhet, emrin e dhomës dhe pseudonimet e anëtarëve. Nyjet që ruajnë dhomën mund të shohin ende numrin e anëtarëve, kush ka ftuar kë dhe afërsisht kur janë dërguar mesazhet. Shih [modelin e privatësisë së River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Komunitetet e Bitsocial janë publike. Një lexues mund të abonohet në aplikacion pa u regjistruar në një listë anëtarësh dhe një autor mund të provojë të postojë menjëherë. Edhe kur një komunitet ua lejon postimin vetëm autorëve në listën e miratuar, postimet e pranuara i publikon që t'i lexojë kushdo. Pronari cakton [rolet e moderatorëve](/local-moderation/) pavarësisht se kush e solli dikë në komunitet.

### Shfletuesi

Ndërfaqja ueb e River mund të lidhet me një [nyje lokale të Freenet](https://freenet.org/quickstart/). [Demonstrimi në internet](https://freenet.org/try/) nuk kërkon instalim sepse përdor një nyje të administruar nga ekipi i Freenet. Në këtë rast, edhe sesioni i përdoruesit zhvillohet në sistemin e administratorit.

Një aplikacion Bitsocial mund ta ekzekutojë nyjën brenda një skede të zakonshme të shfletuesit. Mund të marrë postime nga nyje të tjera dhe të publikojë drejtpërdrejt në komunitet përmes pubsub. Shih [rrjetin peer-to-peer në shfletues](/browser-p2p/).

## Krahasimi

| Çështja                               | Freenet dhe River                                                                               | Bitsocial                                                                                 |
| ------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Kategoria                             | Platformë aplikacionesh peer-to-peer me një aplikacion për biseda në grup                       | Rrjet komunitetesh peer-to-peer                                                           |
| Identiteti                            | Çelës i veçantë anëtari për çdo dhomë River                                                     | Çifte çelësash të përdoruesve që mund të funksionojnë në disa komunitete                  |
| Ku ruhen postimet                     | Mesazhet e fundit në të dhënat e dhomës të kopjuara nga nyjet e Freenet                         | Në nyjën e komunitetit dhe nyjet që shpërndajnë përmbajtjen e tij                         |
| Kush i pranon përditësimet            | Nyjet që ekzekutojnë kontratën e dhomës                                                         | Nyja e komunitetit                                                                        |
| Krijuesi jashtë rrjetit               | Anëtarët mund të bisedojnë për sa kohë nyjet mbajnë dhomën                                      | Publikimi vazhdon nëse nyja e komunitetit mbetet në rrjet                                 |
| Kontrolli i mesazheve të padëshiruara | Ftesa ose provë pune dhe kufizime për anëtarët e përkohshëm                                     | Çdo komunitet zgjedh provat e veta                                                        |
| Moderimi                              | Anëtarët mund të përjashtojnë këdo në degën e tyre të pemës së ftesave                          | Pronarët caktojnë rolet e moderatorëve                                                    |
| Privatësia                            | Dhoma publike dhe dhoma private të enkriptuara                                                  | Komunitete publike                                                                        |
| Shfletuesi                            | Ndërfaqe ueb e lidhur me një nyje lokale ose të strehuar nga një ofrues                         | Nyje peer-to-peer brenda një skede të shfletuesit                                         |
| Kompromisi kryesor                    | Dhoma nuk kërkon pritës të posaçëm, por nyjet duhet të mund të kontrollojnë të njëjtat rregulla | Verifikime të personalizuara për çdo postim, por komunitetit i duhet një nyje e arritshme |
