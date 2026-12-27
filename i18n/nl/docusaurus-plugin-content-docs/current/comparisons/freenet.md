---
title: "Bitsocial en Freenet"
description: "Een vergelijking van Freenet en zijn chatapp River met Bitsocial over hosting, moderatie, privacy en wie berichten kan accepteren als de oprichter van een chatruimte offline is."
---

# Bitsocial en Freenet

[Freenet](https://freenet.org/) is een peer-to-peernetwerk om applicaties uit te voeren. In de groepschatapp [River](https://github.com/freenet/river) heeft elke ruimte een eigenaar, leden en regels. Freenet-peers slaan de ruimte op en controleren nieuwe berichten, zodat leden kunnen blijven praten als de oprichter offline is. Ook bij Bitsocial kunnen veel peers de berichten van een community aanbieden, maar alleen het eigen knooppunt van de community kan een nieuw bericht accepteren. **Bitsocial heeft dit zo ontworpen dat elke community elke spamcontrole kan uitvoeren die ze kan programmeren.**

![River-peers controleren berichten terwijl de eigenaar offline is. Het Bitsocial-knooppunt voert de eigen controles van de community uit. Als het uitvalt, kunnen mensen tijdelijk niets plaatsen, maar peers kunnen nog steeds kopieën delen.](/img/diagrams/freenet.svg)

Twee projecten hebben de naam Freenet gebruikt. Deze pagina gaat over het netwerk dat oorspronkelijk Locutus heette en in 2023 de naam Freenet aannam. Het oudere netwerk voor anoniem publiceren gaat verder als [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Hoe Freenet werkt

- **Contracten.** Een app legt haar gegevens en de regels voor wijzigingen vast in een klein WebAssembly-programma, een contract. Peers die kopieën opslaan, voeren dezelfde code uit om updates te controleren en samen te voegen. Freenet heeft geen blockchain. Voor een wijziging in één ruimte is geen instemming van de rest van het netwerk nodig. Zie [Hoe River werkt](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Ruimtes.** Elke ruimte in River heeft een eigen contract. Daarin staan de door de eigenaar ondertekende instellingen, de ledenlijst, blokkades en een beperkt aantal recente berichten. De [berichtcontroles](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) verifiëren elk bericht met de sleutel van de auteur. Een gebruiker heeft in elke ruimte een aparte identiteit.
- **Lid worden.** Leden kunnen anderen uitnodigen. Eigenaren van openbare ruimtes kunnen ook [open toelating](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91) inschakelen. Nieuwkomers kunnen dan een proof of work indienen om voorlopig lid te worden. De ruimte bewaart een beperkt aantal voorlopige auteurs en berichten van die auteurs.
- **Moderatie.** Uitnodigingen vormen een boomstructuur met de eigenaar bovenaan. Als een lid een vriend uitnodigt die vervolgens twee anderen uitnodigt, kan het eerste lid elk van die drie personen verbannen. River noemt dit [moderatie via de uitnodigingsboom](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Verschillen

### Wat gebeurt er als de host offline gaat?

Stel dat de oprichter van een ruimte de laptop het hele weekend uitzet. Een bestaand lid van de River-ruimte kan nog steeds een bericht sturen. Zolang peers de gegevens van de ruimte hebben, kunnen ze zelf de handtekening van het lid controleren en de regels toepassen. Een instelling wijzigen die aan de eigenaar is voorbehouden, vereist nog steeds diens handtekening.

Bij Bitsocial kan de eigenaar de laptop ook uit laten als het knooppunt van de community elders draait. Stopt dat knooppunt zelf, dan is de community alleen nog te lezen. Peers kunnen de laatst gepubliceerde versie blijven aanbieden zolang het ondertekende record geldig is. Ze kunnen het record niet vernieuwen en geen reacties accepteren. Zie [Waar berichten staan en hoelang ze beschikbaar blijven](/content-persistence/).

### Wie kan de publicatieregels wijzigen?

De eigenaar van een River-ruimte kan de instellingen wijzigen die het contract biedt, zoals het aantal recente berichten dat bewaard blijft. Een nieuwe manier toevoegen om leden toe te laten is een grotere ingreep. Elke peer die de ruimte valideert, moet dezelfde bewijzen kunnen controleren. Het contract moet daarom vastleggen hoe die controle verloopt.

Een Bitsocial-beheerder kan de [controle](/custom-challenges/) op het knooppunt van de community aanpassen. Zo kan [SpamBlocker](../anti-spam/spamblocker.md) een reactie doorlaten zonder het gesprek te onderbreken en iemand die steeds dezelfde link plaatst vragen een CAPTCHA op te lossen. De dienst kan haar spamdetectie aanpassen zonder dat elke peer hoeft te weten hoe de risicoscore wordt berekend.

**Waarom kun je niets plaatsen als het knooppunt offline is?** Een peer kan de handtekening van het bericht van gisteren controleren. Die peer kan niet bepalen of de reactie van vandaag door een interne spamcontrole komt. Een Freenet-app zou een ondertekende goedkeuring van een dienst kunnen eisen, maar dan zou ook die dienst voor elke nieuwe goedkeuring online moeten zijn.

Zo kunnen Bitsocial-community’s gelijke tred houden met Web2 als spammers van tactiek veranderen. Elke beheerder kan de controles verbeteren en het gewone gebruikers makkelijker maken om te posten, zonder het protocol bij te werken.

### Wie bepaalt welke reacties op je profiel verschijnen?

In River kunnen peers controleren of het bericht van een lid aan de regels van de ruimte voldoet. Op Bitsocial kan zelfs het profiel van één persoon een community zijn. Volgens het voorstel [BSIP-14](https://bsips.bitsocial.net/bsip-14/) kies je zelf de controles als je reacties op je profiel toestaat. Het knooppunt van je profiel kan ook reacties accepteren als je telefoon uitstaat. Gaat dat knooppunt offline, dan kan niemand meer een reactie plaatsen.

### Lidmaatschap en privacy

Iedereen met het adres van een openbare River-ruimte kan meelezen. Om te schrijven moet je zijn toegelaten. In een privéruimte versleutelt River de berichten, de naam van de ruimte en de bijnamen van de leden. Peers die de ruimte opslaan, kunnen nog wel het aantal leden zien, wie wie heeft uitgenodigd en ongeveer wanneer berichten zijn verstuurd. Zie het [privacymodel van River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Bitsocial-community’s zijn openbaar. Een lezer kan zich in een app abonneren zonder op een ledenlijst te komen en een auteur kan meteen proberen een bericht te plaatsen. Ook als alleen auteurs op een toelatingslijst mogen publiceren, kan iedereen de geaccepteerde berichten lezen. De eigenaar wijst [moderatorrollen](/local-moderation/) toe ongeacht wie iemand naar de community heeft gebracht.

### Browser

De webinterface van River kan verbinding maken met een [lokale Freenet-peer](https://freenet.org/quickstart/). Bij de [online demo](https://freenet.org/try/) is geen installatie nodig doordat deze een peer van het Freenet-team gebruikt. In dat geval host de beheerder ook de sessie van de gebruiker.

Een Bitsocial-app kan de peer in een gewoon browsertabblad draaien. De app kan berichten van andere peers ophalen en via pubsub rechtstreeks in de community publiceren. Zie [Peer-to-peer in de browser](/browser-p2p/).

## Vergelijking

| Vraag                   | Freenet en River                                                                        | Bitsocial                                                                             |
| ----------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Categorie               | Peer-to-peerplatform voor apps met een groepschatapp                                    | Peer-to-peernetwerk van community’s                                                   |
| Identiteit              | Een aparte sleutel per lid per River-ruimte                                             | Sleutelparen van gebruikers die in meerdere community’s werken                        |
| Waar berichten staan    | Recente berichten in de ruimtegegevens die Freenet-peers repliceren                     | Op het knooppunt van de community en bij peers die de inhoud verspreiden              |
| Wie accepteert updates? | Peers die het contract van de ruimte uitvoeren                                          | Het knooppunt van de community                                                        |
| Oprichter offline       | Leden kunnen blijven chatten zolang peers de ruimte hosten                              | Publiceren blijft mogelijk als het knooppunt van de community online blijft           |
| Spambestrijding         | Uitnodigingen of proof of work en limieten voor voorlopige leden                        | Elke community kiest haar eigen tests                                                 |
| Moderatie               | Leden kunnen iedereen in hun tak van de uitnodigingsboom verbannen                      | Eigenaren wijzen moderatorrollen toe                                                  |
| Privacy                 | Openbare ruimtes en versleutelde privéruimtes                                           | Openbare community’s                                                                  |
| Browser                 | Webinterface verbonden met een lokale of extern gehoste peer                            | Peer-to-peerknooppunt in een browsertabblad                                           |
| Belangrijkste afweging  | Geen aparte host per ruimte nodig, maar peers moeten dezelfde regels kunnen controleren | Controles op maat per bericht, maar de community heeft een bereikbaar knooppunt nodig |
