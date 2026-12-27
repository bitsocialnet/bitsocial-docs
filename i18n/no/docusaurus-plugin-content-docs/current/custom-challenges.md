---
title: Tilpassede utfordringer mot spam
description: "Hvordan fellesskap på Bitsocial kan fortsette å forbedre spamkontrollen og samtidig gjøre det enklere å skrive innlegg."
---

# Tilpassede utfordringer mot spam

Du trykker på **Publiser**, og svaret ditt går gjennom. Kanskje du nettopp besto en spamkontroll uten å se en CAPTCHA.

En **utfordring** er kontrollen et fellesskap utfører før det godtar et innlegg, et svar eller en stemme. **Hvert fellesskap kan bruke enhver kontroll det kan programmere.** Noden kan sjekke hvor gammel kontoen er, omdømmet, IP-adressen eller en liste over godkjente brukere. Den kan be om en invitasjonskode, SMS-bekreftelse, en liten betaling eller bevis på at du eier et token. Den kan også kombinere flere kontroller.

## Slik kan SpamBlocker spare deg for et steg

Tenk deg at du logger inn for å skrive ditt første svar i et fellesskap som bruker [SpamBlocker](./anti-spam/spamblocker.md). Noen minutter senere svarer du igjen. SpamBlocker sjekker det nye svaret og kan bruke den forrige innloggingen din på nytt. Hvis det holder, kan du fortsette samtalen uten å bli bedt om noe mer.

![SpamBlocker sjekker begge svarene. Du logger inn for det første, og det neste går gjennom uten ekstra steg.](/img/diagrams/spamblocker-replies.svg)

Fellesskapet bestemmer når det skal be om bekreftelse. Et innlegg med lav risiko kan gå gjennom automatisk. Den som legger ut samme lenke flere ganger på kort tid, må kanskje løse en CAPTCHA eller logge inn. Fellesskapet kan avvise sannsynlig spam med en gang. Reglene for ulike tilkoblinger kan kreve innlogging selv når risikopoengene er lave.

## Hvem kan svare på innleggene dine?

Ifølge utkastet til [BSIP-14](https://bsips.bitsocial.net/bsip-14/) er profilen din et fellesskap der bare du kan starte en tråd. Som standard kan ikke andre svare der. Hvis du åpner for svar, **velger du selv hvordan profilen din kontrollerer dem**.

Seedit oppretter for tiden profiler der bare eieren kan publisere. Se for deg to personer som bruker en app som støtter svar på profiler. Maya bruker SpamBlocker slik at faste deltakere kan svare uten å logge inn på nytt. Leo godtar bare svar fra personer på listen sin over godkjente brukere. Begge kan endre sine egne regler uten at det påvirker den andre.

Disse reglene gjelder for diskusjonen på profilen din. Hvis du deler en kopi av et foruminnlegg der, følger den opprinnelige tråden fortsatt reglene på forumet.

## Hvorfor fellesskapets node må være tilkoblet

Noder kan dele kopier av godkjente innlegg. Bare fellesskapets egen node kan godkjenne et nytt innlegg. Hvis den kobles fra, **settes publiseringen på pause**. En node med en kopi av diskusjonen har ikke lov til å hoppe over kontrollen eller erstatte den med sin egen.

Dermed kan den som driver fellesskapet, bruke private opplysninger, som en oversikt over nylige forsøk, uten å dele dem med alle nodene. Hvert fellesskap velger selv hvilke tjenester det stoler på, og hva det krever av skribentene.

![Samme forfatter — Fellesskap A → Løs en captcha, Fellesskap B → Oppgi kode](/img/diagrams/custom-challenges.svg)

## Holde tritt med Web2

Når spammere endrer taktikk, kan et Web2-nettsted endre hvordan det oppdager dem. Et fellesskap på Bitsocial har samme frihet. Det kan begynne å se etter gjentatte lenker og bare be dem som skriver mistenkelige innlegg, om å løse en CAPTCHA. Faste deltakere kan gå rett tilbake til samtalen.

[Protokollen](./layman-protocol-explanation.md) definerer hvordan appen og fellesskapet utveksler en utfordring og et svar. Appen bestemmer hvordan utfordringen vises. Operatøren kan fortsette å forbedre koden som avgjør **når det trengs bekreftelse**, uten å vente på en protokolloppgradering eller be andre fellesskap om å innføre de samme reglene.
