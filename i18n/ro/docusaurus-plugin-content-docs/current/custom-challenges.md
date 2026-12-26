---
title: Provocări personalizate anti-spam
description: "Cum pot comunitățile Bitsocial să îmbunătățească mereu verificările antispam și să le ceară mai puțin celor care postează."
---

# Provocări personalizate anti-spam

Apeși pe **Publică** și răspunsul apare. E posibil să fi trecut deja de o verificare antispam fără să vezi vreun CAPTCHA.

O **provocare** este verificarea pe care o face o comunitate înainte să accepte o postare, un răspuns sau un vot. **Fiecare comunitate poate folosi orice verificare pe care o poate programa.** Nodul ei poate verifica vechimea contului, reputația, adresa IP sau o listă de utilizatori autorizați. Poate cere un cod de invitație, o confirmare prin SMS, o plată mică sau dovada că deții un token. Poate și să combine verificările.

## Cum te poate scuti SpamBlocker de un pas

Să presupunem că te autentifici pentru a publica primul răspuns într-o comunitate care folosește [SpamBlocker](./anti-spam/spamblocker.md). Peste câteva minute răspunzi din nou. SpamBlocker verifică noul răspuns și poate refolosi autentificarea anterioară. Dacă e suficientă, poți continua conversația fără să ți se mai ceară nimic.

![SpamBlocker verifică ambele răspunsuri. Te autentifici pentru primul, iar următorul este acceptat fără alte solicitări.](/img/diagrams/spamblocker-replies.svg)

Comunitatea decide când să ceară o confirmare. O postare cu risc mic poate fi acceptată automat. Cine publică același link de mai multe ori într-un interval scurt ar putea fi nevoit să rezolve un CAPTCHA sau să se autentifice. Comunitatea poate respinge direct mesajele care par a fi spam. Regulile de conectare pot impune autentificarea chiar dacă scorul de risc este mic.

## Cine poate răspunde la postările tale?

Conform propunerii [BSIP-14](https://bsips.bitsocial.net/bsip-14/), profilul tău este o comunitate în care numai tu poți începe o discuție. În mod implicit, ceilalți nu pot răspunde acolo. Dacă activezi răspunsurile, **tu alegi cum le verifică profilul tău**.

În prezent, Seedit creează profiluri pe care poate publica numai proprietarul. Imaginează-ți două persoane care folosesc o aplicație ce permite răspunsuri pe profiluri. Maya folosește SpamBlocker ca să le permită participanților obișnuiți să răspundă fără să se autentifice din nou. Leo acceptă răspunsuri doar de la persoanele de pe lista lui de utilizatori autorizați. Fiecare își poate schimba regulile fără să îl afecteze pe celălalt.

Aceste reguli se aplică discuției de pe profilul tău. Dacă distribui acolo o copie a unei postări de pe un forum, discuția inițială rămâne supusă regulilor forumului.

## De ce trebuie să fie online nodul comunității

Orice nod poate distribui copii ale postărilor acceptate. Numai nodul comunității poate accepta una nouă. Dacă se deconectează, **publicarea se suspendă**. Un nod care are o copie a discuției nu are dreptul să omită verificarea sau să o înlocuiască cu una proprie.

Astfel, administratorul poate folosi informații private, cum ar fi istoricul încercărilor recente, fără să le comunice tuturor nodurilor. Fiecare comunitate decide în ce servicii are încredere și ce le cere autorilor.

![Același autor — Comunitatea A → Rezolvă captcha, Comunitatea B → Introdu un cod](/img/diagrams/custom-challenges.svg)

## În pas cu Web2

Când cei care trimit spam schimbă tactica, un site Web2 își poate schimba metoda de detectare. O comunitate Bitsocial are aceeași libertate. Poate începe să detecteze linkurile repetate și să le ceară doar autorilor postărilor suspecte să rezolve un CAPTCHA. Participanții obișnuiți pot reveni imediat la conversație.

[Protocolul](./layman-protocol-explanation.md) stabilește cum își trimit aplicația și comunitatea provocarea și răspunsul. Aplicația decide cum afișează provocarea. Administratorul poate îmbunătăți continuu codul care stabilește **când să ceară o confirmare**, fără să aștepte o actualizare a protocolului sau să le ceară altor comunități să adopte aceleași reguli.
