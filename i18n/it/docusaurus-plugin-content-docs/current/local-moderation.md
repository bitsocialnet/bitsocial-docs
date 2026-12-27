---
title: Moderazione locale, non divieti globali
description: Cosa significa Bitsocial quando afferma che la moderazione rimane locale.
---

# Moderazione locale, non divieti globali

Bitsocial non è esente da moderazione. Si tratta di moderazione senza un super amministratore a livello di protocollo.

I proprietari della community stabiliscono comunque le regole per i propri spazi. Le app decidono comunque cosa indicizzare, classificare o evidenziare. Ciò che Bitsocial non include è un'autorità globale che può confiscare una comunità o cancellare un'identità dalla rete stessa.

Per una guida più ampia in inglese semplice su proprietà della comunità, pubblicazione, sfide e firme dei moderatori, leggi [Una spiegazione completa per i non addetti ai lavori del protocollo Bitsocial](./layman-protocol-explanation.md).

## Come funziona la moderazione

- Il proprietario di una comunità può moderare quella comunità
- Un'app può scegliere cosa indicizzare o mostrare
- Un utente può spostarsi in un'altra comunità o in un'altra app

Se un'app ti filtra, un'altra app può comunque scegliere di mostrartelo. Se una comunità ti rifiuta, un'altra comunità può accettarti oppure puoi crearne una tua.

![Un post pubblicato — App A → Post filtrato, App B → Post visibile](/img/diagrams/local-moderation.svg)

## Ruoli e permessi della comunità

I valori `owner`, `admin` e `moderator` in `community.roles` concedono permessi effettivi nella singola comunità. In pkc-js 0.0.101 il nodo verifica così le pubblicazioni firmate ricevute via pubsub.

| Azione                                                                                            | Moderatore | Amministratore | Proprietario |
| ------------------------------------------------------------------------------------------------- | ---------- | -------------- | ------------ |
| Moderare i contenuti, ad esempio rimuovere post, bloccare discussioni e approvare post in sospeso | Sì         | Sì             | Sì           |
| Modificare proprietà pubbliche come titolo, descrizione, regole e funzionalità                    | No         | Sì             | Sì           |
| Cambiare `community.roles`                                                                        | No         | No             | Sì           |
| Modificare il vecchio campo `address`                                                             | No         | No             | Sì           |
| Modificare le impostazioni private `community.settings`, inclusa la configurazione delle sfide    | No         | No             | No           |

Per la moderazione si usa `createCommentModeration()`, per le modifiche pubbliche alla comunità `createCommunityEdit()`. Entrambe sono pubblicazioni firmate e seguono lo scambio di sfide della comunità. Il ruolo non esenta automaticamente dalle sfide, ma il gestore del nodo può configurare eccezioni per ruoli specifici.

Si autentica chi firma la pubblicazione. Il ruolo può essere associato a un indirizzo dell’autore derivato dalla chiave o a un dominio. Il dominio deve corrispondere al nome dichiarato dall’autore e risolversi nella chiave di firma. Dichiarare un indirizzo non basta per ottenerne i permessi.

### Ruoli pubblici e controllo dell’hosting

Le impostazioni private `community.settings` si modificano con `community.edit()` sul nodo ospitante, in locale o tramite accesso RPC privilegiato al nodo. Includono la configurazione effettiva delle sfide. Il record pubblico `community.challenges` descrive solo le sfide configurate. Nemmeno un account `owner` può pubblicare via pubsub una modifica alle impostazioni private.

Il ruolo `owner` da solo non fornisce la chiave privata della comunità né accesso al nodo ospitante. Anche avviare, arrestare o eliminare la comunità ospitata compete alla gestione del nodo. I poteri di modifica locale del gestore sono indipendenti dalla voce dell’account selezionato in `community.roles`. Per il controllo delle chiavi vedi [Identità e proprietà della comunità](./identity-and-ownership.md).

La restrizione al proprietario riguarda campi specifici, non tutte le modifiche potenzialmente distruttive. In 0.0.101 il controllo esplicito copre `roles` e il vecchio `address`, ma non il più recente campo pubblico `name`. Non garantisce che ogni proprietà relativa all’identità sia riservata al proprietario.

### Implementazione e storia

I [controlli dei permessi di pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) e i [test di modifica della comunità](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) definiscono questi limiti. I [test di dicembre 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) di Rinse12 distinguevano già i tre ruoli. Rinse12 ha confermato nell’[issue n. 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) di aver implementato le modifiche da remoto.

## Cosa evita Bitsocial

Bitsocial evita il familiare punto di strozzatura della piattaforma in cui un'azienda controlla:

- il grafico sociale
- il database di moderazione
- la superficie di scoperta
- lo spazio dei nomi dell'account

Quel punto centrale è ciò che trasforma una decisione sulla politica del prodotto in una decisione divieto a livello di rete.

## Il compromesso pratico

La moderazione locale non significa che tutte le app sembreranno identiche. Significa che le conseguenze della moderazione rimangono limitate:

- le regole della comunità si applicano all'interno di quella comunità
- le regole dell'app si applicano all'interno di quell'app
- né diventano automaticamente legge del protocollo

Questo è ciò che "no global bans" sta cercando di preservare.
