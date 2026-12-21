---
title: "Bitsocial e Aether"
description: "Confronto tra le bacheche di discussione peer-to-peer di Aether e Bitsocial su elezione dei moderatori, filtri locali, proof of work e durata dei post online."
---

# Bitsocial e Aether

[Aether](https://getaether.net/) è un'app di discussione peer-to-peer con bacheche tematiche, conversazioni strutturate in thread e voti. Come [Seedit](/apps/seedit/), permette di avviare una comunità senza dover chiedere al gestore di una piattaforma uno spazio per ospitarla.

Le decisioni dei moderatori hanno effetti diversi nei due sistemi. Su Aether due persone possono avere la stessa copia di una discussione e scegliere di nascondere risposte diverse. Su Bitsocial il nodo della comunità decide fin dall'inizio quali risposte entrano a far parte della discussione.

## Come funziona Aether

- **Replica.** I peer di Aether cercano di conservare una copia dei testi recenti della rete, compresi i post di bacheche che il lettore non ha mai aperto. Quando si connettono si scambiano le modifiche. Ogni client usa questi dati condivisi per costruire la propria vista delle bacheche e delle discussioni. Vedi la [panoramica tecnica di Aether](https://getaether.net/docs/tech/).
- **Identità e spam.** Gli utenti firmano i propri contributi con una coppia di chiavi. Ogni modifica, anche un voto, è accompagnata da una proof of work basata su Hashcash. Il mittente impiega tempo di calcolo per produrla e i peer la verificano prima di accettare la modifica.
- **Conservazione.** Per la cronologia di rete e quella locale il client [prevede di default 180 giorni](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88). Quando raggiunge il limite di tempo o di spazio, un peer inizia a scartare i contenuti a partire da quelli la cui ultima attività risale a più tempo fa.
- **Moderazione.** Chi crea una bacheca può nominare dei moderatori. Le loro azioni compaiono in un registro pubblico e ogni lettore può disattivare un moderatore in locale. Nel [modello di moderazione di Aether](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) le scelte del lettore hanno la precedenza sulle impostazioni predefinite della bacheca.

## Le differenze

### Cosa succede quando un moderatore rimuove una risposta

![Aether — Sceglie chi legge (A vede la risposta, B la nasconde). Bitsocial — Rimozione accolta (A vede la rimozione, B vede la rimozione).](/img/diagrams/aether.svg)

Supponiamo che un moderatore rimuova una risposta perché fuori tema. Aether distribuisce l'azione di moderazione insieme alla discussione. Per chi si fida di quel moderatore la risposta risulta nascosta. Chi lo ha disattivato può ancora vederla nella propria copia. Entrambi possono continuare a frequentare la stessa bacheca.

Su Bitsocial il nodo della comunità verifica la richiesta firmata dal moderatore in base ai ruoli assegnati dal proprietario. Se il nodo accetta la rimozione, la comunità pubblica la modifica per tutti. Chi ha salvato la risposta originale potrebbe averne ancora una copia. Ogni app può anche filtrare ciò che mostra. Vedi [Moderazione locale](/local-moderation/).

### Chi sceglie i moderatori

Le [regole elettorali di Aether](https://getaether.net/docs/faq/voting_and_elections/) descrivono una votazione continua. Chi contribuisce può votare per aggiungere o rimuovere un moderatore. I voti sono pubblici e valgono sei mesi. Il risultato determina l'impostazione predefinita per chi non ha espresso una scelta personale. La [scheda Elezioni nel codice sorgente pubblicato del client](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) mostra ancora un segnaposto. Le domande frequenti descrivono la procedura di voto prevista, ma quella versione della scheda non consente di votare.

Su Bitsocial il proprietario sceglie i moderatori della propria comunità. Due comunità con gruppi di moderazione diversi possono contendersi lo stesso argomento nella [directory](/directories/) di un'app. Se un'altra comunità si aggiudica il percorso `/s/funny` su Seedit, i nuovi visitatori arrivano lì. La comunità precedente mantiene i propri moderatori, post e indirizzo.

### Dove viene bloccato lo spam

Aether rende costosa la pubblicazione in massa richiedendo lavoro di calcolo per ogni modifica. Una volta che un post supera i controlli della rete, i peer possono copiarlo anche se i loro lettori lo nascondono. In Bitsocial ogni comunità può eseguire una [verifica](/custom-challenges/) diversa prima che un post entri nel suo feed. Una può richiedere un captcha, un'altra controllare un elenco di utenti autorizzati. I post rifiutati restano esclusi dai dati pubblicati dalla comunità.

### Cosa deve conservare ogni lettore

La replica su vasta scala di Aether permette al lettore di aprire un'altra bacheca usando dati già presenti sul disco. Significa anche che una nuova installazione deve recuperare le attività di molte più bacheche di quelle a cui il lettore è iscritto.

Un client Bitsocial recupera le comunità e le discussioni che il lettore apre. I contenuti vengono forniti dal nodo della comunità e dai peer che li distribuiscono. Ogni comunità decide per quanto tempo conservarli, quindi una bacheca di immagini con post effimeri e un forum con anni di cronologia possono usare lo stesso protocollo. Per pubblicare nuovi post il nodo della comunità deve essere raggiungibile. Vedi [Dove sono conservati i post e per quanto tempo](/content-persistence/).

## Stato del progetto

L'ultima voce del [registro delle modifiche del client desktop](https://getaether.net/docs/changelog/) di Aether è `2.0.0.dev.15` e risale a novembre 2020. L'[ultimo commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) sul branch predefinito del client originale risale a luglio 2021. Non si sa quanti peer si scambino ancora post.

## Confronto

| Domanda                | Aether                                                                                                   | Bitsocial                                                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Categoria              | App di discussione peer-to-peer                                                                          | Rete peer-to-peer di comunità                                                                        |
| Identità               | Coppie di chiavi degli utenti                                                                            | Coppie di chiavi Ed25519 per utenti e comunità                                                       |
| Cosa conserva un peer  | Testi recenti delle varie bacheche                                                                       | Contenuti delle comunità che legge o contribuisce a distribuire                                      |
| Pubblicazione          | I peer si scambiano direttamente le modifiche firmate                                                    | Il nodo della comunità accetta o rifiuta ogni post                                                   |
| Controllo dello spam   | Proof of work per ogni modifica                                                                          | Verifiche scelte da ciascuna comunità                                                                |
| Moderazione            | Azioni pubbliche che i lettori possono ignorare in locale                                                | I proprietari assegnano i ruoli e il nodo della comunità applica le decisioni                        |
| Conservazione          | 180 giorni di default, entro i limiti locali                                                             | Ogni comunità stabilisce la propria politica                                                         |
| Browser                | Client desktop con peer integrato                                                                        | Nodo peer-to-peer in una scheda del browser                                                          |
| Compromesso principale | I lettori possono scegliere i moderatori, ma i peer copiano anche discussioni estranee ai loro interessi | I lettori scaricano i contenuti in modo selettivo, ma i nuovi post dipendono dal nodo della comunità |
