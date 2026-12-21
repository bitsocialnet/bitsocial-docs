---
title: "Bitsocial dhe ZeroNet"
description: "Si krahasohen ZeroNet dhe forumi i tij ZeroTalk me Bitsocial për shpërndarjen e përmbajtjes nga nyjet, të drejtat e publikimit, kontrollin e mesazheve të padëshiruara dhe çfarë ndodh kur pronari shkëputet nga rrjeti."
---

# Bitsocial dhe ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) u lejon vizitorëve të një sajti t'i shkarkojnë skedarët nga njëri-tjetri dhe t'ia ofrojnë vizitorit të radhës. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) është një forum i ndërtuar mbi këtë rrjet, me tema diskutimi, përgjigje dhe vota pro, njësoj si [Seedit](/apps/seedit/).

Si në ZeroTalk, ashtu edhe në Bitsocial, lexuesit mund të ndihmojnë që një diskutim të mbetet i qasshëm. Çfarë ndodh kur nyja e pronarit shkëputet nga rrjeti? Në ZeroTalk, autorët që tashmë kanë leje mund të vazhdojnë të postojnë përmes nyjeve të tjera. Në Bitsocial, lexuesit mund të vazhdojnë të shpërndajnë kopje, por përgjigjet e reja duhet të presin derisa të rikthehet nyja e komunitetit.

## Si funksionon ZeroNet

