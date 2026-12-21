---
title: "Bitsocial og Usenet"
description: "En sammenligning av Usenets nyhetsgrupper med Bitsocials fellesskap om å starte en gruppe, moderere svar og holde diskusjoner tilgjengelige når en server går ned."
---

# Bitsocial og Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) er et offentlig diskusjonsnettverk delt inn i temagrupper som kalles nyhetsgrupper. To personer kan lese samme tråd og svare hverandre via ulike nyhetsservere. I en Bitsocial-app som [Seedit](/apps/seedit/) kan leserne også hente kopier av en tråd fra ulike noder.

Forskjellen viser seg når noen svarer. I en umoderert nyhetsgruppe kan flere servere godta nye innlegg uavhengig av hverandre. I Bitsocial sendes hvert svar til fellesskapets egen node for godkjenning.

## Slik fungerer Usenet

- **Nyhetsgrupper.** En leser kobler seg til en nyhetsserver og ser gruppene den tilbyr. Nyhetslesere og servere bruker [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) til å utveksle innlegg, som kalles artikler.
- **Tråder.** Hver artikkel har en unik `Message-ID`. [Topptekstfeltet `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) i et svar viser ID-ene til tidligere artikler, slik at nyhetsleserne kan gjenskape samtalen.
- **Distribusjon.** Serverne [videresender artikler](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) til andre servere som er interessert i disse gruppene. En server kan motta samme artikkel via flere ruter og bruke ID-en til å fjerne duplikater.
- **Moderering.** I en moderert gruppe sendes innlegg til en [moderator](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) for godkjenning før de spres. Serverne kan også filtrere artikler lokalt, selv i umodererte grupper.

## Forskjeller

### Starte en gruppe

Tenk deg at du vil starte en gruppe om reparasjon av gamle radioer. Du kan legge den til på din egen nyhetsserver. En [kontrollmelding av typen `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) ber andre servere om å opprette gruppen også. Hver operatør [avgjør om forespørselen skal etterkommes](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Lesere som bruker en server som ikke tilbyr gruppen, trenger en annen måte å få tilgang på.

I Bitsocial oppretter du et [nøkkelpar for fellesskapet](/identity-and-ownership/), starter fellesskapets node og deler adressen til fellesskapet. Leserne kan åpne det direkte selv om ingen app viser det i en [katalog](/directories/).

### Hvem kan stoppe spam?

![Umoderert gruppe — A viser annonsen, B skjuler annonsen. Bitsocial — Node avviser annonse, Ingen annonse for A, Ingen annonse for B.](/img/diagrams/usenet.svg)

Hvis en Usenet-server filtrerer bort en annonse for en radiobutikk, kan lesere på en annen server fortsatt se den. I en moderert gruppe kan moderatoren avvise annonsen før den spres.

Et Bitsocial-fellesskap kan kjøre en [kontroll](/custom-challenges/) på hvert svar, for eksempel en captcha for dem som skriver for første gang. Hvis noden avviser svaret, blir det aldri en del av tråden i fellesskapet. [Moderatorer](/local-moderation/) kan også fjerne innlegg senere.

### Når en server kobles fra

Hvis Usenet-leverandøren din legger ned, kan du fortsette å skrive via en annen server som tilbyr gruppen og tillater innlegg. Det kan være hull i gamle tråder. Servere kan ha ulike [lagringstider](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) for samme gruppe.

Hvis noden til et Bitsocial-fellesskap kobles fra, blir hele fellesskapet skrivebeskyttet. Andre noder kan [fortsette å dele den nyeste versjonen](/content-persistence/) så lenge den signerte dataposten er gyldig. Eieren kan starte noden igjen på en annen maskin med samme nøkkel og de samme dataene.

## Sammenligning

| Spørsmål                    | Usenet                                                                    | Bitsocial                                                           |
| --------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Kategori                    | Offentlige nyhetsgrupper på sammenkoblede nyhetsservere                   | Peer-to-peer-nettverk for fellesskap                                |
| Gruppens identitet          | Et felles navn på tvers av servere                                        | Et nøkkelpar for fellesskapet                                       |
| Hvordan finner man grupper? | Grupper som leserens server tilbyr                                        | Direkte adresser og kataloger i apper                               |
| Hvor innlegg lagres         | Kopier på serverne som deltar                                             | På fellesskapets node og nodene som deler innholdet                 |
| Hvem godkjenner svar?       | Servere som tillater innlegg, med forhåndsgodkjenning i modererte grupper | Fellesskapets node                                                  |
| Spambeskyttelse             | Serverfiltre og valgfri moderering av gruppen                             | Hvert fellesskap velger sine egne kontroller                        |
| Driftsstans                 | Leserne kan bytte til en annen server som tilbyr gruppen                  | Nye innlegg må vente på fellesskapets node                          |
| Viktigste avveining         | Flere måter å publisere på, men serverne kan vise ulik historikk          | Felles publiseringsregler, men én bestemt node må være tilgjengelig |
