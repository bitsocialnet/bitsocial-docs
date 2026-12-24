---
title: Byta adress på en community
description: Vad som händer med befintliga inlägg och läsare när en community får ett namn, byter det eller tar bort det.
---

# Byta adress på en community

Inläggen i en community raderas inte när du byter dess adress. Men om du ersätter ett namn med ett annat döljs de inlägg som skrevs under communityns gamla namn. Communityn kan därför se tom ut, trots att alla inlägg finns kvar i dess databas.

En communitys adress är dess namn, till exempel `cooking.bso`, eller dess publika nyckel om den saknar namn. Den publika nyckeln är alltid densamma, oavsett vilket namnet är. Att byta namn och att byta adress är samma åtgärd.

## Vad som händer med befintliga inlägg

| Ändring                                                                  | Inlägg skrivna före ändringen                                                                             |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Lägg till ett första namn: från den publika nyckeln till `cooking.bso`   | Förblir synliga                                                                                           |
| Ersätt namnet: från `cooking.bso` till `recipes.bso`                     | Inlägg skrivna under namnet `cooking.bso` döljs                                                           |
| Gå tillbaka till det gamla namnet: från `recipes.bso` till `cooking.bso` | Inlägg skrivna under namnet `cooking.bso` visas igen, och inlägg skrivna under namnet `recipes.bso` döljs |
| Ta bort namnet: från `cooking.bso` till den publika nyckeln              | Förblir synliga                                                                                           |

Dolda inlägg räknas inte heller längre med i communityns antal svar och statistik. Inlägg som skrevs innan communityn fick sitt första namn förblir synliga i samtliga fall.

## Varför ett nytt namn döljer gamla inlägg

Varje inlägg är kryptografiskt signerat av sin författare, och signaturen omfattar namnet på den community som inlägget skrevs för. Appar avvisar ett inlägg som är signerat för ett namn när det dyker upp i en community med ett annat namn. Därför utelämnar communityns nod de inläggen.

Ägaren kan inte uppdatera de gamla inläggen, eftersom bara författarna själva kan signera dem. När en community saknar namn finns det inget namn att jämföra med. Då kontrollerar apparna i stället communityns publika nyckel.

## Vad som händer med läsarna

- **De som öppnar communityn med det gamla namnet** följer inte med till det nya. Deras app avvisar uppdateringar med det nya namnet, och de kan inte publicera inlägg till det gamla namnet. De måste öppna communityn med det nya namnet eller den publika nyckeln.
- **De som öppnar den med den publika nyckeln** följer med automatiskt.

## Innan du byter adress

1. **Välj namnet tidigt.** Det är alltid säkert att lägga till ett första namn. Att ersätta det döljer alla inlägg som har skrivits under det.
2. **Peka först det nya namnet mot din community.** Ställ in namnets `bitsocial`-post på communityns publika nyckel. Innan posten är rätt kan ingen öppna communityn med det nya namnet.
3. **Berätta om den nya adressen** medan folk fortfarande kan läsa communityn under den gamla.
4. **Behåll ägandet av det gamla namnet.** Du behöver det om du vill byta tillbaka, och det hindrar någon annan från att använda det för en annan community.

Ändringen kan göras på den nod som är värd för communityn, eller av ett konto med rollen `owner`. Se [Roller och behörigheter i communityn](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Om dina inlägg har försvunnit

Om communityn ser tom ut efter ett namnbyte kan du få tillbaka inläggen på två sätt:

- **Gå tillbaka till det gamla namnet.** Inlägg skrivna under det visas igen, och inlägg skrivna under det nyare namnet döljs.
- **Ta bort namnet och använd den publika nyckeln.** Inlägg skrivna under alla namn som communityn har haft visas tillsammans. Folk måste då öppna communityn med dess publika nyckel.

## Byta från `.eth` till `.bso`

Det här är den enda adressändringen som kan leda till att inlägg raderas. `cooking.eth` och `cooking.bso` behandlades tidigare som samma namn, men nu är de två separata namn som kan ha olika ägare.

Första gången en community startar på pkc-js 0.0.169 eller senare körs en engångsuppgradering av databasen. Den tar permanent bort alla inlägg som skrevs för ett `.eth`-namn som inte är communityns nuvarande namn, tillsammans med alla svar under dem.

Noden raderar sin egen säkerhetskopia så snart uppgraderingen har lyckats. Om du vill behålla en kopia av de inläggen stoppar du noden och kopierar själv communityns databas före uppgraderingen.

Uppgraderingen tar också bort redigeringar och moderatorsåtgärder som gjorts under de namnen, inklusive avstängningar av författare. Kontrollera avstängningarna efteråt och utfärda dem igen vid behov.

Senare namnbyten utlöser inte den här raderingen igen.

## Teknisk referens

De exakta reglerna, inklusive felkoder och hur poster kontrolleras, finns i pkc-js-dokumentationen om [namn och adresser](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
