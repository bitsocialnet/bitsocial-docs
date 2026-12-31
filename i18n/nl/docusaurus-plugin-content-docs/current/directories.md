---
title: Directory's
description: Hoe Bitsocial-apps community's laten strijden om een onderwerpnaam, in plaats van die te laten aan wie hem als eerste claimde.
---

# Directory's

Op Reddit kan een naam als `r/opensource` maar bij één community horen, en wie die naam beheert, houdt hem. Als de moderators keuzes maken die gebruikers niet bevallen, is het enige alternatief om `r/opensource2` te beginnen. Die nieuwe community start met nul abonnees, ook al gaven de meeste mensen die zich op `r/opensource` hadden geabonneerd om open source, niet om dat specifieke moderatieteam.

Bitsocial-apps voorkomen dit met **directory's**. Een directory is een onderwerpnaam, zoals `opensource`, waar community's om strijden. De korte route voor die naam opent de community die op dat moment bovenaan staat, zodat een betere community de naam kan overnemen zonder dat iemand daar toestemming voor hoeft te geven.

## Hoe het werkt

1. **Een directorycode is een onderwerpnaam.** Seedit gebruikt routes als `/s/funny`. 5chan gebruikt imageboardpaden als `/g/`.
2. **Community's strijden als kandidaten.** Elke directory heeft een lijst met kandidaat-community's, elk met een eigen exact adres, zoals `funny-posting.bso`.
3. **De hoogst gerangschikte kandidaat wint de route.** Wie `/s/funny` opent, ziet de huidige winnaar.
4. **Verliezen verwijdert niets.** Een community die niet wint, behoudt haar adres, berichten en abonnees, en iedereen kan haar nog steeds rechtstreeks openen.

## De naam is een voordeur, geen identiteit

Een directorycode is alleen een route om iets te ontdekken. Alles wat blijvend is, verwijst naar een exacte community:

![/s/funny — Voor A, Na B. Bestaand abonnement — A.](/img/diagrams/directory-switch.svg)

- Wie zich vanaf `/s/funny` abonneert, abonneert zich op het exacte adres van de huidige winnaar. De directorycode zelf wordt nooit als abonnement opgeslagen.
- Links naar berichten gebruiken altijd het exacte adres van de community, zodat een oude link niet naar een andere community kan gaan verwijzen nadat de winnaar is veranderd.
- Als de winnaar verandert, laat Seedit bestaande abonnementen ongemoeid en vraagt het elke abonnee of die wil overstappen naar de nieuwe winnaar, beide wil houden of de huidige community wil houden. Automatisch overstappen is een instelling per directory die je zelf moet inschakelen, en een automatische overstap toont een melding waarmee je die ongedaan kunt maken. Deze voorstellen volgen de hieronder beschreven gepubliceerde volgorde, niet de stemmen.

Een concurrerende community neemt dus niemands abonnementen af. Ze wint de naam: nieuwe bezoekers komen bij haar terecht. Wie de oude community verkoos, houdt die.

## Waarom geen namen voor wie het eerst komt

- **Geen naamkraak.** Een goede naam bezitten is niet genoeg. Een community moet er de beste kandidaat voor blijven.
- **Geen beheerder die namen toewijst.** Toewijzing door een beheerder zou het centrale veto terugbrengen dat Bitsocial juist moet wegnemen.
- **Concurrenten houden een weg naar het publiek.** Een rivaliserende community richt zich op dezelfde naam in plaats van opnieuw te beginnen onder een slechtere.
- **Clients zijn het eens over de winnaar.** Seedit past overal dezelfde regels toe, zodat clients die dezelfde stemmen hebben geteld, dezelfde winnaar tonen. Ze kunnen kort van elkaar verschillen terwijl nieuwe stemmen zich verspreiden. Seedit schakelt niet over op een andere kandidaat omdat de winnaar via de verbinding van één gebruiker tijdelijk onbereikbaar is. Een app die geen stemmen telt, gebruikt in plaats daarvan de gepubliceerde volgorde.

## Hoe winnaars nu worden gekozen

Kandidaten worden gepubliceerd als JSON-bestanden in de repository [bitsocialnet/lists](https://github.com/bitsocialnet/lists), één bestand per directory, en een community sluit zich bij een directory aan via een pull request op dat bestand. Daarna bepalen de stemmen de winnaar. Zolang niemand in een directory heeft gestemd, bepaalt de volgorde die in het bestand is gepubliceerd de winnaar.

- **5chan** houdt per directory één stemronde met [`@bitsocial/pubsub-voting`](https://github.com/bitsocialnet/pubsub-voting). Clients wisselen ondertekende stembiljetten uit via libp2p gossipsub en berekenen de telling zelf, zonder server die stemmen telt. Om te stemmen heb je een 5chan Pass nodig, een niet-overdraagbare token, en elke houder krijgt één stem. Een stem op een board dat nog niet op de lijst staat, nomineert dat board. De stemrondes draaien op het Ethereum-mainnet. Het board met de meeste stemmen wint de directory, zolang het online is en aan de vereisten van de directory voldoet.
- **Seedit** rangschikt de kandidaten van een directory op score, vervolgens op het moment waarop ze zijn toegevoegd en daarna op adres. Elk directorybestand heeft een revisienummer, en elke wijziging in de kandidaten of de winnaar publiceert een nieuwe revisie. Deze gepubliceerde volgorde bepaalt de korte route alleen totdat iemand in de directory stemt. Daarna wint de community met de meeste stemmen. Standaardabonnementen en voorstellen om van community te wisselen volgen altijd de gepubliceerde volgorde. Stemmen werkt zoals op 5chan, maar vereist Seedit Gold, ook een niet-overdraagbare token.

Om stemmen te tellen moet een app een eigen peer-to-peer-node draaien. Een app die in plaats daarvan verbinding maakt met een aparte node, zoals de desktopapps standaard doen, gebruikt de gepubliceerde volgorde.

## Protocol of app?

Directory's maken geen deel uit van PKC, de peer-to-peerlaag die community's opslaat en verplaatst. Ze zijn een conventie die clients daarbovenop toepassen, naast standaardlijsten en zoeken; zie [Inhoud ontdekken](./content-discovery.md). Een client kan dezelfde directorybestanden lezen, eigen bestanden publiceren of directory's helemaal overslaan, en gebruikers kunnen elke community nog steeds via haar adres openen.
