---
title: Skift af et fællesskabs adresse
description: Hvad der sker med eksisterende indlæg og læsere, når et fællesskab får et navn, skifter det eller fjerner det.
---

# Skift af et fællesskabs adresse

Et fællesskabs indlæg bliver ikke slettet, når du ændrer dets adresse. Men hvis du udskifter et navn med et andet, bliver de indlæg, der er skrevet under fællesskabets gamle navn, skjult. Fællesskabet kan derfor se tomt ud, selv om alle indlæg stadig ligger i dets database.

Et fællesskabs adresse er dets navn, for eksempel `cooking.bso`, eller dets offentlige nøgle, hvis det ikke har et navn. Den offentlige nøgle er altid den samme, uanset hvad navnet er. At skifte navn og at skifte adresse er samme handling.

## Hvad der sker med eksisterende indlæg

| Ændring                                                            | Indlæg skrevet før ændringen                                                                                     |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Tilføj det første navn: fra den offentlige nøgle til `cooking.bso` | Forbliver synlige                                                                                                |
| Udskift navnet: fra `cooking.bso` til `recipes.bso`                | Indlæg skrevet under navnet `cooking.bso` bliver skjult                                                          |
| Gå tilbage til det gamle navn: fra `recipes.bso` til `cooking.bso` | Indlæg skrevet under navnet `cooking.bso` vises igen, og indlæg skrevet under navnet `recipes.bso` bliver skjult |
| Fjern navnet: fra `cooking.bso` til den offentlige nøgle           | Forbliver synlige                                                                                                |

Skjulte indlæg tæller heller ikke længere med i fællesskabets antal svar og statistik. Indlæg, der er skrevet, før fællesskabet fik sit første navn, forbliver synlige i alle tilfælde.

## Hvorfor et nyt navn skjuler gamle indlæg

Hvert indlæg er kryptografisk signeret af sin forfatter, og signaturen omfatter navnet på det fællesskab, indlægget er skrevet til. Apps afviser et indlæg, der er signeret til ét navn, når det dukker op i et fællesskab med et andet navn. Derfor udelader fællesskabets node de indlæg.

Ejeren kan ikke opdatere de gamle indlæg, fordi kun forfatterne selv kan signere dem. Når et fællesskab ikke har noget navn, er der intet navn at sammenligne med. Så kontrollerer apps fællesskabets offentlige nøgle i stedet.

## Hvad der sker med læserne

- **Folk, der åbner fællesskabet via det gamle navn,** følger ikke med over til det nye. Deres app afviser opdateringer med det nye navn, og de kan ikke skrive indlæg til det gamle navn. De skal åbne fællesskabet via det nye navn eller den offentlige nøgle.
- **Folk, der åbner det via den offentlige nøgle,** følger automatisk med.

## Før du ændrer adressen

1. **Vælg navnet tidligt.** Du kan trygt tilføje det første navn når som helst. At udskifte det skjuler alle indlæg, der er skrevet under det.
2. **Få først det nye navn til at pege på dit fællesskab.** Sæt navnets `bitsocial`-record til fællesskabets offentlige nøgle. Indtil den record er korrekt, kan ingen åbne fællesskabet via det nye navn.
3. **Fortæl om den nye adresse**, mens folk stadig kan læse fællesskabet under den gamle.
4. **Behold ejerskabet af det gamle navn.** Du skal bruge det, hvis du vil skifte tilbage, og det forhindrer, at en anden bruger det til et andet fællesskab.

Ændringen kan foretages på den node, der hoster fællesskabet, eller af en konto med rollen `owner`. Se [Roller og tilladelser i fællesskaber](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Hvis dine indlæg er forsvundet

Hvis fællesskabet ser tomt ud efter et navneskift, kan du få indlæggene tilbage på to måder:

- **Gå tilbage til det gamle navn.** Indlæg skrevet under det vises igen, og indlæg skrevet under det nyere navn bliver skjult.
- **Fjern navnet, og brug den offentlige nøgle.** Indlæg skrevet under alle fællesskabets navne vises samlet. Folk skal så åbne fællesskabet via dets offentlige nøgle.

## Skift fra `.eth` til `.bso`

Dette er den eneste adresseændring, der kan føre til, at indlæg slettes. `cooking.eth` og `cooking.bso` blev engang behandlet som samme navn, men nu er de to separate navne, som kan have forskellige ejere.

Første gang et fællesskab starter på pkc-js 0.0.169 eller nyere, kører en engangsopgradering af databasen. Den fjerner permanent alle indlæg, der er skrevet til et `.eth`-navn, som ikke er fællesskabets nuværende navn, sammen med alle svar under dem.

Noden sletter sin egen sikkerhedskopi, når opgraderingen er lykkedes. Hvis du vil beholde en kopi af de indlæg, skal du stoppe noden og selv kopiere fællesskabets database før opgraderingen.

Opgraderingen fjerner også redigeringer og moderatorhandlinger udført under de navne, herunder udelukkelser af forfattere. Tjek dine udelukkelser bagefter, og giv dem igen, hvis det er nødvendigt.

Senere navneskift udløser ikke denne sletning igen.

## Teknisk reference

De nøjagtige regler, herunder fejlkoder og hvordan records kontrolleres, findes i pkc-js-dokumentationen om [navne og adresser](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
