---
title: "Bitsocial og Aether"
description: "En sammenligning af Aethers peer-to-peer-debatfora med Bitsocial om valg af moderatorer, lokal filtrering, proof of work og hvor længe indlæg er online."
---

# Bitsocial og Aether

[Aether](https://getaether.net/) er en peer-to-peer-app til debat med emneopdelte fora, samtaletråde og afstemninger. Ligesom i [Seedit](/apps/seedit/) kan man oprette et fællesskab uden at bede en platformsoperatør om plads til det.

En moderators beslutning har forskellige følger i de to systemer. I Aether kan to personer have den samme kopi af en tråd og være uenige om, hvilke svar der skal skjules. I Bitsocial afgør fællesskabets node, hvilke svar der overhovedet kommer med i tråden.

## Sådan fungerer Aether

- **Replikering.** Aethers noder forsøger at gemme en kopi af netværkets nyere tekster, også indlæg fra fora, som læseren aldrig har åbnet. De udveksler ændringer, når de får forbindelse til hinanden. Hver klient opbygger sin egen visning af fora og tråde ud fra de fælles data. Se [den tekniske oversigt over Aether](https://getaether.net/docs/tech/).
- **Identitet og spam.** Brugerne signerer deres bidrag med et nøglepar. Hver ændring, også en stemme, indeholder desuden et arbejdsbevis (proof of work) baseret på Hashcash. Afsenderen bruger beregningstid på at generere beviset, og noderne kontrollerer det, inden de accepterer ændringen.
- **Opbevaring.** Klienten gemmer [som standard 180 dage](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) af både netværkets og den lokale historik. Når en node når sin tids- eller pladsgrænse, sletter den først det indhold, hvor der er gået længst tid siden sidste aktivitet.
- **Moderation.** Den, der opretter et forum, kan udpege moderatorer. Deres handlinger fremgår af en offentlig log, og en læser kan slå en moderator fra lokalt. I [Aethers moderationsmodel](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) har læserens egne valg forrang for forummets standardindstillinger.

## Forskelle

### Hvad sker der, når en moderator fjerner et svar?

![Aether — Læser vælger (A ser svaret, B skjuler svar). Bitsocial — Fjernelse godkendt (A ser fjernelse, B ser fjernelse).](/img/diagrams/aether.svg)

Forestil dig, at en moderator fjerner et svar, fordi det falder uden for emnet. Aether deler moderatorens handling sammen med diskussionen. Svaret skjules for en læser, der har tillid til moderatoren. En person, der har slået moderatoren fra, kan stadig se svaret i sin kopi. Begge kan blive i det samme forum.

I Bitsocial kontrollerer fællesskabets node moderatorens signerede anmodning ud fra de roller, ejeren har tildelt. Hvis noden godkender fjernelsen, offentliggør fællesskabet ændringen for alle. Den, der har gemt det oprindelige svar, kan stadig have en kopi. Hver app kan også filtrere, hvad den viser. Se [Lokal moderation](/local-moderation/).

### Hvem vælger moderatorerne?

[Aethers valgregler](https://getaether.net/docs/faq/voting_and_elections/) beskriver en løbende afstemning. Deltagerne kan stemme for at indsætte eller afsætte en moderator. Stemmerne er offentlige og gælder i seks måneder. Resultatet bliver standardindstillingen for læsere, der ikke selv har valgt. [Valgfanen i klientens offentliggjorte kildekode](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) viser stadig en pladsholder. Afsnittet med ofte stillede spørgsmål beskriver den planlagte valgproces, men i den version af fanen kan man ikke stemme.

I Bitsocial vælger ejeren moderatorerne for sit fællesskab. To fællesskaber med forskellige moderatorhold kan konkurrere om samme emne i en apps [katalog](/directories/). Hvis et andet fællesskab får stien `/s/funny` i Seedit, lander nye besøgende der. Det tidligere fællesskab beholder sine moderatorer, sine indlæg og sin adresse.

### Hvor stoppes spam?

Aether gør masseudgivelse dyr ved at kræve beregningsarbejde for hver ændring. Når et indlæg har bestået netværkets kontroller, kan noderne kopiere det, selv om deres læsere skjuler det. I Bitsocial kan hvert fællesskab køre sin egen [kontrol](/custom-challenges/), inden et indlæg kommer med i feedet. Ét fællesskab kan kræve en captcha, mens et andet tjekker en liste over godkendte skribenter. Afviste indlæg indgår ikke i de data, fællesskabet offentliggør.

### Hvad skal hver læser gemme?

Aethers omfattende replikering giver en læser mulighed for at åbne et andet forum med data, der allerede ligger på disken. Det betyder også, at en ny installation skal hente historik fra langt flere fora end dem, læseren abonnerer på.

En Bitsocial-klient henter de fællesskaber og tråde, læseren åbner. Fællesskabets node og de noder, der deler indholdet, leverer det. Hvert fællesskab bestemmer sine egne regler for opbevaring, så et billedforum med kortlivede indlæg og et forum med mange års historik kan bruge samme protokol. Nye indlæg kræver, at man kan få forbindelse til fællesskabets node. Se [Hvor indlæg gemmes, og hvor længe de er tilgængelige](/content-persistence/).

## Projektstatus

Den sidste post i Aethers [ændringslog for computerklienten](https://getaether.net/docs/changelog/) er `2.0.0.dev.15` fra november 2020. Det [seneste commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) på den oprindelige klients standardgren er fra juli 2021. Det er uvist, hvor mange noder der stadig udveksler indlæg.

## Sammenligning

| Spørgsmål            | Aether                                                                             | Bitsocial                                                                     |
| -------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Kategori             | Peer-to-peer-app til debat                                                         | Peer-to-peer-netværk for fællesskaber                                         |
| Identitet            | Brugernes nøglepar                                                                 | Ed25519-nøglepar til brugere og fællesskaber                                  |
| Hvad gemmer en node? | Nyere tekster fra forskellige fora                                                 | Indhold fra de fællesskaber, den læser med i eller hjælper med at dele        |
| Udgivelse            | Noder udveksler signerede ændringer direkte                                        | Fællesskabets node godkender eller afviser hvert indlæg                       |
| Spambekæmpelse       | Proof of work for hver ændring                                                     | Kontroller valgt af det enkelte fællesskab                                    |
| Moderation           | Offentlige handlinger, som læserne kan tilsidesætte lokalt                         | Ejerne tildeler roller, og fællesskabets node fører beslutningerne ud i livet |
| Opbevaring           | Som standard 180 dage med forbehold for lokale grænser                             | Hvert fællesskab fastsætter sine egne regler                                  |
| Browser              | Computerklient med indbygget node                                                  | Peer-to-peer-node i en browserfane                                            |
| Vigtigste afvejning  | Læserne kan vælge moderatorer, men noderne kopierer også uvedkommende diskussioner | Læserne vælger, hvad de henter, men nye indlæg afhænger af fællesskabets node |
