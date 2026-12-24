---
title: Het adres van een community wijzigen
description: Wat er met bestaande berichten en lezers gebeurt als een community een naam krijgt, die wijzigt of laat vallen.
---

# Het adres van een community wijzigen

Als je het adres van een community wijzigt, worden haar berichten niet verwijderd. Vervang je de ene naam door een andere, dan worden de berichten die onder de oude naam zijn geplaatst wel verborgen. De community kan dan leeg lijken, terwijl elk bericht nog in haar database staat.

Het adres van een community is haar naam, zoals `cooking.bso`, of haar publieke sleutel als ze geen naam heeft. De publieke sleutel blijft hetzelfde, wat de naam ook is. De naam wijzigen en het adres wijzigen zijn dezelfde handeling.

## Wat er met bestaande berichten gebeurt

| Wijziging                                                             | Berichten van vóór de wijziging                                                                                                   |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Een eerste naam toevoegen: van de publieke sleutel naar `cooking.bso` | Blijven zichtbaar                                                                                                                 |
| De naam vervangen: van `cooking.bso` naar `recipes.bso`               | Berichten die voor `cooking.bso` zijn geschreven, worden verborgen                                                                |
| Teruggaan naar de oude naam: van `recipes.bso` naar `cooking.bso`     | Berichten die voor `cooking.bso` zijn geschreven, komen terug. Berichten die voor `recipes.bso` zijn geschreven, worden verborgen |
| De naam laten vallen: van `cooking.bso` naar de publieke sleutel      | Blijven zichtbaar                                                                                                                 |

Verborgen berichten tellen ook niet meer mee in het aantal antwoorden en de statistieken van de community. Berichten van voordat de community een naam had, blijven in alle gevallen zichtbaar.

## Waarom een nieuwe naam oude berichten verbergt

Elk bericht is door de auteur cryptografisch ondertekend. Die handtekening omvat ook de naam van de community waarvoor het is geschreven. Apps weigeren een bericht dat voor de ene naam is ondertekend als het in een community met een andere naam staat. Daarom laat de node van de community die berichten weg.

De eigenaar kan de oude berichten niet bijwerken, want alleen de auteurs kunnen ze ondertekenen. Heeft een community geen naam, dan valt er geen naam te vergelijken. Apps controleren dan haar publieke sleutel.

## Wat er met lezers gebeurt

- **Mensen die de community via de oude naam openen**, gaan niet mee met de wijziging. Hun app weigert updates met de nieuwe naam, en ze kunnen niets meer plaatsen onder de oude naam. Ze moeten de community openen via de nieuwe naam of de publieke sleutel.
- **Mensen die haar via de publieke sleutel openen**, gaan automatisch mee met de wijziging.

## Voordat je het adres wijzigt

1. **Kies de naam vroeg.** Een eerste naam toevoegen is altijd veilig. De naam vervangen verbergt alle berichten die eronder zijn geplaatst.
2. **Laat de nieuwe naam eerst naar je community verwijzen.** Zet de publieke sleutel van de community in het `bitsocial`-record van de naam. Zolang het record niet klopt, kan niemand de community via de nieuwe naam openen.
3. **Kondig het nieuwe adres aan** terwijl mensen de community nog op het oude adres kunnen lezen.
4. **Blijf eigenaar van de oude naam.** Je hebt die nodig als je terug wilt, en zo kan niemand anders de naam voor een andere community gebruiken.

De wijziging kan worden gedaan op de node die de community host, of met een account met de rol `owner`. Zie [Rollen en rechten in een community](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Als je berichten zijn verdwenen

Lijkt de community leeg na een nieuwe naam, dan zijn er twee manieren om de berichten terug te krijgen:

- **Ga terug naar de oude naam.** Berichten die onder die naam zijn geplaatst, verschijnen weer. Berichten die onder de nieuwere naam zijn geplaatst, worden verborgen.
- **Laat de naam vallen en gebruik de publieke sleutel.** Berichten die onder alle namen van de community zijn geplaatst, worden samen getoond. Mensen moeten de community dan wel via haar publieke sleutel openen.

## Overstappen van `.eth` naar `.bso`

Dit is de enige adreswijziging die ertoe kan leiden dat berichten worden verwijderd. `cooking.eth` en `cooking.bso` werden vroeger als dezelfde naam behandeld. Nu zijn het aparte namen, die verschillende eigenaren kunnen hebben.

De eerste keer dat een community start met pkc-js 0.0.169 of nieuwer, wordt eenmalig een database-upgrade uitgevoerd. Die verwijdert definitief de berichten die zijn geschreven voor een `.eth`-naam die niet de huidige naam van de community is, samen met alle antwoorden daarop.

De node verwijdert zijn eigen back-up zodra de upgrade is gelukt. Wil je een kopie van die berichten bewaren, stop dan de node en kopieer de database van de community zelf vóór de upgrade.

De upgrade verwijdert ook bewerkingen en moderatieacties die onder die namen zijn gedaan, waaronder verbanningen van auteurs. Controleer je verbanningen daarna en leg ze zo nodig opnieuw op.

Bij latere naamswijzigingen gebeurt dit niet opnieuw.

## Technische referentie

De precieze regels, met foutcodes en hoe records worden gecontroleerd, staan in de documentatie van pkc-js over [namen en adressen](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
