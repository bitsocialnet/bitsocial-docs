---
title: Lokal moderation, ikke globale forbud
description: Hvad Bitsocial betyder, når der står, at moderation forbliver lokalt.
---

# Lokal moderation, ikke globale forbud

Bitsocial er ikke moderationsfri. Det er moderation uden en superadmin på protokolniveau.

Fællesskabsejere fastsætter stadig regler for deres egne rum. Apps bestemmer stadig, hvad de indekserer, rangerer eller fremhæver. Hvad Bitsocial ikke inkluderer, er en global myndighed, der kan konfiskere et fællesskab eller slette en identitet fra selve netværket.

For en bredere almindelig engelsk gennemgang af fællesskabsejerskab, udgivelse, udfordringer og moderatorsignaturer, læs [En komplet lægmandsforklaring af Bitsocial-protokollen](./layman-protocol-explanation.md).

## Hvordan moderering virker

- En fællesskabsejer kan moderere dette fællesskab
- En app kan vælge, hvad den indekserer eller viser
- En bruger kan flytte til et andet fællesskab eller en anden app

Hvis en app filtrerer dig, kan en anden app stadig vælge at vise dig. Hvis et fællesskab afviser dig, kan et andet fællesskab acceptere dig, eller du kan oprette dit eget.

![Et udgivet opslag — App A → Opslag filtreret, App B → Synligt opslag](/img/diagrams/local-moderation.svg)

## Roller og rettigheder i fællesskabet

Værdierne `owner`, `admin` og `moderator` i `community.roles` giver reelle rettigheder i ét fællesskab. Med pkc-js 0.0.101 kontrollerer noden signerede udgivelser modtaget via pubsub således.

| Handling                                                                                     | Moderator | Administrator | Ejer |
| -------------------------------------------------------------------------------------------- | --------- | ------------- | ---- |
| Moderere indhold, f.eks. fjerne opslag, låse tråde og godkende ventende opslag               | Ja        | Ja            | Ja   |
| Redigere offentlige egenskaber som titel, beskrivelse, regler og funktioner                  | Nej       | Ja            | Ja   |
| Ændre `community.roles`                                                                      | Nej       | Nej           | Ja   |
| Redigere det gamle felt `address`                                                            | Nej       | Nej           | Ja   |
| Redigere private indstillinger i `community.settings`, inklusive opsætningen af udfordringer | Nej       | Nej           | Nej  |

Moderation bruger `createCommentModeration()`, og offentlige ændringer af fællesskabet bruger `createCommunityEdit()`. Begge er signerede udgivelser, der gennemgår fællesskabets udveksling af udfordringer. En rolle fritager ikke automatisk for udfordringer, men nodens operatør kan indstille undtagelser for bestemte roller.

Rollekontrollen bekræfter, hvem der har signeret udgivelsen. En rolle kan knyttes til en forfatteradresse afledt af en nøgle eller til et domæne. Domænet skal svare til forfatterens angivne navn og pege på signeringsnøglen. At angive en adresse giver ikke i sig selv adressens rettigheder.

### Offentlige roller og kontrol over hosting

Private indstillinger i `community.settings` redigeres med `community.edit()` på værtsnoden, lokalt eller med privilegeret RPC-adgang til noden. Det omfatter selve opsætningen af udfordringer. Den offentlige post `community.challenges` beskriver kun de valgte udfordringer. Selv en konto med rollen `owner` kan ikke udgive ændringer af private indstillinger via pubsub.

Rollen `owner` giver ikke i sig selv fællesskabets private nøgle eller adgang til værtsnoden. Start, stop og sletning af fællesskabet hører også til nodeadministration. Operatørens lokale redigeringsret er uafhængig af den valgte kontos post i `community.roles`. Se [Identitet og ejerskab af fællesskaber](./identity-and-ownership.md) om nøglekontrol.

Begrænsningen til ejeren gælder bestemte felter, ikke alle potentielt ødelæggende ændringer. I 0.0.101 dækker den udtrykkelige kontrol `roles` og det gamle felt `address`, men ikke det nyere offentlige felt `name`. Den garanterer ikke, at alle identitetsegenskaber er forbeholdt ejeren.

### Implementering og historie

[Rettighedskontrollerne i pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) og [test af fællesskabsændringer](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) fastlægger grænserne. Rinse12 skelnede allerede mellem de tre roller i [testene fra december 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) og bekræftede i [sag nr. 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445), at fjernredigering af fællesskaber var implementeret.

## Hvad Bitsocial undgår

Bitsocial undgår det velkendte platforms-chokepunkt, hvor én virksomhed kontrollerer:

- den sociale graf
- moderationsdatabasen
- opdagelsesfladen
- kontonavneområdet

Det centrale punkt er det, der gør en produktpolitisk beslutning til et forbud for hele netværket.

## Den praktiske afvejning

Lokal moderering betyder ikke, at hver app vil se identisk ud. Det betyder, at konsekvenserne af moderation forbliver omfattet:

- fællesskabsregler gælder i det fællesskab
- app-reglerne gælder i den app
- hverken bliver automatisk protokollov

Det er det, "ingen globale forbud" forsøger at bevare.
