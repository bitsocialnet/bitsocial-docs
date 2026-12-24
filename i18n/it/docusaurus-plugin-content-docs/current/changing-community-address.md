---
title: Cambiare l'indirizzo di una comunità
description: Cosa succede ai post esistenti e ai lettori quando una comunità riceve un nome, lo cambia o smette di usarlo.
---

# Cambiare l'indirizzo di una comunità

Cambiare l'indirizzo di una comunità non elimina i suoi post. Sostituire un nome con un altro, però, nasconde i post fatti con il vecchio nome. La comunità può quindi sembrare vuota anche se tutti i post sono ancora nel suo database.

L'indirizzo di una comunità è il suo nome, per esempio `cooking.bso`, oppure la sua chiave pubblica se non ha un nome. La chiave pubblica resta la stessa, qualunque sia il nome. Cambiare il nome e cambiare l'indirizzo sono la stessa operazione.

## Cosa succede ai post esistenti

| Modifica                                                        | Post fatti prima della modifica                                                               |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Aggiungere un primo nome: dalla chiave pubblica a `cooking.bso` | Restano visibili                                                                              |
| Sostituire il nome: da `cooking.bso` a `recipes.bso`            | I post scritti per `cooking.bso` vengono nascosti                                             |
| Tornare al vecchio nome: da `recipes.bso` a `cooking.bso`       | I post scritti per `cooking.bso` ritornano, quelli scritti per `recipes.bso` vengono nascosti |
| Togliere il nome: da `cooking.bso` alla chiave pubblica         | Restano visibili                                                                              |

I post nascosti non vengono più contati nemmeno nel numero di risposte e nelle statistiche della comunità. I post fatti prima che la comunità avesse un nome restano sempre visibili.

## Perché un nuovo nome nasconde i vecchi post

Ogni post porta la firma crittografica del suo autore, e la firma comprende il nome della comunità per cui è stato scritto. Le app rifiutano un post firmato per un nome quando compare in una comunità con un altro nome. Per questo il nodo della comunità lascia fuori quei post.

Il proprietario non può aggiornare i vecchi post, perché solo i loro autori possono firmarli. Se una comunità non ha un nome, non c'è nessun nome da confrontare, quindi le app controllano la sua chiave pubblica.

## Cosa succede ai lettori

- **Chi apre la comunità con il vecchio nome** non segue il cambiamento. La sua app rifiuta gli aggiornamenti che portano il nuovo nome, e non può pubblicare con il vecchio nome. Deve aprire la comunità con il nuovo nome o con la chiave pubblica.
- **Chi la apre con la chiave pubblica** segue il cambiamento automaticamente.

## Prima di cambiarlo

1. **Scegli presto il nome.** Aggiungere un primo nome è sicuro in qualsiasi momento. Sostituirlo nasconde tutti i post fatti con quel nome.
2. **Prima fai puntare il nuovo nome alla tua comunità.** Imposta il record `bitsocial` del nome sulla chiave pubblica della comunità. Finché il record non è corretto, nessuno può aprire la comunità con il nuovo nome.
3. **Annuncia il nuovo indirizzo** mentre le persone possono ancora leggere la comunità a quello vecchio.
4. **Resta proprietario del vecchio nome.** Ti serve se vuoi tornare indietro, e così nessun altro può usarlo per una comunità diversa.

La modifica si può fare sul nodo che ospita la comunità, oppure da un account con il ruolo `owner`. Vedi [Ruoli e permessi della comunità](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Se i tuoi post sono spariti

Se la comunità sembra vuota dopo un nuovo nome, ci sono due modi per far tornare i post:

- **Torna al vecchio nome.** I post fatti con quel nome riappaiono, e quelli fatti con il nome più recente vengono nascosti.
- **Togli il nome e usa la chiave pubblica.** I post fatti con tutti i nomi della comunità vengono mostrati insieme. Da quel momento bisogna aprire la comunità con la sua chiave pubblica.

## Passare da `.eth` a `.bso`

Questo è l'unico cambio di indirizzo che può portare all'eliminazione di post. In passato `cooking.eth` e `cooking.bso` erano trattati come lo stesso nome. Ora sono nomi separati, che possono avere proprietari diversi.

La prima volta che una comunità si avvia con pkc-js 0.0.169 o successivo, un aggiornamento del database, eseguito una sola volta, elimina per sempre i post scritti per qualsiasi nome `.eth` diverso dal nome attuale della comunità, insieme a tutte le loro risposte.

Il nodo elimina la propria copia di backup appena l'aggiornamento riesce. Per conservare una copia di quei post, ferma il nodo e copia tu stesso il database della comunità prima di aggiornare.

L'aggiornamento elimina anche le modifiche e le azioni di moderazione fatte con quei nomi, compresi i ban degli autori. Dopo l'aggiornamento controlla i ban e, se serve, applicali di nuovo.

I cambi di nome successivi non ripetono questa eliminazione.

## Riferimento tecnico

Le regole esatte, compresi i codici di errore e il modo in cui vengono controllati i record, sono nella documentazione di pkc-js su [nomi e indirizzi](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
