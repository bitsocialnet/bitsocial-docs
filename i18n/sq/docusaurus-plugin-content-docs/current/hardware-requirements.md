---
title: Kërkesat për pajisjet
description: "Çfarë i duhet një nyje të plotë Bitsocial, nga një profil ose disa borde në Raspberry Pi deri te një komunitet me një milion komente."
---

# Kërkesat për pajisjet

Një nyje e plotë Bitsocial ka dy procese, shërbimin [Kubo](https://github.com/ipfs/kubo) (IPFS) dhe procesin Node.js që zbaton protokollin. I nisin si [`bitsocial-cli`](/developer-tools/cli/) ashtu edhe aplikacionet për kompjuter [5chan](/apps/5chan/) dhe [Seedit](/apps/seedit/), pavarësisht nëse nyja mban një profil, disa borde apo një komunitet të madh.

Kërkon shumë më pak burime se një nyje e zakonshme IPFS. Përmbajtja është vetëm tekst, çdo nyje ruan vetëm komunitetet e veta dhe i gjen nyjet e tjera përmes gjurmuesve HTTP në vend të DHT të IPFS.

## Përmbledhje e shpejtë

| Çfarë mban nyja                                                       | RAM   | CPU                  | Hapësira                                 | Shembuj pajisjesh                                     |
| --------------------------------------------------------------------- | ----- | -------------------- | ---------------------------------------- | ----------------------------------------------------- |
| Një [profil](#profiles-and-desktop-apps) ose disa komunitete të vogla | 2 GB  | 2 bërthama, 64 bit   | 16 GB, mundësisht SSD                    | Raspberry Pi 4 ose 5 (të paktën 2 GB), VPS më i vogël |
| Dhjetëra borde ose një komunitet me dhjetëra mijëra komente           | 4 GB  | 4 bërthama           | SSD 64 GB                                | Raspberry Pi 5 (4 ose 8 GB) me SSD, VPS i vogël       |
| Një komunitet me qindra mijëra deri në një milion komente             | 16 GB | të paktën 4 bërthama | SSD NVMe, rreth 20 GB për milion komente | Kompjuter tavoline, mini PC ose VPS mesatar           |

[Aplikacionet për kompjuter](#profiles-and-desktop-apps) përdorin të njëjtën nyje, ndaj tabela vlen edhe për komunitetet që mbajnë ato. Këto janë rekomandime bazuar në matjet më poshtë me rezervë për sistemin operativ dhe për publikimin e parë pas rinisjes, kur ngarkesa arrin kulmin. Nuk janë kufij të prerë.

## Pse kërkon më pak se një nyje e zakonshme IPFS

README i Kubo rekomandon të paktën 6 GB RAM dhe 2 bërthama CPU. Amino DHT përdor një pjesë të madhe për tabelën e rrugëzimit dhe rinjoftimin e çdo blloku të ruajtur në DHT (sipas Kubo rreth 1 GiB RAM për 20 milionë elemente). Bitsocial nuk e përdor fare DHT.

- **Gjurmues në vend të DHT.** Rrugëzimi i posaçëm në Kubo dërgon kërkimet dhe njoftimet për përmbajtjen vetëm te gjurmuesit HTTP (gjashtë si parazgjedhje në `bitsocial-cli`). Regjistrimet e komuniteteve kalojnë nëpër pubsub. Nuk ka tabelë rrugëzimi DHT ose cikël rinjoftimi në DHT. Gjurmuesit mbajnë njoftimet për 24 orë, ndaj nyja rinjofton çfarë ofron. Shih [protokollin peer-to-peer](/peer-to-peer-protocol/).
- **Vetëm tekst.** Postimi është tekst i nënshkruar deri në 40 KB. Imazhet dhe videot janë lidhje të jashtme, ndaj nyja nuk ruan apo shpërndan skedarë mediatikë.
- **Vetëm komunitetet e veta.** Nyja ruan vetëm komunitetet që mban. Kohëzgjatjen e ruajtjes së postimeve e përcakton [politika e komunitetit](/content-persistence/).
- **Pastrimi.** Çdo përditësim rishkruan faqet e komunitetit. Çdo orë `bitsocial-cli` nis pastrimin e Kubo për të fshirë faqet e vjetra.

## Rezultatet e matjeve

Rekomandimet vijnë nga nyja kryesore e ekipit Bitsocial dhe testi i një bordi të madh në [pkc-js](https://github.com/pkcprotocol/pkc-js), biblioteka e protokollit që përdor çdo nyje. Raspberry Pi ende nuk është testuar drejtpërdrejt. Vlerësimet mbështeten te përdorimi i kujtesës dhe diskut.

| Nyja                                                        | Kujtesa Node.js                        | Kujtesa Kubo | Disku                                                     |
| ----------------------------------------------------------- | -------------------------------------- | ------------ | --------------------------------------------------------- |
| Kryesore, 75 komunitete, tri ditë pas rinisjes              | rreth 630 MB plus rreth 115 MB në swap | rreth 205 MB | pa matje                                                  |
| Test, 2 000 diskutime, 62 298 komente, publikimi i parë     | kulmi 1,66 GB                          | kulmi 210 MB | pa matje                                                  |
| Test, 33 000 diskutime, 1 020 719 komente, publikimi i parë | kulmi 6,4 GB                           | kulmi 914 MB | SQLite 1,9 GB, depoja Kubo deri në 15,5 GB para pastrimit |

![Përdorimi maksimal i kujtesës në publikimin e parë me 62 298 dhe 1 020 719 komente u rrit nga 1,66 në 6,4 GB për Node.js dhe nga 210 në 914 MB për Kubo.](/img/diagrams/hardware-requirements.svg)

Në tetor 2026 me Kubo 0.43.1 dhe Node.js 22, për 62 298 komente cikli i parë i publikimit zgjati 19,7 sekonda dhe tjetri 3,7 sekonda. Për një milion zgjatën 18,9 minuta dhe rreth 5 minuta. Pas nisjes nyja shton përsëri në Kubo çdo koment të ruajtur dhe rindërton çdo faqe, ndaj përdorimi i kujtesës arrin kulmin në ciklin e parë dhe më pas bie.

## CPU

Dy bërthama 64-bitëshe mjaftojnë për nyje të vogla sepse Kubo dhe Node.js punojnë paralelisht. Procesori më i shpejtë kryesisht shkurton ciklin e publikimit, kohën derisa lexuesit të shohin një postim të ri. Për një milion komente çdo cikël zgjati disa minuta, ndaj përdor kompjuter tavoline, mini PC ose VPS në vend të Raspberry Pi.

## Hapësira në disk

Hapësira rritet me numrin e komenteve. **SQLite** ka një bazë të dhënash për çdo komunitet, rreth 2 KB për koment. **Kubo** ruan komentet, faqet aktuale dhe të mëparshmet deri në pastrimin e radhës çdo orë. Llogarit rreth 20 GB për milion komente, përfshirë kulmet. Një bord që fshin diskutimet e vjetra (si parazgjedhje pas 48 orësh në 5chan) mbetet i vogël pavarësisht aktivitetit.

Përdor SSD. SQLite dhe Kubo shkruajnë vazhdimisht. Shkrimet e vogla të rastësishme janë të ngadalta në kartat microSD dhe i konsumojnë ato. Lidh një SSD përmes USB 3 në Raspberry Pi ose nis sistemin prej tij. Në Pi 5 mund të përdorësh edhe NVMe HAT.

## Rrjeti dhe disponueshmëria

- **Kapaciteti.** Mjafton çdo lidhje e përhershme me brez të gjerë. Trafiku është tekst, postime të nënshkruara, vota dhe faqe postimesh. Shpejtësia e dërgimit ka më shumë rëndësi se shkarkimi sepse lexuesit marrin faqet nga nyja jote. Me rritjen e komunitetit lexuesit dhe [shpërndarësit](/content-persistence/#who-keeps-posts-online) ndajnë ngarkesën.
- **Koha në punë.** Vetëm kur është në linjë nyja u përgjigjet sfidave dhe pranon postime të reja. Përdor kompjuter që rri ndezur.
- **Lidhja.** Kontrollo qasjen nga nyjet e kompjuterëve dhe shfletuesit me `bitsocial reachability status` (`bitsocial-cli` nga 0.19.123). Për ta ndrequr, `bitsocial reachability setup` përcjell portat përmes UPnP pas ruterit dhe merr një certifikatë të besuar nga shfletuesit. Shpërndarësit gjithashtu ndihmojnë shfletuesit të ngarkojnë komunitete pas ruterëve shtëpiakë.

## Sistemi operativ

- Linux, macOS ose Windows 64-bitësh. Në Raspberry Pi përdor Raspberry Pi OS 64-bitësh.
- Për instalimin e `bitsocial-cli` me npm përdor [një version të mbështetur të Node.js](https://github.com/bitsocialnet/bitsocial-cli#readme) (22.x ≥ 22.23.5, 24.x ≥ 24.22.3, ≥ 26.15.1). Imazhi Docker mbështet `linux/amd64` dhe `linux/arm64`. Shih [Bitsocial CLI](/developer-tools/cli/).

## Profilet dhe aplikacionet për kompjuter {#profiles-and-desktop-apps}

- **Profilet.** Sipas projektit [BSIP-14](https://bsips.bitsocial.net/bsip-14/), profili është një komunitet i zakonshëm ku poston vetëm autori i tij. Është njësia më e vogël që mban një nyje, ndaj mjafton rreshti i parë i tabelës. Kalimi nga RPC i ofruar nga të tjerët te nyja jote e profilit në Raspberry Pi është [rruga e daljes](/flagship-bitsocial-app/#non-custodial-rpc) që parashikon Bitsocial.
- **Aplikacionet për kompjuter.** 5chan dhe Seedit përfshijnë Kubo dhe nisin të njëjtën nyje me të njëjtin rrugëzim përmes gjurmuesve. Gjatë punës shpërndajnë komunitetet që hap dhe përdorin pak më shumë kujtesë se `bitsocial-cli` për dritaren e aplikacionit. Komuniteti është në linjë vetëm kur aplikacioni është hapur. Kur të tjerët varen prej tij, përdor `bitsocial-cli` në një makinë që rri ndezur.
