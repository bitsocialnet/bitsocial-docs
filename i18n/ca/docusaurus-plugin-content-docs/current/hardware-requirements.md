---
title: Requisits de maquinari
description: "Què necessita un node complet de Bitsocial, des d’un perfil o uns quants taulers en una Raspberry Pi fins a una comunitat amb un milió de comentaris."
---

# Requisits de maquinari

Un node complet de Bitsocial té dos processos, un dimoni [Kubo](https://github.com/ipfs/kubo) (IPFS) i un procés Node.js que executa el protocol. Tant [`bitsocial-cli`](/developer-tools/cli/) com les aplicacions d’escriptori de [5chan](/apps/5chan/) i [Seedit](/apps/seedit/) els executen per allotjar un perfil, diversos taulers o una gran comunitat.

Consumeix molt menys que un node IPFS típic. El contingut és només text, cada node desa únicament les seves comunitats i els nodes es troben mitjançant rastrejadors HTTP en comptes de la DHT d’IPFS.

## Referència ràpida

| Contingut del node                                                     | RAM   | CPU                 | Emmagatzematge                              | Exemples                                     |
| ---------------------------------------------------------------------- | ----- | ------------------- | ------------------------------------------- | -------------------------------------------- |
| Un [perfil](#profiles-and-desktop-apps) o algunes comunitats petites   | 2 GB  | 2 nuclis de 64 bits | 16 GB, preferiblement SSD                   | Raspberry Pi 4 o 5 (mínim 2 GB), VPS mínim   |
| Desenes de taulers o una comunitat amb desenes de milers de comentaris | 4 GB  | 4 nuclis            | SSD de 64 GB                                | Raspberry Pi 5 (4 o 8 GB) amb SSD, VPS petit |
| Una comunitat amb centenars de milers de comentaris i fins a un milió  | 16 GB | 4 nuclis o més      | SSD NVMe, uns 20 GB per milió de comentaris | Ordinador de sobretaula, mini PC o VPS mitjà |

Les [aplicacions d’escriptori](#profiles-and-desktop-apps) executen el mateix node i la taula també val per a les comunitats que allotgen. Són recomanacions orientatives basades en les mesures següents, amb marge per al sistema operatiu i la primera publicació després de reiniciar, el moment de màxima càrrega.

## Per què és més lleuger que un node IPFS típic

El README de Kubo recomana almenys 6 GB de RAM i 2 nuclis. Bona part es destina a la DHT Amino per mantenir la taula de rutes i tornar a anunciar cada bloc desat. Kubo estima 1 GiB de RAM per cada 20 milions d’elements. Bitsocial prescindeix de la DHT.

- **Rastrejadors en lloc de la DHT.** Bitsocial configura Kubo per enviar consultes i anuncis de contingut només a rastrejadors HTTP (`bitsocial-cli` en porta sis per defecte). Els registres de comunitats viatgen per pubsub. No calen taules de rutes ni escombratges per renovar anuncis a la DHT. Els rastrejadors guarden els anuncis 24 hores i el node els renova. Vegeu el [protocol entre iguals](/peer-to-peer-protocol/).
- **Només text.** Cada publicació conté fins a 40 KB de text signat. Les imatges i vídeos són enllaços externs. El node no desa ni serveix fitxers multimèdia.
- **Només comunitats pròpies.** El node conserva les comunitats que allotja, no tota la xarxa. Cada comunitat fixa la seva [política de conservació](/content-persistence/) de publicacions antigues.
- **Neteja de pàgines.** Cada actualització reescriu les pàgines de la comunitat. Cada hora `bitsocial-cli` executa el recol·lector de deixalles de Kubo per eliminar les antigues.

## Mesures

Les recomanacions provenen del node principal de l’equip de Bitsocial i de la prova d’un tauler gran a [pkc-js](https://github.com/pkcprotocol/pkc-js), la biblioteca de protocol de cada node. Les dades de memòria i disc serveixen per estimar els requisits de Raspberry Pi, encara sense proves directes.

| Node                                                          | Memòria de Node.js                     | Memòria de Kubo | Disc                                                                |
| ------------------------------------------------------------- | -------------------------------------- | --------------- | ------------------------------------------------------------------- |
| Node principal, 75 comunitats, tres dies després de reiniciar | Uns 630 MB més uns 115 MB d’intercanvi | Uns 205 MB      | Sense mesurar                                                       |
| Prova, 2.000 fils i 62.298 comentaris, primera publicació     | Pic d’1,66 GB                          | Pic de 210 MB   | Sense mesurar                                                       |
| Prova, 33.000 fils i 1.020.719 comentaris, primera publicació | Pic de 6,4 GB                          | Pic de 914 MB   | SQLite 1,9 GB, repositori de Kubo fins a 15,5 GB abans de la neteja |

![Pic de memòria en publicar per primer cop — 62.298 comentaris (Node.js 1.66 GB, Kubo 210 MB), 1.020.719 comentaris (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

L’octubre de 2026, amb Kubo 0.43.1 i Node.js 22, els dos primers cicles de publicació van durar 19,7 i 3,7 segons amb 62.298 comentaris. Amb un milió van durar 18,9 minuts i uns 5 minuts. En arrencar, el node torna a afegir cada comentari a Kubo i reconstrueix totes les pàgines. Després d’aquest pic baixa el consum de memòria.

## CPU

Per a nodes petits n’hi ha prou amb dos nuclis de 64 bits perquè Kubo i Node.js treballen en paral·lel. Una CPU més ràpida redueix sobretot el temps fins que els lectors veuen les noves publicacions. Amb un milió de comentaris cada cicle va durar minuts. Per a aquesta mida convé un ordinador de sobretaula, mini PC o VPS en lloc d’una Raspberry Pi.

## Emmagatzematge

L’espai creix amb els comentaris desats.

- **SQLite.** Una base de dades per comunitat, uns 2 KB per comentari.
- **Kubo.** El repositori desa comentaris, pàgines actuals i pàgines anteriors fins a la propera neteja horària.

Calculeu uns 20 GB per milió de comentaris, pics inclosos. Un tauler que elimina fils antics, per defecte al cap de 48 hores a 5chan, ocupa poc fins i tot amb molta activitat.

Feu servir un SSD. Les contínues escriptures aleatòries petites de SQLite i Kubo són lentes a les microSD i les desgasten. En una Raspberry Pi connecteu un SSD USB 3 o arrenqueu des d’aquest disc. En una Pi 5 també podeu usar un HAT NVMe.

## Xarxa i disponibilitat

- **Amplada de banda.** Serveix qualsevol connexió permanent de banda ampla. El trànsit és text, amb publicacions signades, vots i pàgines de publicacions. Importa més la pujada perquè els lectors baixen les pàgines del node. Quan creix la comunitat, els lectors i els [seeders](/content-persistence/#who-keeps-posts-online) comparteixen la càrrega.
- **Disponibilitat.** Només un node en línia respon als reptes i accepta noves publicacions. Useu un equip sempre encès.
- **Accessibilitat.** Comproveu amb `bitsocial reachability status` (`bitsocial-cli` 0.19.123 o posterior) si els nodes d’escriptori i els navegadors s’hi poden connectar. `bitsocial reachability setup` redirigeix ports via UPnP darrere d’un encaminador i obté un certificat de confiança per als navegadors. Els seeders també permeten carregar al navegador comunitats darrere d’encaminadors domèstics.

## Sistema operatiu

- Linux, macOS o Windows de 64 bits. A la Raspberry Pi useu Raspberry Pi OS de 64 bits.
- Per instal·lar `bitsocial-cli` amb npm useu [una versió compatible de Node.js](https://github.com/bitsocialnet/bitsocial-cli#readme) (des de 22.23.5 a 22.x, des de 24.22.3 a 24.x o des de 26.15.1). La imatge Docker admet `linux/amd64` i `linux/arm64`. Vegeu [Bitsocial CLI](/developer-tools/cli/).

## Perfils i aplicacions d’escriptori {#profiles-and-desktop-apps}

- **Perfils.** Segons l’esborrany [BSIP-14](https://bsips.bitsocial.net/bsip-14/), un perfil és una comunitat normal on només publica l’autor. És la unitat mínima que es pot allotjar i correspon a la primera fila. Passar d’un RPC allotjat a un node de perfil propi en una Raspberry Pi és la [via de sortida](/flagship-bitsocial-app/#non-custodial-rpc) prevista per Bitsocial.
- **Aplicacions d’escriptori.** Les de 5chan i Seedit inclouen Kubo i executen el mateix node amb les mateixes rutes per rastrejadors. Comparteixen les comunitats que obriu mentre estan actives i necessiten una mica més de memòria que `bitsocial-cli` per a la finestra. La comunitat allotjada només està en línia amb l’aplicació oberta. Si altres en depenen, useu `bitsocial-cli` en un equip sempre encès.
