---
title: "Bitsocial e ZeroNet"
description: "Confronto tra ZeroNet con il suo forum ZeroTalk e Bitsocial su come i peer ospitano i contenuti, chi può pubblicare, come si limita lo spam e cosa succede quando il proprietario va offline."
---

# Bitsocial e ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) permette ai visitatori di un sito di scaricarne i file gli uni dagli altri e di fornirli a chi arriva dopo. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) è un forum basato su ZeroNet, con discussioni, risposte e voti positivi simili a quelli di [Seedit](/apps/seedit/).

Sia su ZeroTalk sia su Bitsocial i lettori possono contribuire a mantenere online una discussione. Cosa succede se il nodo del proprietario va offline? Su ZeroTalk gli autori già autorizzati possono continuare a pubblicare tramite altri peer. Su Bitsocial i lettori possono ancora distribuire copie, ma per le nuove risposte bisogna aspettare che torni online il nodo della comunità.

## Come funziona ZeroNet

- **Siti.** L'indirizzo di un sito deriva da una chiave pubblica. Il proprietario firma un file `content.json` che elenca i file del sito e i relativi hash. Prima di accettare un aggiornamento i peer verificano la firma e gli hash. ZeroNet usa i formati di Bitcoin per indirizzi e firme senza registrare siti o aggiornamenti sulla blockchain di Bitcoin. Vedi le [domande frequenti su ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Ricerca dei peer.** Il client ZeroNet locale chiede ai tracker BitTorrent quali peer distribuiscono il sito. Scarica i file da questi peer, li fornisce agli altri visitatori e recupera le modifiche man mano che il sito viene aggiornato. Il browser apre l'interfaccia web del client locale.
- **Più autori.** Il proprietario del sito può autorizzare altre chiavi a firmare file in determinate directory. Le [regole del sito per i contenuti degli utenti](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) possono imporre limiti ai nomi e alle dimensioni dei file, indicare quali emittenti di certificati accettare e bloccare singoli autori.
- **Post sul forum.** Su [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) ogni autore ha una directory con un file `data.json`. Quando qualcuno risponde, il suo client [scrive e pubblica l'aggiornamento](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). I peer possono verificare autonomamente la firma e il certificato dell'autore in base alle regole del forum.

## Le differenze

### Chi accetta una risposta

![ZeroTalk — Autore → File firmato → I peer verificano. Bitsocial — Autore → Risposta firmata → Il nodo verifica.](/img/diagrams/zeronet.svg)

Il proprietario di un forum ZeroTalk stabilisce le regole in anticipo. Una volta che l'autore ha ottenuto un certificato da un emittente accettato, né l'emittente né il proprietario del sito devono firmare ogni risposta. I peer che dispongono delle regole del sito possono accettare direttamente il nuovo file dell'autore. Il proprietario mantiene il controllo sulle modifiche al sito stesso, compresa la scelta degli emittenti di cui fidarsi.

Su Bitsocial l'autore firma la risposta e la invia al nodo della comunità. Il nodo verifica la pubblicazione, esegue la procedura di verifica prevista dalla comunità e decide se includere la risposta. Gli altri peer possono diffondere il risultato, ma distribuire i contenuti di una comunità non dà loro il diritto di accettare post per suo conto. Vedi [Protocollo peer-to-peer](/peer-to-peer-protocol/).

### Controllo dello spam

La [configurazione di esempio di ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) accetta certificati di `zeroid.bit` e `kxoid.bit` e assegna a ogni autore una quota predefinita di 20.000 byte. Le regole possono concedere più spazio a un singolo autore o escluderlo del tutto. Chi arriva per la prima volta ha bisogno di un emittente di cui il sito si fidi, anche se molti peer distribuiscono il forum. Altri siti ZeroNet possono adottare regole diverse.

Gli utenti di Bitsocial possono generare una coppia di chiavi in locale. Chi gestisce una comunità può eseguire il proprio codice prima di accettare un post. Ad esempio, una comunità può chiedere di risolvere un captcha a chi pubblica per la prima volta e risparmiarlo a chi ha già contribuito. Vedi [Verifiche antispam personalizzate](/custom-challenges/).

### Cosa rimane online

Un peer ZeroNet conserva una copia locale del sito, incluso il codice che lo visualizza. Un visitatore può riaprire offline le pagine scaricate. A un nuovo visitatore serve comunque un peer raggiungibile che disponga dei file.

In Bitsocial la comunità e l'app sono separate. [5chan](/apps/5chan/) e Seedit possono mostrare la stessa comunità con layout diversi. Se il nodo della comunità si ferma, i peer possono distribuire l'ultima versione pubblicata finché il relativo record firmato resta valido. Anche dopo la scadenza del record, chi conosce l'identificatore di contenuto di un post può ancora recuperarlo se un peer lo ha conservato. Vedi [Dove sono conservati i post e per quanto tempo](/content-persistence/).

### Browser

Nella configurazione abituale di ZeroNet, sul computer del visitatore gira un client separato. Le app Bitsocial possono eseguire un nodo peer-to-peer all'interno di una scheda del browser. Chi usa la versione desktop può anche contribuire a distribuire i contenuti delle comunità che legge. Vedi [Peer-to-peer nel browser](/browser-p2p/).

## Stato del progetto

L'[ultimo commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) sul branch predefinito del repository originale di ZeroNet risale al 25 gennaio 2021. Questo confronto riguarda quel client e l'esempio originale di ZeroTalk. I fork come [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) hanno una propria storia di sviluppo.

## Confronto

| Domanda                       | ZeroNet e ZeroTalk                                                                                            | Bitsocial                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Categoria                     | Siti web peer-to-peer, inclusi i forum                                                                        | Rete peer-to-peer di comunità                                                   |
| Identità                      | Chiavi del sito e, su ZeroTalk, chiavi certificate degli autori                                               | Coppie di chiavi Ed25519 per utenti e comunità                                  |
| Dove sono conservati i post   | Nei file degli autori copiati dai peer che distribuiscono il sito                                             | Sul nodo della comunità e sui peer che ne distribuiscono i contenuti            |
| Chi accetta i post            | Ogni peer verifica le regole firmate del sito                                                                 | Il nodo della comunità                                                          |
| Controllo dello spam          | Emittenti accettati, limiti sui file e ban su ZeroTalk                                                        | Ogni comunità sceglie le proprie verifiche                                      |
| Nodo del proprietario offline | Gli autori certificati possono ancora pubblicare tramite i peer                                               | I peer possono distribuire copie, ma i nuovi post devono aspettare              |
| Browser                       | Interfaccia web fornita da un client locale                                                                   | Nodo peer-to-peer in una scheda del browser                                     |
| Compromesso principale        | Si può continuare a pubblicare senza il proprietario, ma i nuovi arrivati dipendono da un emittente accettato | Verifiche flessibili su ogni post, ma il nodo della comunità deve essere online |
