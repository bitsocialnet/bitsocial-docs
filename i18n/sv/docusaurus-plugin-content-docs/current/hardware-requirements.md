---
title: Maskinvarukrav
description: "Vad en fullständig Bitsocial-nod kräver, från en profil eller några forum på en Raspberry Pi till en gemenskap med en miljon kommentarer."
---

# Maskinvarukrav

En fullständig Bitsocial-nod består av två processer, en [Kubo](https://github.com/ipfs/kubo)-demon (IPFS) och en Node.js-process för protokollet. Både [`bitsocial-cli`](/developer-tools/cli/) och skrivbordsapparna från [5chan](/apps/5chan/) och [Seedit](/apps/seedit/) kör båda, oavsett om noden är värd för en profil, några forum eller en stor gemenskap.

Den kräver mycket mindre än en typisk IPFS-nod. Innehållet är ren text, varje nod lagrar bara egna gemenskaper och noderna hittar varandra via HTTP-spårare i stället för IPFS DHT.

## Översikt

| Innehåll på noden                                                   | RAM   | CPU                | Lagring                                      | Exempel                                          |
| ------------------------------------------------------------------- | ----- | ------------------ | -------------------------------------------- | ------------------------------------------------ |
| En [profil](#profiles-and-desktop-apps) eller några små gemenskaper | 2 GB  | 2 kärnor, 64 bitar | 16 GB, helst SSD                             | Raspberry Pi 4 eller 5 (minst 2 GB), minsta VPS  |
| Dussintals forum eller en gemenskap med tiotusentals kommentarer    | 4 GB  | 4 kärnor           | 64 GB SSD                                    | Raspberry Pi 5 (4 eller 8 GB) med SSD, liten VPS |
| En gemenskap med flera hundra tusen upp till en miljon kommentarer  | 16 GB | Minst 4 kärnor     | NVMe-SSD, cirka 20 GB per miljon kommentarer | Stationär dator, mini-PC eller medelstor VPS     |

[Skrivbordsapparna](#profiles-and-desktop-apps) kör samma nod, så tabellen gäller även deras gemenskaper. Riktvärdena bygger på mätningarna nedan med marginal för operativsystemet och första publiceringen efter omstart, då belastningen är störst.

## Varför noden är lättare än en typisk IPFS-nod

Kubos README rekommenderar minst 6 GB RAM och 2 CPU-kärnor. Mycket går till Amino-DHT:n för att hålla en routningstabell och annonsera varje lagrat block på nytt. Kubo uppskattar behovet till cirka 1 GiB RAM per 20 miljoner objekt. Bitsocial använder ingen DHT.

- **Spårare i stället för DHT.** Bitsocial ställer in Kubo så att sökningar och annonseringar bara går till HTTP-spårare (`bitsocial-cli` har sex som standard). Gemenskapsdata skickas via pubsub. Ingen routningstabell eller genomsökning för att upprepa annonseringar i DHT:n behövs. Spårare lagrar annonseringar i 24 timmar, så noden förnyar dem. Se [peer-to-peer-protokollet](/peer-to-peer-protocol/).
- **Bara text.** Ett inlägg är upp till 40 KB signerad text. Bilder och videor är externa länkar. Noden varken lagrar eller levererar medier.
- **Bara egna gemenskaper.** Noden lagrar gemenskaperna den är värd för, inte hela nätverket. Varje gemenskap bestämmer [hur länge gamla inlägg sparas](/content-persistence/).
- **Rensning.** Varje uppdatering skriver om gemenskapens sidor. `bitsocial-cli` startar Kubos skräpsamling varje timme för att ta bort gamla sidor.

## Mätningar

Siffrorna kommer från Bitsocial-teamets huvudnod och ett test av ett stort forum i [pkc-js](https://github.com/pkcprotocol/pkc-js), protokollbiblioteket på alla noder. Rekommendationerna för Raspberry Pi bygger på dessa minnes- och disksiffror. Pi har ännu inte testats direkt.

| Nod                                                                 | Node.js-minne                                  | Kubo-minne   | Disk                                                     |
| ------------------------------------------------------------------- | ---------------------------------------------- | ------------ | -------------------------------------------------------- |
| Huvudnod, 75 gemenskaper, tre dagar efter omstart                   | Cirka 630 MB plus cirka 115 MB växlingsutrymme | Cirka 205 MB | Ej mätt                                                  |
| Test, 2 000 trådar och 62 298 kommentarer, första publiceringen     | Topp 1,66 GB                                   | Topp 210 MB  | Ej mätt                                                  |
| Test, 33 000 trådar och 1 020 719 kommentarer, första publiceringen | Topp 6,4 GB                                    | Topp 914 MB  | SQLite 1,9 GB, Kubo-lager upp till 15,5 GB före rensning |

![Minnestopp vid första publicering — 62 298 kommentarer (Node.js 1.66 GB, Kubo 210 MB), 1 020 719 kommentarer (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

I oktober 2026 tog de två första publiceringscyklerna med Kubo 0.43.1 och Node.js 22 vid 62 298 kommentarer 19,7 och 3,7 sekunder. Vid en miljon tog de 18,9 och cirka 5 minuter. Efter start lägger noden in alla kommentarer i Kubo igen och bygger om alla sidor. Efter den toppen sjunker minnesanvändningen.

## CPU

Två 64-bitarskärnor räcker för små noder eftersom Kubo och Node.js körs parallellt. En snabbare CPU förkortar främst tiden tills läsarna ser nya inlägg. Vid en miljon kommentarer tog varje cykel flera minuter. Välj då en stationär dator, mini-PC eller VPS framför Raspberry Pi.

## Lagring

Utrymmesbehovet växer med antalet sparade kommentarer.

- **SQLite.** En databas per gemenskap, cirka 2 KB per kommentar.
- **Kubo.** Lagret innehåller kommentarer, aktuella sidor och gamla sidor fram till nästa rensning varje timme.

Räkna med cirka 20 GB per miljon kommentarer inklusive toppar. Ett forum som tar bort gamla trådar (som standard efter 48 timmar på 5chan) förblir litet även vid hög aktivitet.

Använd en SSD. De täta små slumpmässiga skrivningarna från SQLite och Kubo är långsamma på microSD-kort och sliter ut dem. Anslut en USB 3-SSD till Raspberry Pi eller starta från den. Pi 5 kan även använda en NVMe-HAT.

## Nätverk och drifttid

- **Bandbredd.** Alla permanenta bredbandsanslutningar fungerar. Trafiken är text i form av signerade inlägg, röster och sidor med inlägg. Uppladdning betyder mest eftersom läsarna hämtar sidor från noden. Läsare och [seeders](/content-persistence/#who-keeps-posts-online) delar belastningen när gemenskapen växer.
- **Drifttid.** Bara en ansluten nod svarar på utmaningar och accepterar nya inlägg. Använd en dator som alltid är på.
- **Åtkomlighet.** Kontrollera med `bitsocial reachability status` (`bitsocial-cli` 0.19.123 eller senare) om skrivbordsnoder och webbläsare kan ansluta. `bitsocial reachability setup` vidarebefordrar portar via UPnP bakom en router och hämtar ett certifikat som webbläsare litar på. Seeders gör även gemenskaper bakom hemroutrar tillgängliga i webbläsare.

## Operativsystem

- 64-bitars Linux, macOS eller Windows. Använd 64-bitars Raspberry Pi OS på Raspberry Pi.
- Installera `bitsocial-cli` med npm och [en Node.js-version som stöds](https://github.com/bitsocialnet/bitsocial-cli#readme) (från 22.23.5 i 22.x, från 24.22.3 i 24.x eller från 26.15.1). Docker-avbildningen stöder `linux/amd64` och `linux/arm64`. Se [Bitsocial CLI](/developer-tools/cli/).

## Profiler och skrivbordsappar {#profiles-and-desktop-apps}

- **Profiler.** Enligt utkastet [BSIP-14](https://bsips.bitsocial.net/bsip-14/) är en profil en vanlig gemenskap där bara författaren publicerar inlägg. Det är det minsta en nod kan vara värd för, så första raden gäller. Bytet från en extern RPC-tjänst till en egen profilnod på Raspberry Pi är den [utväg](/flagship-bitsocial-app/#non-custodial-rpc) som Bitsocial har utformats för.
- **Skrivbordsappar.** Apparna från 5chan och Seedit innehåller Kubo och kör samma nod med samma routning via spårare. De delar öppnade gemenskaper medan de körs och behöver lite mer minne än `bitsocial-cli` för fönstret. En gemenskap i appen är bara online när den är öppen. Om andra är beroende av den, använd `bitsocial-cli` på en dator som alltid är på.