- **Sajtet.** Adresa e një sajti rrjedh nga një çelës publik. Pronari nënshkruan një skedar `content.json` që rendit skedarët e sajtit dhe vlerat e tyre hash. Nyjet verifikojnë nënshkrimin dhe vlerat hash para se të pranojnë një përditësim. ZeroNet përdor formatet e adresave dhe nënshkrimeve të Bitcoin pa regjistruar sajtet apo përditësimet në zinxhirin e blloqeve të Bitcoin. Shih [pyetjet e shpeshta për ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Gjetja e nyjeve.** Klienti lokal i ZeroNet u kërkon gjurmuesve BitTorrent nyjet që shpërndajnë sajtin. Shkarkon skedarët prej tyre, ua ofron vizitorëve të tjerë dhe merr ndryshimet sa herë përditësohet sajti. Shfletuesi hap ndërfaqen ueb të klientit lokal.
- **Disa autorë.** Pronari i sajtit mund të lejojë nënshkrimin e skedarëve me çelësa të tjerë në dosje të caktuara. [Rregullat për përmbajtjen e përdoruesve](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) mund të kufizojnë emrat dhe madhësinë e skedarëve, të përcaktojnë lëshuesit e pranuar të certifikatave dhe të bllokojnë autorë të veçantë.
- **Postimet në forum.** Në [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk), çdo autor ka një dosje me një skedar `data.json`. Kur dikush përgjigjet, klienti i tij [ruan dhe publikon përditësimin](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Nyjet mund të verifikojnë vetë nënshkrimin dhe certifikatën e autorit sipas rregullave të forumit.

## Ku ndryshojnë

### Kush e pranon një përgjigje

![ZeroTalk — Autor → Skedar i firmosur → Nyjet verifikojnë. Bitsocial — Autor → Përgjigje e firmosur → Nyja verifikon.](/img/diagrams/zeronet.svg)

Pronari i një forumi ZeroTalk i cakton rregullat paraprakisht. Pasi autori merr një certifikatë nga një lëshues i pranuar, as lëshuesi, as pronari i sajtit nuk ka nevojë të nënshkruajë çdo përgjigje. Nyjet që kanë rregullat e sajtit mund ta pranojnë drejtpërdrejt skedarin e ri të autorit. Pronari vazhdon të kontrollojë ndryshimet në vetë sajtin, përfshirë zgjedhjen e lëshuesve të besuar.

Në Bitsocial, autori nënshkruan përgjigjen dhe ia dërgon nyjës së komunitetit. Ajo verifikon publikimin, kryen provën e caktuar nga komuniteti dhe vendos nëse do ta përfshijë përgjigjen. Nyjet e tjera mund të shpërndajnë rezultatin, por shpërndarja e përmbajtjes së komunitetit nuk u jep të drejtën të pranojnë postime në emër të tij. Shih [protokollin peer-to-peer](/peer-to-peer-protocol/).

### Kontrolli i mesazheve të padëshiruara

[Konfigurimi shembull i ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) pranon certifikata nga `zeroid.bit` dhe `kxoid.bit` dhe i jep çdo autori si parazgjedhje 20 000 bajtë. Rregullat mund t'i japin një autori më shumë hapësirë ose ta përjashtojnë plotësisht. Një të sapoardhuri i duhet një lëshues që gëzon besimin e sajtit, edhe kur shumë nyje shpërndajnë forumin. Sajtet e tjera të ZeroNet mund të zgjedhin rregulla të ndryshme.

Përdoruesit e Bitsocial mund të krijojnë një çift çelësash në pajisjen e tyre. Çdo administrator komuniteti mund të ekzekutojë kodin e vet para se të pranojë një postim. Për shembull, një komunitet mund t'i kërkojë dikujt që poston për herë të parë të zgjidhë një CAPTCHA dhe ta lejojë një autor që rikthehet ta kapërcejë këtë hap. Shih [provat e personalizuara kundër mesazheve të padëshiruara](/custom-challenges/).

### Çfarë mbetet e qasshme

Një nyje ZeroNet ruan një kopje lokale të sajtit, përfshirë kodin që e shfaq atë. Vizitori mund t'i rihapë faqet e shkarkuara edhe pa lidhje me rrjetin. Një vizitori të ri i duhet ende një nyje e arritshme që ka skedarët.

Në Bitsocial, komuniteti dhe aplikacioni janë të ndarë. [5chan](/apps/5chan/) dhe Seedit mund ta shfaqin të njëjtin komunitet me paraqitje të ndryshme. Nëse nyja e komunitetit ndalon së funksionuari, nyjet e tjera mund të ofrojnë versionin e fundit të publikuar për sa kohë që regjistrimi i tij i nënshkruar mbetet i vlefshëm. Edhe pas skadimit të tij, një lexues që ka identifikuesin e përmbajtjes së një postimi mund ta marrë atë nëse një nyje e ka ruajtur. Shih [ku dhe për sa kohë ruhen postimet](/content-persistence/).

### Shfletuesi

Në konfigurimin e zakonshëm të ZeroNet, në pajisjen e vizitorit ekzekutohet një klient më vete. Aplikacionet Bitsocial mund të ekzekutojnë një nyje peer-to-peer brenda një skede të shfletuesit. Përdoruesit e kompjuterëve mund të ndihmojnë edhe në shpërndarjen e përmbajtjes së komuniteteve që lexojnë. Shih [rrjetin peer-to-peer në shfletues](/browser-p2p/).

## Gjendja e projektit

[Ndryshimi i fundit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) në degën e parazgjedhur të depos origjinale të ZeroNet u regjistrua më 25 janar 2021. Ky krahasim trajton atë klient dhe shembullin origjinal të ZeroTalk. Degëzimet si [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) kanë historinë e tyre të zhvillimit.

## Krahasimi

| Çështja                               | ZeroNet dhe ZeroTalk                                                                        | Bitsocial                                                                          |
| ------------------------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Kategoria                             | Sajte peer-to-peer, përfshirë forumet                                                       | Rrjet komunitetesh peer-to-peer                                                    |
| Identiteti                            | Çelësa sajtesh dhe, në ZeroTalk, çelësa të certifikuar autorësh                             | Çifte çelësash Ed25519 për përdoruesit dhe komunitetet                             |
| Ku ruhen postimet                     | Në skedarët e autorëve që kopjohen nga nyjet që shpërndajnë sajtin                          | Në nyjën e komunitetit dhe nyjet që shpërndajnë përmbajtjen e tij                  |
| Kush i pranon postimet                | Çdo nyje verifikon rregullat e nënshkruara të sajtit                                        | Nyja e komunitetit                                                                 |
| Kontrolli i mesazheve të padëshiruara | Lëshues të pranuar, kufizime skedarësh dhe përjashtime në ZeroTalk                          | Çdo komunitet zgjedh provat e veta                                                 |
| Nyja e pronarit jashtë rrjetit        | Autorët e certifikuar mund të vazhdojnë të publikojnë përmes nyjeve të tjera                | Nyjet mund të shpërndajnë kopje, por postimet e reja presin                        |
| Shfletuesi                            | Ndërfaqe ueb e ofruar nga një klient lokal                                                  | Nyje peer-to-peer brenda një skede të shfletuesit                                  |
| Kompromisi kryesor                    | Publikimi mund të vazhdojë pa pronarin, por të sapoardhurit varen nga një lëshues i pranuar | Verifikime fleksibël për çdo postim, por nyja e komunitetit duhet të jetë në rrjet |
