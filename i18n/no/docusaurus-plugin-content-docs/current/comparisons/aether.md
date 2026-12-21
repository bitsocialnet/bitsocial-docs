---
title: "Bitsocial og Aether"
description: "En sammenligning av Aethers peer-to-peer-forum med Bitsocial om valg av moderatorer, lokal filtrering, proof of work og hvor lenge innlegg blir liggende på nett."
---

# Bitsocial og Aether

[Aether](https://getaether.net/) er en peer-to-peer-app for diskusjoner med temaforum, samtaletråder og avstemninger. Akkurat som i [Seedit](/apps/seedit/) kan folk starte et fellesskap uten å be en plattformoperatør om plass til det.

En moderators avgjørelse får ulike følger i de to systemene. I Aether kan to personer ha samme kopi av en tråd og være uenige om hvilke svar som skal skjules. I Bitsocial avgjør fellesskapets node hvilke svar som i det hele tatt blir med i tråden.

## Slik fungerer Aether

- **Replikering.** Aethers noder prøver å beholde en kopi av nyere tekster fra hele nettverket, også innlegg fra forum som leseren aldri har åpnet. De utveksler endringer når de kobler seg til hverandre. Hver klient bygger sin egen visning av forum og tråder ut fra disse felles dataene. Se [den tekniske oversikten over Aether](https://getaether.net/docs/tech/).
- **Identitet og spam.** Brukerne signerer bidragene sine med et nøkkelpar. Hver endring, også en stemme, har dessuten et arbeidsbevis (proof of work) basert på Hashcash. Avsenderen bruker beregningstid på å lage beviset, og nodene kontrollerer det før de godtar endringen.
- **Lagringstid.** Klienten lagrer [som standard 180 dager](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) med både nettverkshistorikk og lokal historikk. Når en node når tids- eller plassgrensen, begynner den å fjerne innholdet der det har gått lengst tid siden siste aktivitet.
- **Moderering.** Den som oppretter et forum, kan utnevne moderatorer. Handlingene deres vises i en offentlig logg, og en leser kan deaktivere en moderator lokalt. I [Aethers modereringsmodell](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) går leserens egne valg foran forumets standardinnstillinger.

## Forskjeller

### Hva skjer når en moderator fjerner et svar?

![Aether — Leseren velger (A ser svaret, B skjuler svar). Bitsocial — Fjerning godkjent (A ser fjerning, B ser fjerning).](/img/diagrams/aether.svg)

Tenk deg at en moderator fjerner et svar fordi det er utenfor temaet. Aether sprer modereringshandlingen sammen med diskusjonen. Svaret skjules for en leser som stoler på moderatoren. En som har deaktivert moderatoren, kan fortsatt se svaret i sin kopi. Begge kan bli værende i samme forum.

I Bitsocial sjekker fellesskapets node moderatorens signerte forespørsel opp mot rollene eieren har tildelt. Godkjenner noden fjerningen, publiserer fellesskapet endringen for alle. Den som lagret det opprinnelige svaret, kan fortsatt ha en kopi. Hver app kan også filtrere det den viser. Se [Lokal moderering](/local-moderation/).

### Hvem velger moderatorene?

[Aethers valgregler](https://getaether.net/docs/faq/voting_and_elections/) beskriver en løpende avstemning. Deltakerne kan stemme for å utnevne eller avsette en moderator. Stemmene er offentlige og gjelder i seks måneder. Resultatet blir standardvalget for lesere som ikke har gjort et eget valg. [Valgfanen i klientens publiserte kildekode](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) viser fortsatt en plassholder. Avsnittet med vanlige spørsmål beskriver den planlagte valgprosessen, men i den versjonen av fanen er det ikke mulig å stemme.

I Bitsocial velger eieren moderatorene for sitt fellesskap. To fellesskap med ulike moderatorgrupper kan konkurrere om samme tema i [katalogen](/directories/) til en app. Hvis et annet fellesskap vinner stien `/s/funny` i Seedit, havner nye besøkende der. Det tidligere fellesskapet beholder moderatorene, innleggene og adressen sin.

### Hvor stoppes spam?

Aether gjør massepublisering dyrt ved å kreve beregningsarbeid for hver endring. Når et innlegg har bestått nettverkets kontroller, kan nodene kopiere det selv om leserne deres skjuler det. I Bitsocial kan hvert fellesskap kjøre sin egen [kontroll](/custom-challenges/) før et innlegg kommer med i strømmen. Ett fellesskap kan be om en captcha, mens et annet sjekker en liste over godkjente skribenter. Avviste innlegg holdes utenfor dataene som fellesskapet publiserer.

### Hva må hver leser lagre?

Den omfattende replikeringen i Aether gjør at en leser kan åpne et annet forum med data som allerede ligger på disken. Det betyr også at en ny installasjon må hente inn aktivitet fra langt flere forum enn dem leseren abonnerer på.

En Bitsocial-klient henter fellesskapene og trådene leseren åpner. Fellesskapets node og nodene som deler innholdet, leverer det. Hvert fellesskap velger egne regler for lagring. Dermed kan et bildeforum med kortvarige innlegg og et forum med årevis av historikk bruke samme protokoll. Nye innlegg krever at fellesskapets node er tilgjengelig. Se [Hvor innlegg lagres og hvor lenge de er tilgjengelige](/content-persistence/).

## Prosjektstatus

Den siste oppføringen i Aethers [endringslogg for skrivebordsklienten](https://getaether.net/docs/changelog/) er `2.0.0.dev.15` fra november 2020. Den [siste innsjekkingen](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) på standardgrenen til den opprinnelige klienten ble gjort i juli 2021. Det er ukjent hvor mange noder som fortsatt utveksler innlegg.

## Sammenligning

| Spørsmål            | Aether                                                                           | Bitsocial                                                                        |
| ------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Kategori            | Peer-to-peer-app for diskusjoner                                                 | Peer-to-peer-nettverk for fellesskap                                             |
| Identitet           | Brukernes nøkkelpar                                                              | Ed25519-nøkkelpar for brukere og fellesskap                                      |
| Hva lagrer en node? | Nyere tekster fra ulike forum                                                    | Innhold fra fellesskap den leser eller bidrar til å dele                         |
| Publisering         | Noder utveksler signerte endringer direkte                                       | Fellesskapets node godkjenner eller avviser hvert innlegg                        |
| Spambeskyttelse     | Proof of work for hver endring                                                   | Kontroller valgt av hvert fellesskap                                             |
| Moderering          | Offentlige handlinger som leserne kan overstyre lokalt                           | Eiere tildeler roller, og fellesskapets node gjennomfører beslutningene          |
| Lagringstid         | Som standard 180 dager, avhengig av lokale grenser                               | Hvert fellesskap bestemmer sine egne regler                                      |
| Nettleser           | Skrivebordsklient med innebygd node                                              | Peer-to-peer-node i en nettleserfane                                             |
| Viktigste avveining | Leserne kan velge moderatorer, men nodene kopierer også uvedkommende diskusjoner | Leserne velger hva de henter, men nye innlegg er avhengige av fellesskapets node |
