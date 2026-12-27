---
title: Hardwarevereisten
description: "Wat een volledig Bitsocial-knooppunt nodig heeft, van een profiel of enkele borden op een Raspberry Pi tot een gemeenschap met een miljoen reacties."
---

# Hardwarevereisten

Een volledig Bitsocial-knooppunt bestaat uit twee processen, een [Kubo](https://github.com/ipfs/kubo)-daemon (IPFS) en een Node.js-proces voor het protocol. Zowel [`bitsocial-cli`](/developer-tools/cli/) als de desktopapps van [5chan](/apps/5chan/) en [Seedit](/apps/seedit/) starten beide voor een profiel, enkele borden of een grote gemeenschap.

Het verbruikt veel minder dan een typisch IPFS-knooppunt. Alle inhoud is tekst, elk knooppunt bewaart alleen eigen gemeenschappen en knooppunten vinden elkaar via HTTP-trackers in plaats van de IPFS-DHT.

## Overzicht

| Gehoste inhoud                                                            | RAM   | CPU               | Opslag                                     | Voorbeelden                                       |
| ------------------------------------------------------------------------- | ----- | ----------------- | ------------------------------------------ | ------------------------------------------------- |
| Een [profiel](#profiles-and-desktop-apps) of enkele kleine gemeenschappen | 2 GB  | 2 kernen, 64 bit  | 16 GB, liefst SSD                          | Raspberry Pi 4 of 5 (minstens 2 GB), kleinste VPS |
| Tientallen borden of een gemeenschap met tienduizenden reacties           | 4 GB  | 4 kernen          | SSD van 64 GB                              | Raspberry Pi 5 (4 of 8 GB) met SSD, kleine VPS    |
| Een gemeenschap met honderdduizenden tot een miljoen reacties             | 16 GB | Minstens 4 kernen | NVMe-SSD, circa 20 GB per miljoen reacties | Desktop, mini-pc of middelgrote VPS               |

De [desktopapps](#profiles-and-desktop-apps) gebruiken hetzelfde knooppunt, dus de tabel geldt ook voor hun gemeenschappen. Deze richtlijnen volgen uit de metingen hieronder, met marge voor het besturingssysteem en de eerste publicatie na een herstart, het zwaarste moment.

## Waarom dit lichter is dan een typisch IPFS-knooppunt

De README van Kubo adviseert minstens 6 GB RAM en 2 CPU-kernen. Veel daarvan gaat naar de Amino-DHT voor de routetabel en het opnieuw aankondigen van elk opgeslagen blok. Kubo schat dit op circa 1 GiB RAM per 20 miljoen items. Bitsocial gebruikt geen DHT.

- **Trackers in plaats van de DHT.** Bitsocial stelt Kubo zo in dat zoekopdrachten en aankondigingen alleen naar HTTP-trackers gaan (`bitsocial-cli` levert er standaard zes). Gemeenschapsgegevens gaan via pubsub. Er is geen DHT-routetabel of scan om blokken opnieuw aan te kondigen in de DHT. Trackers bewaren aankondigingen 24 uur en het knooppunt vernieuwt ze. Zie [Peer-to-peerprotocol](/peer-to-peer-protocol/).
- **Alleen tekst.** Een bericht bevat maximaal 40 KB ondertekende tekst. Afbeeldingen en video’s zijn externe links. Het knooppunt bewaart en levert geen media.
- **Alleen eigen gemeenschappen.** Het knooppunt bewaart de gehoste gemeenschappen, niet het hele netwerk. Elke gemeenschap bepaalt de [bewaartermijn](/content-persistence/) van oude berichten.
- **Oude pagina’s opruimen.** Elke update herschrijft de pagina’s van de gemeenschap. Elk uur start `bitsocial-cli` de opruimfunctie van Kubo om de oude te verwijderen.

## Metingen

De cijfers komen van het hoofdknooppunt van het Bitsocial-team en de test met een groot bord in [pkc-js](https://github.com/pkcprotocol/pkc-js), de protocolbibliotheek van elk knooppunt. De aanbevelingen voor de Raspberry Pi volgen uit dit geheugen- en schijfgebruik. De Pi is nog niet rechtstreeks getest.

| Knooppunt                                                        | Node.js-geheugen                    | Kubo-geheugen | Schijf                                                |
| ---------------------------------------------------------------- | ----------------------------------- | ------------- | ----------------------------------------------------- |
| Hoofdknooppunt, 75 gemeenschappen, drie dagen na herstart        | Circa 630 MB plus circa 115 MB swap | Circa 205 MB  | Niet gemeten                                          |
| Test, 2.000 discussies en 62.298 reacties, eerste publicatie     | Piek 1,66 GB                        | Piek 210 MB   | Niet gemeten                                          |
| Test, 33.000 discussies en 1.020.719 reacties, eerste publicatie | Piek 6,4 GB                         | Piek 914 MB   | SQLite 1,9 GB, Kubo-opslag tot 15,5 GB vóór opruiming |

![Piekgeheugen bij eerste publicatie — 62.298 reacties (Node.js 1.66 GB, Kubo 210 MB), 1.020.719 reacties (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

In oktober 2026 duurden de eerste twee publicatiecycli met Kubo 0.43.1 en Node.js 22 bij 62.298 reacties 19,7 en 3,7 seconden. Bij een miljoen duurden ze 18,9 en circa 5 minuten. Na het starten voegt het knooppunt elke reactie opnieuw toe aan Kubo en bouwt alle pagina’s opnieuw op. Na die piek daalt het geheugengebruik.

## CPU

Twee 64-bits kernen volstaan voor kleine knooppunten omdat Kubo en Node.js parallel draaien. Een snellere CPU verkort vooral de tijd tot lezers nieuwe berichten zien. Bij een miljoen reacties duurde elke cyclus minuten. Kies daarvoor een desktop, mini-pc of VPS in plaats van een Raspberry Pi.

## Opslag

Meer bewaarde reacties kosten meer schijfruimte.

- **SQLite.** Eén database per gemeenschap, circa 2 KB per reactie.
- **Kubo.** De opslag bevat reacties, huidige pagina’s en oude pagina’s tot de volgende uurlijkse schoonmaak.

Reken op circa 20 GB per miljoen reacties inclusief pieken. Een bord dat oude discussies verwijdert (bij 5chan standaard na 48 uur) blijft ook bij drukte klein.

Gebruik een SSD. De voortdurende kleine willekeurige schrijfacties van SQLite en Kubo zijn traag op microSD-kaarten en verslijten ze. Sluit een USB 3-SSD aan op de Raspberry Pi of start ervan op. Een Pi 5 kan ook een NVMe-HAT gebruiken.

## Netwerk en beschikbaarheid

- **Bandbreedte.** Elke permanente breedbandverbinding volstaat. Het verkeer bestaat uit tekst zoals ondertekende berichten, stemmen en pagina’s met berichten. Upload telt zwaarder omdat lezers pagina’s ophalen bij je knooppunt. Lezers en [seeders](/content-persistence/#who-keeps-posts-online) delen de belasting naarmate de gemeenschap groeit.
- **Beschikbaarheid.** Alleen een online knooppunt beantwoordt uitdagingen en accepteert nieuwe berichten. Gebruik een computer die altijd aanstaat.
- **Bereikbaarheid.** Controleer met `bitsocial reachability status` (`bitsocial-cli` vanaf 0.19.123) of desktopknooppunten en browsers verbinding kunnen maken. `bitsocial reachability setup` stuurt achter een router poorten door via UPnP en haalt een door browsers vertrouwd certificaat op. Seeders maken gemeenschappen achter thuisrouters ook bereikbaar vanuit browsers.

## Besturingssysteem

- 64-bits Linux, macOS of Windows. Gebruik op de Raspberry Pi de 64-bits versie van Raspberry Pi OS.
- Gebruik voor installatie van `bitsocial-cli` via npm [een ondersteunde Node.js-versie](https://github.com/bitsocialnet/bitsocial-cli#readme) (vanaf 22.23.5 in 22.x, vanaf 24.22.3 in 24.x of vanaf 26.15.1). Het Docker-image ondersteunt `linux/amd64` en `linux/arm64`. Zie [Bitsocial CLI](/developer-tools/cli/).

## Profielen en desktopapps {#profiles-and-desktop-apps}

- **Profielen.** Volgens ontwerp [BSIP-14](https://bsips.bitsocial.net/bsip-14/) is een profiel een gewone gemeenschap waar alleen de auteur berichten plaatst. Dit is de kleinste eenheid die een knooppunt kan hosten, dus de eerste rij geldt. Overstappen van gehoste RPC naar een eigen profielknooppunt op Raspberry Pi is de [uitweg](/flagship-bitsocial-app/#non-custodial-rpc) die Bitsocial biedt.
- **Desktopapps.** De apps van 5chan en Seedit bevatten Kubo en draaien hetzelfde knooppunt met dezelfde trackerrouting. Ze delen de geopende gemeenschappen zolang ze draaien en gebruiken voor het venster wat meer geheugen dan `bitsocial-cli`. Een gehoste gemeenschap blijft alleen online zolang de app open is. Als anderen ervan afhankelijk zijn, gebruik dan `bitsocial-cli` op een computer die altijd aanstaat.
