---
title: "Bitsocial en ZeroNet"
description: "Een vergelijking van ZeroNet en het ZeroTalk-forum met Bitsocial over hosting door peers, wie mag publiceren, spambestrijding en wat er gebeurt als de eigenaar offline gaat."
---

# Bitsocial en ZeroNet

Met [ZeroNet](https://github.com/HelloZeroNet/ZeroNet) downloaden bezoekers van een website de bestanden van elkaar en leveren ze die aan de volgende bezoeker. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) is een forum op dit netwerk met discussiedraden, reacties en upvotes, net als [Seedit](/apps/seedit/).

Zowel bij ZeroTalk als bij Bitsocial kunnen lezers helpen een discussie online te houden. Wat gebeurt er als het knooppunt van de eigenaar offline gaat? Bij ZeroTalk kunnen auteurs die al toestemming hebben via andere peers blijven publiceren. Bij Bitsocial kunnen lezers nog steeds kopieën aanbieden, maar nieuwe reacties moeten wachten tot het knooppunt van de community weer online is.

## Hoe ZeroNet werkt

- **Websites.** Het adres van een website is afgeleid van een openbare sleutel. De eigenaar ondertekent een bestand met de naam `content.json` waarin de bestanden van de site en hun hashes staan. Peers controleren de handtekening en de hashes voordat ze een update accepteren. ZeroNet gebruikt de adres- en handtekeningformaten van Bitcoin zonder sites of updates op de blockchain van Bitcoin te zetten. Zie de [veelgestelde vragen over ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Peers vinden.** De lokale ZeroNet-client vraagt BitTorrent-trackers welke peers de site aanbieden. Hij downloadt bestanden van die peers, levert ze aan andere bezoekers en haalt wijzigingen op zodra de site wordt bijgewerkt. De browser opent de webinterface van de lokale client.
- **Meerdere auteurs.** De eigenaar van de site kan andere sleutels toestemming geven om bestanden in bepaalde mappen te ondertekenen. De [regels van de site voor gebruikersinhoud](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) kunnen bestandsnamen en -groottes beperken, bepalen welke certificaatuitgevers worden geaccepteerd en individuele auteurs blokkeren.
- **Forumberichten.** Bij [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) heeft elke auteur een map met een bestand genaamd `data.json`. Wanneer iemand reageert, [schrijft en publiceert de client de update](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Peers kunnen zelf de handtekening en het certificaat van de auteur toetsen aan de forumregels.

## Verschillen

### Wie accepteert een reactie?

![ZeroTalk — Auteur → Getekend bestand → Peers toetsen. Bitsocial — Auteur → Getekende reactie → Node toetst.](/img/diagrams/zeronet.svg)

De eigenaar van een ZeroTalk-forum stelt vooraf de regels vast. Zodra een auteur een certificaat van een erkende uitgever heeft, hoeft de uitgever noch de eigenaar van de site elke reactie te ondertekenen. Peers die over de regels van de site beschikken, kunnen het nieuwe bestand van de auteur direct accepteren. De eigenaar houdt zeggenschap over wijzigingen aan de site zelf, waaronder de keuze van vertrouwde uitgevers.

Bij Bitsocial ondertekent de auteur de reactie en stuurt die naar het knooppunt van de community. Dat controleert de publicatie, voert de door de community gekozen test uit en beslist of de reactie wordt opgenomen. Andere peers kunnen het resultaat verspreiden, maar het verspreiden van inhoud geeft ze geen bevoegdheid om namens de community berichten te accepteren. Zie [Peer-to-peerprotocol](/peer-to-peer-protocol/).

### Spambestrijding

De [voorbeeldconfiguratie van ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) accepteert certificaten van `zeroid.bit` en `kxoid.bit` en kent elke auteur standaard 20.000 bytes toe. De regels kunnen een auteur meer ruimte geven of helemaal uitsluiten. Een nieuwkomer heeft een uitgever nodig die de site vertrouwt, ook als veel peers het forum aanbieden. Andere ZeroNet-sites kunnen andere regels kiezen.

Bitsocial-gebruikers kunnen lokaal een sleutelpaar genereren. Elke communitybeheerder kan eigen code uitvoeren voordat die een bericht accepteert. Zo kan een community bij een eerste bericht om een captcha vragen en wie al eerder iets bijdroeg die stap laten overslaan. Zie [Antispamtests op maat](/custom-challenges/).

### Wat blijft online?

Een ZeroNet-peer bewaart een lokale kopie van de site, inclusief de code die de site weergeeft. Een bezoeker kan gedownloade pagina’s offline opnieuw openen. Een nieuwe bezoeker heeft nog steeds een bereikbare peer met de bestanden nodig.

Bij Bitsocial staan de community en de app los van elkaar. [5chan](/apps/5chan/) en Seedit kunnen dezelfde community met een andere indeling weergeven. Als het knooppunt van de community stopt, kunnen peers de laatst gepubliceerde versie blijven aanbieden zolang het ondertekende record ervan geldig is. Ook na het verlopen van dat record kan een lezer met de inhouds-ID van een bericht het nog ophalen als een peer het heeft bewaard. Zie [Waar berichten staan en hoelang ze beschikbaar blijven](/content-persistence/).

### Browser

Bij de gebruikelijke installatie van ZeroNet draait er een aparte client op de computer van de bezoeker. Bitsocial-apps kunnen een peer-to-peerknooppunt in een browsertabblad draaien. Desktopgebruikers kunnen ook helpen de inhoud van de community’s die ze lezen te verspreiden. Zie [Peer-to-peer in de browser](/browser-p2p/).

## Projectstatus

De [laatste commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) op de standaardbranch van de oorspronkelijke ZeroNet-repository dateert van 25 januari 2021. Deze vergelijking gaat over die client en het oorspronkelijke ZeroTalk-voorbeeld. Forks zoals [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) hebben hun eigen ontwikkelgeschiedenis.

## Vergelijking

| Vraag                             | ZeroNet en ZeroTalk                                                                           | Bitsocial                                                                             |
| --------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Categorie                         | Peer-to-peerwebsites, waaronder forums                                                        | Peer-to-peernetwerk van community’s                                                   |
| Identiteit                        | Sleutels van de site en bij ZeroTalk gecertificeerde sleutels van auteurs                     | Ed25519-sleutelparen voor gebruikers en community’s                                   |
| Waar berichten staan              | In bestanden van auteurs die de peers van de site kopiëren                                    | Op het knooppunt van de community en bij peers die de inhoud verspreiden              |
| Wie accepteert berichten?         | Elke peer controleert de ondertekende regels van de site                                      | Het knooppunt van de community                                                        |
| Spambestrijding                   | Erkende uitgevers, bestandslimieten en blokkades bij ZeroTalk                                 | Elke community kiest haar eigen tests                                                 |
| Knooppunt van de eigenaar offline | Gecertificeerde auteurs kunnen via peers blijven publiceren                                   | Peers kunnen kopieën aanbieden, maar nieuwe berichten moeten wachten                  |
| Browser                           | Webinterface aangeboden door een lokale client                                                | Peer-to-peerknooppunt in een browsertabblad                                           |
| Belangrijkste afweging            | Publiceren kan zonder de eigenaar, maar nieuwkomers zijn afhankelijk van een erkende uitgever | Flexibele controles per bericht, maar het knooppunt van de community moet online zijn |
