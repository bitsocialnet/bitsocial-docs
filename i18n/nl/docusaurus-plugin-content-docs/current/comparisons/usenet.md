---
title: "Bitsocial en Usenet"
description: "Een vergelijking van Usenet-nieuwsgroepen met Bitsocial-community’s over het starten van een groep, het modereren van reacties en het online houden van discussies als een server uitvalt."
---

# Bitsocial en Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) is een openbaar discussienetwerk met thematische groepen die nieuwsgroepen heten. Twee mensen kunnen via verschillende nieuwsservers dezelfde discussiedraad lezen en op elkaar reageren. Ook in een Bitsocial-app zoals [Seedit](/apps/seedit/) kunnen lezers kopieën van een draad bij verschillende peers ophalen.

Het verschil wordt duidelijk zodra iemand reageert. In een ongemodereerde nieuwsgroep kunnen meerdere servers onafhankelijk van elkaar nieuwe berichten accepteren. Bij Bitsocial gaat elke reactie ter goedkeuring naar het eigen knooppunt van de community.

## Hoe Usenet werkt

- **Nieuwsgroepen.** Een lezer maakt verbinding met een nieuwsserver en ziet de groepen die deze aanbiedt. Nieuwslezers en servers gebruiken het [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) om berichten uit te wisselen, ook wel artikelen genoemd.
- **Discussiedraden.** Elk artikel heeft een unieke `Message-ID`. In het [kopveld `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) van een reactie staan de ID’s van eerdere artikelen, zodat nieuwslezers het gesprek kunnen reconstrueren.
- **Verspreiding.** Servers [sturen artikelen door](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) naar andere servers die in die groepen geïnteresseerd zijn. Een server kan hetzelfde artikel langs verschillende wegen ontvangen en aan de hand van de ID dubbele exemplaren verwijderen.
- **Moderatie.** In een gemodereerde groep gaan ingezonden artikelen vóór verspreiding ter goedkeuring naar een [moderator](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9). Servers kunnen artikelen ook lokaal filteren, zelfs in ongemodereerde groepen.

## Verschillen

### Een groep starten

Stel dat je een groep wilt starten over het repareren van oude radio’s. Je kunt die toevoegen aan je eigen nieuwsserver. Een [besturingsbericht van het type `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) vraagt andere servers om de groep ook aan te maken. Elke beheerder [beslist of die op het verzoek ingaat](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Lezers van wie de server de groep niet aanbiedt, moeten een andere manier vinden om toegang te krijgen.

Bij Bitsocial maak je een [sleutelpaar voor de community](/identity-and-ownership/) aan, start je het knooppunt van de community en deel je haar adres. Lezers kunnen de community rechtstreeks openen, ook als geen enkele app haar in een [gids](/directories/) vermeldt.

### Wie kan spam tegenhouden?

![Ongemodereerde groep — A toont reclame, B verbergt reclame. Bitsocial — Node weigert reclame, Geen reclame bij A, Geen reclame bij B.](/img/diagrams/usenet.svg)

Als een Usenet-server een advertentie voor een radiowinkel wegfiltert, zien lezers op een andere server die mogelijk nog wel. In een gemodereerde groep kan de moderator de advertentie afwijzen voordat die wordt verspreid.

Een Bitsocial-community kan bij elke reactie een [test](/custom-challenges/) uitvoeren, zoals een captcha voor wie voor het eerst iets plaatst. Als het knooppunt de reactie weigert, komt die nooit in de discussiedraad van de community terecht. [Moderators](/local-moderation/) kunnen berichten ook achteraf verwijderen.

### Als een server offline gaat

Als je Usenet-provider stopt, kun je berichten blijven plaatsen via een andere server die de groep aanbiedt en het plaatsen van berichten toestaat. In oude discussiedraden kunnen artikelen ontbreken. Servers kunnen voor dezelfde groep verschillende [bewaartermijnen](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) hanteren.

Als het knooppunt van een Bitsocial-community offline gaat, is de hele community alleen nog te lezen. Peers kunnen [de nieuwste versie blijven aanbieden](/content-persistence/) zolang het ondertekende record geldig is. De eigenaar kan het knooppunt op een andere computer opnieuw starten met dezelfde sleutel en gegevens.

## Vergelijking

| Vraag                    | Usenet                                                                                               | Bitsocial                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Categorie                | Openbare nieuwsgroepen op onderling verbonden nieuwsservers                                          | Peer-to-peernetwerk van community’s                                          |
| Identiteit van de groep  | Een gedeelde naam op alle servers                                                                    | Een sleutelpaar van de community                                             |
| Hoe vind je groepen?     | Groepen die de nieuwsserver van de lezer aanbiedt                                                    | Rechtstreekse adressen en gidsen in apps                                     |
| Waar berichten staan     | Kopieën op deelnemende servers                                                                       | Op het knooppunt van de community en bij peers die de inhoud verspreiden     |
| Wie accepteert reacties? | Servers waarop je berichten mag plaatsen, na goedkeuring bij gemodereerde groepen                    | Het knooppunt van de community                                               |
| Spambestrijding          | Serverfilters en optionele groepsmoderatie                                                           | Elke community kiest haar eigen tests                                        |
| Storingen                | Lezers kunnen overstappen naar een andere server die de groep aanbiedt                               | Nieuwe berichten moeten wachten op het knooppunt van de community            |
| Belangrijkste afweging   | Meerdere manieren om berichten te plaatsen, maar servers kunnen een verschillende geschiedenis tonen | Eén stel publicatieregels, maar een specifiek knooppunt moet bereikbaar zijn |
