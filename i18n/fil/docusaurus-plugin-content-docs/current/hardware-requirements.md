---
title: "Mga kinakailangan sa hardware"
description: "Hardware ng buong node ng Bitsocial para sa profile o ilang board sa Raspberry Pi hanggang sa komunidad na may isang milyong komento."
---

# Mga kinakailangan sa hardware

Dalawa ang proseso ng buong node ng Bitsocial, ang [Kubo](https://github.com/ipfs/kubo) (IPFS) daemon at ang prosesong Node.js na nagpapatakbo ng protocol. Parehong pinapatakbo ng [`bitsocial-cli`](/developer-tools/cli/) at ng mga desktop app ng [5chan](/apps/5chan/) at [Seedit](/apps/seedit/) ang mga ito para sa isang profile, ilang board o malaking komunidad.

Mas magaan ito kaysa sa karaniwang IPFS node. Teksto lang ang nilalaman ng Bitsocial, sariling komunidad lang ang iniimbak ng bawat node at nagkakahanap sila sa pamamagitan ng mga HTTP tracker sa halip na IPFS DHT.

## Mabilisang gabay

| Hino-host ng node                                                   | RAM   | CPU              | Imbakan                                   | Halimbawang hardware                                  |
| ------------------------------------------------------------------- | ----- | ---------------- | ----------------------------------------- | ----------------------------------------------------- |
| [Profile](#profiles-and-desktop-apps) o ilang maliit na komunidad   | 2 GB  | 2 core, 64-bit   | 16 GB, mas mainam ang SSD                 | Raspberry Pi 4 o 5 (2 GB pataas), pinakamaliit na VPS |
| Dose-dosenang board o komunidad na may sampu-sampung libong komento | 4 GB  | 4 na core        | 64 GB SSD                                 | Raspberry Pi 5 (4 o 8 GB) na may SSD, maliit na VPS   |
| Komunidad na may daan-daang libo hanggang isang milyong komento     | 16 GB | 4 na core pataas | NVMe SSD, mga 20 GB bawat milyong komento | Desktop, mini PC o katamtamang VPS                    |

Pareho ang node sa [mga desktop app](#profiles-and-desktop-apps) kaya sakop din ng talahanayan ang mga komunidad na hino-host nito. Mga rekomendasyon ito batay sa mga sukat sa ibaba, hindi mahigpit na limitasyon. May laan para sa operating system at unang paglalathala matapos mag-restart, kung kailan pinakamabigat ang trabaho ng node.

## Bakit mas magaan kaysa sa karaniwang IPFS node

Ayon sa README ng Kubo, kailangan ng di bababa sa 6 GB RAM at 2 CPU core. Malaki ang gamit ng Amino DHT sa pagpapanatili ng routing table at muling pag-anunsiyo ng bawat nakaimbak na block. Tantiya ng Kubo ang mga 1 GiB RAM bawat 20 milyong item. Hindi gumagamit ng DHT ang node ng Bitsocial.

- **Mga tracker sa halip na DHT.** Itinatakda ng Bitsocial ang routing ng Kubo para sa mga HTTP tracker lang ipadala ang paghahanap at anunsiyo ng nilalaman (anim ang default sa `bitsocial-cli`). Sa pubsub dumadaan ang mga tala ng komunidad. Walang DHT routing table o pag-scan para muling mag-anunsiyo sa DHT. Dahil 24 oras lang itinatago ng tracker ang anunsiyo, inuulit ito ng node para sa mga ibinabahagi nito. Tingnan ang [Peer-to-Peer na Protocol](/peer-to-peer-protocol/).
- **Teksto lang.** Nilagdaang teksto ang post, hanggang 40 KB. Link sa ibang host ang mga larawan at video kaya walang iniimbak o inihahatid na media ang node.
- **Sariling komunidad lang.** Mga komunidad lang na hino-host ang iniimbak ng node. Ang [patakaran sa pagpapanatili](/content-persistence/) ng komunidad ang nagtatakda kung gaano katagal itatago ang lumang post.
- **Paglilinis.** Muling isinusulat ang mga pahina sa bawat pagbabago. Bawat oras, pinapatakbo ng `bitsocial-cli` ang garbage collection ng Kubo para alisin ang mga luma.

## Mga sukat

Batayan ang pangunahing node ng pangkat ng Bitsocial at pagsubok sa malaking board sa [pkc-js](https://github.com/pkcprotocol/pkc-js), ang library ng protocol ng bawat node. Hindi pa direktang nasusubukan ang Raspberry Pi. Mula sa mga sukat ng memory at disk ang mga mungkahi para rito.

| Node                                                                | Memory ng Node.js                | Memory ng Kubo  | Disk                                                 |
| ------------------------------------------------------------------- | -------------------------------- | --------------- | ---------------------------------------------------- |
| Pangunahing node, 75 komunidad, tatlong araw pagkaraang mag-restart | Mga 630 MB at mga 115 MB sa swap | Mga 205 MB      | Hindi sinukat                                        |
| Unang paglalathala sa pagsubok, 2,000 thread at 62,298 komento      | Rurok na 1.66 GB                 | Rurok na 210 MB | Hindi sinukat                                        |
| Unang paglalathala sa pagsubok, 33,000 thread at 1,020,719 komento  | Rurok na 6.4 GB                  | Rurok na 914 MB | SQLite 1.9 GB, hanggang 15.5 GB sa Kubo bago linisin |

![Pinakamataas na RAM sa unang pag-post — 62,298 komento (Node.js 1.66 GB, Kubo 210 MB), 1,020,719 komento (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

Ginamit ang Kubo 0.43.1 at Node.js 22 noong Oktubre 2026. Sa 62,298 komento, 19.7 segundo ang unang siklo ng paglalathala at 3.7 segundo ang sumunod. Sa isang milyon, 18.9 minuto at mga 5 minuto. Pinakamataas ang gamit ng memory sa unang paglalathala pagkasimula dahil muling idinadagdag sa Kubo ang lahat ng komento at binubuo uli ang bawat pahina. Bumababa at tumitigil sa pagbabago ang gamit pagkatapos.

## CPU

Sapat ang dalawang 64-bit core sa maliit na node dahil sabay tumatakbo ang Kubo at Node.js. Pangunahing pinaiikli ng mas mabilis na CPU ang siklo ng paglalathala, ang tagal bago makita ng mambabasa ang bagong post. Ilang minuto bawat siklo ang isang milyong komento sa pagsubok kaya sa ganitong laki, gumamit ng desktop, mini PC o VPS sa halip na Raspberry Pi.

## Imbakan

Dumarami ang gamit sa disk habang dumarami ang iniimbak na komento.

- **SQLite.** May sariling database bawat komunidad, mga 2 KB bawat komento.
- **Imbakan ng Kubo.** Kasama ang mga komento, kasalukuyang pahina at mga lumang pahina hanggang sa susunod na orasang paglilinis.

Maglaan ng mga 20 GB bawat milyong komento kasama ang rurok. Kahit abala, maliit ang board na nagbubura ng mga lumang thread gaya ng default na 48 oras sa 5chan. Gumamit ng SSD. Tuloy-tuloy ang pagsulat ng SQLite at Kubo. Mabagal at mabilis maluma ang microSD sa maliliit na pagsulat sa iba't ibang lokasyon. Sa Raspberry Pi, magkabit ng USB 3 SSD o mag-boot mula rito. Puwede rin ang NVMe HAT sa Pi 5.

## Network at oras na online

- **Bandwidth.** Sapat ang laging nakakonektang broadband. Teksto ang trapiko, mga nilagdaang post, boto at pahina ng mga post. Mas mahalaga ang upload dahil sa node mo kumukuha ng pahina ang mga mambabasa. Habang lumalaki ang komunidad, tumutulong ang mga mambabasa at [seeder](/content-persistence/#who-keeps-posts-online).
- **Oras na online.** Kapag online lang makatatanggap ng bagong post ang komunidad dahil node ang sumasagot sa mga hamon at tumatanggap ng post. Gumamit ng makinang laging bukas.
- **Koneksiyon.** Patakbuhin ang `bitsocial reachability status` (`bitsocial-cli` 0.19.123 pataas) para tingnan kung makakonekta ang mga desktop node at browser. Inaayos ito ng `bitsocial reachability setup` sa pagpapasa ng mga port sa UPnP sa likod ng router at pagkuha ng sertipikong pinagkakatiwalaan ng browser. Sa tulong din ng mga seeder, nabubuksan sa browser ang mga komunidad sa likod ng router sa bahay.

## Operating system

- 64-bit Linux, macOS o Windows. Sa Raspberry Pi, gamitin ang 64-bit Raspberry Pi OS.
- Sa pag-install ng `bitsocial-cli` sa npm, gumamit ng [suportadong bersiyon ng Node.js](https://github.com/bitsocialnet/bitsocial-cli#readme) (22.x ≥ 22.23.5, 24.x ≥ 24.22.3, ≥ 26.15.1). Suportado ng Docker image ang `linux/amd64`, `linux/arm64`. Tingnan ang [Bitsocial CLI](/developer-tools/cli/).

## Mga profile at desktop app {#profiles-and-desktop-apps}

- **Profile.** Ayon sa burador ng [BSIP-14](https://bsips.bitsocial.net/bsip-14/), ang komunidad ng may-akda o profile ay karaniwang komunidad na ang may-akda lang ang nagpo-post. Ito ang pinakamaliit na maaaring i-host, kaya pasok sa unang hanay ng talahanayan. Dinisenyo ang Bitsocial para may [paraan ng paglipat](/flagship-bitsocial-app/#non-custodial-rpc) mula sa hosted RPC papunta sa sariling profile node sa Raspberry Pi.
- **Mga desktop app.** Kasama ang Kubo sa 5chan at Seedit at parehong node at tracker routing ang gamit sa app. Habang tumatakbo, ibinabahagi nila ang mga komunidad na binubuksan mo. Kaunti ang dagdag na memory para sa window kumpara sa `bitsocial-cli`. Online lang ang komunidad habang bukas ang app kaya kung may umaasa rito, gamitin ang `bitsocial-cli` sa makinang laging bukas.
