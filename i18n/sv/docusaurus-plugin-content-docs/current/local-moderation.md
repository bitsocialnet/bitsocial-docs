---
title: Lokal moderation, inte globala förbud
description: Vad Bitsocial betyder när det står att moderering förblir lokalt.
---

# Lokal moderation, inte globala förbud

Bitsocial är inte modereringsfritt. Det är moderering utan en superadmin på protokollnivå.

Samhällsägare sätter fortfarande regler för sina egna utrymmen. Appar bestämmer fortfarande vad de indexerar, rankar eller markerar. Vad Bitsocial inte inkluderar är en global myndighet som kan konfiskera en gemenskap eller radera en identitet från själva nätverket.

För en bredare enkel engelsk genomgång av gemenskapsägande, publicering, utmaningar och moderatorsignaturer, läs [En komplett lekmannaförklaring av Bitsocial-protokollet](./layman-protocol-explanation.md).

## Hur moderering fungerar

- En gruppägare kan moderera den gruppen
- En app kan välja vad den indexerar eller visar
- En användare kan flytta till en annan community eller en annan app

Om en app filtrerar dig kan en annan app fortfarande välja att visa dig. Om en gemenskap avvisar dig kan en annan gemenskap acceptera dig, eller så kan du skapa din egen.

![Ett publicerat inlägg — App A → Inlägg filtrerat, App B → Synligt inlägg](/img/diagrams/local-moderation.svg)

## Roller och behörigheter i gemenskapen

Värdena `owner`, `admin` och `moderator` i `community.roles` ger faktiska behörigheter inom en enda gemenskap. Med pkc-js 0.0.101 kontrollerar noden signerade publiceringar som tas emot via pubsub enligt följande.

| Åtgärd                                                                                         | Moderator | Administratör | Ägare |
| ---------------------------------------------------------------------------------------------- | --------- | ------------- | ----- |
| Moderera innehåll, till exempel ta bort inlägg, låsa trådar och godkänna väntande inlägg       | Ja        | Ja            | Ja    |
| Redigera offentliga egenskaper som titel, beskrivning, regler och funktioner                   | Nej       | Ja            | Ja    |
| Ändra `community.roles`                                                                        | Nej       | Nej           | Ja    |
| Redigera det gamla fältet `address`                                                            | Nej       | Nej           | Ja    |
| Redigera privata inställningar i `community.settings`, inklusive konfigurationen av utmaningar | Nej       | Nej           | Nej   |

Moderering använder `createCommentModeration()` och offentliga ändringar av gemenskapen använder `createCommunityEdit()`. Båda är signerade publiceringar som går igenom gemenskapens utbyte av utmaningar. En roll ger inget automatiskt undantag från utmaningar, men nodoperatören kan ange undantag för vissa roller.

Rollkontrollen verifierar vem som signerat publiceringen. En roll kan kopplas till en författaradress härledd från en nyckel eller till en domän. Domänen måste motsvara författarens angivna namn och peka på signeringsnyckeln. Att ange en adress ger inte i sig adressens behörigheter.

### Offentliga roller och kontroll över driften

Privata inställningar i `community.settings` redigeras med `community.edit()` på värdnoden, lokalt eller via privilegierad RPC-åtkomst till noden. Det omfattar själva konfigurationen av utmaningar. Den offentliga posten `community.challenges` beskriver bara de konfigurerade utmaningarna. Inte ens ett konto med rollen `owner` kan publicera ändringar av privata inställningar via pubsub.

Rollen `owner` ger inte i sig gemenskapens privata nyckel eller åtkomst till värdnoden. Att starta, stoppa eller radera gemenskapen hör också till nodadministration. Operatörens lokala redigeringsrätt är oberoende av det valda kontots post i `community.roles`. Se [Identitet och ägande av gemenskaper](./identity-and-ownership.md) för nyckelkontroll.

Begränsningen till ägaren gäller specifika fält, inte alla potentiellt destruktiva ändringar. I 0.0.101 omfattar den uttryckliga kontrollen `roles` och det gamla fältet `address`, men inte det nyare offentliga fältet `name`. Den garanterar inte att alla identitetsrelaterade egenskaper är förbehållna ägaren.

### Implementering och historik

[Behörighetskontrollerna i pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) och [testerna av gemenskapsändringar](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) definierar gränserna. Rinse12 skilde redan mellan de tre rollerna i [testerna från december 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) och bekräftade i [ärende 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) att fjärrredigering av gemenskaper hade implementerats.

## Vad Bitsocial undviker

Bitsocial undviker den välbekanta plattformens chokepunkt där ett företag kontrollerar:

- den sociala grafen
- modereringsdatabasen
- upptäcktsytan
- kontots namnutrymme

Den centrala punkten är vad som gör ett produktpolitiskt beslut till ett nätverksomfattande förbud.

## Den praktiska avvägningen

Lokal moderering betyder inte att alla appar ser identiska ut. Det betyder att konsekvenserna av måttfullhet förblir begränsade:

- gemenskapens regler gäller inom den gemenskapen
- appregler gäller i den appen
- varken blir automatiskt protokolllag

Det är vad "inga globala förbud" försöker bevara.
