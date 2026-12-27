---
title: Endre adressen til et fellesskap
description: Hva som skjer med eksisterende innlegg og lesere når et fellesskap får et navn, bytter det eller fjerner det.
---

# Endre adressen til et fellesskap

Innleggene i et fellesskap blir ikke slettet når du endrer adressen. Men hvis du bytter ut et navn med et annet, blir innleggene som ble skrevet under fellesskapets gamle navn, skjult. Fellesskapet kan derfor se tomt ut, selv om alle innleggene fortsatt ligger i databasen.

Adressen til et fellesskap er navnet, for eksempel `cooking.bso`, eller den offentlige nøkkelen hvis fellesskapet ikke har noe navn. Den offentlige nøkkelen er alltid den samme, uansett hva navnet er. Å bytte navn og å bytte adresse er samme handling.

## Hva som skjer med eksisterende innlegg

| Endring                                                                   | Innlegg skrevet før endringen                                                                                     |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Legg til det første navnet: fra den offentlige nøkkelen til `cooking.bso` | Forblir synlige                                                                                                   |
| Bytt ut navnet: fra `cooking.bso` til `recipes.bso`                       | Innlegg skrevet under navnet `cooking.bso` blir skjult                                                            |
| Gå tilbake til det gamle navnet: fra `recipes.bso` til `cooking.bso`      | Innlegg skrevet under navnet `cooking.bso` vises igjen, og innlegg skrevet under navnet `recipes.bso` blir skjult |
| Fjern navnet: fra `cooking.bso` til den offentlige nøkkelen               | Forblir synlige                                                                                                   |

Skjulte innlegg telles heller ikke lenger med i fellesskapets antall svar og statistikk. Innlegg som ble skrevet før fellesskapet fikk sitt første navn, forblir synlige i alle tilfeller.

## Hvorfor et nytt navn skjuler gamle innlegg

Hvert innlegg er kryptografisk signert av forfatteren, og signaturen omfatter navnet på fellesskapet innlegget ble skrevet til. Apper avviser et innlegg som er signert for ett navn, når det dukker opp i et fellesskap med et annet navn. Derfor utelater fellesskapets node disse innleggene.

Eieren kan ikke oppdatere de gamle innleggene, fordi bare forfatterne selv kan signere dem. Når et fellesskap ikke har noe navn, er det ikke noe navn å sammenligne med. Da kontrollerer appene fellesskapets offentlige nøkkel i stedet.

## Hva som skjer med leserne

- **De som åpner fellesskapet med det gamle navnet,** blir ikke med over til det nye. Appen deres avviser oppdateringer med det nye navnet, og de kan ikke publisere innlegg til det gamle navnet. De må åpne fellesskapet med det nye navnet eller den offentlige nøkkelen.
- **De som åpner det med den offentlige nøkkelen,** blir med over automatisk.

## Før du endrer adressen

1. **Velg navnet tidlig.** Du kan trygt legge til det første navnet når som helst. Å bytte det ut skjuler alle innlegg som er skrevet under det.
2. **Få først det nye navnet til å peke til fellesskapet ditt.** Sett navnets `bitsocial`-oppføring til fellesskapets offentlige nøkkel. Før oppføringen er riktig, kan ingen åpne fellesskapet med det nye navnet.
3. **Fortell om den nye adressen** mens folk fortsatt kan lese fellesskapet under den gamle.
4. **Behold eierskapet til det gamle navnet.** Du trenger det hvis du vil bytte tilbake, og det hindrer at noen andre bruker det til et annet fellesskap.

Endringen kan gjøres på noden som er vert for fellesskapet, eller av en konto med rollen `owner`. Se [Roller og tillatelser i fellesskap](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Hvis innleggene dine er borte

Hvis fellesskapet ser tomt ut etter et navnebytte, kan du få innleggene tilbake på to måter:

- **Gå tilbake til det gamle navnet.** Innlegg skrevet under det vises igjen, og innlegg skrevet under det nyere navnet blir skjult.
- **Fjern navnet og bruk den offentlige nøkkelen.** Innlegg skrevet under alle navnene fellesskapet har hatt, vises samlet. Folk må da åpne fellesskapet med den offentlige nøkkelen.

## Bytte fra `.eth` til `.bso`

Dette er den eneste adresseendringen som kan føre til at innlegg blir slettet. `cooking.eth` og `cooking.bso` ble tidligere behandlet som samme navn, men nå er de to separate navn som kan ha forskjellige eiere.

Første gang et fellesskap starter på pkc-js 0.0.169 eller nyere, kjøres en engangsoppgradering av databasen. Den fjerner permanent alle innlegg som er skrevet til et `.eth`-navn som ikke er fellesskapets nåværende navn, sammen med alle svar under dem.

Noden sletter sin egen sikkerhetskopi så snart oppgraderingen er vellykket. Hvis du vil beholde en kopi av disse innleggene, må du stoppe noden og selv kopiere databasen til fellesskapet før oppgraderingen.

Oppgraderingen fjerner også redigeringer og moderatorhandlinger utført under de navnene, inkludert utestengelser av forfattere. Sjekk utestengelsene etterpå, og gi dem på nytt om nødvendig.

Senere navnebytter utløser ikke denne slettingen på nytt.

## Teknisk referanse

De nøyaktige reglene, inkludert feilkoder og hvordan oppføringer kontrolleres, står i pkc-js-dokumentasjonen om [navn og adresser](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
