---
title: Lokal moderering, ikke globale forbud
description: Hva Bitsocial betyr når det står at moderering forblir lokalt.
---

# Lokal moderering, ikke globale forbud

Bitsocial er ikke moderasjonsfri. Det er moderering uten en superadmin på protokollnivå.

Fellesskapseiere setter fortsatt regler for sine egne områder. Apper bestemmer fortsatt hva de indekserer, rangerer eller fremhever. Det Bitsocial ikke inkluderer er en global autoritet som kan konfiskere et fellesskap eller slette en identitet fra selve nettverket.

For en bredere enkel engelsk gjennomgang av fellesskapseierskap, publisering, utfordringer og moderatorsignaturer, les [En fullstendig lekmannsforklaring av Bitsocial-protokollen](./layman-protocol-explanation.md).

## Hvordan moderering fungerer

- En fellesskapseier kan moderere dette fellesskapet
- En app kan velge hva den indekserer eller viser
- En bruker kan flytte til et annet fellesskap eller en annen app

Hvis en app filtrerer deg, kan en annen app fortsatt velge å vise deg. Hvis ett fellesskap avviser deg, kan et annet fellesskap godta deg, eller du kan opprette ditt eget.

![Ett publisert innlegg — App A → Innlegg filtrert, App B → Synlig innlegg](/img/diagrams/local-moderation.svg)

## Roller og rettigheter i fellesskapet

Verdiene `owner`, `admin` og `moderator` i `community.roles` gir reelle rettigheter i ett fellesskap. Med pkc-js 0.0.101 kontrollerer noden signerte publiseringer mottatt via pubsub slik.

| Handling                                                                                 | Moderator | Administrator | Eier |
| ---------------------------------------------------------------------------------------- | --------- | ------------- | ---- |
| Moderere innhold, for eksempel fjerne innlegg, låse tråder og godkjenne ventende innlegg | Ja        | Ja            | Ja   |
| Redigere offentlige egenskaper som tittel, beskrivelse, regler og funksjoner             | Nei       | Ja            | Ja   |
| Endre `community.roles`                                                                  | Nei       | Nei           | Ja   |
| Redigere det gamle feltet `address`                                                      | Nei       | Nei           | Ja   |
| Redigere private innstillinger i `community.settings`, inkludert oppsett av utfordringer | Nei       | Nei           | Nei  |

Moderering bruker `createCommentModeration()`, og offentlige endringer i fellesskapet bruker `createCommunityEdit()`. Begge er signerte publiseringer som går gjennom fellesskapets utveksling av utfordringer. En rolle fritar ikke automatisk for utfordringer, men nodeoperatøren kan angi unntak for bestemte roller.

Rollekontrollen bekrefter hvem som har signert publiseringen. En rolle kan knyttes til en forfatteradresse avledet fra en nøkkel eller et domene. Domenet må samsvare med forfatterens oppgitte navn og peke på signeringsnøkkelen. Å oppgi en adresse gir ikke i seg selv adressens rettigheter.

### Offentlige roller og kontroll over driften

Private innstillinger i `community.settings` redigeres med `community.edit()` på vertsnoden, lokalt eller via privilegert RPC-tilgang til noden. Dette omfatter selve oppsettet av utfordringer. Den offentlige posten `community.challenges` beskriver bare de konfigurerte utfordringene. Selv en konto med rollen `owner` kan ikke publisere endringer av private innstillinger via pubsub.

Rollen `owner` gir ikke i seg selv fellesskapets private nøkkel eller tilgang til vertsnoden. Start, stopp og sletting av fellesskapet hører også til nodeadministrasjon. Operatørens lokale redigeringsrett er uavhengig av den valgte kontoens oppføring i `community.roles`. Se [Identitet og eierskap til fellesskap](./identity-and-ownership.md) om nøkkelkontroll.

Begrensningen til eieren gjelder bestemte felt, ikke alle potensielt ødeleggende endringer. I 0.0.101 dekker den uttrykkelige kontrollen `roles` og det gamle feltet `address`, men ikke det nyere offentlige feltet `name`. Den garanterer ikke at alle identitetsegenskaper er forbeholdt eieren.

### Implementering og historikk

[Rettighetskontrollene i pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) og [testene av fellesskapsendringer](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) fastsetter grensene. Rinse12 skilte allerede mellom de tre rollene i [testene fra desember 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) og bekreftet i [sak nr. 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) at fjernredigering av fellesskap var implementert.

## Hva Bitsocial unngår

Bitsocial unngår det velkjente chokepunktet på plattformen der ett selskap kontrollerer:

- den sosiale grafen
- moderasjonsdatabasen
- oppdagelsesoverflaten
- kontonavneområdet

Det sentrale punktet er det som gjør en produktpolitisk beslutning til et nettverksomfattende forbud.

## Den praktiske avveiningen

Lokal moderering betyr ikke at hver app vil se identisk ut. Det betyr at konsekvensene av moderering forblir begrenset:

- fellesskapsregler gjelder i det fellesskapet
- appreglene gjelder i den appen
- ingen av dem blir automatisk protokolllov

Det er det "ingen globale forbud" prøver å bevare.
