---
title: "Bitsocial e Freenet"
description: "Confronto tra Freenet con la sua app di chat River e Bitsocial su hosting, moderazione, privacy e chi può accettare messaggi quando il creatore di una stanza è offline."
---

# Bitsocial e Freenet

[Freenet](https://freenet.org/) è una rete peer-to-peer per eseguire applicazioni. Nella sua app di chat di gruppo, [River](https://github.com/freenet/river), ogni stanza ha un proprietario, dei membri e delle regole. I peer di Freenet conservano i dati della stanza e verificano i nuovi messaggi, così i membri possono continuare a parlare quando il creatore è offline. Anche su Bitsocial molti peer possono distribuire i post di una comunità, ma solo il nodo della comunità stessa può accettarne uno nuovo. **Bitsocial ha fatto questa scelta per consentire a ogni comunità di eseguire qualsiasi controllo antispam che si possa programmare.**

![Su River i peer verificano i messaggi anche quando il proprietario è offline. Su Bitsocial è il nodo della comunità a eseguire i controlli scelti. Se si ferma, si può ancora leggere dai peer ma non si può pubblicare.](/img/diagrams/freenet.svg)

Due progetti hanno usato il nome Freenet. Questa pagina riguarda la rete inizialmente chiamata Locutus, che ha preso il nome di Freenet nel 2023. La precedente rete per la pubblicazione anonima continua a esistere come [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Come funziona Freenet

- **Contratti.** Un'app definisce i propri dati e le regole per modificarli in un piccolo programma WebAssembly chiamato contratto. I peer che conservano le copie eseguono lo stesso codice per verificare e integrare gli aggiornamenti. Freenet non usa una blockchain e per modificare una stanza non serve il consenso del resto della rete. Vedi [Come funziona River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Stanze.** Ogni stanza di River ha un proprio contratto. Contiene le impostazioni firmate dal proprietario, l'elenco dei membri, i ban e un numero limitato di messaggi recenti. I [controlli sui messaggi](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) verificano ogni messaggio tramite la chiave dell'autore. Ogni utente ha un'identità distinta in ciascuna stanza.
- **Accesso.** I membri possono invitare altre persone. I proprietari di stanze pubbliche possono anche abilitare l'[accesso libero](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Chi arriva può quindi presentare una proof of work per essere ammesso in via provvisoria. La stanza limita il numero di autori provvisori e di relativi messaggi che conserva.
- **Moderazione.** Gli inviti formano un albero con il proprietario in cima. Se un membro invita un amico che a sua volta invita altre due persone, il primo membro può bandire chiunque dei tre. River chiama questo sistema [moderazione basata sull'albero degli inviti](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Le differenze

### Cosa succede quando chi ospita la stanza va offline

Immaginiamo che il creatore di una stanza spenga il portatile per il fine settimana. Chi è già membro della stanza su River può ancora inviare messaggi. Finché i peer conservano i dati della stanza, possono verificare la firma del membro e applicare le regole in autonomia. Per modificare un'impostazione riservata al proprietario serve comunque la sua firma.

Anche su Bitsocial il proprietario può lasciare spento il portatile se esegue il nodo della comunità altrove. Se il nodo stesso si ferma, la comunità passa in sola lettura. I peer possono continuare a distribuire l'ultima versione pubblicata finché il relativo record firmato è valido. Non possono rinnovare il record né accettare risposte. Vedi [Dove sono conservati i post e per quanto tempo](/content-persistence/).

### Chi può cambiare le regole di pubblicazione

Il proprietario di una stanza su River può modificare le impostazioni previste dal contratto, come il numero di messaggi recenti da conservare. Aggiungere una nuova modalità di ammissione dei membri è un cambiamento più impegnativo. Ogni peer che convalida la stanza deve poter controllare le stesse prove, quindi il contratto deve definire come verificarle.

Chi gestisce una comunità Bitsocial può cambiare la [verifica](/custom-challenges/) sul proprio nodo. Per esempio, [SpamBlocker](../anti-spam/spamblocker.md) può lasciar passare una risposta senza interrompere la conversazione e chiedere un CAPTCHA a chi pubblica di continuo lo stesso link. Il servizio può cambiare il modo in cui riconosce lo spam senza che ogni peer debba saper calcolare il punteggio.

**Perché sospendere la pubblicazione quando il nodo è offline?** Un peer può verificare la firma del post di ieri. Non può sapere se la risposta di oggi supera un controllo antispam privato. Anche un'app su Freenet potrebbe richiedere l'approvazione firmata di un servizio, ma quel servizio dovrebbe essere online per rilasciare ogni nuova approvazione.

Così le comunità Bitsocial possono stare al passo con il Web2 anche quando cambiano le tattiche di chi invia spam. Ogni operatore può affinare i controlli e chiedere meno passaggi a chi pubblica in buona fede senza aspettare un aggiornamento del protocollo.

### Chi decide quali risposte compaiono sul tuo profilo?

Su River, i peer possono verificare se il messaggio di un membro rispetta le regole della stanza. Su Bitsocial, anche il profilo di una sola persona può essere una comunità. Secondo la bozza di [BSIP-14](https://bsips.bitsocial.net/bsip-14/), se abiliti le risposte sul tuo profilo, sei tu a scegliere i controlli. Il nodo del tuo profilo può accettare risposte anche quando il tuo telefono è spento. Se quel nodo va offline, nessuno può aggiungere una risposta.

### Adesione e privacy

Chiunque conosca l'indirizzo di una stanza pubblica di River può leggerne i messaggi. Per scrivere bisogna essere ammessi. In una stanza privata River cifra i messaggi, il nome della stanza e gli pseudonimi dei membri. I peer che conservano la stanza possono comunque vedere il numero di membri, chi ha invitato chi e l'orario approssimativo di invio dei messaggi. Vedi il [modello di privacy di River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Le comunità di Bitsocial sono pubbliche. Un lettore può iscriversi tramite un'app senza entrare in un elenco di membri e un autore può provare a pubblicare subito. Anche una comunità che consente di scrivere solo agli autori autorizzati rende i post accettati leggibili da tutti. Il proprietario assegna i [ruoli di moderazione](/local-moderation/) indipendentemente da chi ha invitato una persona nella comunità.

### Browser

L'interfaccia web di River può collegarsi a un [peer Freenet locale](https://freenet.org/quickstart/). La [demo online](https://freenet.org/try/) evita l'installazione usando un peer gestito dal team di Freenet. In questo caso il gestore ospita anche la sessione dell'utente.

Un'app Bitsocial può eseguire il peer in una normale scheda del browser. Può recuperare i post da altri peer e pubblicare direttamente nella comunità tramite pubsub. Vedi [Peer-to-peer nel browser](/browser-p2p/).

## Confronto

| Domanda                       | Freenet e River                                                                            | Bitsocial                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| Categoria                     | Piattaforma peer-to-peer per applicazioni con un'app di chat di gruppo                     | Rete peer-to-peer di comunità                                                             |
| Identità                      | Una chiave distinta per ogni membro in ciascuna stanza di River                            | Coppie di chiavi degli utenti utilizzabili in più comunità                                |
| Dove sono conservati i post   | Nei dati della stanza replicati dai peer Freenet, che includono i messaggi recenti         | Sul nodo della comunità e sui peer che ne distribuiscono i contenuti                      |
| Chi accetta gli aggiornamenti | I peer che eseguono il contratto della stanza                                              | Il nodo della comunità                                                                    |
| Creatore offline              | I membri possono continuare a chattare finché i peer ospitano la stanza                    | Si può continuare a pubblicare se il nodo della comunità resta online                     |
| Controllo dello spam          | Inviti o proof of work e limiti per i membri provvisori                                    | Ogni comunità sceglie le proprie verifiche                                                |
| Moderazione                   | I membri possono bandire chiunque nel proprio ramo dell'albero degli inviti                | I proprietari assegnano i ruoli di moderazione                                            |
| Privacy                       | Stanze pubbliche e stanze private cifrate                                                  | Comunità pubbliche                                                                        |
| Browser                       | Interfaccia web collegata a un peer locale o remoto gestito da terzi                       | Nodo peer-to-peer in una scheda del browser                                               |
| Compromesso principale        | Non serve un host dedicato alla stanza, ma i peer devono poter verificare le stesse regole | Verifiche personalizzate su ogni post, ma la comunità ha bisogno di un nodo raggiungibile |
