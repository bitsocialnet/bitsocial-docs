---
title: "Bitsocial en Aether"
description: "Een vergelijking van de peer-to-peerforums van Aether met Bitsocial over de verkiezing van moderators, lokale filters, proof of work en hoelang berichten online blijven."
---

# Bitsocial en Aether

[Aether](https://getaether.net/) is een peer-to-peerapp voor discussies met themaforums, discussiedraden en stemmen. Net als bij [Seedit](/apps/seedit/) kan iedereen een community beginnen zonder een platformbeheerder om hostingruimte te hoeven vragen.

Een beslissing van een moderator heeft in de twee systemen verschillende gevolgen. Bij Aether kunnen twee mensen dezelfde kopie van een draad hebben en het oneens zijn over welke reacties ze willen verbergen. Bij Bitsocial bepaalt het knooppunt van de community welke reacties überhaupt in de draad terechtkomen.

## Hoe Aether werkt

- **Replicatie.** Aether-peers proberen een kopie te bewaren van recente teksten uit het hele netwerk, ook van berichten op forums die de lezer nog nooit heeft geopend. Zodra ze verbinding maken, wisselen ze wijzigingen uit. Elke client stelt uit die gedeelde gegevens een eigen weergave van de forums en discussiedraden samen. Zie het [technische overzicht van Aether](https://getaether.net/docs/tech/).
- **Identiteit en spam.** Gebruikers ondertekenen hun bijdragen met een sleutelpaar. Elke wijziging, ook een stem, bevat daarnaast een proof of work op basis van Hashcash. Het kost de afzender rekentijd om dit bewijs te maken. Peers controleren het voordat ze de wijziging accepteren.
- **Bewaartermijn.** Voor de netwerkgeschiedenis en de lokale geschiedenis hanteert de client [standaard 180 dagen](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88). Als een peer zijn tijds- of opslaglimiet bereikt, verwijdert hij eerst de inhoud waarvan de laatste activiteit het langst geleden is.
- **Moderatie.** De oprichter van een forum kan moderators aanstellen. Hun acties staan in een openbaar logboek en een lezer kan een moderator lokaal uitschakelen. In het [moderatiemodel van Aether](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) gaan de eigen keuzes van de lezer voor op de standaardinstellingen van het forum.

## Verschillen

### Wat gebeurt er als een moderator een reactie verwijdert?

![Aether — Lezer kiest (A ziet reactie, B verbergt reactie). Bitsocial — Verwijdering akkoord (A ziet verwijdering, B ziet verwijdering).](/img/diagrams/aether.svg)

Stel dat een moderator een reactie verwijdert omdat die niet over het onderwerp gaat. Aether verspreidt de moderatieactie samen met de discussie. Voor een lezer die de moderator vertrouwt, is de reactie verborgen. Iemand die de moderator heeft uitgeschakeld, kan de reactie nog in de eigen kopie zien. Beiden kunnen op hetzelfde forum blijven.

Bij Bitsocial toetst het knooppunt van de community het ondertekende verzoek van de moderator aan de rollen die de eigenaar heeft toegekend. Als het knooppunt de verwijdering accepteert, publiceert de community de wijziging voor iedereen. Wie de oorspronkelijke reactie heeft opgeslagen, kan nog een kopie hebben. Elke app kan ook zelf filteren wat ze weergeeft. Zie [Lokale moderatie](/local-moderation/).

### Wie kiest de moderators?

De [verkiezingsregels van Aether](https://getaether.net/docs/faq/voting_and_elections/) beschrijven een doorlopende stemming. Deelnemers kunnen stemmen voor het aanstellen of afzetten van een moderator. Stemmen zijn openbaar en blijven zes maanden geldig. Het resultaat bepaalt de standaardinstelling voor lezers die zelf geen keuze hebben gemaakt. Het [tabblad Verkiezingen in de gepubliceerde broncode van de client](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) toont nog een tijdelijke aanduiding. De veelgestelde vragen beschrijven de beoogde stemprocedure, maar in deze versie van het tabblad is stemmen niet mogelijk.

Bij Bitsocial kiest de eigenaar de moderators van de eigen community. Twee community’s met verschillende moderatieteams kunnen in de [gids](/directories/) van een app om hetzelfde onderwerp concurreren. Als een andere community de route `/s/funny` in Seedit krijgt, komen nieuwe bezoekers daar terecht. De vorige community behoudt haar moderators, berichten en adres.

### Waar wordt spam tegengehouden?

Aether maakt massaal publiceren duur door voor elke wijziging rekenwerk te eisen. Zodra een bericht door de netwerkcontroles komt, kunnen peers het kopiëren, zelfs als hun lezers het verbergen. Bij Bitsocial kan elke community een andere [test](/custom-challenges/) uitvoeren voordat een bericht in de feed verschijnt. De een kan om een captcha vragen en de ander kan een lijst met toegelaten auteurs controleren. Afgewezen berichten blijven buiten de gepubliceerde gegevens van die community.

### Wat moet elke lezer opslaan?

Door de brede replicatie van Aether kan een lezer een ander forum openen met gegevens die al op de schijf staan. Daardoor moet een nieuwe installatie ook de activiteit in veel meer forums inhalen dan alleen die waarop de lezer is geabonneerd.

Een Bitsocial-client haalt de community’s en discussiedraden op die de lezer opent. Het knooppunt van de community en de peers die de inhoud verspreiden, leveren deze aan. Community’s bepalen hun eigen bewaarbeleid. Daardoor kunnen een prikbord met vluchtige afbeeldingen en een forum met een jarenlange geschiedenis hetzelfde protocol gebruiken. Voor nieuwe berichten moet het knooppunt van de community bereikbaar zijn. Zie [Waar berichten staan en hoelang ze beschikbaar blijven](/content-persistence/).

## Projectstatus

De laatste vermelding in het [wijzigingslogboek van de desktopclient](https://getaether.net/docs/changelog/) van Aether is `2.0.0.dev.15` uit november 2020. De [laatste commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) op de standaardbranch van de oorspronkelijke client dateert van juli 2021. Hoeveel peers nog berichten uitwisselen, is onbekend.

## Vergelijking

| Vraag                  | Aether                                                                                   | Bitsocial                                                                                               |
| ---------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Categorie              | Peer-to-peerapp voor discussies                                                          | Peer-to-peernetwerk van community’s                                                                     |
| Identiteit             | Sleutelparen van gebruikers                                                              | Ed25519-sleutelparen voor gebruikers en community’s                                                     |
| Wat bewaart een peer?  | Recente teksten uit verschillende forums                                                 | Inhoud van de community’s die hij leest of helpt verspreiden                                            |
| Publiceren             | Peers wisselen ondertekende wijzigingen rechtstreeks uit                                 | Het knooppunt van de community accepteert of weigert elk bericht                                        |
| Spambestrijding        | Proof of work voor elke wijziging                                                        | Tests die elke community zelf kiest                                                                     |
| Moderatie              | Openbare acties die lezers lokaal kunnen negeren                                         | Eigenaren kennen rollen toe en het knooppunt van de community voert beslissingen uit                    |
| Bewaartermijn          | Standaard 180 dagen, afhankelijk van lokale limieten                                     | Elke community bepaalt haar eigen beleid                                                                |
| Browser                | Desktopclient met ingebouwde peer                                                        | Peer-to-peerknooppunt in een browsertabblad                                                             |
| Belangrijkste afweging | Lezers kunnen moderators kiezen, maar peers kopiëren ook discussies die hen niet aangaan | Lezers kiezen wat ze ophalen, maar nieuwe berichten zijn afhankelijk van het knooppunt van de community |
