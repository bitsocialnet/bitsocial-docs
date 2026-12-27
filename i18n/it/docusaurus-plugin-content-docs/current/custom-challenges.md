---
title: Sfide anti-spam personalizzate
description: "Come le comunità Bitsocial possono migliorare i controlli antispam e semplificare la vita a chi pubblica."
---

# Sfide anti-spam personalizzate

Tocchi **Pubblica** e la risposta passa. Potresti aver appena superato un controllo antispam senza vedere un solo CAPTCHA.

Una **sfida** è il controllo che una comunità esegue prima di accettare un post, una risposta o un voto. **Ogni comunità può eseguire qualsiasi controllo che si possa programmare.** Il suo nodo può verificare l'età dell'account, la reputazione, l'indirizzo IP o la presenza in un elenco di utenti autorizzati. Può chiedere un codice d'invito, una verifica via SMS, un piccolo pagamento o una prova del possesso di un token. Può anche combinare più controlli.

## Come SpamBlocker può risparmiarti un passaggio

Supponiamo che tu abbia effettuato l'accesso per pubblicare la prima risposta in una comunità che usa [SpamBlocker](./anti-spam/spamblocker.md). Qualche minuto dopo rispondi di nuovo. SpamBlocker controlla la nuova risposta e può riutilizzare l'accesso precedente. Se è sufficiente, puoi continuare la conversazione senza dover fare altro.

![SpamBlocker controlla entrambe le risposte. Per la prima accedi, la successiva passa senza altre richieste.](/img/diagrams/spamblocker-replies.svg)

La comunità sceglie quando chiedere una verifica. Un post a basso rischio può passare automaticamente. A chi pubblica lo stesso link più volte in pochi secondi potrebbe essere chiesto di risolvere un CAPTCHA o di accedere. La comunità può respingere subito i post che ritiene molto probabilmente spam. Le regole sulla connessione possono richiedere l'accesso anche con un punteggio di rischio basso.

## Chi può rispondere ai tuoi post?

Secondo la bozza di [BSIP-14](https://bsips.bitsocial.net/bsip-14/), il tuo profilo è una comunità in cui solo tu puoi aprire una discussione. Per impostazione predefinita, gli altri non possono rispondere sul tuo profilo. Se abiliti le risposte, **decidi tu come il tuo profilo le controlla**.

Al momento Seedit crea profili su cui solo il proprietario può pubblicare. Immagina due persone che usano un'app che permette di rispondere ai post sui profili. Maya usa SpamBlocker per permettere a chi partecipa abitualmente di rispondere senza dover accedere di nuovo. Leo accetta risposte solo da chi è nel suo elenco di utenti autorizzati. Ciascuno può cambiare le proprie regole senza influire sull'altro.

Queste regole valgono per la discussione sul tuo profilo. Se vi condividi una copia di un post di un forum, la discussione originale continua a seguire le regole del forum.

## Perché il nodo della comunità deve essere online

I peer possono distribuire copie dei post accettati. Solo il nodo della comunità può accettare un nuovo post. Se va offline, **la pubblicazione si ferma**. Chi ha una copia della discussione non è autorizzato a saltare la verifica o a sostituirla con una propria.

Questa scelta consente di usare informazioni riservate, come la cronologia dei tentativi recenti, senza condividerle con ogni peer. Ogni comunità decide di quali servizi fidarsi e cosa chiedere a chi pubblica.

![Stesso autore — Comunità A → Risolvi un captcha, Comunità B → Inserisci un codice](/img/diagrams/custom-challenges.svg)

## Stare al passo con il Web2

Quando chi invia spam cambia tattica, un sito Web2 può cambiare il modo in cui lo riconosce. Una comunità Bitsocial ha la stessa libertà. Può iniziare a rilevare i link ripetuti e chiedere un CAPTCHA solo a chi pubblica post sospetti. Gli utenti abituali possono continuare subito a conversare.

Il [protocollo](./layman-protocol-explanation.md) definisce come l'app e la comunità si scambiano la sfida e la risposta. L'app decide come presentare la sfida. Chi gestisce la comunità può continuare a migliorare il codice che decide **quando chiedere una verifica**, senza attendere aggiornamenti del protocollo o chiedere ad altre comunità di adottare le stesse regole.
