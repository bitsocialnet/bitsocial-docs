---
title: "Bitsocial og Freenet"
description: "En sammenligning av Freenet og chatteappen River med Bitsocial om drift, moderering, personvern og hvem som kan godkjenne meldinger når den som opprettet rommet, er frakoblet."
---

# Bitsocial og Freenet

[Freenet](https://freenet.org/) er et peer-to-peer-nettverk for å kjøre apper. I gruppechatteappen [River](https://github.com/freenet/river) har hvert rom en eier, medlemmer og regler. Freenets noder lagrer rommet og sjekker nye meldinger, slik at medlemmene kan fortsette å snakke sammen når den som opprettet rommet, er frakoblet. Også i Bitsocial kan mange noder dele innleggene til et fellesskap, men bare fellesskapets egen node kan godkjenne et nytt innlegg. **Bitsocial har valgt denne løsningen slik at hvert fellesskap kan bruke enhver spamkontroll det kan programmere.**

![River-noder sjekker meldinger mens eieren er frakoblet. På Bitsocial utfører noden fellesskapets egne kontroller. Stopper den, kan ingen publisere nye innlegg, men andre noder kan fortsatt dele kopier.](/img/diagrams/freenet.svg)

To prosjekter har brukt navnet Freenet. Denne siden handler om nettverket som opprinnelig het Locutus og tok navnet Freenet i 2023. Det eldre nettverket for anonym publisering lever videre som [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Slik fungerer Freenet

- **Kontrakter.** En app definerer dataene sine og reglene for å endre dem i et lite WebAssembly-program kalt en kontrakt. Noder som lagrer kopier, kjører samme kode for å kontrollere og slå sammen oppdateringer. Freenet har ingen blokkjede, og en endring i ett rom krever ikke samtykke fra resten av nettverket. Se [Slik fungerer River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Rom.** Hvert River-rom har en egen kontrakt. Den inneholder eierens signerte innstillinger, medlemslisten, utestengelser og et begrenset antall av de nyeste meldingene. [Meldingskontrollene](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) verifiserer hver melding med skribentens nøkkel. En bruker har en egen identitet i hvert rom.
- **Opptak.** Medlemmer kan invitere andre. Eiere av offentlige rom kan også aktivere [åpent opptak](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). En nykommer kan da sende inn et arbeidsbevis (proof of work) for å få midlertidig medlemskap. Rommet lagrer bare et begrenset antall midlertidige skribenter og meldinger fra dem.
- **Moderering.** Invitasjonene danner et tre med eieren øverst. Hvis et medlem inviterer en venn som deretter inviterer to andre, kan det første medlemmet utestenge hvem som helst av de tre. River kaller dette [moderering via invitasjonstreet](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Forskjeller

### Hva skjer når verten kobler seg fra?

Tenk deg at den som opprettet et rom, slår av den bærbare datamaskinen for helgen. Et eksisterende medlem av River-rommet kan fortsatt sende en melding. Så lenge nodene har rommet, kan de selv sjekke medlemmets signatur og håndheve rommets regler. Det kreves fortsatt signatur fra eieren for å endre en innstilling som er forbeholdt eieren.

I Bitsocial kan eieren også la datamaskinen være avslått hvis fellesskapets node kjører et annet sted. Hvis selve noden stopper, blir fellesskapet skrivebeskyttet. Andre noder kan fortsette å dele den sist publiserte versjonen så lenge den signerte dataposten er gyldig. De kan verken fornye dataposten eller godkjenne svar. Se [Hvor innlegg lagres og hvor lenge de er tilgjengelige](/content-persistence/).

### Hvem kan endre publiseringsreglene?

Eieren av et River-rom kan endre innstillingene som kontrakten åpner for, for eksempel hvor mange av de nyeste meldingene som skal lagres. Å legge til en ny måte å ta opp medlemmer på er en større endring. Alle noder som validerer rommet, må kunne kontrollere de samme bevisene, så kontrakten må angi hvordan de skal verifiseres.

Den som driver et Bitsocial-fellesskap, kan endre [kontrollen](/custom-challenges/) på fellesskapets node. For eksempel kan [SpamBlocker](../anti-spam/spamblocker.md) slippe gjennom et svar uten å avbryte samtalen og be noen som stadig deler den samme lenken, om å løse en CAPTCHA. Tjenesten kan endre hvordan den oppdager spam, uten at hver node må lære å beregne risikopoeng.

**Hvorfor settes publisering på pause når noden kobles fra?** En annen node kan bekrefte signaturen på gårsdagens innlegg. Den kan ikke avgjøre om dagens svar består en privat spamkontroll. En Freenet-app kunne kreve en signert godkjenning fra en tjeneste, men da måtte også den tjenesten være tilkoblet for hver ny godkjenning.

Slik kan fellesskap på Bitsocial holde tritt med Web2 når spammere endrer taktikk. Hver operatør kan forbedre kontrollene og gjøre det enklere for vanlige brukere å skrive uten å oppgradere protokollen.

### Hvem bestemmer hvilke svar som vises på profilen din?

I River kan nodene sjekke om en melding fra et medlem følger reglene i rommet. På Bitsocial kan selv profilen til én person være et fellesskap. Ifølge utkastet til [BSIP-14](https://bsips.bitsocial.net/bsip-14/) velger du selv hvilke kontroller som skal gjøres hvis du åpner for svar på profilen din. Profilnoden kan ta imot svar selv om telefonen din er slått av. Hvis noden kobles fra, kan ingen legge til et svar.

### Medlemskap og personvern

Alle som har adressen til et offentlig River-rom, kan lese meldingene der. Man må være tatt opp for å skrive. I private rom krypterer River meldingene, romnavnet og kallenavnene til medlemmene. Noder som lagrer rommet, kan fortsatt se antall medlemmer, hvem som inviterte hvem, og omtrent når meldingene ble sendt. Se [Rivers personvernmodell](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Bitsocial-fellesskap er offentlige. En leser kan abonnere i en app uten å bli ført opp på en medlemsliste, og en skribent kan prøve å publisere med en gang. Selv om bare skribenter på en godkjenningsliste får skrive, kan alle lese fellesskapets godkjente innlegg. Eieren tildeler [moderatorroller](/local-moderation/) uavhengig av hvem som inviterte noen inn i fellesskapet.

### Nettleser

Rivers nettgrensesnitt kan koble seg til en [lokal Freenet-node](https://freenet.org/quickstart/). Med [nettdemoen](https://freenet.org/try/) slipper man å installere noe fordi den bruker en node som Freenet-teamet driver. I så fall er operatøren også vert for brukerens økt.

En Bitsocial-app kan kjøre noden i en vanlig nettleserfane. Den kan hente innlegg fra andre noder og publisere direkte i fellesskapet via pubsub. Se [Peer-to-peer i nettleseren](/browser-p2p/).

## Sammenligning

| Spørsmål                       | Freenet og River                                                                 | Bitsocial                                                                        |
| ------------------------------ | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Kategori                       | Peer-to-peer-plattform for apper med en app for gruppechat                       | Peer-to-peer-nettverk for fellesskap                                             |
| Identitet                      | En egen medlemsnøkkel for hvert River-rom                                        | Brukernes nøkkelpar kan brukes i flere fellesskap                                |
| Hvor innlegg lagres            | De nyeste meldingene ligger i romdataene som Freenets noder replikerer           | På fellesskapets node og nodene som deler innholdet                              |
| Hvem godkjenner oppdateringer? | Noder som kjører rommets kontrakt                                                | Fellesskapets node                                                               |
| Oppretteren frakoblet          | Medlemmene kan fortsette å chatte så lenge noder er vertskap for rommet          | Publisering kan fortsette hvis fellesskapets node er på nett                     |
| Spambeskyttelse                | Invitasjoner eller proof of work og begrensninger for midlertidige medlemmer     | Hvert fellesskap velger sine egne kontroller                                     |
| Moderering                     | Medlemmer kan utestenge hvem som helst i sin gren av invitasjonstreet            | Eiere tildeler moderatorroller                                                   |
| Personvern                     | Offentlige rom og krypterte private rom                                          | Offentlige fellesskap                                                            |
| Nettleser                      | Nettgrensesnitt koblet til en lokal node eller en node som andre driver          | Peer-to-peer-node i en nettleserfane                                             |
| Viktigste avveining            | Rommet trenger ingen egen vert, men nodene må kunne kontrollere de samme reglene | Egne kontroller for hvert innlegg, men fellesskapet trenger en tilgjengelig node |
