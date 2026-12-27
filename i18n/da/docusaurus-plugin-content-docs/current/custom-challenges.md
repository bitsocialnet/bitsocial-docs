---
title: Brugerdefinerede anti-spam udfordringer
description: "Sådan kan fællesskaber på Bitsocial løbende forbedre spamkontrollen og gøre det lettere at skrive indlæg."
---

# Brugerdefinerede anti-spam udfordringer

Du trykker på **Udgiv**, og dit svar går igennem. Måske har du lige bestået en spamkontrol uden at se en CAPTCHA.

En **udfordring** er den kontrol, et fællesskab udfører, før det godkender et indlæg, et svar eller en stemme. **Hvert fællesskab kan bruge enhver kontrol, det kan programmere.** Noden kan tjekke kontoens alder, omdømme, IP-adresse eller en liste over godkendte brugere. Den kan bede om en invitationskode, bekræftelse via sms, en mindre betaling eller bevis på, at du ejer et token. Den kan også kombinere flere kontroller.

## Sådan kan SpamBlocker spare dig for et trin

Forestil dig, at du logger ind for at skrive dit første svar i et fællesskab, der bruger [SpamBlocker](./anti-spam/spamblocker.md). Et par minutter senere svarer du igen. SpamBlocker tjekker det nye svar og kan genbruge dit tidligere login. Hvis det er nok, kan du fortsætte samtalen uden at blive bedt om mere.

![SpamBlocker tjekker begge svar. Du logger ind ved det første, og det næste går igennem uden ekstra trin.](/img/diagrams/spamblocker-replies.svg)

Fællesskabet vælger, hvornår det skal bede om bekræftelse. Et indlæg med lav risiko kan gå igennem automatisk. En person, der deler det samme link flere gange i træk, skal måske løse en CAPTCHA eller logge ind. Fællesskabet kan afvise sandsynlig spam med det samme. Regler for forbindelsen kan også kræve login, selv når risikoscoren er lav.

## Hvem kan svare på dine indlæg?

Ifølge udkastet til [BSIP-14](https://bsips.bitsocial.net/bsip-14/) er din profil et fællesskab, hvor kun du kan starte en tråd. Som standard kan andre ikke svare der. Hvis du åbner for svar, **vælger du selv, hvordan din profil kontrollerer dem**.

Seedit opretter i øjeblikket profiler, hvor kun ejeren kan skrive. Forestil dig to personer, der bruger en app, som understøtter svar på profiler. Maya bruger SpamBlocker, så faste deltagere kan svare uden at skulle logge ind igen. Leo tager kun imod svar fra personer på sin liste over godkendte brugere. Begge kan ændre deres egne regler, uden at det påvirker den anden.

Reglerne gælder for samtalen på din profil. Hvis du deler en kopi af et forumindlæg der, følger den oprindelige tråd stadig forummets regler.

## Hvorfor fællesskabets node skal være online

Noder kan dele kopier af godkendte indlæg. Kun fællesskabets egen node kan godkende nye. Går den offline, **sættes nye indlæg på pause**. En node med en kopi af samtalen har ikke lov til at springe kontrollen over eller erstatte den med sin egen.

Det giver den, der driver fællesskabet, mulighed for at bruge private oplysninger som en oversigt over de seneste forsøg uden at dele dem med alle noder. Hvert fællesskab vælger selv, hvilke tjenester det stoler på, og hvad det kræver af skribenterne.

![Samme forfatter — Fællesskab A → Løs en captcha, Fællesskab B → Indtast kode](/img/diagrams/custom-challenges.svg)

## At holde trit med Web2

Når spammere skifter taktik, kan et Web2-site ændre måden, det opdager dem på. Et fællesskab på Bitsocial har samme frihed. Det kan begynde at tjekke for gentagne links og kun bede dem, der skriver mistænkelige indlæg, om at løse en CAPTCHA. Faste deltagere kan vende direkte tilbage til samtalen.

[Protokollen](./layman-protocol-explanation.md) definerer, hvordan appen og fællesskabet udveksler en udfordring og et svar. Appen bestemmer, hvordan udfordringen vises. Operatøren kan løbende forbedre den kode, der afgør, **hvornår der skal spørges**, uden at vente på en protokolopdatering eller bede andre fællesskaber om at indføre samme regler.
