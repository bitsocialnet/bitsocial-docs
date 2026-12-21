---
title: Requisiti hardware
description: "Cosa serve per un nodo completo Bitsocial, da un profilo o poche bacheche su Raspberry Pi a una comunità con un milione di commenti."
---

# Requisiti hardware

Un nodo completo Bitsocial comprende due processi, un demone [Kubo](https://github.com/ipfs/kubo) (IPFS) e un processo Node.js che esegue il protocollo. Li avviano sia [`bitsocial-cli`](/developer-tools/cli/) sia le app desktop di [5chan](/apps/5chan/) e [Seedit](/apps/seedit/), per un profilo, poche bacheche o una grande comunità.

Consuma molto meno di un tipico nodo IPFS. I contenuti sono solo testuali, ogni nodo conserva solo le proprie comunità e i nodi si trovano tramite tracker HTTP anziché tramite la DHT di IPFS.

## Guida rapida

| Cosa ospita il nodo                                                  | RAM   | CPU             | Archiviazione                                 | Esempi                                         |
| -------------------------------------------------------------------- | ----- | --------------- | --------------------------------------------- | ---------------------------------------------- |
| Un [profilo](#profiles-and-desktop-apps) o poche piccole comunità    | 2 GB  | 2 core a 64 bit | 16 GB, preferibilmente SSD                    | Raspberry Pi 4 o 5 (almeno 2 GB), VPS minimo   |
| Decine di bacheche o una comunità con decine di migliaia di commenti | 4 GB  | 4 core          | SSD da 64 GB                                  | Raspberry Pi 5 (4 o 8 GB) con SSD, piccolo VPS |
| Una comunità con centinaia di migliaia di commenti fino a un milione | 16 GB | Almeno 4 core   | SSD NVMe, circa 20 GB per milione di commenti | Desktop, mini PC o VPS medio                   |

Le [app desktop](#profiles-and-desktop-apps) eseguono lo stesso nodo, quindi la tabella vale anche per le comunità che ospitano. Sono consigli basati sulle misure seguenti, con margine per il sistema operativo e la prima pubblicazione dopo un riavvio, il momento di massimo carico.

## Perché è più leggero di un tipico nodo IPFS

Il README di Kubo consiglia almeno 6 GB di RAM e 2 core. Gran parte serve alla DHT Amino per mantenere una tabella di instradamento e riannunciare ogni blocco salvato. Kubo stima circa 1 GiB di RAM ogni 20 milioni di elementi. Bitsocial non usa la DHT.

- **Tracker al posto della DHT.** Bitsocial configura Kubo per inviare ricerche e annunci solo ai tracker HTTP (`bitsocial-cli` ne include sei di serie). I record delle comunità viaggiano via pubsub. Non servono tabelle di instradamento né scansioni per ripubblicare sulla DHT. I tracker conservano gli annunci per 24 ore, quindi il nodo li rinnova. Vedi [Protocollo peer-to-peer](/peer-to-peer-protocol/).
- **Solo testo.** Un post contiene al massimo 40 KB di testo firmato. Immagini e video sono link esterni. Il nodo non archivia né distribuisce contenuti multimediali.
- **Solo le proprie comunità.** Il nodo conserva le comunità ospitate, non l’intera rete. Ogni comunità decide [quanto conservare i post](/content-persistence/).
- **Pulizia delle pagine.** Ogni aggiornamento riscrive le pagine della comunità. Ogni ora `bitsocial-cli` avvia la pulizia di Kubo per eliminare quelle vecchie.

## Misure

Le stime derivano dal nodo principale del team Bitsocial e dal test su una grande bacheca di [pkc-js](https://github.com/pkcprotocol/pkc-js), la libreria di protocollo usata da ogni nodo. Le indicazioni per Raspberry Pi si basano su memoria e disco, senza test diretti sul Pi.

| Nodo                                                               | Memoria Node.js                       | Memoria Kubo    | Disco                                                           |
| ------------------------------------------------------------------ | ------------------------------------- | --------------- | --------------------------------------------------------------- |
| Nodo principale, 75 comunità, tre giorni dopo il riavvio           | Circa 630 MB più circa 115 MB di swap | Circa 205 MB    | Non misurato                                                    |
| Test, 2.000 discussioni e 62.298 commenti, prima pubblicazione     | Picco di 1,66 GB                      | Picco di 210 MB | Non misurato                                                    |
| Test, 33.000 discussioni e 1.020.719 commenti, prima pubblicazione | Picco di 6,4 GB                       | Picco di 914 MB | SQLite 1,9 GB, archivio Kubo fino a 15,5 GB prima della pulizia |

![Picco di memoria alla prima pubblicazione — 62.298 commenti (Node.js 1.66 GB, Kubo 210 MB), 1.020.719 commenti (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

Nel test di ottobre 2026 con Kubo 0.43.1 e Node.js 22, con 62.298 commenti il primo ciclo di pubblicazione ha richiesto 19,7 secondi e il successivo 3,7 secondi. Con un milione di commenti sono serviti 18,9 minuti e circa 5 minuti. Dopo l’avvio il nodo reinserisce ogni commento in Kubo e ricostruisce tutte le pagine. Superato questo picco, l’uso di memoria cala.

## CPU

Bastano due core a 64 bit per piccoli nodi perché Kubo e Node.js lavorano in parallelo. Una CPU veloce riduce soprattutto il tempo prima che i lettori vedano i nuovi post. Con un milione di commenti ogni ciclo richiedeva minuti. Meglio un desktop, mini PC o VPS del Raspberry Pi per comunità così grandi.

## Archiviazione

Lo spazio cresce con i commenti conservati.

- **SQLite.** Un database per comunità, circa 2 KB per commento.
- **Kubo.** L’archivio contiene commenti, pagine attuali e pagine precedenti fino alla pulizia oraria.

Prevedi circa 20 GB per milione di commenti, picchi inclusi. Se si eliminano le vecchie discussioni (dopo 48 ore per impostazione predefinita su 5chan), anche una bacheca molto attiva resta piccola.

Usa un SSD. Le continue piccole scritture casuali di SQLite e Kubo sono lente sulle microSD e le usurano. Sul Raspberry Pi collega un SSD USB 3 o avvia il sistema da lì. Sul Pi 5 puoi usare un HAT NVMe.

## Rete e disponibilità

- **Banda.** Basta una connessione a banda larga sempre attiva. Viaggiano testi, post firmati, voti e pagine di post. Conta soprattutto la velocità in uscita perché i lettori scaricano le pagine dal nodo. Lettori e [seeder](/content-persistence/#who-keeps-posts-online) condividono il carico quando la comunità cresce.
- **Disponibilità.** Solo un nodo online risponde alle verifiche e accetta nuovi post. Usa una macchina sempre accesa.
- **Raggiungibilità.** Con `bitsocial reachability status` (`bitsocial-cli` 0.19.123 o successivo) verifica se nodi desktop e browser possono collegarsi. `bitsocial reachability setup` inoltra le porte tramite UPnP dietro un router e ottiene un certificato attendibile per i browser. Anche i seeder rendono accessibili da browser le comunità dietro router domestici.

## Sistema operativo

- Linux, macOS o Windows a 64 bit. Sul Raspberry Pi usa Raspberry Pi OS a 64 bit.
- Per installare `bitsocial-cli` con npm usa [una versione supportata di Node.js](https://github.com/bitsocialnet/bitsocial-cli#readme) (da 22.23.5 per 22.x, da 24.22.3 per 24.x o da 26.15.1). L’immagine Docker supporta `linux/amd64` e `linux/arm64`. Vedi [Bitsocial CLI](/developer-tools/cli/).

## Profili e app desktop {#profiles-and-desktop-apps}

- **Profili.** Secondo la bozza [BSIP-14](https://bsips.bitsocial.net/bsip-14/), un profilo è una normale comunità in cui pubblica solo l’autore. È l’unità minima ospitabile, quindi vale la prima riga della tabella. Passare da un RPC gestito al proprio nodo di profilo su Raspberry Pi è la [via d’uscita](/flagship-bitsocial-app/#non-custodial-rpc) prevista da Bitsocial.
- **App desktop.** Le app di 5chan e Seedit includono Kubo ed eseguono lo stesso nodo con gli stessi tracker. Condividono le comunità che apri mentre sono in esecuzione e richiedono un po’ più di memoria di `bitsocial-cli` per la finestra. Una comunità ospitata nell’app resta online solo finché questa è aperta. Se altri ci contano, usa `bitsocial-cli` su una macchina sempre accesa.
