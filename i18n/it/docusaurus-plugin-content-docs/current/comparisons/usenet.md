---
title: "Bitsocial e Usenet"
description: "Confronto tra i newsgroup di Usenet e le comunità di Bitsocial su come creare un gruppo, moderare le risposte e mantenere online le discussioni quando un server si ferma."
---

# Bitsocial e Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) è una rete pubblica di discussione organizzata in gruppi tematici chiamati newsgroup. Due persone possono leggere la stessa discussione e rispondersi attraverso server di news diversi. Anche in un’app Bitsocial come [Seedit](/apps/seedit/) i lettori possono ottenere copie di una discussione da peer diversi.

La differenza emerge quando qualcuno risponde. In un newsgroup non moderato, più server possono accettare nuovi post in modo indipendente. Su Bitsocial ogni risposta viene inviata al nodo della comunità per l’approvazione.

## Come funziona Usenet

- **Newsgroup.** Il lettore si collega a un server di news e vede i gruppi che il server offre. I programmi di lettura e i server usano il [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) per scambiarsi i post, chiamati articoli.
- **Discussioni.** Ogni articolo ha un `Message-ID` univoco. L’[intestazione `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) di una risposta elenca gli identificatori degli articoli precedenti, così i programmi di lettura possono ricostruire la conversazione.
- **Distribuzione.** I server [inoltrano gli articoli](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) agli altri server interessati a quei gruppi. Un server può ricevere lo stesso articolo per più vie e usare il suo identificatore per scartare i duplicati.
- **Moderazione.** In un gruppo moderato, gli articoli vengono inviati a un [moderatore](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) per l’approvazione prima di essere distribuiti. I server possono anche filtrare gli articoli in locale, persino nei gruppi non moderati.

## Le differenze

### Creare un gruppo

Supponiamo che tu voglia creare un gruppo sulla riparazione di vecchie radio. Puoi aggiungerlo al tuo server di news. Un [messaggio di controllo `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) chiede agli altri server di crearlo a loro volta. Ogni gestore [decide se accogliere la richiesta](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Chi usa un server che non offre il gruppo deve trovare un altro modo per accedervi.

Su Bitsocial crei una [coppia di chiavi per la comunità](/identity-and-ownership/), avvii il nodo della comunità e ne condividi l’indirizzo. I lettori possono accedervi direttamente, anche se nessuna app la elenca in una [directory](/directories/).

### Chi può bloccare lo spam

![Gruppo non moderato — A mostra l’annuncio, B lo nasconde. Bitsocial — Nodo rifiuta l’annuncio, A senza annunci, B senza annunci.](/img/diagrams/usenet.svg)

Se un server Usenet filtra la pubblicità di un negozio di radio, i lettori di un altro server potrebbero ancora vederla. In un gruppo moderato, il moderatore può respingere l’annuncio prima che inizi a circolare.

Una comunità Bitsocial può eseguire una [verifica](/custom-challenges/) su ogni risposta, ad esempio un captcha per chi pubblica per la prima volta. Se il nodo rifiuta la risposta, questa non entra mai a far parte della discussione della comunità. I [moderatori](/local-moderation/) possono anche rimuovere i post in un secondo momento.

### Quando un server va offline

Se il tuo fornitore di accesso a Usenet chiude, puoi continuare a pubblicare tramite un altro server che offra il gruppo e consenta di scrivere. Nelle vecchie discussioni potrebbero mancare alcuni articoli. I server possono stabilire [periodi di conservazione](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) diversi per lo stesso gruppo.

Se il nodo di una comunità Bitsocial va offline, l’intera comunità passa in sola lettura. I peer possono [continuare a distribuire l’ultima versione](/content-persistence/) finché il relativo record firmato resta valido. Il proprietario può riavviare il nodo su un altro computer con la stessa chiave e gli stessi dati.

## Confronto

| Domanda                     | Usenet                                                                         | Bitsocial                                                                      |
| --------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Categoria                   | Newsgroup pubblici su server di news interconnessi                             | Rete peer-to-peer di comunità                                                  |
| Identità del gruppo         | Un nome condiviso tra server                                                   | Una coppia di chiavi della comunità                                            |
| Come trovare i gruppi       | Gruppi offerti dal server del lettore                                          | Indirizzi diretti e directory delle app                                        |
| Dove sono conservati i post | Copie sui server partecipanti                                                  | Sul nodo della comunità e sui peer che ne distribuiscono i contenuti           |
| Chi accetta le risposte     | I server che consentono di pubblicare, previa approvazione nei gruppi moderati | Il nodo della comunità                                                         |
| Controllo dello spam        | Filtri dei server e moderazione facoltativa del gruppo                         | Ogni comunità sceglie le proprie verifiche                                     |
| Interruzioni del servizio   | I lettori possono passare a un altro server che offre il gruppo                | I nuovi post devono aspettare che torni online il nodo della comunità          |
| Compromesso principale      | Più canali per pubblicare, ma i server possono mostrare cronologie diverse     | Regole di pubblicazione uniche, ma un nodo specifico deve essere raggiungibile |
