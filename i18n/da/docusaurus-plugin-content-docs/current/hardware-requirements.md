---
title: Hardwarekrav
description: "Hvad en fuld Bitsocial-node kræver, fra en profil eller få fora på en Raspberry Pi til et fællesskab med en million kommentarer."
---

# Hardwarekrav

En fuld Bitsocial-node har to processer, en [Kubo](https://github.com/ipfs/kubo)-dæmon (IPFS) og en Node.js-proces til protokollen. Både [`bitsocial-cli`](/developer-tools/cli/) og skrivebordsapps fra [5chan](/apps/5chan/) og [Seedit](/apps/seedit/) kører begge, uanset om noden huser en profil, få fora eller et stort fællesskab.

Den kræver langt mindre end en typisk IPFS-node. Indhold er ren tekst, hver node gemmer kun sine egne fællesskaber, og noder finder hinanden via HTTP-trackere frem for IPFS’ DHT.

## Overblik

| Indhold på noden                                                   | RAM   | CPU              | Lager                                       | Eksempler                                         |
| ------------------------------------------------------------------ | ----- | ---------------- | ------------------------------------------- | ------------------------------------------------- |
| En [profil](#profiles-and-desktop-apps) eller få små fællesskaber  | 2 GB  | 2 kerner, 64 bit | 16 GB, helst SSD                            | Raspberry Pi 4 eller 5 (mindst 2 GB), mindste VPS |
| Snesevis af fora eller ét fællesskab med titusinder af kommentarer | 4 GB  | 4 kerner         | 64 GB SSD                                   | Raspberry Pi 5 (4 eller 8 GB) med SSD, lille VPS  |
| Ét fællesskab med flere hundrede tusind til en million kommentarer | 16 GB | Mindst 4 kerner  | NVMe-SSD, ca. 20 GB pr. million kommentarer | Stationær pc, mini-pc eller mellemstor VPS        |

[Skrivebordsapps](#profiles-and-desktop-apps) kører samme node, så tabellen gælder også deres fællesskaber. Tallene er vejledende og bygger på målingerne nedenfor med plads til styresystemet og første udgivelse efter genstart, hvor belastningen er størst.

## Hvorfor noden er lettere end en typisk IPFS-node

Kubos README anbefaler mindst 6 GB RAM og 2 CPU-kerner. Meget går til Amino-DHT’en for at holde en rutetabel og genannoncere hver gemt blok. Kubo anslår ca. 1 GiB RAM pr. 20 millioner elementer. Bitsocial bruger slet ikke DHT’en.

- **Trackere frem for DHT.** Bitsocial indstiller Kubo til kun at sende søgninger og annonceringer til HTTP-trackere (`bitsocial-cli` har seks som standard). Fællesskabsdata sendes via pubsub. Ingen DHT-rutetabel eller gennemgang for at genannoncere i DHT’en er nødvendig. Trackere gemmer annonceringer i 24 timer, så noden fornyer dem. Se [peer-to-peer-protokollen](/peer-to-peer-protocol/).
- **Kun tekst.** Et opslag er op til 40 KB signeret tekst. Billeder og videoer er eksterne links. Noden gemmer eller leverer ingen medier.
- **Kun egne fællesskaber.** Noden gemmer sine fællesskaber, ikke hele netværket. Hvert fællesskab har sin egen [politik for opbevaring](/content-persistence/) af gamle opslag.
- **Oprydning.** Hver opdatering omskriver fællesskabets sider. `bitsocial-cli` starter Kubos oprydning hver time for at slette gamle sider.

## Målinger

Tallene kommer fra Bitsocial-holdets hovednode og en test af et stort forum i [pkc-js](https://github.com/pkcprotocol/pkc-js), protokolbiblioteket på alle noder. Anbefalingerne for Raspberry Pi bygger på disse tal for hukommelse og disk. Pi er endnu ikke testet direkte.

| Node                                                          | Node.js-hukommelse              | Kubo-hukommelse | Disk                                                   |
| ------------------------------------------------------------- | ------------------------------- | --------------- | ------------------------------------------------------ |
| Hovednode, 75 fællesskaber, tre dage efter genstart           | Ca. 630 MB plus ca. 115 MB swap | Ca. 205 MB      | Ikke målt                                              |
| Test, 2.000 tråde og 62.298 kommentarer, første udgivelse     | Maks. 1,66 GB                   | Maks. 210 MB    | Ikke målt                                              |
| Test, 33.000 tråde og 1.020.719 kommentarer, første udgivelse | Maks. 6,4 GB                    | Maks. 914 MB    | SQLite 1,9 GB, Kubo-lager op til 15,5 GB før oprydning |

![Højeste RAM-forbrug ved første udgivelse — 62.298 kommentarer (Node.js 1.66 GB, Kubo 210 MB), 1.020.719 kommentarer (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

I oktober 2026 tog de første to udgivelsescyklusser med Kubo 0.43.1 og Node.js 22 ved 62.298 kommentarer 19,7 og 3,7 sekunder. Ved en million tog de 18,9 og ca. 5 minutter. Efter start tilføjer noden alle kommentarer til Kubo igen og genopbygger alle sider. Efter denne top falder hukommelsesforbruget.

## CPU

To 64-bit kerner rækker til små noder, fordi Kubo og Node.js kører parallelt. En hurtigere CPU forkorter især tiden, før læserne ser nye opslag. Ved en million kommentarer tog hver cyklus minutter. Vælg her en stationær pc, mini-pc eller VPS frem for Raspberry Pi.

## Lager

Pladsbehovet vokser med antallet af gemte kommentarer.

- **SQLite.** Én database pr. fællesskab, ca. 2 KB pr. kommentar.
- **Kubo.** Lageret indeholder kommentarer, aktuelle sider og gamle sider indtil næste timeoprydning.

Regn med ca. 20 GB pr. million kommentarer inklusiv spidsbelastning. Et forum, der sletter gamle tråde (som standard efter 48 timer på 5chan), forbliver lille trods høj aktivitet.

Brug en SSD. De hyppige små tilfældige skrivninger fra SQLite og Kubo er langsomme på microSD-kort og slider dem op. Tilslut en USB 3-SSD til Raspberry Pi eller start fra den. Pi 5 kan også bruge en NVMe-HAT.

## Netværk og oppetid

- **Båndbredde.** Enhver fast bredbåndsforbindelse duer. Trafikken er tekst i form af signerede opslag, stemmer og sider med opslag. Upload betyder mest, fordi læsere henter sider fra noden. Læsere og [seedere](/content-persistence/#who-keeps-posts-online) deler belastningen, når fællesskabet vokser.
- **Oppetid.** Kun en online node besvarer udfordringer og accepterer nye opslag. Brug en maskine, der altid er tændt.
- **Tilgængelighed.** Tjek med `bitsocial reachability status` (`bitsocial-cli` 0.19.123 eller nyere), om skrivebordsnoder og browsere kan oprette forbindelse. `bitsocial reachability setup` videresender porte via UPnP bag en router og henter et certifikat, som browsere stoler på. Seedere gør også fællesskaber bag hjemmeroutere tilgængelige i browsere.

## Styresystem

- 64-bit Linux, macOS eller Windows. Brug 64-bit Raspberry Pi OS på Raspberry Pi.
- Installer `bitsocial-cli` med npm og [en understøttet Node.js-version](https://github.com/bitsocialnet/bitsocial-cli#readme) (fra 22.23.5 i 22.x, fra 24.22.3 i 24.x eller fra 26.15.1). Docker-imaget understøtter `linux/amd64` og `linux/arm64`. Se [Bitsocial CLI](/developer-tools/cli/).

## Profiler og skrivebordsapps {#profiles-and-desktop-apps}

- **Profiler.** Ifølge udkastet [BSIP-14](https://bsips.bitsocial.net/bsip-14/) er en profil et almindeligt fællesskab, hvor kun forfatteren udgiver opslag. Det er det mindste, en node kan huse, så første række gælder. Skiftet fra en hostet RPC til egen profilnode på Raspberry Pi er den [udvej](/flagship-bitsocial-app/#non-custodial-rpc), Bitsocial er bygget op om.
- **Skrivebordsapps.** Apps fra 5chan og Seedit indeholder Kubo og kører samme node med samme routing via trackere. De deler åbne fællesskaber, mens de kører, og bruger lidt mere hukommelse end `bitsocial-cli` til vinduet. Et fællesskab i appen er kun online, når den er åben. Hvis andre er afhængige af det, så brug `bitsocial-cli` på en maskine, der altid er tændt.
