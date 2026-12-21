---
title: Lokale moderatie, geen mondiale verboden
description: Wat Bitsocial bedoelt als het zegt dat moderatie lokaal blijft.
---

# Lokale moderatie, geen mondiale verboden

Bitsocial is niet moderatievrij. Het is moderatie zonder een superbeheerder op protocolniveau.

Community-eigenaren stellen nog steeds regels op voor hun eigen ruimtes. Apps bepalen nog steeds wat ze indexeren, rangschikken of benadrukken. Wat Bitsocial niet omvat, is een mondiale autoriteit die een community in beslag kan nemen of een identiteit van het netwerk zelf kan wissen.

Voor een breder, duidelijk Engels overzicht van community-eigendom, publicatie, uitdagingen en handtekeningen van moderators, lees [Een volledige uitleg voor leken van het Bitsocial-protocol](./layman-protocol-explanation.md).

## Hoe moderatie werkt

- Een community-eigenaar kan die community modereren
- Een app kan kiezen wat hij indexeert of laat zien
- Een gebruiker kan naar een andere community of een andere app gaan

Als de ene app je filtert, kan een andere app er nog steeds voor kiezen om je dat te laten zien. Als de ene community je afwijst, kan een andere community je accepteren, of je kunt je eigen community creëren.

![Eén geplaatst bericht — App A → Bericht gefilterd, App B → Bericht zichtbaar](/img/diagrams/local-moderation.svg)

## Rollen en rechten in de gemeenschap

De waarden `owner`, `admin` en `moderator` in `community.roles` geven daadwerkelijke rechten binnen één gemeenschap. In pkc-js 0.0.101 controleert het knooppunt ondertekende publicaties die via pubsub binnenkomen als volgt.

| Actie                                                                                                      | Moderator | Beheerder | Eigenaar |
| ---------------------------------------------------------------------------------------------------------- | --------- | --------- | -------- |
| Inhoud modereren, bijvoorbeeld berichten verwijderen, discussies sluiten en wachtende berichten goedkeuren | Ja        | Ja        | Ja       |
| Openbare eigenschappen zoals titel, beschrijving, regels en functies bewerken                              | Nee       | Ja        | Ja       |
| `community.roles` wijzigen                                                                                 | Nee       | Nee       | Ja       |
| Het oude veld `address` bewerken                                                                           | Nee       | Nee       | Ja       |
| Privé-instellingen `community.settings` bewerken, inclusief de configuratie van uitdagingen                | Nee       | Nee       | Nee      |

Moderatie gebruikt `createCommentModeration()` en openbare wijzigingen aan de gemeenschap gebruiken `createCommunityEdit()`. Beide zijn ondertekende publicaties die de uitwisseling van uitdagingen van de gemeenschap doorlopen. Een rol geeft geen automatische vrijstelling van uitdagingen. De knooppuntbeheerder kan uitzonderingen per rol instellen.

De rolcontrole verifieert de ondertekenaar van de publicatie. Een rol kan gekoppeld zijn aan een auteursadres afgeleid van een sleutel of aan een domein. Dat domein moet overeenkomen met de opgegeven auteursnaam en verwijzen naar de ondertekeningssleutel. Een adres opgeven geeft op zichzelf geen bijbehorende rechten.

### Openbare rollen en controle over hosting

Privé-instellingen `community.settings` bewerk je met `community.edit()` op het hostende knooppunt, lokaal of via bevoorrechte RPC-toegang tot dat knooppunt. Hieronder valt de feitelijke configuratie van uitdagingen. Het openbare record `community.challenges` beschrijft alleen de ingestelde uitdagingen. Zelfs een account met de rol `owner` kan geen wijzigingen van privé-instellingen publiceren via pubsub.

De rol `owner` geeft op zichzelf geen privésleutel van de gemeenschap of toegang tot het hostende knooppunt. Ook het starten, stoppen of verwijderen van de gehoste gemeenschap valt onder knooppuntbeheer. De lokale bewerkingsrechten van de beheerder staan los van de vermelding van het gekozen account in `community.roles`. Zie [Identiteit en eigendom van de gemeenschap](./identity-and-ownership.md) voor het sleutelbeheer.

De beperking tot de eigenaar geldt voor specifieke velden, niet voor alle mogelijk schadelijke wijzigingen. In 0.0.101 omvat de expliciete controle `roles` en het oude veld `address`, maar niet het nieuwere openbare veld `name`. Dit garandeert dus niet dat alleen de eigenaar alle identiteitseigenschappen kan wijzigen.

### Implementatie en geschiedenis

De [rechtencontroles in pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) en [tests voor gemeenschapswijzigingen](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) bepalen deze grenzen. Rinse12 onderscheidde de drie rollen al in de [tests van december 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) en bevestigde in [issue 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) dat bewerking van gemeenschappen op afstand was geïmplementeerd.

## Wat Bitsocial vermijdt

Bitsocial vermijdt het vertrouwde knelpunt op het platform waar één bedrijf de controle heeft:

- de sociale grafiek
- de moderatiedatabase
- het ontdekkingsoppervlak
- de accountnaamruimte

Dat centrale punt is wat een productbeleidsbeslissing omgezet in een netwerkbreed verbod.

## De praktische afweging

Lokale moderatie betekent niet dat elke app er hetzelfde uit zal zien. Het betekent dat de gevolgen van moderatie beperkt blijven:

- communityregels zijn van toepassing binnen die community
- app-regels zijn van toepassing binnen die app
- geen van beide wordt automatisch protocolwet

Dat is wat “geen mondiale verboden” probeert te behouden.
