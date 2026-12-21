---
title: Maskinvarekrav
description: "Hva en full Bitsocial-node trenger, fra en profil eller noen få fora på en Raspberry Pi til et fellesskap med en million kommentarer."
---

# Maskinvarekrav

En full Bitsocial-node har to prosesser, en [Kubo](https://github.com/ipfs/kubo)-daemon (IPFS) og en Node.js-prosess for protokollen. Både [`bitsocial-cli`](/developer-tools/cli/) og skrivebordsappene fra [5chan](/apps/5chan/) og [Seedit](/apps/seedit/) kjører begge, enten noden er vert for en profil, noen få fora eller et stort fellesskap.

Den krever langt mindre enn en typisk IPFS-node. Innholdet er ren tekst, hver node lagrer bare egne fellesskap, og nodene finner hverandre via HTTP-sporere i stedet for IPFS sin DHT.

## Oversikt

| Innhold på noden                                                     | RAM   | CPU               | Lagring                                     | Eksempler                                        |
| -------------------------------------------------------------------- | ----- | ----------------- | ------------------------------------------- | ------------------------------------------------ |
| En [profil](#profiles-and-desktop-apps) eller noen få små fellesskap | 2 GB  | 2 kjerner, 64 bit | 16 GB, helst SSD                            | Raspberry Pi 4 eller 5 (minst 2 GB), minste VPS  |
| Dusinvis av fora eller ett fellesskap med titusenvis av kommentarer  | 4 GB  | 4 kjerner         | 64 GB SSD                                   | Raspberry Pi 5 (4 eller 8 GB) med SSD, liten VPS |
| Ett fellesskap med flere hundre tusen til en million kommentarer     | 16 GB | Minst 4 kjerner   | NVMe-SSD, ca. 20 GB per million kommentarer | Stasjonær PC, mini-PC eller mellomstor VPS       |

[Skrivebordsappene](#profiles-and-desktop-apps) kjører samme node, så tabellen gjelder også fellesskapene deres. Tallene er veiledende og bygger på målingene nedenfor med rom for operativsystemet og første publisering etter omstart, når belastningen er størst.

## Hvorfor noden er lettere enn en typisk IPFS-node

Kubos README anbefaler minst 6 GB RAM og 2 CPU-kjerner. Mye går til Amino-DHT-en for å holde en rutingtabell og kunngjøre hver lagrede blokk på nytt. Kubo anslår ca. 1 GiB RAM per 20 millioner elementer. Bitsocial bruker ikke DHT-en.

- **Sporere i stedet for DHT.** Bitsocial setter opp Kubo slik at søk og kunngjøringer bare går til HTTP-sporere (`bitsocial-cli` har seks som standard). Fellesskapsdata går via pubsub. Noden trenger verken DHT-rutingtabell eller gjennomgang for å gjenta kunngjøringer i DHT-en. Sporere lagrer kunngjøringer i 24 timer, så noden fornyer dem. Se [node-til-node-protokollen](/peer-to-peer-protocol/).
- **Bare tekst.** Et innlegg er opptil 40 KB signert tekst. Bilder og videoer er eksterne lenker. Noden lagrer eller leverer ingen medier.
- **Bare egne fellesskap.** Noden lagrer fellesskapene den er vert for, ikke hele nettverket. Hvert fellesskap bestemmer [hvor lenge gamle innlegg lagres](/content-persistence/).
- **Opprydding.** Hver oppdatering skriver fellesskapets sider på nytt. `bitsocial-cli` starter Kubos opprydding hver time for å slette gamle sider.

## Målinger

Tallene kommer fra Bitsocial-teamets hovednode og en test av et stort forum i [pkc-js](https://github.com/pkcprotocol/pkc-js), protokollbiblioteket på alle noder. Anbefalingene for Raspberry Pi bygger på disse tallene for minne og disk. Pi er ennå ikke testet direkte.

| Node                                                             | Node.js-minne                           | Kubo-minne   | Disk                                                    |
| ---------------------------------------------------------------- | --------------------------------------- | ------------ | ------------------------------------------------------- |
| Hovednode, 75 fellesskap, tre dager etter omstart                | Ca. 630 MB pluss ca. 115 MB vekselminne | Ca. 205 MB   | Ikke målt                                               |
| Test, 2 000 tråder og 62 298 kommentarer, første publisering     | Maks. 1,66 GB                           | Maks. 210 MB | Ikke målt                                               |
| Test, 33 000 tråder og 1 020 719 kommentarer, første publisering | Maks. 6,4 GB                            | Maks. 914 MB | SQLite 1,9 GB, Kubo-lager opptil 15,5 GB før opprydding |

![Maks. minne ved første publisering — 62 298 kommentarer (Node.js 1.66 GB, Kubo 210 MB), 1 020 719 kommentarer (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

I oktober 2026 tok de to første publiseringssyklusene med Kubo 0.43.1 og Node.js 22 ved 62 298 kommentarer 19,7 og 3,7 sekunder. Ved en million tok de 18,9 og ca. 5 minutter. Etter oppstart legger noden alle kommentarer inn i Kubo igjen og bygger alle sider på nytt. Etter denne toppen faller minnebruken.

## CPU

To 64-bits kjerner holder for små noder fordi Kubo og Node.js kjører parallelt. En raskere CPU forkorter særlig tiden før leserne ser nye innlegg. Ved en million kommentarer tok hver syklus flere minutter. Velg da en stasjonær PC, mini-PC eller VPS fremfor Raspberry Pi.

## Lagring

Plassbehovet vokser med antall lagrede kommentarer.

- **SQLite.** Én database per fellesskap, ca. 2 KB per kommentar.
- **Kubo.** Lageret inneholder kommentarer, gjeldende sider og gamle sider frem til neste opprydding hver time.

Beregn ca. 20 GB per million kommentarer inkludert topper. Et forum som sletter gamle tråder (som standard etter 48 timer på 5chan), holder seg lite selv med høy aktivitet.

Bruk en SSD. De hyppige små tilfeldige skrivingene fra SQLite og Kubo er trege på microSD-kort og sliter dem ut. Koble en USB 3-SSD til Raspberry Pi eller start fra den. Pi 5 kan også bruke en NVMe-HAT.

## Nettverk og oppetid

- **Båndbredde.** Enhver fast bredbåndsforbindelse holder. Trafikken er tekst i form av signerte innlegg, stemmer og sider med innlegg. Opplasting betyr mest fordi leserne henter sider fra noden. Lesere og [seednoder](/content-persistence/#who-keeps-posts-online) deler belastningen når fellesskapet vokser.
- **Oppetid.** Bare en tilkoblet node svarer på utfordringer og godtar nye innlegg. Bruk en maskin som alltid er på.
- **Tilgjengelighet.** Sjekk med `bitsocial reachability status` (`bitsocial-cli` 0.19.123 eller nyere) om skrivebordsnoder og nettlesere kan koble til. `bitsocial reachability setup` videresender porter via UPnP bak en ruter og henter et sertifikat som nettlesere stoler på. Seednoder gjør også fellesskap bak hjemmerutere tilgjengelige i nettlesere.

## Operativsystem

- 64-bits Linux, macOS eller Windows. Bruk 64-bits Raspberry Pi OS på Raspberry Pi.
- Installer `bitsocial-cli` med npm og [en støttet Node.js-versjon](https://github.com/bitsocialnet/bitsocial-cli#readme) (fra 22.23.5 i 22.x, fra 24.22.3 i 24.x eller fra 26.15.1). Docker-avbildningen støtter `linux/amd64` og `linux/arm64`. Se [Bitsocial CLI](/developer-tools/cli/).

## Profiler og skrivebordsapper {#profiles-and-desktop-apps}

- **Profiler.** Ifølge utkastet [BSIP-14](https://bsips.bitsocial.net/bsip-14/) er en profil et vanlig fellesskap der bare forfatteren publiserer. Det er det minste en node kan være vert for, så første rad gjelder. Overgangen fra en driftet RPC til egen profilnode på Raspberry Pi er [utveien](/flagship-bitsocial-app/#non-custodial-rpc) Bitsocial er bygd rundt.
- **Skrivebordsapper.** Appene fra 5chan og Seedit inkluderer Kubo og kjører samme node med samme ruting via sporere. De deler åpne fellesskap mens de kjører og bruker litt mer minne enn `bitsocial-cli` til vinduet. Fellesskapet er bare på nett mens appen er åpen. Hvis andre er avhengige av det, bruk `bitsocial-cli` på en maskin som alltid er på.
